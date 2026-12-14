/** Tiny, failure-tolerant wrappers around localStorage. Nothing here leaves the device. */

export interface StoredResult {
  quiz: string;
  score: number;
  cats: number[];
  date: string; // ISO
}

const PREFIX = "rpt:v1:";

function safeGet(key: string): string | null {
  try {
    return window.localStorage.getItem(PREFIX + key);
  } catch {
    return null;
  }
}

function safeSet(key: string, value: string) {
  try {
    window.localStorage.setItem(PREFIX + key, value);
  } catch {
    /* storage full or blocked (private mode, in-app browsers) */
  }
}

function safeRemove(key: string) {
  try {
    window.localStorage.removeItem(PREFIX + key);
  } catch {
    /* ignore */
  }
}

export const progressStore = {
  get: (quiz: string) => safeGet(`progress:${quiz}`),
  set: (quiz: string, mask: string) => safeSet(`progress:${quiz}`, mask),
  clear: (quiz: string) => safeRemove(`progress:${quiz}`),
};

export function getHistory(quiz: string): StoredResult[] {
  try {
    const raw = JSON.parse(safeGet(`history:${quiz}`) || "[]");
    return Array.isArray(raw) ? raw.filter((r) => typeof r?.score === "number").slice(-12) : [];
  } catch {
    return [];
  }
}

export function addHistory(result: StoredResult): StoredResult[] {
  const list = getHistory(result.quiz);
  const last = list[list.length - 1];
  // Avoid duplicate entries when someone presses Calculate repeatedly on the same day.
  const sameDay = last && last.date.slice(0, 10) === result.date.slice(0, 10);
  const next = sameDay ? [...list.slice(0, -1), result] : [...list, result];
  safeSet(`history:${result.quiz}`, JSON.stringify(next.slice(-12)));
  safeSet(`latest:${result.quiz}`, JSON.stringify(result));
  return next.slice(-12);
}

export function getLatest(quiz: string): StoredResult | null {
  try {
    const raw = JSON.parse(safeGet(`latest:${quiz}`) || "null");
    return raw && typeof raw.score === "number" ? raw : null;
  } catch {
    return null;
  }
}

export function clearAllLocalData() {
  try {
    Object.keys(window.localStorage)
      .filter((k) => k.startsWith(PREFIX))
      .forEach((k) => window.localStorage.removeItem(k));
    window.sessionStorage.removeItem(PREFIX + "pendingCompare");
  } catch {
    /* ignore */
  }
}

export const pendingCompare = {
  get: () => {
    try {
      return window.sessionStorage.getItem(PREFIX + "pendingCompare");
    } catch {
      return null;
    }
  },
  set: (token: string) => {
    try {
      window.sessionStorage.setItem(PREFIX + "pendingCompare", token);
    } catch {
      /* ignore */
    }
  },
};

export const pollStore = {
  done: () => safeGet("poll-done") === "1",
  markDone: () => safeSet("poll-done", "1"),
};
