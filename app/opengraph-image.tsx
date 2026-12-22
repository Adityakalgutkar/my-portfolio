import { ImageResponse } from "next/og";

export const alt = "Aditya Kalgutkar — Frontend & Website Developer";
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
          background: "#fbfaf7",
          color: "#171716",
          padding: "80px 88px",
          fontFamily: "serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 30, fontFamily: "sans-serif", fontWeight: 600 }}>
          Aditya Kalgutkar
        </div>
        <div style={{ display: "flex", fontSize: 76, lineHeight: 1.1, letterSpacing: -1.5, maxWidth: 960 }}>
          Websites that look professional, work properly and are easy to run.
        </div>
        <div style={{ display: "flex", fontSize: 28, fontFamily: "sans-serif", color: "#6c6a64" }}>
          Frontend & website developer · adityakalgutkar.com
        </div>
      </div>
    ),
    size,
  );
}
