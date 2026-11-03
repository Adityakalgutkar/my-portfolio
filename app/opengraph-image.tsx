import { ImageResponse } from "next/og";

export const alt = "Aditya Kalgutkar — Freelance Web Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#eef0f2",
          color: "#0f1520",
          padding: "72px 80px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 44, fontWeight: 800 }}>
          AK<span style={{ color: "#1f4fff" }}>.</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 96, fontWeight: 800, letterSpacing: -4, lineHeight: 1 }}>
            Engineered underneath.
          </div>
          <div style={{ fontSize: 96, fontWeight: 800, letterSpacing: -4, lineHeight: 1, color: "#566070" }}>
            Considered on top.
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 30, color: "#566070" }}>
          Aditya Kalgutkar, freelance web developer — Shopify, WordPress, React & Next.js
        </div>
      </div>
    ),
    size,
  );
}
