"use client";

import { motion } from "motion/react";
import type { Transition, TargetAndTransition } from "motion/react";
import { ArrowRight, ArrowDown } from "lucide-react";
import { HeroVisual } from "./HeroVisual";
import Link from "next/link";

const EASE = [0.22, 1, 0.36, 1] as const;

interface FadeUpProps {
  initial:    TargetAndTransition;
  animate:    TargetAndTransition;
  transition: Transition;
}
const fadeUp = (delay = 0): FadeUpProps => ({
  initial:    { opacity: 0, y: 28 },
  animate:    { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: EASE },
});

export function Hero() {
  return (
    <section
      className="relative min-h-screen overflow-x-hidden bg-surface-0 bg-grid"
      aria-label="Hero"
    >
      {/* Top vignette glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[70vh]"
        style={{
          background:
            "radial-gradient(ellipse 90% 50% at 60% -10%, rgba(56,189,248,0.09) 0%, transparent 70%)",
        }}
      />
      {/* Violet counter-glow bottom-left */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-[50vh] w-[50vw]"
        style={{
          background:
            "radial-gradient(ellipse 60% 60% at 0% 100%, rgba(167,139,250,0.06) 0%, transparent 70%)",
        }}
      />

      {/* ── Grid: text left, visual right ── */}
      <div className="relative z-10 mx-auto grid min-h-screen max-w-7xl grid-cols-1 items-center gap-12 px-6 py-32 lg:grid-cols-[3fr_2fr] lg:gap-8 lg:px-10">

        {/* LEFT — editorial copy */}
        <div className="flex flex-col gap-7 lg:pr-8">

          {/* Eyebrow */}
          <motion.div {...fadeUp(0.05)}>
            <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
              <span className="h-px w-6 bg-accent" />
              Lightweight ECS Game Engine
            </span>
          </motion.div>

          {/* Headline — oversized editorial */}
          <motion.h1
            className="text-[clamp(2.4rem,4.5vw,4.5rem)] font-black uppercase leading-[0.92] tracking-tight"
            {...fadeUp(0.12)}
          >
            <span className="text-gradient-white block">ENGINEERED</span>
            <span className="text-gradient-white block">FOR</span>
            <span className="text-gradient-blue block">PERFORMANCE.</span>
          </motion.h1>

          {/* Sub-headline */}
          <motion.p
            className="text-[clamp(1.05rem,1.8vw,1.2rem)] leading-relaxed text-text-muted max-w-lg"
            {...fadeUp(0.22)}
          >
            A lightweight C++ game engine powered by{" "}
            <span className="text-text-primary font-medium">
              Entity Component System
            </span>{" "}
            architecture — built around efficient memory organisation, direct
            iteration, and an integrated graphical editor.
          </motion.p>

          {/* Coming soon tag */}
          <motion.div {...fadeUp(0.30)}>
            <span className="inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent/5 px-4 py-2 text-[11px] font-semibold uppercase tracking-widest text-accent animate-gentle-pulse">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              Coming Soon
            </span>
          </motion.div>

          {/* CTAs */}
          <motion.div
            className="flex flex-wrap gap-3 pt-1"
            {...fadeUp(0.38)}
          >
            <Link
              href="/#about"
              className="group inline-flex items-center gap-2 rounded bg-accent px-6 py-3 text-sm font-semibold uppercase tracking-wider text-surface-0 transition-all duration-200 hover:bg-accent-bright"
            >
              Explore Nova
              <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="/docs"
              className="inline-flex items-center gap-2 rounded border border-border px-6 py-3 text-sm font-medium uppercase tracking-wider text-text-muted transition-all duration-200 hover:border-accent/40 hover:text-text-primary"
            >
              Documentation
            </Link>
          </motion.div>

          {/* Stat strip */}
          <motion.div
            className="flex gap-10 pt-4 border-t border-border/40"
            {...fadeUp(0.46)}
          >
            {[
              { val: "ECS",      label: "Architecture" },
              { val: "C++",      label: "Native Language" },
              { val: "Zero",     label: "Language Boundary" },
            ].map((s) => (
              <div key={s.label}>
                <div className="text-lg font-black text-text-primary">{s.val}</div>
                <div className="text-[11px] uppercase tracking-wider text-text-subtle mt-0.5">{s.label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* RIGHT — 3D wireframe visual */}
        <motion.div
          className="relative h-[460px] w-full lg:h-[600px]"
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <HeroVisual />
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="/#about"
        aria-label="Scroll to content"
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-text-subtle hover:text-accent transition-colors"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
      >
        <span className="text-[10px] uppercase tracking-[0.2em]">Scroll</span>
        <ArrowDown size={14} className="animate-bounce" />
      </motion.a>
    </section>
  );
}
