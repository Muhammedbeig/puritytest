"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { decodePayload, encodePayload, parseHash, sanitizeName, type SharePayload } from "@/lib/share";
import { getLatest, pendingCompare } from "@/lib/storage";
import { burstConfetti } from "@/lib/confetti";
import { quizInfo, QUIZ_INDEX } from "@/data/quiz-index";
import { Icon } from "../Icon";
import { RadarChart } from "../quiz/RadarChart";
import { Button, btn, card, eyebrow } from "../quiz/ui";

type Side = { name: string; score: number; cats: number[] };

function verdict(a: Side, b: Side) {
  if (a.score === b.score) return { title: "Dead heat", text: `${a.name} and ${b.name} are exactly as pure as each other. Suspicious.` };
  const [pure, wild] = a.score > b.score ? [a, b] : [b, a];
  const gap = pure.score - wild.score;
  const flavor =
    gap >= 30 ? "It is not even close." : gap >= 15 ? "A clear win." : gap >= 5 ? "Close, but there is a winner." : "Practically a tie.";
  return { title: `${wild.name} is less pure`, text: `${pure.name} wins the innocence crown by ${gap} point${gap === 1 ? "" : "s"}. ${flavor}` };
}

export function CompareTool() {
  const [loaded, setLoaded] = useState(false);
  const [quiz, setQuiz] = useState("classic");
  const [friend, setFriend] = useState<SharePayload | null>(null);
  const [friendToken, setFriendToken] = useState<string | null>(null);
  const [me, setMe] = useState<Side | null>(null);
  const [myName, setMyName] = useState("");
  const [manual, setManual] = useState({ a: "", as: "", b: "", bs: "" });
  const [manualDuel, setManualDuel] = useState<{ a: Side; b: Side } | null>(null);
  const [reveal, setReveal] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(true);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const read = () => {
      const params = parseHash(window.location.hash);
      const p1 = params.get("p1");
      const p2 = decodePayload(params.get("p2"));
      const f = decodePayload(p1);
      const q = f?.q && QUIZ_INDEX[f.q] ? f.q : "classic";
      setQuiz(q);
      setFriend(f);
      setFriendToken(f ? p1 : null);
      if (p2) {
        setMe({ name: p2.n, score: p2.s, cats: p2.c });
      } else {
        const latest = getLatest(q);
        setMe(latest ? { name: "You", score: latest.score, cats: latest.cats } : null);
      }
      setLoaded(true);
    };
    const frame = requestAnimationFrame(read);
    window.addEventListener("hashchange", read);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", read);
    };
  }, []);

  const duel =
    manualDuel ??
    (friend && me ? { a: { name: friend.n, score: friend.s, cats: friend.c }, b: { ...me, name: myName || me.name } } : null);

  const info = quizInfo(quiz);

  const startReveal = () => {
    setRevealed(false);
    setReveal(3);
    let n = 3;
    const t = setInterval(() => {
      n -= 1;
      if (n <= 0) {
        clearInterval(t);
        setReveal(null);
        setRevealed(true);
        burstConfetti();
      } else setReveal(n);
    }, 1000);
  };

  const replyLink = () => {
    if (!friend || !me || !friendToken) return "";
    const mine = encodePayload({ q: quiz, n: myName || "Me", s: me.score, c: me.cats });
    return `${window.location.origin}/compare/#p1=${mine}&p2=${friendToken}`;
  };

  const copy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      /* ignore */
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const goTakeTest = () => {
    if (friendToken) pendingCompare.set(friendToken);
  };

  const startManual = () => {
    const as = Math.max(0, Math.min(100, Math.round(Number(manual.as))));
    const bs = Math.max(0, Math.min(100, Math.round(Number(manual.bs))));
    if (!Number.isFinite(as) || !Number.isFinite(bs) || manual.as === "" || manual.bs === "") return;
    setManualDuel({ a: { name: sanitizeName(manual.a) || "Player 1", score: as, cats: [] }, b: { name: sanitizeName(manual.b) || "Player 2", score: bs, cats: [] } });
    startReveal();
    requestAnimationFrame(() => window.scrollTo({ top: 0, behavior: "smooth" }));
  };

  const inputCls =
    "w-full rounded-full border-light-outline-variant bg-light-surface-container-lowest px-4 py-2.5 font-body text-body-md focus:border-light-primary focus:ring-light-primary";

  if (!loaded) {
    return <div className={`${card} min-h-[320px] grid place-items-center font-mono text-mono-md text-light-on-surface-variant`}>Loading compare tool…</div>;
  }

  return (
    <div className="flex flex-col gap-gutter-md sm:gap-gutter-lg">
      {/* Dual card */}
      {duel ? (
        <article className="rounded-xl border border-light-outline-variant bg-light-surface-container-low p-5 sm:p-8">
          <header className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <div>
              <span className={eyebrow}>{info.name} · Head to Head</span>
              <h2 className="font-headline text-headline-md sm:text-headline-lg text-light-on-surface">Who Is More Pure?</h2>
            </div>
            <Button variant="secondary" onClick={startReveal}>
              <Icon name="timer" className="text-title-md" />
              Reveal Mode
            </Button>
          </header>
          <div className="grid grid-cols-2 gap-3 sm:gap-5">
            {[duel.a, duel.b].map((s, i) => (
              <div key={i} className="rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-4 sm:p-5 text-center">
                <p className="font-label text-label-md uppercase tracking-wider text-light-on-surface-variant truncate">{s.name}</p>
                <p className={`font-display text-display-lg-mobile sm:text-display-lg tabular-nums ${i === 0 ? "text-light-tertiary" : "text-light-primary"}`}>
                  {revealed ? s.score : "??"}
                </p>
              </div>
            ))}
          </div>
          {revealed ? (
            <div className="mt-5 flex flex-col gap-1">
              <p className="font-title text-title-lg text-light-on-surface">{verdict(duel.a, duel.b).title}</p>
              <p className="font-body text-body-md text-light-on-surface-variant">{verdict(duel.a, duel.b).text}</p>
            </div>
          ) : null}
          {revealed && duel.a.cats.length === 4 && duel.b.cats.length === 4 ? (
            <div className="mt-5 grid sm:grid-cols-[1fr_260px] gap-4 items-center">
              <div className="flex flex-col gap-2">
                <p className="font-body text-body-sm text-light-on-surface-variant">Category totals (share of each category checked):</p>
                <div className="table-wrap rounded-lg border border-light-outline-variant overflow-hidden">
                  <table className="w-full text-body-sm">
                    <thead>
                      <tr className="bg-light-surface-container-lowest">
                        <th className="text-left px-3 py-2 font-label">Category</th>
                        <th className="text-right px-3 py-2 font-label text-light-tertiary">{duel.a.name}</th>
                        <th className="text-right px-3 py-2 font-label text-light-primary">{duel.b.name}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {info.axes.map((ax, i) => (
                        <tr key={ax} className="border-t border-light-outline-variant">
                          <td className="px-3 py-2">{ax}</td>
                          <td className="px-3 py-2 text-right font-mono">{duel.a.cats[i]}%</td>
                          <td className="px-3 py-2 text-right font-mono">{duel.b.cats[i]}%</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
              <RadarChart axes={info.axes} values={duel.b.cats} compareValues={duel.a.cats} />
            </div>
          ) : null}
          {!manualDuel && friend && me ? (
            <div className="mt-6 flex flex-col sm:flex-row gap-2.5 sm:items-end">
              <label className="flex-1 flex flex-col gap-1">
                <span className="font-label text-label-md text-light-on-surface-variant">Your nickname on the card</span>
                <input className={inputCls} maxLength={24} value={myName} onChange={(e) => setMyName(e.target.value)} placeholder="You" />
              </label>
              <Button variant="primarySm" onClick={() => copy(replyLink())}>
                <Icon name="share" className="text-title-md" />
                {copied ? "Copied!" : "Send Result Back"}
              </Button>
            </div>
          ) : null}
        </article>
      ) : null}

      {/* Friend sent a link but this visitor has no score yet */}
      {friend && !me ? (
        <article className={card}>
          <span className={eyebrow}>You have been challenged</span>
          <h2 className="font-headline text-headline-md text-light-on-surface mt-1">{friend.n} wants to know who is more pure</h2>
          <p className="font-body text-body-md text-light-on-surface-variant mt-2 max-w-prose">
            {friend.n} took the {info.name}. Their score is hidden until you finish yours. Take the test, then come back here to
            unlock the side-by-side card. Your answers stay on your device.
          </p>
          <div className="mt-4 flex flex-col sm:flex-row gap-2.5">
            <Link href={info.path} onClick={goTakeTest} className={btn.primary}>
              Take the {info.name}
              <Icon name="arrow_forward" className="text-title-md" />
            </Link>
          </div>
        </article>
      ) : null}

      {/* No friend link: create one */}
      {!friend ? (
        <article className={card}>
          <span className={eyebrow}>Start a comparison</span>
          <h2 className="font-headline text-headline-md text-light-on-surface mt-1">Challenge a friend or partner</h2>
          {getLatestSafe() ? (
            <CreateLink />
          ) : (
            <>
              <p className="font-body text-body-md text-light-on-surface-variant mt-2 max-w-prose">
                Take any test first. On the results screen, tap <strong>Compare With a Friend</strong> to get a private link. When
                your friend opens it and finishes the test, you both get a side-by-side card.
              </p>
              <div className="mt-4 flex flex-wrap gap-2.5">
                <Link href="/" className={btn.primarySm}>
                  Take the Rice Purity Test
                </Link>
                <Link href="/couples-purity-test/" className={btn.tonal}>
                  Couples Test
                </Link>
                <Link href="/clean-rice-purity-test/" className={btn.secondary}>
                  Clean Test
                </Link>
              </div>
            </>
          )}
        </article>
      ) : null}

      {/* Streamer duel */}
      <article className={card}>
        <span className={eyebrow}>Streamer &amp; Creator Mode</span>
        <h2 className="font-headline text-headline-md text-light-on-surface mt-1">Film a safe score reveal</h2>
        <p className="font-body text-body-md text-light-on-surface-variant mt-2 max-w-prose">
          Have guests take the test off camera, then enter their names and scores here. Reveal Mode shows a clean dark screen, a
          3-second countdown, and confetti. No question text ever appears on screen.
        </p>
        <div className="mt-4 grid sm:grid-cols-2 gap-2.5">
          <input className={inputCls} placeholder="Player 1 name" maxLength={24} value={manual.a} onChange={(e) => setManual({ ...manual, a: e.target.value })} />
          <input className={inputCls} placeholder="Player 1 score (0-100)" inputMode="numeric" value={manual.as} onChange={(e) => setManual({ ...manual, as: e.target.value.replace(/\D/g, "").slice(0, 3) })} />
          <input className={inputCls} placeholder="Player 2 name" maxLength={24} value={manual.b} onChange={(e) => setManual({ ...manual, b: e.target.value })} />
          <input className={inputCls} placeholder="Player 2 score (0-100)" inputMode="numeric" value={manual.bs} onChange={(e) => setManual({ ...manual, bs: e.target.value.replace(/\D/g, "").slice(0, 3) })} />
        </div>
        <Button variant="primarySm" className="mt-3" onClick={startManual} disabled={manual.as === "" || manual.bs === ""}>
          <Icon name="timer" className="text-title-md" />
          Start Reveal
        </Button>
      </article>

      {reveal != null ? (
        <div className="fixed inset-0 z-60 grid place-items-center bg-light-inverse-surface text-light-inverse-on-surface" role="alert" aria-live="assertive">
          <div className="text-center">
            <p className="font-label text-label-lg uppercase tracking-wider opacity-80">Revealing scores in</p>
            <p className="font-display text-[120px] leading-none mt-2 tabular-nums">{reveal}</p>
          </div>
        </div>
      ) : null}
    </div>
  );
}

function getLatestSafe() {
  if (typeof window === "undefined") return null;
  for (const id of Object.keys(QUIZ_INDEX)) {
    const l = getLatest(id);
    if (l) return { id, ...l };
  }
  return null;
}

function CreateLink() {
  const latest = getLatestSafe();
  const [name, setName] = useState("");
  const [copied, setCopied] = useState(false);
  if (!latest) return null;
  const info = quizInfo(latest.id);
  const link = `${window.location.origin}/compare/#p1=${encodePayload({ q: latest.id, n: name || "Me", s: latest.score, c: latest.cats })}`;
  const share = async () => {
    try {
      if (navigator.share) {
        await navigator.share({ title: "Who is more pure?", text: `I scored ${latest.score} on the ${info.name}. Your turn:`, url: link });
        return;
      }
    } catch {
      return;
    }
    try {
      await navigator.clipboard.writeText(link);
    } catch {
      /* ignore */
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };
  return (
    <div className="mt-2">
      <p className="font-body text-body-md text-light-on-surface-variant max-w-prose">
        Your latest {info.name} score in this browser is <strong className="text-light-primary">{latest.score}</strong>. Add a
        nickname and send the link. It carries only your total and four category numbers.
      </p>
      <div className="mt-3 flex flex-col sm:flex-row gap-2.5">
        <input
          className="flex-1 rounded-full border-light-outline-variant bg-light-surface-container-lowest px-4 py-2.5 font-body text-body-md focus:border-light-primary focus:ring-light-primary"
          maxLength={24}
          placeholder="Your nickname (optional)"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <Button variant="primarySm" onClick={share}>
          <Icon name="group" className="text-title-md" />
          {copied ? "Link Copied!" : "Send Challenge Link"}
        </Button>
      </div>
    </div>
  );
}
