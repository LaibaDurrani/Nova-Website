import type { Metadata } from "next";
import { ROADMAP_ITEMS, PHASE_LABELS, STATUS_CONFIG, PHASES } from "@/lib/data/roadmap";
import { PageHeader } from "@/components/shared/PageHeader";
import { MilestoneCard } from "@/components/roadmap/MilestoneCard";
import { CTABand } from "@/components/shared/CTABand";

export const metadata: Metadata = {
  title: "Roadmap",
  description:
    "Nova's development roadmap, from the ECS foundation through runtime, systems, the editor and " +
    "a first release.",
};

export default function RoadmapPage() {
  return (
    <>
      <PageHeader
        eyebrow="Roadmap"
        title="From the ECS core to a playable showcase."
        description="Nova is built in four phases. Each milestone is marked as planned, in progress or done, and a milestone is only marked done once it works in the engine."
      >
        <div className="flex flex-wrap gap-5">
          {Object.entries(STATUS_CONFIG).map(([key, cfg]) => (
            <span key={key} className="flex items-center gap-2 text-sm" style={{ color: cfg.color }}>
              <span className="h-2 w-2 rounded-full" style={{ background: cfg.color }} aria-hidden="true" />
              {cfg.label}
            </span>
          ))}
        </div>
      </PageHeader>

      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-20">
        <ol className="relative flex flex-col gap-14 border-l border-border pl-8 lg:pl-12">
          {PHASES.map((phase) => {
            const items = ROADMAP_ITEMS.filter((r) => r.phase === phase);
            const active = items.some((r) => r.status !== "planned");
            const [label, name] = PHASE_LABELS[phase].split(" — ");
            return (
              <li key={phase} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-[calc(2rem+5px)] top-2 h-2.5 w-2.5 rounded-full ring-4 ring-surface-0 lg:-left-[calc(3rem+5px)]"
                  style={{ background: active ? STATUS_CONFIG.inprogress.color : STATUS_CONFIG.planned.color }}
                />
                <p className="font-mono text-xs uppercase tracking-widest text-text-subtle">{label}</p>
                <h2 className="mb-6 mt-1 text-2xl font-bold tracking-tight text-text-primary">{name}</h2>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {items.map((item) => (
                    <MilestoneCard key={item.id} item={item} />
                  ))}
                </div>
              </li>
            );
          })}
        </ol>
      </div>

      <CTABand
        title="Follow the build."
        description="Each milestone gets a devlog post when it lands."
        actions={[
          { label: "Read the devlog", href: "/blog" },
          { label: "Get involved", href: "/community", variant: "secondary" },
        ]}
      />
    </>
  );
}
