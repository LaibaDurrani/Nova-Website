import type { Metadata } from "next";
import { PageHeader } from "@/components/shared/PageHeader";
import { Architecture } from "@/components/landing/Architecture";
import { CTABand } from "@/components/shared/CTABand";

export const metadata: Metadata = {
  title: "Architecture",
  description:
    "Nova is built in layers: Core ECS, Platform, Graphics, Physics, Audio, Runtime, and Editor. " +
    "Each layer is independent and builds on the ECS foundation.",
};

export default function ArchitecturePage() {
  return (
    <>
      <PageHeader
        eyebrow="Architecture"
        title={<>Built in layers.<br />Designed to evolve.</>}
        description={
          "Nova follows a modular layer architecture. Core houses the ECS registry, math, and " +
          "scripting. Every other module sits above Core and can be developed independently."
        }
      />

      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        {/* Re-use the existing interactive Architecture diagram */}
        <Architecture />

        {/* Design principle callout */}
        <div className="mt-12 rounded-xl border border-border bg-surface-1 p-8 lg:p-10">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-accent mb-3">
            Design principle
          </p>
          <p className="text-lg font-semibold text-text-primary max-w-2xl">
            Layers can be added or replaced without touching Core.
          </p>
          <p className="mt-3 text-sm text-text-muted max-w-xl">
            The Editor is a GUI layer that accesses engine internals through the same
            stable interfaces gameplay code uses — not by coupling into their internals.
            This keeps the ECS foundation stable as new systems are added above it.
          </p>
        </div>

        {/* Layer breakdown */}
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { name: "Core",     desc: "ECS registry, paginated sparse sets, math utilities, scripting interface.", color: "#38bdf8" },
            { name: "Platform", desc: "Windowing, input handling, file I/O, OS abstraction for Windows and Linux.", color: "#7dd3fc" },
            { name: "Graphics", desc: "2D and 3D rendering pipeline built on top of Core. Rendering API TBD.", color: "#a78bfa" },
            { name: "Physics",  desc: "Collision detection and rigid-body movement simulation.", color: "#c4b5fd" },
            { name: "Audio",    desc: "Audio mixing and playback integrated via the ECS runtime.", color: "#22d3ee" },
            { name: "Runtime",  desc: "Scene management, game loop, and lifecycle coordination.", color: "#34d399" },
            { name: "Editor",   desc: "Built-in GUI layer on top of all modules. Concept-only at this stage.", color: "#4ade80" },
          ].map((layer) => (
            <div
              key={layer.name}
              className="rounded-xl border border-border bg-surface-1 p-5"
            >
              <div className="flex items-center gap-2 mb-2">
                <span
                  className="h-2 w-2 rounded-full shrink-0"
                  style={{ background: layer.color }}
                  aria-hidden="true"
                />
                <h3
                  className="text-sm font-semibold uppercase tracking-wide"
                  style={{ color: layer.color }}
                >
                  {layer.name}
                </h3>
              </div>
              <p className="text-xs leading-relaxed text-text-muted">{layer.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <CTABand
        eyebrow="Dig deeper"
        title="Read the technical docs."
        description="The documentation covers ECS concepts, storage model, and architecture decisions in detail."
        actions={[
          { label: "Read the docs", href: "/docs" },
          { label: "See all features", href: "/features", variant: "secondary" },
        ]}
      />
    </>
  );
}
