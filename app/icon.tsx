import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 22,
          background: "#0B0D10",
          color: "#F59E0B",
          border: "2px solid #3B82F6",
          borderRadius: 9,
        }}
      >
        <svg width="22" height="22" viewBox="0 0 32 32" aria-hidden="true">
          <path d="M16 0 20 12 32 16 20 20 16 32 12 20 0 16 12 12Z" fill="#F59E0B" />
        </svg>
      </div>
    ),
    { ...size }
  );
}
