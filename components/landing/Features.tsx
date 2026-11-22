"use client";

import { motion } from "motion/react";

/* ── Feature 01 visual: ECS block diagram ── */
function ECSIllustration() {
  const entities = ["E0", "E1", "E2", "E3"];
  const components = [
    { label: "Transform", color: "rgba(56,189,248,0.8)",  cells: [1,1,0,1] },
    { label: "Mesh",      color: "rgba(167,139,250,0.8)", cells: [1,0,1,1] },
    { label: "Velocity",  color: "rgba(34,211,238,0.8)",  cells: [1,1,1,0] },
  ];

  return (
    <div className="font-mono text-[11px] select-none">
      {/* Header row */}
      <div className="flex items-center gap-px mb-1">
        <div className="w-28 shrink-0" />
        {entities.map((e) => (
          <div key={e} className="w-14 text-center text-text-subtle uppercase tracking-wider">{e}</div>
        ))}
      </div>
      {/* Component rows */}
      {components.map((c) => (
        <div key={c.label} className="flex items-center gap-px mb-1">
          <div className="w-28 shrink-0 text-right pr-3 text-text-muted">{c.label}</div>
          {c.cells.map((on, i) => (
            <div
              key={i}
              className="w-14 h-7 rounded-sm flex items-center justify-center transition-all duration-300"
              style={{
                background: on ? `${c.color.replace("0.8", "0.12")}` : "rgba(255,255,255,0.02)",
                border: `1px solid ${on ? c.color.replace("0.8", "0.35") : "rgba(255,255,255,0.04)"}`,
              }}
            >
              {on ? <span style={{ color: c.color }}>✓</span> : null}
            </div>
          ))}
        </div>
      ))}
      {/* System arrow */}
      <div className="mt-4 flex items-center gap-2 text-text-subtle">
        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-accent/40 to-transparent" />
        <span className="text-[10px] uppercase tracking-widest text-accent">System iterates arrays</span>
        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-accent/40 to-transparent" />
      </div>
    </div>
  );
}

/* ── Feature 02 visual: Sparse-set memory blocks ── */
function SparseSetIllustration() {
  const sparse = [null, 0, null, 1, null, 2, null, null, 3, null];
  const dense  = ["Transform[0]", "Transform[1]", "Transform[2]", "Transform[3]"];
  const cols   = ["rgba(56,189,248,0.7)", "rgba(56,189,248,0.7)", "rgba(56,189,248,0.7)", "rgba(56,189,248,0.7)"];

  return (
    <div className="font-mono text-[10px] select-none space-y-5">
      {/* Sparse array */}
      <div>
        <p className="text-text-subtle uppercase tracking-wider mb-2">Sparse (entity → index)</p>
        <div className="flex gap-1 flex-wrap">
          {sparse.map((v, i) => (
            <div
              key={i}
              className="w-9 h-9 rounded-sm flex flex-col items-center justify-center border"
              style={{
                background: v !== null ? "rgba(56,189,248,0.08)" : "rgba(255,255,255,0.02)",
                borderColor: v !== null ? "rgba(56,189,248,0.3)" : "rgba(255,255,255,0.05)",
              }}
            >
              <span className="text-text-subtle text-[8px]">{i}</span>
              <span style={{ color: v !== null ? "#38bdf8" : "#2d3f54", fontSize: "10px" }}>
                {v !== null ? v : "—"}
              </span>
            </div>
          ))}
        </div>
      </div>
      {/* Dense array */}
      <div>
        <p className="text-text-subtle uppercase tracking-wider mb-2">Dense (contiguous data)</p>
        <div className="flex gap-1">
          {dense.map((label, i) => (
            <div
              key={i}
              className="flex-1 h-10 rounded-sm flex items-center justify-center text-[9px] border"
              style={{
                background: "rgba(56,189,248,0.1)",
                borderColor: cols[i].replace("0.7","0.4"),
                color: cols[i],
              }}
            >
              {label}
            </div>
          ))}
        </div>
        <div className="mt-1.5 flex gap-1">
          {dense.map((_, i) => (
            <div key={i} className="flex-1 text-center text-text-subtle text-[8px]">[{i}]</div>
          ))}
        </div>
        <p className="mt-3 text-[10px] text-accent/60 uppercase tracking-widest text-center">
          ← contiguous in memory →
        </p>
      </div>
    </div>
  );
}

/* ── Feature 03 visual: Editor mockup ── */
function EditorMockup() {
  const lines = [
    { indent: 0, text: "struct Transform {",        color: "#a78bfa" },
    { indent: 1, text: "Vec3 position;",             color: "#94a3b8" },
    { indent: 1, text: "Quat rotation;",             color: "#94a3b8" },
    { indent: 1, text: "Vec3 scale;",                color: "#94a3b8" },
    { indent: 0, text: "};",                         color: "#a78bfa" },
    { indent: 0, text: "",                           color: "" },
    { indent: 0, text: "void MovementSystem(",       color: "#38bdf8" },
    { indent: 1, text: "Registry& reg) {",           color: "#38bdf8" },
    { indent: 1, text: "for (auto& t : reg",         color: "#f1f5f9" },
    { indent: 2, text: ".view<Transform>()) {",      color: "#f1f5f9" },
    { indent: 2, text: "t.position += dt;",          color: "#22d3ee" },
    { indent: 1, text: "}",                          color: "#f1f5f9" },
    { indent: 0, text: "}",                          color: "#38bdf8" },
  ];

  return (
    <div className="rounded-lg border border-border overflow-hidden text-[11px] font-mono">
      {/* Title bar */}
      <div className="flex items-center gap-2 px-4 py-2.5 bg-surface-2 border-b border-border">
        <span className="h-2.5 w-2.5 rounded-full bg-red-500/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-yellow-500/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-green-500/70" />
        <span className="ml-3 text-text-subtle">movement_system.cpp</span>
      </div>
      {/* Code */}
      <div className="bg-surface-0 px-4 py-4 space-y-0.5">
        {lines.map((l, i) => (
          <div key={i} className="flex items-start gap-4">
            <span className="w-5 text-right text-text-dim shrink-0 select-none">{i + 1}</span>
            <span style={{ color: l.color || "transparent", paddingLeft: `${l.indent * 16}px` }}>
              {l.text || "\u00a0"}
            </span>
          </div>
        ))}
      </div>
      {/* Status bar */}
      <div className="flex items-center justify-between px-4 py-1.5 bg-surface-2 border-t border-border">
        <span className="text-accent text-[9px] uppercase tracking-widest">Nova Editor — C++</span>
        <span className="text-text-dim text-[9px]">Ln 13, Col 1</span>
      </div>
    </div>
  );
}

export function Features() {
  return (
    <section id="features" className="relative overflow-hidden bg-surface-0 py-28 lg:py-40">
      <div className="pointer-events-none absolute inset-0 bg-dots opacity-40" />
      <div className="glow-line-h absolute top-0 inset-x-0" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">

        {/* Section header */}
        <div className="mb-20 max-w-2xl">
          <motion.p
            className="mb-4 text-[11px] font-semibold uppercase tracking-[0.25em] text-accent"
            initial={{ opacity: 0, x: -12 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            Core Features
          </motion.p>
          <motion.h2
            className="text-[clamp(2.4rem,5vw,4rem)] font-black uppercase leading-[0.92] tracking-tight text-gradient-white"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22,1,0.36,1] }}
            viewport={{ once: true }}
          >
            Engineered<br />from the core.
          </motion.h2>
        </div>

        {/* ── FEATURE 01: full-width with illustration right ── */}
        <motion.div
          className="mb-4 grid grid-cols-1 gap-0 overflow-hidden rounded-xl border border-border bg-surface-1 lg:grid-cols-[1fr_1.1fr]"
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22,1,0.36,1] }}
          viewport={{ once: true, margin: "-60px" }}
        >
          <div className="flex flex-col justify-center gap-5 p-10 lg:p-14">
            <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-accent/70">
              Feature 01
            </span>
            <h3 className="text-2xl font-black uppercase leading-tight text-text-primary lg:text-3xl">
              Data-Oriented<br />ECS Architecture
            </h3>
            <p className="text-sm leading-relaxed text-text-muted lg:text-base max-w-sm">
              An Entity Component System designed to organise game data
              efficiently. Components are plain data structs. Systems are
              pure functions that iterate component arrays. No inheritance
              chains. No virtual calls.
            </p>
            <div className="flex flex-wrap gap-2 mt-1">
              {["Entities", "Components", "Systems"].map((t) => (
                <span key={t} className="rounded border border-accent/20 bg-accent/5 px-3 py-1 text-[11px] text-accent">
                  {t}
                </span>
              ))}
            </div>
          </div>
          <div className="flex items-center justify-center border-l border-border bg-surface-0 p-10 lg:p-14">
            <ECSIllustration />
          </div>
        </motion.div>

        {/* ── FEATURES 02 + 03: side by side ── */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

          {/* FEATURE 02 */}
          <motion.div
            className="overflow-hidden rounded-xl border border-border bg-surface-1"
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22,1,0.36,1] }}
            viewport={{ once: true, margin: "-60px" }}
          >
            <div className="border-b border-border bg-surface-0 px-8 py-8">
              <SparseSetIllustration />
            </div>
            <div className="p-8 flex flex-col gap-4">
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-accent/70">
                Feature 02
              </span>
              <h3 className="text-xl font-black uppercase leading-tight text-text-primary">
                Cache-Friendly<br />Sparse Sets
              </h3>
              <p className="text-sm leading-relaxed text-text-muted">
                Paginated sparse sets provide tightly packed component
                storage. The sparse array maps entity IDs to dense indices;
                the dense array holds actual component data, contiguous in
                memory. The CPU prefetches the next element before it is needed.
              </p>
            </div>
          </motion.div>

          {/* FEATURE 03 */}
          <motion.div
            className="overflow-hidden rounded-xl border border-border bg-surface-1"
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.22,1,0.36,1] }}
            viewport={{ once: true, margin: "-60px" }}
          >
            <div className="border-b border-border bg-surface-0 px-8 py-8">
              <EditorMockup />
            </div>
            <div className="p-8 flex flex-col gap-4">
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-accent/70">
                Feature 03
              </span>
              <h3 className="text-xl font-black uppercase leading-tight text-text-primary">
                Native C++<br />Workflow
              </h3>
              <p className="text-sm leading-relaxed text-text-muted">
                An integrated graphical editor paired with gameplay logic
                written in the engine&apos;s own language. No C# wrapper.
                No data marshalling. No language-boundary overhead.
                What you write is what runs.
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="glow-line-h absolute bottom-0 inset-x-0" />
    </section>
  );
}
