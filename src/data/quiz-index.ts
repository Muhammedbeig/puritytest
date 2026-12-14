/** Lightweight, client-safe index of quizzes (no question text) for the compare tool. */
export const QUIZ_INDEX: Record<string, { name: string; path: string; axes: string[] }> = {
  classic: { name: "Rice Purity Test", path: "/", axes: ["Romance", "Digital", "Party & Rules", "Wild"] },
  clean: { name: "Clean Rice Purity Test", path: "/clean-rice-purity-test/", axes: ["Crushes", "Online", "Mischief", "Adventure"] },
  couples: { name: "Couples Purity Test", path: "/couples-purity-test/", axes: ["Early", "Real Life", "Adventure", "Milestones"] },
  gamer: { name: "Gamer Purity Test", path: "/gamer-purity-test/", axes: ["Grind", "Online", "Setup", "Culture"] },
  waterloo: { name: "Waterloo Purity Test", path: "/college/waterloo-purity-test/", axes: ["Co-op", "Residence", "Geese & Food", "Traditions"] },
  berkeley: { name: "Berkeley Purity Test", path: "/college/berkeley-purity-test/", axes: ["Academics", "Campus Life", "Bay Area", "Traditions"] },
  ucla: { name: "UCLA Purity Test", path: "/college/ucla-purity-test/", axes: ["Academics", "The Hill", "Westwood", "Traditions"] },
  ubc: { name: "UBC Purity Test", path: "/college/ubc-purity-test/", axes: ["Academics", "Residence", "Vancouver", "Traditions"] },
};

export const quizInfo = (id: string) => QUIZ_INDEX[id] ?? QUIZ_INDEX.classic;
