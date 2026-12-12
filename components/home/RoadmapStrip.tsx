import { ROADMAP_ITEMS, PHASE_LABELS, STATUS_CONFIG, PHASES } from "@/lib/data/roadmap";

/** Compact four-phase progress strip for the home page. */
export function RoadmapStrip() {
  return (
    <ol className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {PHASES.map((phase) => {
        const items = ROADMAP_ITEMS.filter((r) => r.phase === phase);
        const done = items.filter((r) => r.status === "done").length;
        const status =
          done === items.length ? "done" : items.some((r) => r.status !== "planned") ? "inprogress" : "planned";
        const cfg = STATUS_CONFIG[status];
        const [title, name] = PHASE_LABELS[phase].split(" — ");

        return (
          <li
            key={phase}
            className="flex flex-col gap-4 rounded-xl border bg-surface-1 p-5"
            style={{ borderColor: status === "planned" ? undefined : cfg.border }}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-xs uppercase tracking-widest text-text-subtle">{title}</span>
              <span
                className="rounded-full border px-2.5 py-0.5 text-xs font-medium"
                style={{ color: cfg.color, background: cfg.bg, borderColor: cfg.border }}
              >
                {cfg.label}
              </span>
            </div>
            <h3 className="text-lg font-bold text-text-primary">{name}</h3>
            <ul className="flex flex-col gap-1.5 text-sm text-text-muted">
              {items.map((item) => (
                <li key={item.id} className="flex items-center gap-2">
                  <span
                    className="h-1.5 w-1.5 shrink-0 rounded-full"
                    style={{ background: STATUS_CONFIG[item.status].color }}
                    aria-hidden="true"
                  />
                  {item.label}
                </li>
              ))}
            </ul>
          </li>
        );
      })}
    </ol>
  );
}
