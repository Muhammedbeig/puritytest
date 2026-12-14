export const SITE = {
  name: "Real Rice Purity Test",
  shortName: "RealRicePurityTest",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://realricepuritytest.com").replace(/\/$/, ""),
  // Change this to an inbox you actually read before launch.
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hello@realricepuritytest.com",
  locale: "en_US",
  lastReviewed: "2026-12-14",
  tagline: "The classic 100-question purity checklist, scored privately in your browser.",
  disclaimer:
    "Real Rice Purity Test is an independent tribute to the student survey first printed in The Rice Thresher in 1924. It is not affiliated with, endorsed by, or operated by Rice University or The Rice Thresher.",
} as const;

export type SitemapGroup = "core" | "guides" | "colleges";

export interface PageEntry {
  path: string;
  title: string;
  description: string;
  navLabel: string;
  group: SitemapGroup;
  priority: number;
  changeFrequency: "daily" | "weekly" | "monthly" | "yearly";
}

/**
 * Single registry for every indexable URL. Titles follow the blueprint:
 * 45-60 characters, dashes instead of pipes, never the word "Official".
 */
export const PAGES: Record<string, PageEntry> = {
  home: {
    path: "/",
    title: "Rice Purity Test - 100 Questions & Instant Score",
    description:
      "Take the classic 100-question Rice Purity Test online. Fast, 100% private with no sign-up, instant score receipt, and a category breakdown.",
    navLabel: "Rice Purity Test",
    group: "core",
    priority: 1,
    changeFrequency: "weekly",
  },
  scoreMeaning: {
    path: "/score-meaning/",
    title: "Rice Purity Test Score Meaning - 0 to 100 Chart",
    description:
      "What does your Rice Purity score actually mean? See the full 0-100 tier chart, good vs. low scores, and how to read your result without overthinking it.",
    navLabel: "Score Meaning",
    group: "guides",
    priority: 0.9,
    changeFrequency: "monthly",
  },
  averageScore: {
    path: "/average-score/",
    title: "Average Rice Purity Score by Age & College Year",
    description:
      "Is your score normal? See the widely cited 61.46 benchmark, what it really measures, and live 2026-2027 averages by age bracket from anonymous opt-in data.",
    navLabel: "Average Score",
    group: "guides",
    priority: 0.9,
    changeFrequency: "weekly",
  },
  history: {
    path: "/history/",
    title: "History of the Rice Purity Test - 1924 to Today",
    description:
      "How a 10-question survey in a 1924 student newspaper became a 100-question rite of passage. The Rice Thresher, O-Week, the 1988 rewrite, and TikTok.",
    navLabel: "History",
    group: "guides",
    priority: 0.7,
    changeFrequency: "yearly",
  },
  parents: {
    path: "/parents-safety-guide/",
    title: "Is the Rice Purity Test Safe for Kids? Parents Guide",
    description:
      "A calm, practical guide for parents and teachers: what the Rice Purity Test asks, privacy facts, age suitability, and how to talk about it with teens.",
    navLabel: "Parents Guide",
    group: "guides",
    priority: 0.7,
    changeFrequency: "monthly",
  },
  compare: {
    path: "/compare/",
    title: "Compare Rice Purity Scores - Friend & Couple Tool",
    description:
      "Compare Rice Purity scores side by side with friends or your partner. Zero login, private link sharing that never reveals answers, plus Streamer Reveal Mode.",
    navLabel: "Compare",
    group: "core",
    priority: 0.8,
    changeFrequency: "monthly",
  },
  clean: {
    path: "/clean-rice-purity-test/",
    title: "Clean Rice Purity Test - Safe PG-13 Teen Edition",
    description:
      "Take a fun, school-safe Clean Rice Purity Test with 75 age-appropriate questions for teens and friends. 100% private with instant score cards.",
    navLabel: "Clean Test",
    group: "core",
    priority: 0.8,
    changeFrequency: "monthly",
  },
  couples: {
    path: "/couples-purity-test/",
    title: "Couples Purity Test - 50 Relationship Milestones",
    description:
      "Take the Couples Purity Test together: 50 sweet, funny relationship milestone questions, a shared score, and a private compare link for your partner.",
    navLabel: "Couples Test",
    group: "core",
    priority: 0.7,
    changeFrequency: "monthly",
  },
  report: {
    path: "/2027-college-purity-report/",
    title: "2027 College Purity Report - Scores by Age & Major",
    description:
      "Open, anonymous 2026-2027 Rice Purity score data: averages by age bracket and college major, full methodology, sample sizes, and free data for journalists.",
    navLabel: "2027 Report",
    group: "guides",
    priority: 0.8,
    changeFrequency: "weekly",
  },
  collegeHub: {
    path: "/college-purity-tests/",
    title: "College Purity Tests - Campus Editions Directory",
    description:
      "Every campus purity test in one place: Waterloo, Berkeley, UCLA, and UBC editions with real local traditions, plus how they differ from the classic test.",
    navLabel: "College Tests",
    group: "colleges",
    priority: 0.7,
    changeFrequency: "monthly",
  },
  gamer: {
    path: "/gamer-purity-test/",
    title: "Gamer Purity Test - 100 Questions for Real Gamers",
    description:
      "How much of a gamer are you really? 100 questions about rage quits, all-nighters, Discord, speedruns, and streaming. Instant score and shareable card.",
    navLabel: "Gamer Test",
    group: "colleges",
    priority: 0.6,
    changeFrequency: "monthly",
  },
  about: {
    path: "/about/",
    title: "About Real Rice Purity Test - Who Runs This Site",
    description:
      "Who builds Real Rice Purity Test, how scores are calculated, how we handle privacy and data, and our editorial standards for every guide on the site.",
    navLabel: "About",
    group: "core",
    priority: 0.4,
    changeFrequency: "yearly",
  },
  privacy: {
    path: "/privacy/",
    title: "Privacy Policy - Real Rice Purity Test",
    description:
      "Your answers never leave your browser. Read exactly what Real Rice Purity Test stores, what the optional anonymous poll collects, and how to delete it.",
    navLabel: "Privacy",
    group: "core",
    priority: 0.3,
    changeFrequency: "yearly",
  },
  terms: {
    path: "/terms/",
    title: "Terms of Use - Real Rice Purity Test",
    description:
      "Plain-language terms for using Real Rice Purity Test: entertainment only, age guidance, acceptable use of share links, and disclaimers.",
    navLabel: "Terms",
    group: "core",
    priority: 0.2,
    changeFrequency: "yearly",
  },
  contact: {
    path: "/contact/",
    title: "Contact Real Rice Purity Test - Press & Feedback",
    description:
      "Reach the Real Rice Purity Test team for press, data requests for the 2027 College Purity Report, corrections, creator collaborations, or feedback.",
    navLabel: "Contact",
    group: "core",
    priority: 0.3,
    changeFrequency: "yearly",
  },
};

export const absoluteUrl = (path: string) => `${SITE.url}${path}`;
