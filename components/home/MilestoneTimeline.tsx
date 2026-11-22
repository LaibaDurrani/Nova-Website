import Link from "next/link";
import { ROADMAP_ITEMS, STATUS_CONFIG, PHASE_LABELS } from "@/lib/data/roadmap";

// Show one entry per phase (phase 1–4) — compact horizontal strip
export function MilestoneTimeline() {
  const phases = [1, 2, 3, 4] as const;

  return (
    <div className="rounded-xl border border-border bg-surface-1 p-6">
      <div className="mb-5 flex items-center justify-between gap-4">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-text-subtle">
          Development roadmap
        </p>
        <Link
          href="/roadmap"
          className="text-[11px] font-medium text-accent hover:text-accent-bright transition-colors"
        >
          Full roadmap →
        </Link>
      </div>

      <div className="relative">
        {/* Connecting line */}
        <div className="absolute left-4 top-4 bottom-4 w-px bg-border" aria-hidden="true" />

        <ol className="space-y-4 pl-10">
          {phases.map((phase) => {
            const items = ROADMAP_ITEMS.filter((r) => r.phase === phase);
            const hasInProgress = items.some((r) => r.status === "inprogress");
            const allDone = items.every((r) => r.status === "done");
            const cfg = allDone
              ? STATUS_CONFIG.done
              : hasInProgress
                ? STATUS_CONFIG.inprogress
                : STATUS_CONFIG.planned;

            return (
              <li key={phase} className="relative flex items-start gap-4">
                {/* Node */}
                <span
                  className="absolute -left-6 mt-1 h-2.5 w-2.5 rounded-full border-2 border-surface-0"
                  style={{ background: cfg.color }}
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-semibold text-text-primary leading-snug">
                    {PHASE_LABELS[phase]}
                  </p>
                  <p className="mt-0.5 text-[10px] text-text-subtle">
                    {items.map((i) => i.label).join(" · ")}
                  </p>
                </div>
                {(allDone || hasInProgress) && (
                  <span
                    className="ml-auto shrink-0 rounded-full px-2.5 py-0.5 text-[9px] font-semibold uppercase tracking-wider border"
                    style={{ color: cfg.color, background: cfg.bg, borderColor: cfg.border }}
                  >
                    {cfg.label}
                  </span>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
