export interface QuizCategory {
  id: string;
  /** Full label used in the breakdown modal. */
  label: string;
  /** Short PG-13 label used on the receipt and radar. */
  short: string;
  /** 1-based question numbers that belong to this category. */
  items: number[];
  /** Archetype shown when this category dominates the user's checked items. */
  archetype: string;
}

export interface QuizTier {
  /** Minimum normalized score (0-100) for this tier. */
  min: number;
  label: string;
  desc: string;
}

export interface QuizConfig {
  id: string;
  /** e.g. "Rice Purity Test" */
  name: string;
  questions: string[];
  categories: QuizCategory[];
  tiers: QuizTier[];
  /** Label when nothing (or almost nothing) is checked. */
  cleanArchetype: string;
  /** Label when every category is heavily checked. */
  maxArchetype: string;
  /** Text printed on the receipt's fake search bar. */
  brandStamp: string;
  features: {
    receipt: boolean;
    percentile: boolean;
    compare: boolean;
    poll: boolean;
    streamer: boolean;
    timeline: boolean;
  };
  /** Short noun for the action bar, e.g. "item". */
  itemNoun?: string;
}

export interface ScoreResult {
  checked: number;
  total: number;
  /** Normalized 0-100 score. */
  score: number;
  tier: QuizTier;
  categories: { id: string; label: string; short: string; checked: number; total: number; pct: number }[];
  archetype: string;
}
