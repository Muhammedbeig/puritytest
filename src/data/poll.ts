/** Options for the optional, anonymous age/major poll shown after scoring. */
export const AGE_BRACKETS = [
  { id: "u18", label: "Under 18", ageForLabel: 17 },
  { id: "18-19", label: "18-19", ageForLabel: 19 },
  { id: "20-21", label: "20-21", ageForLabel: 21 },
  { id: "22-24", label: "22-24", ageForLabel: 23 },
  { id: "25-29", label: "25-29", ageForLabel: 27 },
  { id: "30p", label: "30+", ageForLabel: 32 },
] as const;

export const MAJORS = [
  { id: "nursing", label: "Nursing" },
  { id: "business", label: "Business & Finance" },
  { id: "cs", label: "Computer Science" },
  { id: "engineering", label: "Engineering" },
  { id: "psychology", label: "Psychology" },
  { id: "biology", label: "Biology & Pre-Med" },
  { id: "art", label: "Art & Design" },
  { id: "communications", label: "Communications & Media" },
  { id: "polisci", label: "Political Science & Pre-Law" },
  { id: "education", label: "Education" },
  { id: "other", label: "Other major" },
  { id: "none", label: "Not in college" },
] as const;

export type AgeId = (typeof AGE_BRACKETS)[number]["id"];
export type MajorId = (typeof MAJORS)[number]["id"];

/** Minimum responses before a cohort is shown publicly. */
export const COHORT_MIN = 200;

/** The widely cited historical benchmark, attributed to The Rice Thresher's online test data. */
export const THRESHER_BENCHMARK = {
  mean: 61.46,
  label: "Widely cited average",
  note: "Figure attributed to The Rice Thresher's dataset of roughly 125,000 online scores collected before 2018. Not independently verified by us.",
};

export interface CohortStat {
  n: number;
  mean: number | null;
  median: number | null;
  /** Counts per score 0..100. Only included for age cohorts. */
  hist?: number[];
}

export interface StatsPayload {
  configured: boolean;
  all: CohortStat;
  age: Record<string, CohortStat>;
  major: Record<string, CohortStat>;
}
