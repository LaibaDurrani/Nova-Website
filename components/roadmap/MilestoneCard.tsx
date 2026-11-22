import { STATUS_CONFIG } from "@/lib/data/roadmap";
import type { RoadmapItem } from "@/lib/data/roadmap";

export function MilestoneCard({ item }: { item: RoadmapItem }) {
  const cfg = STATUS_CONFIG[item.status];
  const progress =
    item.status === "done" ? 100 :
    item.status === "inprogress" ? 30 : 0;

  return (
    <div className="flex flex-col gap-3 rounded-xl border border-border bg-surface-1 p-6">
      <div className="flex items-start justify-between gap-3">
        <span className="text-sm font-semibold text-text-primary leading-snug">
          {item.label}
        </span>
        {item.status !== "planned" && (
          <span
            className="shrink-0 rounded-full border px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider"
            style={{ color: cfg.color, background: cfg.bg, borderColor: cfg.border }}
          >
            {cfg.label}
          </span>
        )}
      </div>
      <p className="text-xs leading-relaxed text-text-muted">{item.description}</p>
      {/* Progress bar */}
      <div className="h-px w-full rounded bg-surface-3 overflow-hidden">
        <div
          className="h-full rounded transition-all duration-700"
          style={{ width: `${progress}%`, background: cfg.color, opacity: 0.6 }}
        />
      </div>
    </div>
  );
}
