import { ImageResponse } from "next/og";
import { content } from "@/data/content";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const accents = [
  { top: 44, left: 78, size: 18, color: "#3B82F6" },
  { top: 112, left: 1060, size: 12, color: "#F59E0B" },
  { top: 520, left: 1090, size: 22, color: "#10B981" },
  { top: 554, left: 112, size: 12, color: "#F59E0B" },
  { top: 60, left: 900, size: 8, color: "#3B82F6" },
  { top: 545, left: 646, size: 10, color: "#10B981" },
];

export default async function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 28,
          backgroundColor: "#0B0D10",
          backgroundImage: "radial-gradient(circle at 50% 0%, #16243D 0%, #0B0D10 68%)",
          fontFamily: "sans-serif",
          border: "1px solid #29313D",
        }}
      >
        {accents.map((accent, index) => (
          <div
            key={index}
            style={{
              display: "flex",
              position: "absolute",
              top: accent.top,
              left: accent.left,
              width: accent.size,
              height: accent.size,
              borderRadius: "50%",
              backgroundColor: accent.color,
              opacity: 0.8,
              boxShadow: `0 0 28px ${accent.color}`,
            }}
          />
        ))}

        <svg width="74" height="74" viewBox="0 0 32 32" aria-hidden="true">
          <path d="M16 0 20 12 32 16 20 20 16 32 12 20 0 16 12 12Z" fill="#F59E0B" />
        </svg>
        <div
          style={{
            display: "flex",
            fontSize: 68,
            fontWeight: 700,
            color: "#F4F7FB",
            textAlign: "center",
            padding: "0 72px",
          }}
        >
          {`Happy Birthday, ${content.partnerName}`}
        </div>
        <div style={{ display: "flex", fontSize: 28, fontWeight: 500, color: "#B5C0D0" }}>
          A little digital gift, made just for you
        </div>
        <div style={{ display: "flex", gap: 12 }}>
          <span style={{ display: "flex", width: 48, height: 3, background: "#3B82F6" }} />
          <span style={{ display: "flex", width: 48, height: 3, background: "#F59E0B" }} />
          <span style={{ display: "flex", width: 48, height: 3, background: "#10B981" }} />
        </div>
      </div>
    ),
    { ...size }
  );
}
