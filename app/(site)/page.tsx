import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, ChevronRight, Boxes, Code2, PanelsTopLeft } from "lucide-react";

import { DevlogStrip } from "@/components/home/DevlogStrip";
import { CTABand } from "@/components/shared/CTABand";
import { cn } from "@/lib/cn";

export const metadata: Metadata = {
  title: { absolute: "Nova — A Lightweight ECS Game Engine" },
  description:
    "Nova is a lightweight, data-oriented game engine written in C++: cache-friendly sparse-set ECS, " +
    "a built-in graphical editor, and gameplay code in the same language as the engine.",
  openGraph: {
    title: "Nova — A Lightweight ECS Game Engine",
    description:
      "Sparse-set ECS, a built-in editor, and gameplay in plain C++. Open source, for Windows.",
    url: "/",
    siteName: "Nova Engine",
    type: "website",
    // Setting openGraph here replaces the inherited image, so point at the shared card.
    images: "/opengraph-image",
  },
};

// ─── layout helpers ─────────────────────────────────────────────────────────
function Sec({ id, alt = false, children }: { id?: string; alt?: boolean; children: ReactNode }) {
  return (
    <section
      id={id}
      className={cn("relative scroll-mt-16 border-t border-border py-20 lg:py-28", alt ? "bg-surface-1" : "bg-surface-0")}
    >
      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">{children}</div>
    </section>
  );
}

function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-accent">{children}</p>;
}

function Heading({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <h2 className={cn("text-3xl font-bold tracking-tight text-text-primary sm:text-4xl", className)}>
      {children}
    </h2>
  );
}

function MoreLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-1 text-sm font-semibold text-accent transition-colors hover:text-accent-bright"
    >
      {children} <ChevronRight size={15} aria-hidden="true" />
    </Link>
  );
}

const PILLARS = [
  {
    icon: Boxes,
    title: "Data-oriented ECS",
    body: "Components are plain structs in packed sparse sets. Adding, removing and finding one is constant time.",
    href: "/docs/engine-details/sparse-sets",
  },
  {
    icon: Code2,
    title: "One language: C++",
    body: "Engine, editor and gameplay are all C++. No scripting language, no bridge, one debugger.",
    href: "/docs/manual/scripting",
  },
  {
    icon: PanelsTopLeft,
    title: "Built-in editor",
    body: "Build scenes visually, then compile and reload your C++ without restarting the editor.",
    href: "/docs/getting-started/the-editor",
  },
];

// ─────────────────────────────────────────────────────────────────────────────
export default function HomePage() {
  return (
    <main id="main-content">
      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section aria-label="Introduction" className="relative overflow-hidden bg-surface-0 bg-grid">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{ background: "radial-gradient(ellipse 60% 50% at 50% 0%, rgba(56,189,248,0.10) 0%, transparent 70%)" }}
        />
        <div className="relative z-10 mx-auto flex min-h-[78vh] max-w-7xl flex-col items-center justify-center px-6 pb-24 pt-[calc(var(--header-h)+4rem)] text-center lg:px-10">
          <div className="flex max-w-3xl flex-col items-center gap-8">
            <h1 className="flex flex-col items-center gap-5">
              <span className="text-gradient-white text-[clamp(4rem,11vw,8.5rem)] font-black uppercase leading-[0.85] tracking-tight">
                Nova
              </span>
              <span className="text-[clamp(1.5rem,3vw,2.25rem)] font-bold leading-tight tracking-tight text-text-primary">
                A high-performance game engine
              </span>
            </h1>

            <p className="max-w-xl text-lg leading-relaxed text-text-muted">
              Sparse-set ECS, a built-in editor, and gameplay written in C++.
            </p>

            <div className="flex flex-wrap justify-center gap-3">
              <Link
                href="/docs"
                className="group inline-flex items-center gap-2 rounded-md bg-accent px-6 py-3 text-sm font-semibold text-surface-0 transition-colors hover:bg-accent-bright"
              >
                Get started
                <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
              <Link
                href="/features"
                className="inline-flex items-center gap-2 rounded-md border border-border bg-surface-1/60 px-6 py-3 text-sm font-semibold text-text-primary transition-colors hover:border-accent/40"
              >
                Explore features
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Pillars ──────────────────────────────────────────────────────── */}
      <Sec id="why">
        <div className="mb-12 max-w-2xl">
          <Eyebrow>Why Nova</Eyebrow>
          <Heading>Fast by design, easy to see.</Heading>
          <p className="mt-4 text-base leading-relaxed text-text-muted">
            Code-only ECS engines are fast but slow to iterate on. Engines with editors usually script
            gameplay in a second language. Nova is built to give you both speed and an editor, in one
            language.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {PILLARS.map(({ icon: Icon, title, body, href }) => (
            <Link
              key={title}
              href={href}
              className="group flex flex-col gap-4 rounded-xl border border-border bg-surface-1 p-6 transition-colors hover:border-accent/40"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-lg border border-accent/25 bg-accent/10 text-accent">
                <Icon size={20} aria-hidden="true" />
              </span>
              <h3 className="text-lg font-bold text-text-primary">{title}</h3>
              <p className="flex-1 text-sm leading-relaxed text-text-muted">{body}</p>
              <span className="inline-flex items-center gap-1 text-sm font-semibold text-accent">
                Learn more <ChevronRight size={15} className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </Sec>

      {/* ── News ─────────────────────────────────────────────────────────── */}
      <Sec id="news" alt>
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <Eyebrow>Devlog</Eyebrow>
            <Heading>Latest news</Heading>
          </div>
          <MoreLink href="/blog">All posts</MoreLink>
        </div>
        <DevlogStrip />
      </Sec>

      {/* ── Closing CTA ──────────────────────────────────────────────────── */}
      <CTABand
        title="Follow Nova as it's built."
        description="Read the docs, track each milestone on the roadmap, or get involved."
        actions={[
          { label: "Read the docs", href: "/docs" },
          { label: "Get involved", href: "/community", variant: "secondary" },
        ]}
      />
    </main>
  );
}
