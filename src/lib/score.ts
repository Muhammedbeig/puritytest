import type { QuizConfig, QuizTier, ScoreResult } from "./quiz-types";

export function normalizeScore(checked: number, total: number): number {
  if (total <= 0) return 100;
  return Math.round(((total - checked) / total) * 100);
}

export function tierFor(score: number, tiers: QuizTier[]): QuizTier {
  const sorted = [...tiers].sort((a, b) => b.min - a.min);
  return sorted.find((t) => score >= t.min) ?? sorted[sorted.length - 1];
}

export function computeResult(config: QuizConfig, checkedNums: Set<number>): ScoreResult {
  const total = config.questions.length;
  const checked = checkedNums.size;
  const score = normalizeScore(checked, total);
  const categories = config.categories.map((c) => {
    const count = c.items.reduce((acc, n) => acc + (checkedNums.has(n) ? 1 : 0), 0);
    return {
      id: c.id,
      label: c.label,
      short: c.short,
      checked: count,
      total: c.items.length,
      pct: c.items.length ? Math.round((count / c.items.length) * 100) : 0,
    };
  });
  return {
    checked,
    total,
    score,
    tier: tierFor(score, config.tiers),
    categories,
    archetype: archetypeFor(config, categories.map((c) => c.pct)),
  };
}

export function archetypeFor(config: QuizConfig, pcts: number[]): string {
  const max = Math.max(0, ...pcts);
  if (max < 10) return config.cleanArchetype;
  const avg = pcts.reduce((a, b) => a + b, 0) / (pcts.length || 1);
  if (avg >= 70) return config.maxArchetype;
  const idx = pcts.indexOf(max);
  return config.categories[idx]?.archetype ?? config.cleanArchetype;
}

/** Encodes a list of checked question numbers into a compact bitmask string for localStorage. */
export function encodeChecked(nums: Iterable<number>, total: number): string {
  const bits = new Array(total).fill("0");
  for (const n of nums) if (n >= 1 && n <= total) bits[n - 1] = "1";
  return bits.join("");
}

export function decodeChecked(mask: string | null | undefined): Set<number> {
  const set = new Set<number>();
  if (!mask) return set;
  for (let i = 0; i < mask.length; i++) if (mask[i] === "1") set.add(i + 1);
  return set;
}
