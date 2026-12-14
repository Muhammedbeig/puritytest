/**
 * Stateless compare links. A payload carries only a nickname, the total score and
 * category percentages. Individual answers are never encoded.
 */
export interface SharePayload {
  v: 1;
  /** Quiz id, e.g. "classic". */
  q: string;
  /** Nickname, max 24 chars. */
  n: string;
  /** Normalized score 0-100. */
  s: number;
  /** Category "experience" percentages 0-100, in quiz category order. */
  c: number[];
}

const clamp = (x: unknown, lo: number, hi: number) => {
  const n = Math.round(Number(x));
  return Number.isFinite(n) ? Math.min(hi, Math.max(lo, n)) : lo;
};

export function sanitizeName(name: unknown): string {
  return String(name ?? "")
    .replace(/[\u0000-\u001f<>]/g, "")
    .trim()
    .slice(0, 24);
}

function toBase64Url(str: string): string {
  const bytes = new TextEncoder().encode(str);
  let bin = "";
  bytes.forEach((b) => (bin += String.fromCharCode(b)));
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromBase64Url(b64: string): string {
  const norm = b64.replace(/-/g, "+").replace(/_/g, "/");
  const pad = norm.length % 4 ? "=".repeat(4 - (norm.length % 4)) : "";
  const bin = atob(norm + pad);
  const bytes = Uint8Array.from(bin, (ch) => ch.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

export function encodePayload(p: Omit<SharePayload, "v">): string {
  const clean: SharePayload = {
    v: 1,
    q: String(p.q).slice(0, 32),
    n: sanitizeName(p.n) || "Friend",
    s: clamp(p.s, 0, 100),
    c: (p.c || []).slice(0, 8).map((x) => clamp(x, 0, 100)),
  };
  return toBase64Url(JSON.stringify(clean));
}

export function decodePayload(token: string | null | undefined): SharePayload | null {
  if (!token || token.length > 400) return null;
  try {
    const raw = JSON.parse(fromBase64Url(token));
    if (!raw || raw.v !== 1) return null;
    return {
      v: 1,
      q: typeof raw.q === "string" ? raw.q.slice(0, 32) : "classic",
      n: sanitizeName(raw.n) || "Friend",
      s: clamp(raw.s, 0, 100),
      c: Array.isArray(raw.c) ? raw.c.slice(0, 8).map((x: unknown) => clamp(x, 0, 100)) : [],
    };
  } catch {
    return null;
  }
}

export function parseHash(hash: string): URLSearchParams {
  return new URLSearchParams(hash.replace(/^#/, ""));
}
