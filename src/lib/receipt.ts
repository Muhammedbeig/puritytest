/**
 * Draws a 9:16 "thermal receipt" score card on a canvas and returns a PNG data URL.
 * Runs entirely in the browser. Uses the page's loaded web fonts.
 */
export type ReceiptSkin = "classic" | "yearEnd";

export interface ReceiptData {
  testName: string;
  score: number;
  checked: number;
  total: number;
  tier: string;
  archetype: string;
  categories: { short: string; checked: number; total: number }[];
  brandStamp: string;
  skin: ReceiptSkin;
}

const W = 1080;
const H = 1920;

function fontVar(name: string, fallback: string) {
  if (typeof window === "undefined") return fallback;
  const v = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  return v ? `${v}, ${fallback}` : fallback;
}

export async function renderReceipt(d: ReceiptData): Promise<string> {
  try {
    await document.fonts?.ready;
  } catch {
    /* ignore */
  }
  const mono = fontVar("--font-red-hat-mono", "ui-monospace, monospace");
  const display = fontVar("--font-vidaloka", "Georgia, serif");

  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas not supported");

  const yearEnd = d.skin === "yearEnd";
  const bg = yearEnd ? "#221B00" : "#FFF3D3";
  const paper = yearEnd ? "#FFF8EF" : "#FFFFFF";
  const ink = "#221B00";
  const muted = "#5A413A";
  const primary = "#AE2B00";

  // Backdrop
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);
  if (yearEnd) {
    // Sparse gold confetti dots for the year-end skin.
    const rng = mulberry32(d.score * 97 + d.checked);
    for (let i = 0; i < 90; i++) {
      ctx.fillStyle = ["#F7E29C", "#F15A30", "#FFB5A1", "#6ED2FF"][i % 4];
      ctx.globalAlpha = 0.55;
      ctx.beginPath();
      ctx.arc(rng() * W, rng() * H, 3 + rng() * 6, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  // Paper with zig-zag torn edges
  const px = 110;
  const pw = W - px * 2;
  const top = 150;
  const bottom = H - 150;
  ctx.save();
  ctx.shadowColor = "rgba(34,27,0,0.18)";
  ctx.shadowBlur = 40;
  ctx.shadowOffsetY = 12;
  ctx.fillStyle = paper;
  ctx.beginPath();
  const tooth = 24;
  ctx.moveTo(px, top);
  for (let x = px; x < px + pw; x += tooth) {
    ctx.lineTo(x + tooth / 2, top - 14);
    ctx.lineTo(Math.min(x + tooth, px + pw), top);
  }
  ctx.lineTo(px + pw, bottom);
  for (let x = px + pw; x > px; x -= tooth) {
    ctx.lineTo(x - tooth / 2, bottom + 14);
    ctx.lineTo(Math.max(x - tooth, px), bottom);
  }
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  const cx = W / 2;
  const left = px + 70;
  const right = px + pw - 70;
  let y = top + 110;

  ctx.textAlign = "center";
  ctx.fillStyle = ink;
  ctx.font = `600 30px ${mono}`;
  ctx.fillText(yearEnd ? "*** 2026 YEAR-END RECEIPT ***" : "*** PURITY RECEIPT ***", cx, y);
  y += 90;
  ctx.font = `400 76px ${display}`;
  ctx.fillText(d.testName, cx, y);
  y += 56;
  ctx.font = `500 28px ${mono}`;
  ctx.fillStyle = muted;
  const now = new Date();
  const dateStr = now.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "2-digit" });
  const receiptNo = String(Math.floor(now.getTime() / 1000) % 1000000).padStart(6, "0");
  ctx.fillText(`${dateStr}   ·   NO. ${receiptNo}`, cx, y);

  y += 50;
  dashed(ctx, left, right, y, muted);
  y += 70;

  // Line items
  ctx.font = `600 34px ${mono}`;
  ctx.fillStyle = ink;
  ctx.textAlign = "left";
  ctx.fillText("ITEM", left, y);
  ctx.textAlign = "right";
  ctx.fillText("QTY", right, y);
  y += 26;
  dashed(ctx, left, right, y, "#E2BFB6");
  y += 64;
  ctx.font = `500 36px ${mono}`;
  for (const c of d.categories) {
    ctx.textAlign = "left";
    ctx.fillStyle = ink;
    ctx.fillText(c.short.toUpperCase(), left, y);
    ctx.textAlign = "right";
    ctx.fillText(`${c.checked}/${c.total}`, right, y);
    y += 62;
  }
  y += 4;
  dashed(ctx, left, right, y, muted);
  y += 64;
  ctx.textAlign = "left";
  ctx.font = `500 34px ${mono}`;
  ctx.fillStyle = muted;
  ctx.fillText("ITEMS CHECKED", left, y);
  ctx.textAlign = "right";
  ctx.fillText(`${d.checked}/${d.total}`, right, y);
  y += 56;
  ctx.textAlign = "left";
  ctx.fillText("ARCHETYPE", left, y);
  ctx.textAlign = "right";
  ctx.fillText(d.archetype.toUpperCase().slice(0, 22), right, y);

  y += 50;
  dashed(ctx, left, right, y, muted);

  // Total
  y += 90;
  ctx.textAlign = "left";
  ctx.fillStyle = ink;
  ctx.font = `600 40px ${mono}`;
  ctx.fillText("TOTAL PURITY", left, y);
  y += 200;
  ctx.textAlign = "center";
  ctx.fillStyle = primary;
  ctx.font = `400 230px ${display}`;
  ctx.fillText(String(d.score), cx, y);
  y += 70;
  ctx.fillStyle = ink;
  ctx.font = `600 40px ${mono}`;
  ctx.fillText(`"${d.tier.toUpperCase()}"`, cx, y);

  // Barcode
  y += 70;
  const rng = mulberry32(d.score * 31 + d.checked * 7 + 11);
  let bx = left + 40;
  ctx.fillStyle = ink;
  while (bx < right - 40) {
    const w = 2 + Math.floor(rng() * 7);
    ctx.fillRect(bx, y, w, 110);
    bx += w + 3 + Math.floor(rng() * 6);
  }
  y += 160;
  ctx.font = `500 28px ${mono}`;
  ctx.fillStyle = muted;
  ctx.fillText("THANK YOU FOR YOUR HONESTY", cx, y);

  // Fake search bar (brand search stamp)
  y += 80;
  const barW = pw - 120;
  const barH = 96;
  const barX = cx - barW / 2;
  roundRect(ctx, barX, y, barW, barH, barH / 2);
  ctx.fillStyle = "#FFFFFF";
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = "#8E7069";
  ctx.stroke();
  // magnifier
  ctx.beginPath();
  ctx.lineWidth = 6;
  ctx.strokeStyle = "#5A413A";
  ctx.arc(barX + 60, y + barH / 2 - 4, 16, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(barX + 72, y + barH / 2 + 8);
  ctx.lineTo(barX + 86, y + barH / 2 + 22);
  ctx.stroke();
  ctx.textAlign = "left";
  ctx.fillStyle = ink;
  ctx.font = `500 38px ${mono}`;
  ctx.fillText(d.brandStamp, barX + 110, y + barH / 2 + 13);

  // Footer outside paper
  ctx.textAlign = "center";
  ctx.font = `600 30px ${mono}`;
  ctx.fillStyle = yearEnd ? "#F7E29C" : "#5A413A";
  ctx.fillText("realricepuritytest.com", cx, H - 70);

  return canvas.toDataURL("image/png");
}

function dashed(ctx: CanvasRenderingContext2D, x1: number, x2: number, y: number, color: string) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = 3;
  ctx.setLineDash([12, 10]);
  ctx.beginPath();
  ctx.moveTo(x1, y);
  ctx.lineTo(x2, y);
  ctx.stroke();
  ctx.restore();
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function dataUrlToFile(dataUrl: string, filename: string): File | null {
  try {
    const [meta, b64] = dataUrl.split(",");
    const mime = /data:(.*?);/.exec(meta)?.[1] || "image/png";
    const bin = atob(b64);
    const arr = Uint8Array.from(bin, (c) => c.charCodeAt(0));
    return new File([arr], filename, { type: mime });
  } catch {
    return null;
  }
}
