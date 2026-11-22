import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Download, ChevronRight } from "lucide-react";

// Existing landing components (kept intact)
import { Architecture } from "@/components/landing/Architecture";

// New home components
import { ECSArrayVisual }         from "@/components/home/ECSArrayVisual";
import { FactStrip }              from "@/components/home/FactStrip";
import { SparseSetDemo }          from "@/components/home/SparseSetDemo";
import { LanguageBoundary }       from "@/components/home/LanguageBoundary";
import { EditorConceptMockup }    from "@/components/home/EditorConceptMockup";
import { DevlogStrip }            from "@/components/home/DevlogStrip";
import { GettingStartedSection }  from "@/components/home/GettingStartedSection";
import { ShowcasePreview }        from "@/components/home/ShowcasePreview";
import { GetInvolved }            from "@/components/home/GetInvolved";
import { CTABand }                from "@/components/shared/CTABand";

export const metadata: Metadata = {
  title: "Nova — A Lightweight ECS Game Engine",
  description:
    "Nova is a lightweight, high-performance, ECS-based game engine written in C++, " +
    "with cache-friendly ECS and native C++ scripting.",
  openGraph: {
    title: "Nova — A Lightweight ECS Game Engine",
    description:
      "ECS architecture, cache-friendly sparse sets, native C++ scripting, and a " +
      "planned integrated editor. Under active development.",
    url: "/",
  },
};

// ─── shared section wrapper ───────────────────────────────────────────────
function Sec({
  id,
  bg = "bg-surface-0",
  children,
}: {
  id?: string;
  bg?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={`relative overflow-hidden ${bg} py-24 lg:py-32`}>
      <div className="glow-line-h absolute top-0 inset-x-0" aria-hidden="true" />
      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
        {children}
      </div>
      <div className="glow-line-h absolute bottom-0 inset-x-0" aria-hidden="true" />
    </section>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.25em] text-accent">
      {children}
    </p>
  );
}

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-[clamp(2rem,4.5vw,3.6rem)] font-black uppercase leading-[0.92] tracking-tight text-gradient-blue">
      {children}
    </h2>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
export default function HomePage() {
  return (
    <main id="main-content" className="pt-[var(--header-h)]">

      {/* ── 2. HERO ─────────────────────────────────────────────────────── */}
      <section
        className="relative min-h-[calc(100vh-var(--header-h))] overflow-x-hidden bg-surface-0 bg-grid"
        aria-label="Hero"
      >
        {/* Glow blobs */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[70vh]"
          style={{
            background:
              "radial-gradient(ellipse 90% 50% at 60% -10%, rgba(56,189,248,0.09) 0%, transparent 70%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 h-[50vh] w-[50vw]"
          style={{
            background:
              "radial-gradient(ellipse 60% 60% at 0% 100%, rgba(167,139,250,0.06) 0%, transparent 70%)",
          }}
        />

        <div className="relative z-10 mx-auto grid min-h-[calc(100vh-var(--header-h))] max-w-7xl grid-cols-1 items-center gap-12 px-6 py-16 lg:grid-cols-[3fr_2fr] lg:gap-8 lg:px-10">

          {/* Left — copy */}
          <div className="flex flex-col gap-7">
            <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
              <span className="h-px w-6 bg-accent" aria-hidden="true" />
              Lightweight ECS Game Engine
            </span>

            <h1 className="text-[clamp(3rem,8vw,7rem)] font-black uppercase leading-[0.88] tracking-tight">
              <span className="text-gradient-white block">NOVA</span>
            </h1>

            {/* Tagline — option 2 from Phase 0 plan */}
            <p className="text-[clamp(1rem,2vw,1.2rem)] leading-relaxed text-text-muted max-w-lg">
              Data in memory, logic in{" "}
              <span className="text-text-primary font-semibold">C++</span>.
              The whole engine, one language.
            </p>

            <span className="inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent/5 px-4 py-2 text-[11px] font-semibold uppercase tracking-widest text-accent animate-gentle-pulse w-fit">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
              Under active development
            </span>

            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                href="/docs"
                className="group inline-flex items-center gap-2 rounded bg-accent px-6 py-3 text-sm font-semibold uppercase tracking-wider text-surface-0 transition-all duration-200 hover:bg-accent-bright"
              >
                Read the Docs
                <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
              <Link
                href="/features"
                className="inline-flex items-center gap-2 rounded border border-border px-6 py-3 text-sm font-medium uppercase tracking-wider text-text-muted transition-all duration-200 hover:border-accent/40 hover:text-text-primary"
              >
                See How It Works
              </Link>
              <span
                aria-disabled="true"
                title="Download not yet available"
                className="inline-flex cursor-not-allowed items-center gap-2 rounded border border-border px-6 py-3 text-sm font-medium uppercase tracking-wider text-text-dim opacity-50 select-none"
              >
                <Download size={13} aria-hidden="true" />
                Download
                <span className="text-[9px] opacity-70">(Coming Soon)</span>
              </span>
            </div>
          </div>

          {/* Right — ECS array visual */}
          <div className="flex items-center justify-center rounded-xl border border-border bg-surface-1/50 p-8 backdrop-blur-sm">
            <ECSArrayVisual />
          </div>
        </div>
      </section>

      {/* ── 3. FACT STRIP ────────────────────────────────────────────────── */}
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <FactStrip />
      </div>

      {/* ── 5a. DATA-ORIENTED ────────────────────────────────────────────── */}
      <Sec id="sparse-sets" bg="bg-surface-1">
        <div className="pointer-events-none absolute inset-0 bg-grid opacity-50" aria-hidden="true" />
        <div className="relative z-10 grid grid-cols-1 gap-14 lg:grid-cols-2 lg:items-center">
          <div className="flex flex-col gap-6">
            <SectionLabel>Data-oriented by design</SectionLabel>
            <SectionHeading>Packed, contiguous, fast.</SectionHeading>
            <p className="text-base leading-relaxed text-text-muted max-w-md">
              Nova stores each component type in a paginated sparse set. The dense array
              holds live component data back-to-back — no gaps, no pointer chasing.
              Systems walk a linear memory range the CPU can prefetch ahead.
            </p>
            <Link
              href="/features#sparse-set-storage"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:text-accent-bright transition-colors"
            >
              Read the full explanation <ChevronRight size={14} aria-hidden="true" />
            </Link>
          </div>
          <SparseSetDemo />
        </div>
      </Sec>

      {/* ── 5b. LANGUAGE BOUNDARY ────────────────────────────────────────── */}
      <Sec id="one-language" bg="bg-surface-0">
        <div className="pointer-events-none absolute inset-0 bg-dots opacity-20" aria-hidden="true" />
        <div className="relative z-10 grid grid-cols-1 gap-14 lg:grid-cols-2 lg:items-center">
          <div className="lg:order-2 flex flex-col gap-6">
            <SectionLabel>One language, top to bottom</SectionLabel>
            <SectionHeading>No bridge. No overhead.</SectionHeading>
            <p className="text-base leading-relaxed text-text-muted max-w-md">
              Most engines expose at least one language boundary — gameplay code in a
              managed runtime calling into a C or C++ engine. Nova eliminates that
              boundary. Engine, gameplay, and editor are all C++.
            </p>
            <Link
              href="/features#native-cpp-scripting"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:text-accent-bright transition-colors"
            >
              Read the full explanation <ChevronRight size={14} aria-hidden="true" />
            </Link>
          </div>
          <div className="lg:order-1">
            <LanguageBoundary />
          </div>
        </div>
      </Sec>

      {/* ── 5c. EDITOR ───────────────────────────────────────────────────── */}
      <Sec id="editor" bg="bg-surface-1">
        <div className="pointer-events-none absolute inset-0 bg-grid opacity-50" aria-hidden="true" />
        <div className="relative z-10 grid grid-cols-1 gap-14 lg:grid-cols-2 lg:items-center">
          <div className="flex flex-col gap-6">
            <SectionLabel>An editor built in</SectionLabel>
            <SectionHeading>Not a separate app.</SectionHeading>
            <p className="text-base leading-relaxed text-text-muted max-w-md">
              The planned editor is a GUI layer that sits on top of the engine's own
              modules — accessing them through the same interfaces gameplay code uses.
              No IPC, no sockets, no separate process.
            </p>
            <Link
              href="/features#integrated-editor"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:text-accent-bright transition-colors"
            >
              Read the full explanation <ChevronRight size={14} aria-hidden="true" />
            </Link>
          </div>
          <EditorConceptMockup />
        </div>
      </Sec>

      {/* ── 5d. ARCHITECTURE ─────────────────────────────────────────────── */}
      <Sec id="architecture-preview" bg="bg-surface-0">
        <div className="pointer-events-none absolute inset-0 bg-dots opacity-20" aria-hidden="true" />
        <div className="relative z-10">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:items-end mb-14">
            <div>
              <SectionLabel>Layered architecture</SectionLabel>
              <SectionHeading>Built in layers.</SectionHeading>
            </div>
            <div className="flex flex-col gap-3">
              <p className="text-base text-text-muted leading-relaxed">
                Core houses ECS, math, and scripting. Every other module sits above it
                and can be developed independently without touching the foundation.
              </p>
              <Link
                href="/architecture"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:text-accent-bright transition-colors"
              >
                See the full architecture <ChevronRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </div>
          {/* Reuse existing interactive Architecture diagram */}
          <Architecture />
        </div>
      </Sec>

      {/* ── 6. DEVLOG ────────────────────────────────────────────────────── */}
      <Sec id="devlog" bg="bg-surface-1">
        <SectionLabel>Latest from the devlog</SectionLabel>
        <div className="flex items-end justify-between gap-4 mb-10">
          <SectionHeading>Follow the build.</SectionHeading>
          <Link href="/blog" className="text-sm font-medium text-accent hover:text-accent-bright transition-colors shrink-0">
            All posts →
          </Link>
        </div>
        <DevlogStrip />
      </Sec>

      {/* ── 8. GETTING STARTED ───────────────────────────────────────────── */}
      <Sec id="getting-started" bg="bg-surface-1">
        <SectionLabel>How to get started</SectionLabel>
        <div className="flex items-end justify-between gap-4 mb-10 flex-wrap">
          <SectionHeading>Three steps.</SectionHeading>
          <span className="rounded-full border border-border bg-surface-2 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-text-subtle">
            Preview — not yet available
          </span>
        </div>
        <GettingStartedSection />
      </Sec>

      {/* ── 10. SHOWCASE PREVIEW ─────────────────────────────────────────── */}
      <Sec id="showcase-preview" bg="bg-surface-1">
        <SectionLabel>Showcase</SectionLabel>
        <div className="flex items-end justify-between gap-4 mb-10 flex-wrap">
          <SectionHeading>Demos, planned.</SectionHeading>
        </div>
        <ShowcasePreview />
      </Sec>

      {/* ── 11. GET INVOLVED ─────────────────────────────────────────────── */}
      <Sec id="contribute" bg="bg-surface-0">
        <div className="pointer-events-none absolute inset-0 bg-grid opacity-40" aria-hidden="true" />
        <div className="relative z-10">
          <SectionLabel>Get involved</SectionLabel>
          <SectionHeading>Help build it.</SectionHeading>
          <p className="mt-4 mb-10 text-base text-text-muted max-w-xl">
            Nova is an open project. Code, docs, and bug reports are all welcome.
          </p>
          <GetInvolved />
        </div>
      </Sec>

      {/* ── 13. CLOSING CTA ──────────────────────────────────────────────── */}
      <CTABand
        eyebrow="What's next"
        title={<>The next chapter<br />starts here.</>}
        description="Nova is taking shape. Follow the devlog as we build the engine one layer at a time."
        actions={[
          { label: "Read the Docs", href: "/docs" },
          { label: "Follow the roadmap", href: "/roadmap", variant: "secondary" },
        ]}
      />

    </main>
  );
}
