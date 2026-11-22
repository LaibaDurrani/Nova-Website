"use client";

import { motion } from "motion/react";
import { ROADMAP_ITEMS, STATUS_CONFIG } from "@/lib/data/roadmap";

export function Status() {
  return (
    <section id="roadmap" className="relative overflow-hidden bg-surface-0 py-28 lg:py-40">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-50" />
      <div className="glow-line-h absolute top-0 inset-x-0" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">

        {/* Header */}
        <div className="mb-20 max-w-2xl">
          <motion.p
            className="mb-4 text-[11px] font-semibold uppercase tracking-[0.25em] text-accent"
            initial={{ opacity: 0, x: -12 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            Development Status
          </motion.p>
          <motion.h2
            className="text-[clamp(2.4rem,5vw,4rem)] font-black uppercase leading-[0.92] tracking-tight"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22,1,0.36,1] }}
            viewport={{ once: true }}
          >
            <span className="text-gradient-white block">The foundation</span>
            <span className="text-gradient-blue block">is taking shape.</span>
          </motion.h2>
          <motion.p
            className="mt-6 text-base text-text-muted"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
          >
            Nova is currently under development. We are building the core
            systems and tools that will shape the engine.
          </motion.p>
        </div>

        {/* Legend */}
        <motion.div
          className="mb-10 flex flex-wrap gap-5"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          {Object.entries(STATUS_CONFIG)
            .filter(([key]) => key !== "planned")
            .map(([key, cfg]) => (
            <div key={key} className="flex items-center gap-2">
              <span
                className="h-2 w-2 rounded-full"
                style={{ background: cfg.color }}
              />
              <span className="text-xs uppercase tracking-widest" style={{ color: cfg.color }}>
                {cfg.label}
              </span>
            </div>
          ))}
        </motion.div>

        {/* Grid of items */}
        <div className="grid grid-cols-1 gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {ROADMAP_ITEMS.map((item, i) => {
            const cfg = STATUS_CONFIG[item.status];
            return (
              <motion.div
                key={item.id}
                className="flex flex-col gap-3 bg-surface-1 p-6"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.04 }}
                viewport={{ once: true, margin: "-40px" }}
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="text-sm font-semibold text-text-primary leading-tight">
                    {item.label}
                  </span>
                  {item.status !== "planned" && (
                    <span
                      className="shrink-0 rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider"
                      style={{ color: cfg.color, background: cfg.bg, border: `1px solid ${cfg.border}` }}
                    >
                      {cfg.label}
                    </span>
                  )}
                </div>
                <p className="text-xs leading-relaxed text-text-muted">
                  {item.description}
                </p>
                {/* Progress bar */}
                <div className="h-px w-full rounded bg-surface-3 overflow-hidden">
                  <div
                    className="h-full rounded transition-all duration-700"
                    style={{
                      width: item.status === "done" ? "100%" : item.status === "inprogress" ? "30%" : "0%",
                      background: cfg.color,
                      opacity: 0.6,
                    }}
                  />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Note */}
        <motion.p
          className="mt-8 text-[11px] text-text-subtle text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          viewport={{ once: true }}
        >
          Status labels reflect current development reality — nothing is claimed complete until it is.
          Update <code className="font-mono text-text-muted">data/roadmap.ts</code> as work progresses.
        </motion.p>
      </div>

      <div className="glow-line-h absolute bottom-0 inset-x-0" />
    </section>
  );
}
