import { ImageResponse } from "next/og";

// Social preview card used when a link to any page is shared.
export const alt = "Nova — a lightweight ECS game engine with a built-in editor, written in C++";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const ACCENT = "#38bdf8";
// Same 3×3 cell pattern as the logo (public/logo.svg).
const CELL_OPACITY = [1, 0.75, 0.5, 0.75, 1, 0.5, 0.5, 0.75, 1];

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "80px 88px",
          background: "radial-gradient(ellipse 70% 60% at 85% 0%, rgba(56,189,248,0.18), transparent 70%), #09090f",
          color: "#f1f5f9",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
          <div style={{ display: "flex", flexWrap: "wrap", width: 96, gap: 6 }}>
            {CELL_OPACITY.map((o, i) => (
              <div key={i} style={{ width: 28, height: 28, borderRadius: 5, background: ACCENT, opacity: o }} />
            ))}
          </div>
          <div style={{ fontSize: 76, fontWeight: 900, letterSpacing: 14 }}>NOVA</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: 60, fontWeight: 700, lineHeight: 1.15, maxWidth: 940 }}>
            The lightweight ECS game engine, in C++ from top to bottom.
          </div>
          <div style={{ fontSize: 30, color: "#8b9eb5" }}>
            Sparse-set ECS · Built-in editor · Gameplay in C++
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24, color: "#8b9eb5" }}>
          <div style={{ display: "flex", color: ACCENT }}>Open source · Windows</div>
          <div style={{ display: "flex" }}>A final year project at NUST SEECS</div>
        </div>
      </div>
    ),
    { ...size },
  );
}
