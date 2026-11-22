"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

function MockDocsUI() {
  return (
    <div className="rounded-xl border border-border overflow-hidden text-[11px] font-mono select-none shadow-2xl shadow-black/40">
      {/* Chrome bar */}
      <div className="flex items-center gap-3 px-4 py-3 bg-surface-2 border-b border-border">
        <span className="h-2.5 w-2.5 rounded-full bg-red-500/60" />
        <span className="h-2.5 w-2.5 rounded-full bg-yellow-500/60" />
        <span className="h-2.5 w-2.5 rounded-full bg-green-500/60" />
        <div className="flex-1 mx-6 rounded bg-surface-0 border border-border px-3 py-1.5 text-text-subtle text-[10px]">
          nova-engine.dev/docs
        </div>
      </div>

      {/* App shell */}
      <div className="flex bg-surface-0 h-[340px]">

        {/* Sidebar */}
        <div className="w-44 shrink-0 border-r border-border bg-surface-1 flex flex-col py-4 overflow-hidden">
          <div className="px-4 pb-3 mb-3 border-b border-border">
            <span className="text-[9px] uppercase tracking-widest text-text-subtle">Nova Docs</span>
          </div>
          {[
            { label: "Introduction",    active: false, indent: 0 },
            { label: "About",           active: false, indent: 0 },
            { label: "→ Intro",         active: false, indent: 1 },
            { label: "→ Philosophy",    active: false, indent: 1 },
            { label: "Concepts",        active: false, indent: 0 },
            { label: "→ ECS Overview",  active: true,  indent: 1 },
            { label: "→ Sparse Sets",   active: false, indent: 1 },
            { label: "→ Iteration",     active: false, indent: 1 },
            { label: "Architecture",    active: false, indent: 0 },
            { label: "→ Core & Layers", active: false, indent: 1 },
            { label: "Manual",          active: false, indent: 0 },
            { label: "API Reference",   active: false, indent: 0 },
          ].map((item) => (
            <div
              key={item.label}
              className="px-4 py-1.5 text-[10px]"
              style={{
                paddingLeft: `${16 + item.indent * 10}px`,
                color: item.active ? "#38bdf8" : "#4b5e73",
                background: item.active ? "rgba(56,189,248,0.07)" : "transparent",
                borderRight: item.active ? "2px solid #38bdf8" : "2px solid transparent",
              }}
            >
              {item.label}
            </div>
          ))}
        </div>

        {/* Main content */}
        <div className="flex-1 overflow-hidden p-6 flex flex-col gap-3">
          {/* Breadcrumb */}
          <div className="flex items-center gap-1.5 text-[9px] uppercase tracking-widest text-text-subtle">
            <span>Docs</span>
            <span className="text-text-dim">/</span>
            <span>Concepts</span>
            <span className="text-text-dim">/</span>
            <span className="text-accent">ECS Overview</span>
          </div>

          <div className="text-lg font-black uppercase tracking-tight text-text-primary mt-1">
            ECS Overview
          </div>
          <div className="h-px bg-border w-full" />

          <div className="text-[11px] leading-relaxed text-text-muted space-y-1.5">
            <p>Entity Component System (ECS) separates game objects into three concepts:</p>
            <p className="text-text-subtle pl-3">— Entities are identifiers (integers).</p>
            <p className="text-text-subtle pl-3">— Components are plain data structs.</p>
            <p className="text-text-subtle pl-3">— Systems are functions that process arrays of components.</p>
          </div>

          {/* Code block */}
          <div className="rounded-md border border-border bg-surface-2 px-4 py-3 mt-1">
            <div className="text-[9px] uppercase tracking-widest text-text-subtle mb-2">
              Illustrative sketch — not final API
            </div>
            {[
              { text: "// Create an entity",                       c: "#4b5e73" },
              { text: "auto e = registry.create();",               c: "#38bdf8" },
              { text: "",                                           c: "" },
              { text: "// Attach a component",                     c: "#4b5e73" },
              { text: "registry.emplace<Transform>(e, pos);",      c: "#a78bfa" },
            ].map((line, i) => (
              <div key={i} className="flex gap-3">
                <span className="w-4 text-right text-text-dim">{i + 1}</span>
                <span style={{ color: line.c || "transparent" }}>{line.text || "\u00a0"}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right TOC */}
        <div className="w-32 shrink-0 border-l border-border bg-surface-1 p-4 hidden lg:block">
          <div className="text-[9px] uppercase tracking-widest text-text-subtle mb-3">On this page</div>
          {["What is ECS", "Entities", "Components", "Systems", "In Nova"].map((h) => (
            <div key={h} className="py-1 text-[9px] text-text-dim hover:text-accent transition-colors cursor-pointer">
              {h}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function DocsPreview() {
  return (
    <section className="relative overflow-hidden bg-surface-1 py-28 lg:py-40">
      <div className="pointer-events-none absolute inset-0 bg-dots opacity-30" />
      <div className="glow-line-h absolute top-0 inset-x-0" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-2 lg:items-center">

          {/* Copy */}
          <div className="flex flex-col gap-7">
            <motion.p
              className="text-[11px] font-semibold uppercase tracking-[0.25em] text-accent"
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              Documentation
            </motion.p>
            <motion.h2
              className="text-[clamp(2.2rem,4.5vw,3.6rem)] font-black uppercase leading-[0.92] tracking-tight"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22,1,0.36,1] }}
              viewport={{ once: true }}
            >
              <span className="text-gradient-white block">Built for developers.</span>
              <span className="text-gradient-violet block">Documented for clarity.</span>
            </motion.h2>
            <motion.p
              className="text-base leading-relaxed text-text-muted"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true }}
            >
              Explore the architecture, understand the underlying systems, and
              follow Nova&apos;s development. The docs grow alongside the engine.
            </motion.p>
            <motion.div
              className="flex flex-col gap-3"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
            >
              {[
                "ECS concepts explained from first principles",
                "Sparse-set memory layout diagrams",
                "Architecture overview with layer diagrams",
                "C++ code examples (illustrative sketches)",
              ].map((item) => (
                <div key={item} className="flex items-start gap-3 text-sm text-text-muted">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  {item}
                </div>
              ))}
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <Link
                href="/docs"
                className="group inline-flex items-center gap-2 rounded border border-accent/40 bg-accent/5 px-6 py-3 text-sm font-semibold uppercase tracking-wider text-accent transition-all duration-200 hover:bg-accent hover:text-surface-0"
              >
                Explore Documentation
                <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
              </Link>
            </motion.div>
          </div>

          {/* Mock UI */}
          <motion.div
            initial={{ opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.22,1,0.36,1] }}
            viewport={{ once: true, margin: "-40px" }}
          >
            <MockDocsUI />
          </motion.div>
        </div>
      </div>

      <div className="glow-line-h absolute bottom-0 inset-x-0" />
    </section>
  );
}
