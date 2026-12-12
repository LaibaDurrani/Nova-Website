import { STATUS_CONFIG } from "@/lib/data/roadmap";
import type { RoadmapItem } from "@/lib/data/roadmap";

export function MilestoneCard({ item }: { item: RoadmapItem }) {
  const cfg = STATUS_CONFIG[item.status];

  return (
    <div
      className="flex flex-col gap-2 rounded-xl border bg-surface-1 p-5"
      style={{ borderColor: item.status === "planned" ? undefined : cfg.border }}
    >
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-base font-semibold leading-snug text-text-primary">{item.label}</h3>
        <span
          className="shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-medium"
          style={{ color: cfg.color, background: cfg.bg, borderColor: cfg.border }}
        >
          {cfg.label}
        </span>
      </div>
      <p className="text-sm leading-relaxed text-text-muted">{item.description}</p>
    </div>
  );
}
