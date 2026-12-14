import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { AGE_BRACKETS, MAJORS, type CohortStat, type StatsPayload } from "@/data/poll";

/**
 * Anonymous aggregate storage on any Upstash-compatible Redis REST endpoint
 * (Upstash, Vercel KV/Marketplace Redis). Only histogram counters are stored:
 * one counter per (cohort, score). No answers, IPs, or identifiers are kept.
 */
const URL_ = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL || "";
const TOKEN = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN || "";
const NS = "rpt:v1";

export const storageConfigured = () => Boolean(URL_ && TOKEN);

export async function redisPipeline(commands: (string | number)[][]): Promise<unknown[] | null> {
  if (!storageConfigured()) return null;
  const res = await fetch(`${URL_.replace(/\/$/, "")}/pipeline`, {
    method: "POST",
    headers: { Authorization: `Bearer ${TOKEN}`, "Content-Type": "application/json" },
    body: JSON.stringify(commands),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Redis error ${res.status}`);
  const json = (await res.json()) as { result?: unknown; error?: string }[];
  return json.map((r) => r.result ?? null);
}

export const keys = {
  all: `${NS}:hist:all`,
  age: (id: string) => `${NS}:hist:age:${id}`,
  major: (id: string) => `${NS}:hist:major:${id}`,
  rate: (hash: string) => `${NS}:rl:${hash}`,
};

function toStat(raw: unknown, includeHist: boolean): CohortStat {
  const hist = new Array(101).fill(0);
  if (Array.isArray(raw)) {
    for (let i = 0; i + 1 < raw.length; i += 2) {
      const score = Number(raw[i]);
      const count = Number(raw[i + 1]);
      if (Number.isInteger(score) && score >= 0 && score <= 100 && count > 0) hist[score] += count;
    }
  }
  const n = hist.reduce((a, b) => a + b, 0);
  if (!n) return { n: 0, mean: null, median: null, ...(includeHist ? { hist } : {}) };
  const mean = hist.reduce((acc, c, s) => acc + c * s, 0) / n;
  let cum = 0;
  let median = 0;
  for (let s = 0; s <= 100; s++) {
    cum += hist[s];
    if (cum >= n / 2) {
      median = s;
      break;
    }
  }
  return { n, mean: Math.round(mean * 100) / 100, median, ...(includeHist ? { hist } : {}) };
}

export async function getStats(): Promise<StatsPayload> {
  "use cache";
  cacheLife("hours");
  cacheTag("purity-stats");

  const empty: StatsPayload = {
    configured: storageConfigured(),
    all: { n: 0, mean: null, median: null },
    age: {},
    major: {},
  };
  if (!storageConfigured()) return empty;

  try {
    const cmds: string[][] = [
      ["HGETALL", keys.all],
      ...AGE_BRACKETS.map((a) => ["HGETALL", keys.age(a.id)]),
      ...MAJORS.map((m) => ["HGETALL", keys.major(m.id)]),
    ];
    const results = (await redisPipeline(cmds)) ?? [];
    const out: StatsPayload = { configured: true, all: toStat(results[0], false), age: {}, major: {} };
    AGE_BRACKETS.forEach((a, i) => (out.age[a.id] = toStat(results[1 + i], true)));
    MAJORS.forEach((m, i) => (out.major[m.id] = toStat(results[1 + AGE_BRACKETS.length + i], false)));
    return out;
  } catch {
    return empty;
  }
}
