import { ImageResponse } from "next/og";

export const runtime = "edge";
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
          background: "#ff6f59",
          borderRadius: 8,
        }}
      >
        <svg width="25" height="25" viewBox="0 0 32 32" aria-hidden="true">
          <path d="M5 14h22v15H5z" fill="#fff7ea" stroke="#26324a" strokeWidth="2" />
          <path d="M3 10h26v6H3z" fill="#ffe2a0" stroke="#26324a" strokeWidth="2" />
          <path d="M14 10h4v19h-4z" fill="#ff6f59" stroke="#26324a" strokeWidth="1.5" />
          <path d="M16 10C7 11 7 3 12 4c3 .5 4 4 4 6Zm0 0c9 1 9-7 4-6-3 .5-4 4-4 6Z" fill="#2fbfb0" stroke="#26324a" strokeWidth="1.6" strokeLinejoin="round" />
        </svg>
      </div>
    ),
    { ...size }
  );
}
