"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import type { QuizConfig, ScoreResult } from "@/lib/quiz-types";
import { computeResult, decodeChecked, encodeChecked } from "@/lib/score";
import { addHistory, pendingCompare, progressStore, type StoredResult } from "@/lib/storage";
import { burstConfetti } from "@/lib/confetti";
import { decodePayload } from "@/lib/share";
import { THRESHER_BENCHMARK, type StatsPayload } from "@/data/poll";
import { AGE_ESTIMATES, cohortView } from "@/data/estimates";
import { Icon } from "../Icon";
import { AdSlot } from "../AdSlot";
import { ComparisonCard } from "./ComparisonCard";
import { ArchetypeCard, CompareLinkCard, PercentileCard, ReceiptCard, TimelineCard } from "./ResultExtras";
import { Button, btn } from "./ui";

export function PurityQuiz({ config }: { config: QuizConfig }) {
  const total = config.questions.length;
  const listRef = useRef<HTMLOListElement>(null);
  const resultRef = useRef<HTMLElement>(null);
  const [count, setCount] = useState(0);
  const [result, setResult] = useState<ScoreResult | null>(null);
  const [timeline, setTimeline] = useState<StoredResult[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [copied, setCopied] = useState(false);
  const [streamer, setStreamer] = useState(false);
  const [countdown, setCountdown] = useState<number | null>(null);
  const [stats, setStats] = useState<StatsPayload | null>(null);
  const [friend, setFriend] = useState<{ name: string; token: string } | null>(null);

  const readChecked = useCallback(() => {
    const set = new Set<number>();
    listRef.current?.querySelectorAll<HTMLInputElement>("input[type=checkbox]:checked").forEach((el) => set.add(Number(el.value)));
    return set;
  }, []);

  // Restore in-progress answers saved in this browser.
  useEffect(() => {
    // Deferred one frame so restoring never blocks first paint.
    const frame = requestAnimationFrame(() => {
      const saved = decodeChecked(progressStore.get(config.id));
      if (saved.size && listRef.current) {
        listRef.current.querySelectorAll<HTMLInputElement>("input[type=checkbox]").forEach((el) => {
          el.checked = saved.has(Number(el.value));
        });
        setCount(saved.size);
      }
    });
    return () => cancelAnimationFrame(frame);
  }, [config.id]);

  // One delegated listener for all checkboxes (keeps INP low).
  const onListChange = () => {
    const set = readChecked();
    setCount(set.size);
    progressStore.set(config.id, encodeChecked(set, total));
  };

  const reveal = useCallback(
    (r: ScoreResult) => {
      setResult(r);
      const entry: StoredResult = {
        quiz: config.id,
        score: r.score,
        cats: r.categories.map((c) => c.pct),
        date: new Date().toISOString(),
      };
      setTimeline(addHistory(entry));
      const token = pendingCompare.get();
      const pending = decodePayload(token);
      if (pending && token && pending.q === config.id) setFriend({ name: pending.n, token });
      // Keep state after the hash so share URLs never create indexable pages.
      try {
        window.history.replaceState?.(null, "", `#score=${r.score}`);
      } catch {
        /* ignore */
      }
      requestAnimationFrame(() => resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
    },
    [config.id]
  );

  const calculate = () => {
    const r = computeResult(config, readChecked());
    if (config.features.percentile && !stats) {
      fetch("/api/stats/")
        .then((res) => (res.ok ? res.json() : null))
        .then((s) => s && setStats(s))
        .catch(() => {});
    }
    if (streamer) {
      setCountdown(3);
      let n = 3;
      const timer = setInterval(() => {
        n -= 1;
        if (n <= 0) {
          clearInterval(timer);
          setCountdown(0);
          reveal(r);
          burstConfetti();
          setTimeout(() => setCountdown(null), 1600);
        } else {
          setCountdown(n);
        }
      }, 1000);
    } else {
      reveal(r);
    }
  };

  const clearAll = () => {
    listRef.current?.querySelectorAll<HTMLInputElement>("input[type=checkbox]:checked").forEach((el) => (el.checked = false));
    setCount(0);
    setResult(null);
    progressStore.clear(config.id);
    try {
      window.history.replaceState?.(null, "", window.location.pathname);
    } catch {
      /* ignore */
    }
  };

  const copyScore = async () => {
    if (!result) return;
    const text = `My ${config.name} score is ${result.score}/100 (${result.tier.label})! Take it: ${window.location.origin}${window.location.pathname}`;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      /* ignore */
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  useEffect(() => {
    if (!showModal) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setShowModal(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [showModal]);

  const pct = Math.round((count / total) * 100);
  const fresh = cohortView(stats?.age["18-19"], AGE_ESTIMATES["18-19"]);
  const grads = cohortView(stats?.age["22-24"], AGE_ESTIMATES["22-24"]);
  const ageRow = (label: string, v: typeof fresh) => ({
    label,
    value: v.kind === "live" ? Math.round(v.mean * 10) / 10 : Math.round(v.mean),
  });

  return (
    <div className={streamer ? "streamer-on" : undefined}>
      {/* Sticky Progress & Utility Bar */}
      <div className="sticky top-0 z-20 w-full border-b border-light-outline-variant bg-light-surface-container-low px-gutter-md sm:px-gutter-lg py-2.5 sm:py-3">
        <div className="max-w-3xl mx-auto flex items-center justify-between gap-3 sm:gap-4">
          <div className="flex items-center gap-2.5 sm:gap-4 flex-1 min-w-0">
            <span
              role="status"
              className="inline-flex items-center rounded-full bg-light-secondary-container text-light-on-surface px-3 sm:px-3.5 py-1 font-mono text-mono-md tabular-nums shrink-0"
            >
              <span>
                {count} / {total}
                <span className="hidden sm:inline"> checked</span>
              </span>
            </span>
            <div className="flex-1 sm:max-w-xs h-2 rounded-full bg-light-surface-container-highest overflow-hidden" aria-hidden="true">
              <div
                className="h-full rounded-full bg-light-primary transition-all duration-state-change ease-state-change"
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            {config.features.streamer ? (
              <button
                type="button"
                onClick={() => setStreamer((s) => !s)}
                aria-pressed={streamer}
                title="Streamer Mode: blur questions and reveal your score with a countdown"
                className={`inline-flex items-center justify-center gap-1.5 rounded-full border px-3 py-1.5 font-label text-label-md transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                  streamer
                    ? "bg-light-inverse-surface text-light-inverse-on-surface border-light-inverse-surface"
                    : "border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container"
                }`}
              >
                <Icon name={streamer ? "visibility_off" : "visibility"} className="text-title-md" />
                <span className="hidden sm:inline">Streamer</span>
              </button>
            ) : null}
            <Button variant="secondarySm" onClick={clearAll}>
              <span className="sm:hidden">Clear</span>
              <span className="hidden sm:inline">Clear All</span>
            </Button>
          </div>
        </div>
      </div>

      <div className="w-full px-gutter-md sm:px-gutter-lg py-gutter-md sm:py-gutter-xl">
        <div className="max-w-3xl mx-auto flex flex-col gap-gutter-md sm:gap-gutter-lg">
          {streamer ? (
            <p className="rounded-lg bg-light-inverse-surface text-light-inverse-on-surface px-4 py-3 font-body text-body-sm">
              Streamer Mode is on. Questions are blurred for your audience; hover or focus a row to read it privately. Your score
              will be revealed with a 3-second countdown.
            </p>
          ) : null}

          <section aria-label={`${config.name} ${total} questions`}>
            <ol
              ref={listRef}
              onChange={onListChange}
              className="rounded-lg sm:rounded-xl border border-light-outline-variant bg-light-surface-container-lowest divide-y divide-light-outline-variant overflow-hidden"
            >
              {config.questions.map((q, i) => (
                <li key={i} className="even:bg-light-surface-container-low/50">
                  <label className="flex items-start gap-3 sm:gap-4 px-4 sm:px-6 py-3.5 min-h-12 hover:bg-light-surface-container-low transition-colors duration-state-change ease-state-change cursor-pointer select-none [&:hover_.q-text]:filter-none [&:focus-within_.q-text]:filter-none">
                    <span className="font-mono text-mono-md text-light-on-surface-variant tabular-nums pt-0.5 w-7 sm:w-8 shrink-0">
                      {String(i + 1).padStart(3, "0")}
                    </span>
                    <input
                      type="checkbox"
                      name={`q-${i + 1}`}
                      value={i + 1}
                      className="mt-0.5 h-5 w-5 rounded-sm border-light-outline text-light-primary focus:ring-light-primary focus:ring-offset-0 cursor-pointer shrink-0"
                    />
                    <span className="q-text font-body text-body-md text-light-on-surface text-pretty">{q}</span>
                  </label>
                </li>
              ))}
            </ol>
          </section>

          {/* Bottom Action Bar */}
          <section
            id="score-actions"
            className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center sm:justify-between gap-4 rounded-xl border border-light-outline-variant bg-light-surface-container-low p-5 sm:p-6"
          >
            <div className="flex flex-col gap-1">
              <h2 className="font-title text-title-md sm:text-title-lg text-light-on-surface">Ready for your score?</h2>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                {total === 100
                  ? "Your purity score starts at 100 and subtracts 1 for each checked item."
                  : `Your score starts at 100 and drops evenly for each of the ${total} items you check.`}
              </p>
            </div>
            <div className="flex flex-col-reverse sm:flex-row sm:flex-wrap sm:items-center gap-2.5 sm:gap-3">
              <Button variant="secondary" className="w-full sm:w-auto" onClick={clearAll}>
                Clear All
              </Button>
              <button type="button" onClick={calculate} className={`${btn.primary} w-full sm:w-auto`}>
                Calculate My Score
              </button>
            </div>
          </section>

          {/* Score Reveal Card */}
          <section ref={resultRef} id="result-section" hidden={!result} aria-live="polite" className="scroll-mt-20">
            {result ? (
              <article className="rounded-xl border border-light-outline-variant bg-light-surface-container-low p-5 sm:p-8">
                <header className="flex items-start sm:items-center justify-between gap-3 sm:gap-4 sm:flex-wrap mb-3 sm:mb-4">
                  <div className="flex flex-col gap-0.5 sm:gap-1">
                    <span className="font-label text-label-md text-light-on-surface-variant uppercase tracking-wider">
                      <span className="sm:hidden">Purity Score</span>
                      <span className="hidden sm:inline">Your Purity Score</span>
                    </span>
                    <p className="font-display text-display-lg-mobile sm:text-display-lg text-light-primary tabular-nums">
                      {result.score}
                    </p>
                  </div>
                  <span
                    role="status"
                    className="inline-flex items-center rounded-full bg-light-surface-variant text-light-on-surface px-3.5 sm:px-4 py-1 sm:py-1.5 font-label text-label-md sm:text-label-lg"
                  >
                    {result.tier.label}
                  </span>
                </header>
                <div className="mb-5 sm:mb-6 flex flex-col gap-2">
                  <p className="font-mono text-mono-md text-light-on-surface-variant tabular-nums">
                    {result.checked} of {result.total} items checked
                  </p>
                  <p className="font-body text-body-md sm:text-body-lg text-light-on-surface max-w-prose text-pretty">
                    {result.tier.desc}
                  </p>
                </div>
                <footer className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-2.5 sm:gap-3">
                  <button type="button" onClick={copyScore} className={`${btn.primarySm} w-full sm:w-auto`}>
                    <Icon name="share" className="text-title-md" />
                    <span aria-live="polite">{copied ? "Copied!" : "Copy Score"}</span>
                  </button>
                  <Button variant="tonal" className="w-full sm:w-auto" onClick={() => setShowModal(true)}>
                    <Icon name="bar_chart" className="text-title-md" />
                    Category Breakdown
                  </Button>
                  <Button
                    variant="secondary"
                    className="w-full sm:w-auto"
                    onClick={() => {
                      clearAll();
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                  >
                    Retake Test
                  </Button>
                </footer>
                <p className="mt-5 font-body text-body-sm text-light-on-surface-variant">
                  What does {result.score} mean?{" "}
                  <Link href="/score-meaning/" className="text-light-primary underline">
                    Read the full 0 to 100 score guide
                  </Link>
                  .
                </p>
              </article>
            ) : null}
          </section>

          {result && friend ? (
            <Link
              href={`/compare/#p1=${friend.token}`}
              className="flex items-center justify-between gap-3 rounded-xl bg-light-inverse-surface text-light-inverse-on-surface p-5 hover:opacity-95"
            >
              <span className="font-title text-title-md">See who is more pure: you or {friend.name}</span>
              <Icon name="arrow_forward" className="text-title-lg" />
            </Link>
          ) : null}

          {result ? <AdSlot slot={process.env.NEXT_PUBLIC_AD_SLOT_RESULT} /> : null}

          {config.id === "classic" ? (
            <ComparisonCard
              title="Score Comparison"
              subtitle="Reference averages compared with your result."
              rows={[
                { label: THRESHER_BENCHMARK.label, value: THRESHER_BENCHMARK.mean },
                ageRow("Ages 18-19", fresh),
                ageRow("Ages 22-24", grads),
                { label: "Scale midpoint", value: 50 },
              ]}
              userScore={result?.score ?? null}
              footnote={
                <>
                  {THRESHER_BENCHMARK.note} Age-group figures are modelled estimates that switch to live data after 200 anonymous responses.{" "}
                  <Link href="/average-score/" className="underline hover:text-light-primary">
                    How averages are calculated
                  </Link>
                  .
                </>
              }
            />
          ) : null}

          {result ? (
            <>
              <ArchetypeCard result={result} />
              {config.features.receipt ? <ReceiptCard config={config} result={result} /> : null}
              {config.features.percentile ? <PercentileCard result={result} stats={stats} /> : null}
              {config.features.compare ? <CompareLinkCard config={config} result={result} /> : null}
              {config.features.timeline ? <TimelineCard history={timeline} score={result.score} /> : null}
            </>
          ) : null}
        </div>
      </div>

      {/* Score Breakdown by Category Modal */}
      {showModal && result ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="category-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-light-on-surface/50 p-gutter-md sm:p-gutter-lg"
          onClick={(e) => e.target === e.currentTarget && setShowModal(false)}
        >
          <article className="w-full sm:max-w-lg rounded-xl border border-light-outline-variant bg-light-surface-container-lowest p-5 sm:p-6 flex flex-col gap-4 sm:gap-5">
            <header className="flex items-start justify-between gap-3 sm:gap-4 border-b border-light-outline-variant pb-3 sm:pb-4">
              <div className="flex flex-col gap-0.5 sm:gap-1">
                <h2 id="category-modal-title" className="font-title text-title-lg sm:font-headline sm:text-headline-md text-light-on-surface">
                  Score Breakdown
                </h2>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  Checked items across all {result.categories.length} test categories.
                </p>
              </div>
              <button
                type="button"
                autoFocus
                aria-label="Close breakdown modal"
                onClick={() => setShowModal(false)}
                className={btn.icon}
              >
                <Icon name="close" className="text-title-lg" />
              </button>
            </header>
            <div className="flex flex-col gap-3.5 sm:gap-4">
              {result.categories.map((c) => (
                <div key={c.id} className="flex flex-col gap-1 sm:gap-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-body text-body-md sm:font-title sm:text-title-md text-light-on-surface">{c.label}</span>
                    <span className="font-mono text-mono-md text-light-on-surface-variant tabular-nums">
                      {c.checked} / {c.total}
                      <span className="hidden sm:inline"> checked</span>
                    </span>
                  </div>
                  <div className="h-2.5 sm:h-3 w-full rounded-full bg-light-surface-container-low overflow-hidden">
                    <div
                      className="h-full rounded-full bg-light-primary transition-all duration-surface-enter ease-surface-enter"
                      style={{ width: `${c.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <footer className="flex items-center justify-end pt-1 sm:pt-2">
              <button type="button" onClick={() => setShowModal(false)} className={`${btn.primarySm} w-full sm:w-auto px-6`}>
                Done
              </button>
            </footer>
          </article>
        </div>
      ) : null}

      {/* Streamer reveal overlay */}
      {countdown != null ? (
        <div className="fixed inset-0 z-60 grid place-items-center bg-light-inverse-surface text-light-inverse-on-surface" role="alert" aria-live="assertive">
          <div className="text-center">
            <p className="font-label text-label-lg uppercase tracking-wider opacity-80">
              {countdown > 0 ? "Revealing score in" : "Purity Score"}
            </p>
            <p className="font-display text-[120px] leading-none mt-2 tabular-nums">
              {countdown > 0 ? countdown : result?.score}
            </p>
            {countdown === 0 && result ? <p className="font-title text-title-lg mt-3">{result.tier.label}</p> : null}
          </div>
        </div>
      ) : null}
    </div>
  );
}
