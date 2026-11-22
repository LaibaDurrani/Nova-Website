"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function FinalCTA() {
  return (
    <section className="relative overflow-hidden bg-surface-0 py-36 lg:py-52">
      {/* Background: large radial glow + grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 100% 80% at 50% 100%, rgba(56,189,248,0.07) 0%, rgba(167,139,250,0.05) 40%, transparent 70%)",
        }}
      />
      <div className="pointer-events-none absolute inset-0 bg-grid" />
      <div className="glow-line-h absolute top-0 inset-x-0" />

      {/* Rotating outer ring decoration */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-end justify-center overflow-hidden pb-0">
        <div
          className="rounded-full border border-accent/05 animate-spin-slow"
          style={{ width: "900px", height: "900px", marginBottom: "-450px" }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
        <motion.p
          className="mb-8 text-[11px] font-semibold uppercase tracking-[0.25em] text-accent"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          What&apos;s Next
        </motion.p>

        <motion.h2
          className="text-[clamp(3rem,8vw,6.5rem)] font-black uppercase leading-[0.88] tracking-tight mb-8"
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22,1,0.36,1] }}
          viewport={{ once: true }}
        >
          <span className="text-gradient-white block">The next chapter</span>
          <span className="text-gradient-blue block">starts here.</span>
        </motion.h2>

        <motion.p
          className="mb-10 text-lg leading-relaxed text-text-muted max-w-xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true }}
        >
          Nova is taking shape. Follow the journey as we build a new
          approach to game engine development — one layer at a time.
        </motion.p>

        <motion.div
          className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent/5 px-5 py-2.5 text-xs font-semibold uppercase tracking-widest text-accent animate-gentle-pulse">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            Coming Soon
          </span>

          <Link
            href="/docs"
            className="group inline-flex items-center gap-2 rounded bg-accent px-7 py-3 text-sm font-semibold uppercase tracking-wider text-surface-0 transition-all duration-200 hover:bg-accent-bright"
          >
            Read the Docs
            <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
          </Link>
        </motion.div>

      </div>
    </section>
  );
}
