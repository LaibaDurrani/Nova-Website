"use client";

import { useEffect, useState, useReducer } from "react";
import { useReducedMotion } from "motion/react";

// 16-slot contiguous array; cells fill in sequence to show ECS dense storage
const TOTAL = 16;
const COLORS = [
  "rgba(56,189,248,0.75)",   // accent blue
  "rgba(167,139,250,0.75)",  // violet
  "rgba(34,211,238,0.75)",   // cyan
  "rgba(52,211,153,0.75)",   // green
];
const LABELS = ["Transform", "Mesh", "Velocity", "Collider"];

interface Cell { filled: boolean; colorIdx: number; label: string }

function buildCells(count: number): Cell[] {
  return Array.from({ length: TOTAL }, (_, i) => ({
    filled: i < count,
    colorIdx: i % COLORS.length,
    label: LABELS[i % LABELS.length],
  }));
}

export function ECSArrayVisual() {
  const reduced = useReducedMotion();
  const [count, setCount] = useState(reduced ? TOTAL : 0);
  const [tick, dispatch] = useReducer((s: number) => s + 1, 0);

  useEffect(() => {
    if (reduced) return;
    if (count >= TOTAL) {
      // pause then reset
      const t = setTimeout(() => { setCount(0); dispatch(); }, 2800);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setCount((c) => c + 1), 120);
    return () => clearTimeout(t);
  }, [count, tick, reduced]);

  const cells = buildCells(count);

  return (
    <div
      className="select-none"
      aria-hidden="true"
      role="img"
      aria-label="Animated ECS dense array filling with component data"
    >
      {/* Label */}
      <p className="mb-3 text-[10px] font-mono uppercase tracking-[0.2em] text-text-subtle">
        Dense component array
      </p>

      {/* Grid of memory cells */}
      <div className="grid grid-cols-8 gap-1.5">
        {cells.map((cell, i) => (
          <div
            key={i}
            className="relative flex h-10 w-full flex-col items-center justify-center rounded-sm border transition-all"
            style={{
              borderColor: cell.filled
                ? COLORS[cell.colorIdx].replace("0.75", "0.5")
                : "rgba(56,189,248,0.07)",
              background: cell.filled
                ? COLORS[cell.colorIdx].replace("0.75", "0.12")
                : "rgba(255,255,255,0.02)",
              transitionDuration: reduced ? "0ms" : "180ms",
            }}
          >
            {cell.filled && (
              <span
                className="text-[7px] font-mono leading-none text-center px-0.5"
                style={{ color: COLORS[cell.colorIdx] }}
              >
                {cell.label.slice(0, 3).toUpperCase()}
              </span>
            )}
            <span className="text-[8px] text-text-dim mt-0.5">[{i}]</span>
          </div>
        ))}
      </div>

      {/* Page boundary line */}
      <div className="mt-2 flex items-center gap-2">
        <div className="h-px flex-1 bg-accent/10" />
        <span className="text-[9px] font-mono text-text-dim uppercase tracking-widest">
          contiguous in memory
        </span>
        <div className="h-px flex-1 bg-accent/10" />
      </div>

      {/* Floating ECS pills */}
      <div className="mt-4 flex flex-wrap gap-1.5 justify-center">
        {["Entity ID", "Dense Index", "Component Data", "Swap-and-Pop"].map((t) => (
          <span
            key={t}
            className="rounded-full border border-accent/15 bg-accent/5 px-2.5 py-1 text-[9px] font-mono tracking-wider text-accent/60"
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}
