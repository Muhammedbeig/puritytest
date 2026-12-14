import { COHORT_MIN, type CohortStat } from "./poll";

/**
 * Editorial estimates shown until a live cohort reaches COHORT_MIN responses.
 *
 * Basis: the widely cited 61.46 average (an audience that is mostly college age) anchors the 20-21 bracket and the
 * all-ages figure. Scores can only fall over time on an "have you ever" checklist, so younger brackets sit above the
 * anchor and older brackets below it, with the steepest drop across the first years of college. Spreads (sd) reflect
 * how wide self-reported quiz scores usually run. These are modelled figures, not survey results, and the UI always
 * labels them as estimates.
 */
export interface Estimate {
  mean: number;
  median: number;
  sd: number;
}

export const AGE_ESTIMATES: Record<string, Estimate> = {
  u18: { mean: 79, median: 83, sd: 16 },
  "18-19": { mean: 68, median: 71, sd: 19 },
  "20-21": { mean: 61, median: 63, sd: 20 },
  "22-24": { mean: 54, median: 55, sd: 21 },
  "25-29": { mean: 47, median: 47, sd: 21 },
  "30p": { mean: 41, median: 40, sd: 21 },
};

export const ALL_ESTIMATE: Estimate = { mean: 61, median: 63, sd: 21 };

/** College-age (18-24) estimates by major. Deliberately clustered near the anchor: majors differ far less than ages. */
export const MAJOR_ESTIMATES: Record<string, Estimate> = {
  engineering: { mean: 66, median: 69, sd: 19 },
  cs: { mean: 67, median: 70, sd: 19 },
  biology: { mean: 64, median: 66, sd: 19 },
  education: { mean: 63, median: 65, sd: 19 },
  polisci: { mean: 60, median: 62, sd: 20 },
  psychology: { mean: 59, median: 60, sd: 20 },
  nursing: { mean: 58, median: 59, sd: 20 },
  business: { mean: 57, median: 58, sd: 20 },
  communications: { mean: 56, median: 57, sd: 20 },
  art: { mean: 55, median: 56, sd: 21 },
};

export const ESTIMATE_NOTE =
  "Rows showing Estimate are modelled from the widely cited 61.46 average and the way scores fall with age. Each one is replaced by live data automatically once that group reaches " +
  COHORT_MIN +
  " anonymous responses.";

export interface CohortView {
  kind: "live" | "estimate";
  mean: number;
  median: number;
  n: number;
}

/** Live numbers when the cohort is large enough, otherwise the labelled estimate. */
export function cohortView(live: CohortStat | undefined, est: Estimate): CohortView {
  if (live && live.n >= COHORT_MIN && live.mean != null && live.median != null) {
    return { kind: "live", mean: live.mean, median: live.median, n: live.n };
  }
  return { kind: "estimate", mean: est.mean, median: est.median, n: live?.n ?? 0 };
}

/** Error function approximation (Abramowitz and Stegun 7.1.26). */
function erf(x: number) {
  const s = Math.sign(x);
  const a = Math.abs(x);
  const t = 1 / (1 + 0.3275911 * a);
  const y = 1 - ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-a * a);
  return s * y;
}
const cdf = (x: number, m: number, sd: number) => 0.5 * (1 + erf((x - m) / (sd * Math.SQRT2)));

/** Share of a modelled cohort scoring below `score`, using a normal curve truncated to 0..100. */
export function estimatedPercentile(score: number, est: Estimate) {
  const lo = cdf(-0.5, est.mean, est.sd);
  const hi = cdf(100.5, est.mean, est.sd);
  const p = (cdf(score - 0.5, est.mean, est.sd) - lo) / (hi - lo);
  return Math.max(1, Math.min(99, Math.round(p * 100)));
}
