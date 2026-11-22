"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

interface Module {
  id: string;
  label: string;
  desc: string;
  color: string;
  angle: number; // degrees around the core
}

const MODULES: Module[] = [
  { id: "platform",  label: "Platform",  desc: "Windowing, input handling, OS abstraction layer.",            color: "#38bdf8", angle: 0   },
  { id: "graphics",  label: "Graphics",  desc: "2D and 3D rendering pipeline built on top of Core.",          color: "#7dd3fc", angle: 60  },
  { id: "physics",   label: "Physics",   desc: "Collision detection and movement simulation layer.",           color: "#a78bfa", angle: 120 },
  { id: "audio",     label: "Audio",     desc: "Audio system integrated directly with the ECS runtime.",       color: "#c4b5fd", angle: 180 },
  { id: "runtime",   label: "Runtime",   desc: "Scene management, update loop, and lifecycle coordination.",   color: "#22d3ee", angle: 240 },
  { id: "editor",    label: "Editor",    desc: "Built-in graphical editor — the UI layer over all modules.",   color: "#34d399", angle: 300 },
];

const RADIUS = 155; // px from core centre to module centre

function toXY(angleDeg: number, r: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return { x: Math.cos(rad) * r, y: Math.sin(rad) * r };
}

export function Architecture({ compact = false }: { compact?: boolean }) {
  const [active, setActive] = useState<string | null>(null);
  const activeModule = MODULES.find((m) => m.id === active) ?? null;

  return (
    <section
      id="architecture"
      className="relative overflow-hidden bg-surface-1 py-28 lg:py-40"
    >
      <div className="pointer-events-none absolute inset-0 bg-grid-lg opacity-60" />
      <div className="glow-line-h absolute top-0 inset-x-0" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
        {!compact && (
          <>
            <motion.p
              className="mb-8 text-[11px] font-semibold uppercase tracking-[0.25em] text-accent"
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              Architecture
            </motion.p>
            <motion.h2
              className="mb-14 text-[clamp(2.6rem,5.5vw,4.6rem)] font-black uppercase leading-[0.9] tracking-tight text-gradient-white"
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              viewport={{ once: true }}
            >
              Built in layers.
            </motion.h2>
          </>
        )}

        {/* Diagram + description side by side */}
        <div className="grid grid-cols-1 gap-12 items-center lg:grid-cols-[1fr_1fr]">

          {/* SVG / CSS hub diagram */}
          <motion.div
            className="flex justify-center"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.22,1,0.36,1] }}
            viewport={{ once: true, margin: "-40px" }}
          >
            <div
              className="relative"
              style={{ width: 400, height: 400 }}
              role="img"
              aria-label="Nova architecture diagram showing Core surrounded by Platform, Graphics, Physics, Audio, Runtime, and Editor modules"
            >
              <svg
                viewBox="-200 -200 400 400"
                width="400"
                height="400"
                className="absolute inset-0"
                aria-hidden="true"
              >
                {/* Orbit rings */}
                <circle cx="0" cy="0" r={RADIUS} stroke="rgba(56,189,248,0.07)" strokeWidth="1" fill="none" />
                <circle cx="0" cy="0" r={RADIUS * 0.6} stroke="rgba(56,189,248,0.05)" strokeWidth="1" fill="none" strokeDasharray="4 6" />

                {/* Connector lines */}
                {MODULES.map((m) => {
                  const p = toXY(m.angle, RADIUS - 24);
                  return (
                    <line
                      key={m.id}
                      x1="0" y1="0"
                      x2={p.x} y2={p.y}
                      stroke={active === m.id ? m.color : "rgba(56,189,248,0.10)"}
                      strokeWidth={active === m.id ? "1.5" : "1"}
                      strokeDasharray={active === m.id ? undefined : "3 5"}
                      style={{ transition: "stroke 0.3s, stroke-width 0.3s" }}
                    />
                  );
                })}
              </svg>

              {/* Core node */}
              <button
                onClick={() => setActive(null)}
                aria-label="Core module — ECS + Scripting + Math"
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10"
              >
                <div
                  className="flex flex-col items-center justify-center rounded-full border-2 transition-all duration-300 cursor-pointer"
                  style={{
                    width: 100, height: 100,
                    borderColor: active === null ? "#38bdf8" : "rgba(56,189,248,0.3)",
                    background: active === null
                      ? "radial-gradient(circle, rgba(56,189,248,0.18) 0%, rgba(9,9,15,0.9) 70%)"
                      : "radial-gradient(circle, rgba(56,189,248,0.07) 0%, rgba(9,9,15,0.9) 70%)",
                    boxShadow: active === null ? "0 0 24px rgba(56,189,248,0.3)" : "none",
                  }}
                >
                  <span className="text-xs font-black uppercase tracking-widest text-text-primary">CORE</span>
                  <span className="text-[9px] text-text-subtle uppercase tracking-wider mt-1">ECS</span>
                </div>
              </button>

              {/* Module nodes */}
              {MODULES.map((m) => {
                const { x, y } = toXY(m.angle, RADIUS);
                const isActive = active === m.id;
                return (
                  <button
                    key={m.id}
                    onClick={() => setActive(isActive ? null : m.id)}
                    aria-label={`${m.label} module`}
                    aria-pressed={isActive}
                    className="absolute z-10 -translate-x-1/2 -translate-y-1/2"
                    style={{ left: `calc(50% + ${x}px)`, top: `calc(50% + ${y}px)` }}
                  >
                    <div
                      className="flex items-center justify-center rounded-lg transition-all duration-300"
                      style={{
                        width: 68, height: 36,
                        background: isActive
                          ? `${m.color}22`
                          : "rgba(17,24,39,0.9)",
                        border: `1px solid ${isActive ? m.color : "rgba(56,189,248,0.15)"}`,
                        boxShadow: isActive ? `0 0 16px ${m.color}44` : "none",
                      }}
                    >
                      <span
                        className="text-[10px] font-semibold uppercase tracking-wider"
                        style={{ color: isActive ? m.color : "#8b9eb5" }}
                      >
                        {m.label}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </motion.div>

          {/* Info panel */}
          <div className="flex flex-col gap-6">
            <AnimatePresence mode="wait">
              {activeModule ? (
                <motion.div
                  key={activeModule.id}
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -16 }}
                  transition={{ duration: 0.25 }}
                  className="rounded-xl border p-8"
                  style={{ borderColor: activeModule.color + "44", background: activeModule.color + "08" }}
                >
                  <span
                    className="text-[10px] font-semibold uppercase tracking-[0.2em]"
                    style={{ color: activeModule.color }}
                  >
                    Module
                  </span>
                  <h3
                    className="mt-2 text-3xl font-black uppercase tracking-tight"
                    style={{ color: activeModule.color }}
                  >
                    {activeModule.label}
                  </h3>
                  <p className="mt-4 text-base leading-relaxed text-text-muted">
                    {activeModule.desc}
                  </p>
                  <p className="mt-3 text-sm text-text-subtle">
                    This layer sits above Core and can be developed or replaced
                    independently without modifying the ECS foundation.
                  </p>
                </motion.div>
              ) : (
                <motion.div
                  key="default"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="rounded-xl border border-border bg-surface-2 p-8"
                >
                  <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-accent">
                    Core
                  </span>
                  <h3 className="mt-2 text-3xl font-black uppercase tracking-tight text-text-primary">
                    ECS Foundation
                  </h3>
                  <p className="mt-4 text-base leading-relaxed text-text-muted">
                    The immutable heart of Nova. Core houses the Entity Component
                    System, Behaviour Scripting, and Math Utilities. All other
                    layers build on top without modifying it.
                  </p>
                  <p className="mt-6 text-sm text-text-subtle">
                    ← Tap a module node to explore
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Module list */}
            <div className="grid grid-cols-2 gap-2">
              {MODULES.map((m) => (
                <button
                  key={m.id}
                  onClick={() => setActive(active === m.id ? null : m.id)}
                  className="flex items-center gap-2 rounded-lg border border-border bg-surface-2 px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-text-muted transition-all duration-200 hover:border-accent/30 hover:text-text-primary"
                  style={{ borderColor: active === m.id ? m.color + "55" : undefined }}
                >
                  <span
                    className="h-1.5 w-1.5 shrink-0 rounded-full"
                    style={{ background: m.color }}
                  />
                  {m.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Layer independence callout */}
        <motion.div
          className="mt-16 rounded-xl border border-border bg-surface-2 p-8 lg:p-10 text-center"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true }}
        >
          <p className="text-sm uppercase tracking-[0.2em] text-accent mb-3">Design principle</p>
          <p className="text-xl font-semibold text-text-primary max-w-2xl mx-auto">
            Layers can be added or modified independently without touching Core.
          </p>
          <p className="mt-3 text-sm text-text-muted max-w-xl mx-auto">
            The Editor is a GUI layer that sits on top of all other layers and
            accesses them via stable interfaces — not by coupling into their internals.
          </p>
        </motion.div>
      </div>

      <div className="glow-line-h absolute bottom-0 inset-x-0" />
    </section>
  );
}
