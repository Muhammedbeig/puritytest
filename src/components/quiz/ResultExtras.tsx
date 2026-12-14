"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import type { QuizConfig, ScoreResult } from "@/lib/quiz-types";
import { renderReceipt, dataUrlToFile, type ReceiptSkin } from "@/lib/receipt";
import { encodePayload } from "@/lib/share";
import { googleCalendarUrl, icsFile } from "@/lib/calendar";
import { pollStore, type StoredResult } from "@/lib/storage";
import { AGE_BRACKETS, COHORT_MIN, MAJORS, type StatsPayload } from "@/data/poll";
import { AGE_ESTIMATES, cohortView, estimatedPercentile } from "@/data/estimates";
import { Icon } from "../Icon";
import { RadarChart } from "./RadarChart";
import { Button, btn, card, eyebrow } from "./ui";

/* ---------------------------------- Radar ---------------------------------- */

export function ArchetypeCard({ result }: { result: ScoreResult }) {
  return (
    <article className={card}>
      <div className="flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-8">
        <div className="flex-1 flex flex-col gap-2 min-w-0">
          <span className={eyebrow}>Your Group Archetype</span>
          <h2 className="font-headline text-headline-md text-light-on-surface">{result.archetype}</h2>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
            The radar shows how much of each category you have checked off. Bigger shape, more stories.
          </p>
          <ul className="mt-2 grid grid-cols-2 gap-x-4 gap-y-1.5">
            {result.categories.map((c) => (
              <li key={c.id} className="flex items-center justify-between gap-2 font-body text-body-sm">
                <span className="text-light-on-surface truncate">{c.short}</span>
                <span className="font-mono text-mono-md text-light-on-surface-variant tabular-nums">{c.pct}%</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="w-full sm:w-64 shrink-0">
          <RadarChart axes={result.categories.map((c) => c.short)} values={result.categories.map((c) => c.pct)} />
        </div>
      </div>
    </article>
  );
}

/* --------------------------------- Receipt --------------------------------- */

export function ReceiptCard({ config, result }: { config: QuizConfig; result: ScoreResult }) {
  // The year-end skin is promoted during the Dec 26 - Jan 10 window, but always available.
  const seasonal = useMemo(() => {
    const d = new Date();
    return (d.getMonth() === 11 && d.getDate() >= 10) || (d.getMonth() === 0 && d.getDate() <= 15);
  }, []);
  const [skin, setSkin] = useState<ReceiptSkin>(seasonal ? "yearEnd" : "classic");
  const [src, setSrc] = useState<string | null>(null);
  const [error, setError] = useState(false);
  const [canShare, setCanShare] = useState(false);

  useEffect(() => {
    let cancelled = false;
    renderReceipt({
      testName: config.name,
      score: result.score,
      checked: result.checked,
      total: result.total,
      tier: result.tier.label,
      archetype: result.archetype,
      categories: result.categories.map((c) => ({ short: c.short, checked: c.checked, total: c.total })),
      brandStamp: config.brandStamp,
      skin,
    })
      .then((url) => {
        if (cancelled) return;
        setSrc(url);
        const file = dataUrlToFile(url, "purity-receipt.png");
        setCanShare(Boolean(file && navigator.canShare?.({ files: [file] })));
      })
      .catch(() => !cancelled && setError(true));
    return () => {
      cancelled = true;
    };
  }, [config.name, config.brandStamp, result, skin]);

  const share = async () => {
    if (!src) return;
    const file = dataUrlToFile(src, "purity-receipt.png");
    try {
      if (file && navigator.canShare?.({ files: [file] })) {
        await navigator.share({ files: [file], title: `My ${config.name} receipt` });
      }
    } catch {
      /* user cancelled */
    }
  };

  return (
    <article className={card}>
      <header className="flex flex-wrap items-start justify-between gap-3 mb-4">
        <div className="flex flex-col gap-1">
          <span className={eyebrow}>9:16 Score Receipt</span>
          <h2 className="font-headline text-headline-md text-light-on-surface">Your Purity Receipt</h2>
          <p className="font-body text-body-sm text-light-on-surface-variant max-w-prose">
            Story-sized and ready for TikTok, Instagram, or Snapchat. It shows category totals only, never your answers.
          </p>
        </div>
        <div className="inline-flex rounded-full border border-light-outline-variant p-1 bg-light-surface-container-low" role="radiogroup" aria-label="Receipt style">
          {(["classic", "yearEnd"] as const).map((s) => (
            <button
              key={s}
              type="button"
              role="radio"
              aria-checked={skin === s}
              onClick={() => setSkin(s)}
              className={`rounded-full px-3 py-1 font-label text-label-md transition-colors duration-state-change ${
                skin === s ? "bg-light-primary text-light-on-primary" : "text-light-on-surface-variant hover:text-light-on-surface"
              }`}
            >
              {s === "classic" ? "Classic" : "2026 Year-End"}
            </button>
          ))}
        </div>
      </header>
      <div className="grid sm:grid-cols-[220px_1fr] gap-5 items-start">
        <div className="mx-auto w-[200px] sm:w-[220px] aspect-[9/16] rounded-md overflow-hidden border border-light-outline-variant bg-light-surface-container-low">
          {src ? (
            // A plain <img> lets in-app browsers (TikTok, Instagram) long-press to save.
            // eslint-disable-next-line @next/next/no-img-element
            <img src={src} alt={`${config.name} receipt showing a score of ${result.score}`} className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full grid place-items-center font-mono text-mono-md text-light-on-surface-variant">
              {error ? "Preview unavailable" : "Printing…"}
            </div>
          )}
        </div>
        <div className="flex flex-col gap-3">
          <p className="font-body text-body-md text-light-on-surface">
            <strong className="font-bold">Tap Save</strong> or <strong className="font-bold">long-press the image</strong> to keep it.
            Inside TikTok or Instagram, long-press works best because their browsers block downloads.
          </p>
          <div className="flex flex-col sm:flex-row flex-wrap gap-2.5">
            {src ? (
              <a href={src} download={`purity-receipt-${result.score}.png`} className={`${btn.primarySm} w-full sm:w-auto`}>
                <Icon name="download" className="text-title-md" />
                Save Receipt
              </a>
            ) : null}
            {canShare ? (
              <Button variant="tonal" className="w-full sm:w-auto" onClick={share}>
                <Icon name="share" className="text-title-md" />
                Share Image
              </Button>
            ) : null}
          </div>
        </div>
      </div>
    </article>
  );
}

/* --------------------------------- Compare --------------------------------- */

export function CompareLinkCard({ config, result }: { config: QuizConfig; result: ScoreResult }) {
  const [name, setName] = useState("");
  const [copied, setCopied] = useState(false);
  const token = encodePayload({ q: config.id, n: name || "Me", s: result.score, c: result.categories.map((c) => c.pct) });
  const link = typeof window !== "undefined" ? `${window.location.origin}/compare/#p1=${token}` : `/compare/#p1=${token}`;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(link);
    } catch {
      /* clipboard blocked; the visible input still lets people copy manually */
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };
  const shareLink = async () => {
    try {
      if (navigator.share) {
        await navigator.share({ title: "Who is more pure?", text: `I scored ${result.score} on the ${config.name}. Beat that:`, url: link });
        return;
      }
    } catch {
      return;
    }
    copy();
  };

  return (
    <article className={card}>
      <div className="flex flex-col gap-1 mb-4">
        <span className={eyebrow}>Friend &amp; Partner Compare</span>
        <h2 className="font-headline text-headline-md text-light-on-surface">Who is more pure?</h2>
        <p className="font-body text-body-sm text-light-on-surface-variant max-w-prose">
          Send a private link. Your friend takes the test, then you both see a side-by-side card. The link holds your score and
          four category totals only. No answers, no account, nothing stored on a server.
        </p>
      </div>
      <div className="flex flex-col sm:flex-row gap-2.5">
        <label className="flex-1">
          <span className="sr-only">Your nickname</span>
          <input
            type="text"
            maxLength={24}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your nickname (optional)"
            className="w-full rounded-full border-light-outline-variant bg-light-surface-container-lowest px-4 py-2.5 font-body text-body-md focus:border-light-primary focus:ring-light-primary"
          />
        </label>
        <Button variant="primarySm" onClick={shareLink}>
          <Icon name="group" className="text-title-md" />
          Compare With a Friend
        </Button>
        <Button variant="secondary" onClick={copy} aria-live="polite">
          <Icon name="content_copy" className="text-title-md" />
          {copied ? "Copied!" : "Copy Link"}
        </Button>
      </div>
    </article>
  );
}

/* ----------------------------- Age percentile ------------------------------ */

function percentileFor(hist: number[], score: number) {
  const n = hist.reduce((a, b) => a + b, 0);
  if (!n) return null;
  let below = 0;
  for (let s = 0; s < score; s++) below += hist[s];
  return Math.round((below / n) * 100);
}

export function PercentileCard({ result, stats }: { result: ScoreResult; stats: StatsPayload | null }) {
  const [age, setAge] = useState<string>("");
  const [major, setMajor] = useState<string>("");
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">(() =>
    typeof window !== "undefined" && pollStore.done() ? "done" : "idle"
  );

  const views = useMemo(
    () => AGE_BRACKETS.map((a) => ({ ...a, v: cohortView(stats?.age[a.id], AGE_ESTIMATES[a.id]) })),
    [stats]
  );

  const chosen = age ? views.find((a) => a.id === age) : undefined;
  const chosenStat = chosen && stats?.age[chosen.id];
  const pctLive = chosen?.v.kind === "live" && chosenStat?.hist ? percentileFor(chosenStat.hist, result.score) : null;
  const pct = chosen ? (pctLive ?? estimatedPercentile(result.score, AGE_ESTIMATES[chosen.id])) : null;
  const pctIsEstimate = chosen != null && pctLive == null;

  // "Purity Age": the age bracket whose average (live or estimated) is closest to your score.
  const purity = useMemo(() => {
    let best: { label: string; diff: number; est: boolean } | null = null;
    for (const a of views) {
      const diff = Math.abs(a.v.mean - result.score);
      if (!best || diff < best.diff) best = { label: a.label, diff, est: a.v.kind === "estimate" };
    }
    return best;
  }, [views, result.score]);

  const submit = async () => {
    if (!age) return;
    setStatus("sending");
    try {
      const res = await fetch("/api/submit/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ quiz: "classic", score: result.score, age, major }),
      });
      if (!res.ok && res.status !== 202) throw new Error();
      pollStore.markDone();
      setStatus("done");
    } catch {
      setStatus("error");
    }
  };

  const selectCls =
    "w-full rounded-full border-light-outline-variant bg-light-surface-container-lowest px-4 py-2.5 font-body text-body-md focus:border-light-primary focus:ring-light-primary";

  return (
    <article className={card}>
      <div className="flex flex-col gap-1 mb-4">
        <span className={eyebrow}>Age Percentile &amp; Purity Age</span>
        <h2 className="font-headline text-headline-md text-light-on-surface">How do you compare with your age group?</h2>
      </div>

      {purity ? (
        <p className="font-body text-body-lg text-light-on-surface mb-2">
          Your <strong className="font-bold">Purity Age</strong>: your score sits closest to the average{" "}
          <strong className="font-bold text-light-primary">{purity.label}</strong> year old.
        </p>
      ) : null}
      {pct != null && chosen ? (
        <p className="font-body text-body-lg text-light-on-surface mb-2">
          More innocent than about <strong className="font-bold text-light-primary">{pct}%</strong> of {chosen.label} year
          olds{pctIsEstimate ? "" : " who shared their score here"}.
        </p>
      ) : (
        <p className="font-body text-body-md text-light-on-surface-variant mb-2 max-w-prose">
          Pick your age group below to see your percentile.
        </p>
      )}
      <p className="font-body text-body-sm text-light-on-surface-variant mb-4 max-w-prose">
        {pctIsEstimate || purity?.est
          ? `Estimates are modelled from the widely cited 61.46 average and how scores fall with age. They switch to live data once ${COHORT_MIN} people in a group add their score anonymously.`
          : "Based on anonymous scores shared on this site."}
      </p>

      <div className="grid sm:grid-cols-2 gap-2.5">
        <label className="flex flex-col gap-1">
          <span className="font-label text-label-md text-light-on-surface-variant">Age group</span>
          <select value={age} onChange={(e) => setAge(e.target.value)} className={selectCls}>
            <option value="">Choose…</option>
            {AGE_BRACKETS.map((a) => (
              <option key={a.id} value={a.id}>
                {a.label}
              </option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-1">
          <span className="font-label text-label-md text-light-on-surface-variant">College major (optional)</span>
          <select value={major} onChange={(e) => setMajor(e.target.value)} className={selectCls}>
            <option value="">Prefer not to say</option>
            {MAJORS.map((m) => (
              <option key={m.id} value={m.id}>
                {m.label}
              </option>
            ))}
          </select>
        </label>
      </div>
      <div className="mt-3 flex flex-col sm:flex-row sm:items-center gap-3">
        {status === "done" ? (
          <p className="inline-flex items-center gap-2 font-label text-label-lg text-light-secondary">
            <Icon name="check_circle" filled className="text-title-md" />
            Thanks, your anonymous score is counted.
          </p>
        ) : (
          <Button variant="tonal" disabled={!age || status === "sending"} onClick={submit}>
            <Icon name="insights" className="text-title-md" />
            {status === "sending" ? "Sending…" : "Add My Score Anonymously"}
          </Button>
        )}
        {status === "error" ? (
          <p className="font-body text-body-sm text-light-error">Could not send right now. Your result is unaffected.</p>
        ) : null}
      </div>
      <p className="mt-3 font-body text-body-sm text-light-on-surface-variant">
        Only your total score, age group, and major are sent. Never your answers. See the{" "}
        <Link href="/privacy/" className="underline hover:text-light-primary">
          privacy policy
        </Link>{" "}
        and the <Link href="/2027-college-purity-report/" className="underline hover:text-light-primary">2027 report</Link> this feeds.
      </p>
    </article>
  );
}

/* --------------------------------- Timeline -------------------------------- */

export function TimelineCard({ history, score }: { history: StoredResult[]; score: number }) {
  const url = typeof window !== "undefined" ? window.location.origin + window.location.pathname : "https://realricepuritytest.com/";
  const downloadIcs = () => {
    const blob = new Blob([icsFile(score, url)], { type: "text/calendar;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "purity-drop-reminder.ics";
    document.body.appendChild(a);
    a.click();
    setTimeout(() => {
      URL.revokeObjectURL(a.href);
      a.remove();
    }, 0);
  };
  const fmt = (iso: string) => new Date(iso).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });

  return (
    <article className={card}>
      <div className="flex flex-col gap-1 mb-4">
        <span className={eyebrow}>Your Purity Timeline</span>
        <h2 className="font-headline text-headline-md text-light-on-surface">Track your Purity Drop</h2>
        <p className="font-body text-body-sm text-light-on-surface-variant max-w-prose">
          Scores are saved only in this browser, with no login. Set a reminder and retake it in six months to see what changed.
        </p>
      </div>
      {history.length > 0 ? (
        <ol className="mb-4 divide-y divide-light-outline-variant rounded-lg border border-light-outline-variant overflow-hidden">
          {[...history].reverse().map((h, i, arr) => {
            const prev = arr[i + 1];
            const delta = prev ? h.score - prev.score : null;
            return (
              <li key={h.date} className="flex items-center justify-between gap-3 px-4 py-2.5 even:bg-light-surface-container-low/50">
                <span className="font-body text-body-md text-light-on-surface">{fmt(h.date)}</span>
                <span className="font-mono text-mono-md tabular-nums text-light-on-surface">
                  {h.score}
                  {delta != null && delta !== 0 ? (
                    <span className={delta < 0 ? "text-light-primary ml-2" : "text-light-secondary ml-2"}>
                      {delta > 0 ? `+${delta}` : delta}
                    </span>
                  ) : null}
                </span>
              </li>
            );
          })}
        </ol>
      ) : null}
      <div className="flex flex-col sm:flex-row gap-2.5">
        <a href={googleCalendarUrl(score, url)} target="_blank" rel="noopener noreferrer" className={btn.tonal}>
          <Icon name="calendar_month" className="text-title-md" />
          Google Calendar
        </a>
        <Button variant="secondary" onClick={downloadIcs}>
          <Icon name="calendar_month" className="text-title-md" />
          Apple / Outlook (.ics)
        </Button>
      </div>
    </article>
  );
}
