"use client";

import { motion } from "motion/react";

export function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-surface-1 py-28 lg:py-40">
      {/* Background grid */}
      <div className="pointer-events-none absolute inset-0 bg-grid-lg opacity-60" />

      {/* Accent line top */}
      <div className="glow-line-h absolute top-0 inset-x-0" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">

        {/* Oversized label */}
        <motion.p
          className="mb-8 text-[11px] font-semibold uppercase tracking-[0.25em] text-accent"
          initial={{ opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          Introducing Nova
        </motion.p>

        {/* Asymmetric two-column */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-24 lg:items-end">

          {/* BIG headline */}
          <motion.h2
            className="text-[clamp(2.6rem,5.5vw,4.6rem)] font-black uppercase leading-[0.9] tracking-tight"
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: true }}
          >
            <span className="text-gradient-white block">Less overhead.</span>
            <span className="text-gradient-blue block">More control.</span>
          </motion.h2>

          {/* Supporting copy + detail pills */}
          <div className="flex flex-col gap-7">
            <motion.p
              className="text-base leading-relaxed text-text-muted lg:text-lg"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
              viewport={{ once: true }}
            >
              Nova explores a data-oriented approach to game engine development —
              combining{" "}
              <span className="text-text-primary font-medium">
                cache-friendly ECS architecture
              </span>{" "}
              with an integrated graphical editor and native C++ gameplay logic.
              No language boundaries. No hidden conversion cost.
            </motion.p>

            <motion.div
              className="flex flex-wrap gap-2"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
            >
              {[
                "ECS Architecture",
                "Paginated Sparse Sets",
                "Cache-Friendly",
                "Integrated Editor",
                "Native C++",
                "No Language Boundary",
              ].map((tag) => (
                <span
                  key={tag}
                  className="rounded border border-border bg-surface-2 px-3 py-1.5 text-[11px] font-medium uppercase tracking-wider text-text-muted"
                >
                  {tag}
                </span>
              ))}
            </motion.div>

            <motion.p
              className="text-sm text-text-subtle border-l-2 border-accent/40 pl-4 leading-relaxed"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              viewport={{ once: true }}
            >
              Nova is not competing with Unity or Unreal in scope — it is a fully understood, principled
              architecture built to grow.
            </motion.p>
          </div>
        </div>

        {/* Horizontal rule metric strip */}
        <motion.div
          className="mt-20 grid grid-cols-2 gap-px border border-border bg-border sm:grid-cols-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          {[
            { n: "ECS",     d: "Architecture pattern" },
            { n: "C++",     d: "Only language used" },
            { n: "Zero",    d: "Runtime language boundary" },
            { n: "Built-in",d: "Graphical editor" },
          ].map((m) => (
            <div key={m.n} className="bg-surface-1 px-8 py-6">
              <div className="text-2xl font-black text-text-primary">{m.n}</div>
              <div className="mt-1 text-[11px] uppercase tracking-wider text-text-subtle">{m.d}</div>
            </div>
          ))}
        </motion.div>
      </div>

      <div className="glow-line-h absolute bottom-0 inset-x-0" />
    </section>
  );
}
