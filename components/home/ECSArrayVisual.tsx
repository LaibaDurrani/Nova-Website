"use client";

import { useEffect, useState, useReducer } from "react";
import { useReducedMotion } from "motion/react";

/**
 * Hero visual: one dense array PER COMPONENT TYPE (sparse-set model).
 * Entities spawn one by one; each owns a different subset of components,
 * so each array grows independently and stays packed with no gaps.
 * Simplified view of how Nova stores components.
 */

const COMPONENTS = [
  { name: "Transform", color: "var(--nova-accent)" },
  { name: "Velocity",  color: "var(--nova-violet)" },
  { name: "Collider",  color: "var(--nova-success)" },
] as const;

type ComponentName = (typeof COMPONENTS)[number]["name"];

// Non-sequential IDs on purpose: entity IDs are sparse, dense arrays are not.
const ENTITIES: { id: number; has: ComponentName[] }[] = [
  { id: 3,  has: ["Transform", "Velocity"] },
  { id: 7,  has: ["Transform", "Collider"] },
  { id: 12, has: ["Transform", "Velocity", "Collider"] },
  { id: 15, has: ["Transform"] },
  { id: 21, has: ["Transform", "Velocity"] },
  { id: 26, has: ["Transform", "Velocity", "Collider"] },
  { id: 30, has: ["Transform", "Collider"] },
  { id: 34, has: ["Transform", "Velocity"] },
];

const CAPACITY = ENTITIES.length;

export function ECSArrayVisual() {
  const reduced = useReducedMotion();
  const [count, setCount] = useState(reduced ? CAPACITY : 0);
  const [tick, dispatch] = useReducer((s: number) => s + 1, 0);
  const spawned = reduced ? CAPACITY : count;

  useEffect(() => {
    if (reduced) return;
    if (count >= CAPACITY) {
      // pause then reset
      const t = setTimeout(() => { setCount(0); dispatch(); }, 2800);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setCount((c) => c + 1), 350);
    return () => clearTimeout(t);
  }, [count, tick, reduced]);

  const live = ENTITIES.slice(0, spawned);

  return (
    <div
      className="w-full select-none"
      role="img"
      aria-label="Illustration: each component type is stored in its own packed array. Entities with sparse IDs add components, and every array stays contiguous."
    >
      <div aria-hidden="true">
        <p className="mb-4 text-[11px] font-mono uppercase tracking-[0.2em] text-text-subtle">
          One dense array per component
        </p>

        <div className="flex flex-col gap-4">
          {COMPONENTS.map((comp) => {
            const owners = live.filter((e) => e.has.includes(comp.name));
            return (
              <div key={comp.name}>
                <div className="mb-1.5 flex items-baseline justify-between">
                  <span className="text-[11px] font-mono font-semibold" style={{ color: comp.color }}>
                    {comp.name}[]
                  </span>
                  <span className="text-[10px] font-mono text-text-subtle">
                    size {owners.length}
                  </span>
                </div>
                <div className="grid grid-cols-8 gap-1.5">
                  {Array.from({ length: CAPACITY }, (_, i) => {
                    const owner = owners[i];
                    return (
                      <div
                        key={i}
                        className="flex h-9 flex-col items-center justify-center rounded-sm border transition-all"
                        style={{
                          borderColor: owner ? `color-mix(in srgb, ${comp.color} 45%, transparent)` : "var(--nova-border-subtle)",
                          background: owner ? `color-mix(in srgb, ${comp.color} 10%, transparent)` : "var(--nova-border-subtle)",
                          transitionDuration: reduced ? "0ms" : "180ms",
                        }}
                      >
                        {owner && (
                          <span className="text-[10px] font-mono leading-none" style={{ color: comp.color }}>
                            e{owner.id}
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-4 flex items-center gap-2">
          <div className="h-px flex-1 bg-accent/10" />
          <span className="text-[10px] font-mono uppercase tracking-widest text-text-subtle">
            sparse IDs · packed data
          </span>
          <div className="h-px flex-1 bg-accent/10" />
        </div>

        <p className="mt-3 text-center text-[11px] text-text-subtle">
          Simplified view of how Nova stores components.
        </p>
      </div>
    </div>
  );
}
