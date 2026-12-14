import { NextResponse, type NextRequest } from "next/server";
import { AGE_BRACKETS, MAJORS } from "@/data/poll";
import { keys, redisPipeline, storageConfigured } from "@/lib/stats";

const AGE_IDS = new Set<string>(AGE_BRACKETS.map((a) => a.id));
const MAJOR_IDS = new Set<string>(MAJORS.map((m) => m.id));

async function sha256(input: string) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(input));
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("")
    .slice(0, 32);
}

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  const score = Number(body.score);
  const age = String(body.age ?? "");
  const major = String(body.major ?? "");
  const quiz = String(body.quiz ?? "");

  if (quiz !== "classic" || !Number.isInteger(score) || score < 0 || score > 100 || !AGE_IDS.has(age)) {
    return NextResponse.json({ ok: false, error: "invalid_input" }, { status: 400 });
  }
  if (major && !MAJOR_IDS.has(major)) {
    return NextResponse.json({ ok: false, error: "invalid_major" }, { status: 400 });
  }

  if (!storageConfigured()) {
    // Poll storage is optional. Accept gracefully so the UI stays friendly.
    return NextResponse.json({ ok: true, stored: false }, { status: 202 });
  }

  // Coarse abuse guard: one submission per network per 6 hours. The IP is salted,
  // hashed, and only kept as a short-lived key; it is never stored with the score.
  const ip = (req.headers.get("x-forwarded-for") || "").split(",")[0].trim() || req.headers.get("x-real-ip") || "unknown";
  const day = new Date().toISOString().slice(0, 10);
  const hash = await sha256(`${process.env.RATE_LIMIT_SALT || "rpt"}:${ip}:${day}`);

  try {
    const [setResult] = (await redisPipeline([["SET", keys.rate(hash), "1", "NX", "EX", 21600]])) ?? [];
    if (setResult !== "OK") {
      return NextResponse.json({ ok: true, stored: false, reason: "rate_limited" }, { status: 200 });
    }
    const cmds: (string | number)[][] = [
      ["HINCRBY", keys.all, String(score), 1],
      ["HINCRBY", keys.age(age), String(score), 1],
    ];
    if (major) cmds.push(["HINCRBY", keys.major(major), String(score), 1]);
    await redisPipeline(cmds);
    // Aggregates refresh on the "hours" cache lifetime; no per-write revalidation.
    return NextResponse.json({ ok: true, stored: true });
  } catch {
    return NextResponse.json({ ok: false, error: "storage_unavailable" }, { status: 503 });
  }
}
