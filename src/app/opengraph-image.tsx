import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Arya Putra Manggala — Photographer & Videographer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#e5e3dd",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
        }}
      >
        <div
          style={{
            fontSize: 26,
            color: "#000",
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            fontWeight: 800,
          }}
        >
          Arya Putra Manggala
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            color: "#d54531",
            lineHeight: 0.85,
            fontSize: 220,
            fontWeight: 900,
            letterSpacing: "-0.03em",
          }}
        >
          <span>KARYANYA</span>
          <span>MANGGALA</span>
        </div>

        <div
          style={{
            fontSize: 22,
            color: "#000",
            textTransform: "uppercase",
            letterSpacing: "0.2em",
            fontWeight: 700,
          }}
        >
          Photographer &amp; Videographer · Jakarta
        </div>
      </div>
    ),
    size,
  );
}
