import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const alt = `${site.name}, ${site.role}. ${site.headline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  const nodes = [
    { x: 880, y: 150, c: "#2a3858" },
    { x: 1040, y: 150, c: "#2a3858" },
    { x: 960, y: 270, c: "#9a8cff" },
    { x: 880, y: 390, c: "#4d8dff" },
    { x: 1040, y: 390, c: "#4d8dff" },
    { x: 960, y: 500, c: "#3dd6a3" },
  ];
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        background:
          "linear-gradient(135deg, #060a13 0%, #0a1020 60%, #0e1a36 100%)",
        color: "#e9eef8",
        padding: 72,
        position: "relative",
        fontFamily: "sans-serif",
      }}
    >
      <svg
        width="1200"
        height="630"
        style={{ position: "absolute", left: 0, top: 0 }}
      >
        <path
          d="M880 150 C880 210, 960 210, 960 270"
          stroke="#2a3f6b"
          strokeWidth="3"
          fill="none"
        />
        <path
          d="M1040 150 C1040 210, 960 210, 960 270"
          stroke="#2a3f6b"
          strokeWidth="3"
          fill="none"
        />
        <path
          d="M960 270 C960 330, 880 330, 880 390"
          stroke="#4d8dff"
          strokeWidth="3"
          fill="none"
        />
        <path
          d="M960 270 C960 330, 1040 330, 1040 390"
          stroke="#4d8dff"
          strokeWidth="3"
          fill="none"
        />
        <path
          d="M880 390 C880 445, 960 445, 960 500"
          stroke="#2a3f6b"
          strokeWidth="3"
          fill="none"
        />
        <path
          d="M1040 390 C1040 445, 960 445, 960 500"
          stroke="#2a3f6b"
          strokeWidth="3"
          fill="none"
        />
        {nodes.map((n, i) => (
          <circle
            key={i}
            cx={n.x}
            cy={n.y}
            r={i === 2 ? 26 : 16}
            fill="#0e1628"
            stroke={n.c}
            strokeWidth="3"
          />
        ))}
      </svg>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: 720,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <svg width="56" height="56" viewBox="0 0 32 32">
            <g
              fill="none"
              stroke="#4d8dff"
              strokeWidth="2.4"
              strokeLinecap="round"
            >
              <path d="M16 6v20M7 6h18M10 16h12M7 26h18" />
            </g>
            <circle cx="16" cy="16" r="2.6" fill="#4d8dff" />
          </svg>
          <div style={{ fontSize: 34, fontWeight: 600 }}>{site.name}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 72,
              fontWeight: 700,
              lineHeight: 1.02,
              letterSpacing: -2,
            }}
          >
            Engineering Intelligent Solutions for Business.
          </div>
          <div style={{ marginTop: 28, fontSize: 28, color: "#a9c8ff" }}>
            {site.role}
          </div>
        </div>
      </div>
    </div>,
    size,
  );
}
