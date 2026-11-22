import type { Metadata } from "next";
import { PageHeader } from "@/components/shared/PageHeader";

export const metadata: Metadata = {
  title: "Press Kit",
  description: "Nova Engine press kit: logo, colour palette, and project boilerplate.",
};

export default function PressPage() {
  return (
    <>
      <PageHeader
        eyebrow="Press"
        title="Press kit."
        description="Logo files, colour palette, and boilerplate copy for Nova Engine."
      />

      <div className="mx-auto max-w-4xl px-6 py-16 lg:px-10 space-y-14">

        {/* Logo */}
        <section>
          <h2 className="mb-5 text-base font-semibold uppercase tracking-wide text-text-primary">
            Logo
          </h2>
          <div className="rounded-xl border border-border bg-surface-1 p-8 text-center">
            {/* Wordmark recreation using the same 3×3 grid motif */}
            <div className="inline-flex items-center gap-4 mx-auto">
              <span className="grid grid-cols-3 gap-[4px]" aria-hidden="true">
                {[1, 0.6, 0.3, 0.6, 1, 0.6, 0.3, 0.6, 1].map((o, i) => (
                  <span
                    key={i}
                    className="h-[7px] w-[7px] rounded-[1px] bg-accent"
                    style={{ opacity: o }}
                  />
                ))}
              </span>
              <span className="text-3xl font-black uppercase tracking-[0.3em] text-text-primary">
                NOVA
              </span>
            </div>
            <p className="mt-5 text-xs text-text-subtle">
              {/* TODO: add downloadable SVG/PNG logo files when assets are ready */}
              Logo download files are not yet available. TODO: add SVG and PNG exports.
            </p>
          </div>
        </section>

        {/* Colour palette */}
        <section>
          <h2 className="mb-5 text-base font-semibold uppercase tracking-wide text-text-primary">
            Colour palette
          </h2>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {[
              { name: "Accent blue",   hex: "#38bdf8" },
              { name: "Accent bright", hex: "#7dd3fc" },
              { name: "Cyan",          hex: "#22d3ee" },
              { name: "Violet",        hex: "#a78bfa" },
              { name: "Surface 0",     hex: "#09090f" },
              { name: "Surface 1",     hex: "#0d1117" },
              { name: "Text primary",  hex: "#f1f5f9" },
              { name: "Text muted",    hex: "#8b9eb5" },
            ].map(({ name, hex }) => (
              <div key={hex} className="flex flex-col gap-2">
                <div
                  className="h-12 rounded-lg border border-border"
                  style={{ background: hex }}
                />
                <div>
                  <p className="text-xs font-medium text-text-primary">{name}</p>
                  <p className="text-[10px] font-mono text-text-subtle">{hex}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Boilerplate */}
        <section>
          <h2 className="mb-5 text-base font-semibold uppercase tracking-wide text-text-primary">
            Boilerplate copy
          </h2>
          <div className="rounded-xl border border-border bg-surface-1 p-8">
            <p className="text-sm leading-relaxed text-text-muted">
              Nova is a lightweight, ECS-based game engine written in C++, designed around a
              data-oriented architecture using paginated sparse sets for cache-friendly
              component storage, with native C++ gameplay scripting and a planned
              integrated editor. Nova is under active development. No release is available yet.
            </p>
          </div>
        </section>

      </div>
    </>
  );
}
