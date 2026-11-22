import type { Metadata } from "next";
import { ROADMAP_ITEMS, PHASE_LABELS, STATUS_CONFIG } from "@/lib/data/roadmap";
import { PageHeader } from "@/components/shared/PageHeader";
import { MilestoneCard } from "@/components/roadmap/MilestoneCard";
import { CTABand } from "@/components/shared/CTABand";

export const metadata: Metadata = {
  title: "Roadmap",
  description:
    "Nova development roadmap: four phases from ECS foundation through editor and showcase. " +
    "All phases are planned — nothing is released yet.",
};

export default function RoadmapPage() {
  const phases = [1, 2, 3, 4] as const;

  return (
    <>
      <PageHeader
        eyebrow="Roadmap"
        title={<>The foundation<br />is taking shape.</>}
        description={
          "Nova is under active development. Status labels reflect current reality — " +
          "nothing is claimed complete until it is."
        }
      />

      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10 space-y-16">
        {/* Legend */}
        <div className="flex flex-wrap gap-5">
          {Object.entries(STATUS_CONFIG)
            .filter(([key]) => key !== "planned")
            .map(([key, cfg]) => (
            <div key={key} className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full" style={{ background: cfg.color }} aria-hidden="true" />
              <span className="text-xs uppercase tracking-widest" style={{ color: cfg.color }}>
                {cfg.label}
              </span>
            </div>
          ))}
        </div>

        {/* Phase groups */}
        {phases.map((phase) => {
          const items = ROADMAP_ITEMS.filter((r) => r.phase === phase);
          return (
            <section key={phase}>
              <h2 className="mb-6 text-lg font-black uppercase tracking-tight text-text-primary">
                {PHASE_LABELS[phase]}
              </h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((item) => (
                  <MilestoneCard key={item.id} item={item} />
                ))}
              </div>
            </section>
          );
        })}

        <p className="text-[11px] text-text-subtle text-center">
          Status labels reflect current development reality — nothing is claimed complete until it is.{" "}
          Update <code className="font-mono text-text-muted">lib/data/roadmap.ts</code> as work progresses.
        </p>
      </div>

      <CTABand
        eyebrow="Stay in the loop"
        title="Follow the devlog."
        description="Development updates are posted to the blog as each milestone is reached."
        actions={[
          { label: "Read the blog", href: "/blog" },
          { label: "Get involved",  href: "/contribute", variant: "secondary" },
        ]}
      />
    </>
  );
}
