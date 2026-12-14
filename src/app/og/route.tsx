import { ImageResponse } from "next/og";
import type { NextRequest } from "next/server";

export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl;
  const title = (searchParams.get("title") || "Rice Purity Test").slice(0, 80);
  const sub = (searchParams.get("sub") || "realricepuritytest.com").slice(0, 110);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#FFF8EF",
          padding: "64px 72px",
          fontFamily: "Georgia, serif",
          color: "#221B00",
          borderBottom: "18px solid #AE2B00",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 26, letterSpacing: 3, color: "#5A413A" }}>
          <div style={{ width: 22, height: 22, borderRadius: 999, background: "#AE2B00" }} />
          REAL RICE PURITY TEST
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: title.length > 34 ? 72 : 92, lineHeight: 1.05 }}>{title}</div>
          <div style={{ fontSize: 34, color: "#5A413A" }}>{sub}</div>
        </div>
        <div style={{ display: "flex", gap: 14 }}>
          {[82, 64, 46, 28].map((w, i) => (
            <div key={i} style={{ display: "flex", height: 18, width: w * 4, borderRadius: 999, background: i === 0 ? "#AE2B00" : "#F7E29C" }} />
          ))}
        </div>
      </div>
    ),
    { width: 1200, height: 630, headers: { "Cache-Control": "public, max-age=86400, s-maxage=604800, immutable" } }
  );
}
