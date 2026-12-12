import { cn } from "@/lib/cn";

export type DocStatusKey = "design" | "in-progress" | "implemented";

const CONFIG: Record<DocStatusKey, { label: string; note: string; className: string; dot: string }> = {
  design: {
    label: "Design",
    note: "Describes intended behaviour. Not implemented yet; details may change.",
    className: "text-violet border-violet/30 bg-violet/10",
    dot: "bg-violet",
  },
  "in-progress": {
    label: "In progress",
    note: "Partially implemented. Details may change.",
    className: "text-accent border-accent/30 bg-accent/10",
    dot: "bg-accent",
  },
  implemented: {
    label: "Implemented",
    note: "Matches the code in the repository.",
    className: "text-success border-success/30 bg-success/10",
    dot: "bg-success",
  },
};

/** Badge shown under a docs page title, driven by the `status` frontmatter field. */
export function DocStatus({ status }: { status: DocStatusKey }) {
  const cfg = CONFIG[status];
  return (
    <p className="not-prose flex flex-wrap items-center gap-2 text-sm text-fd-muted-foreground">
      <span
        className={cn(
          "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wider",
          cfg.className
        )}
      >
        <span className={cn("h-1.5 w-1.5 shrink-0 rounded-full", cfg.dot)} aria-hidden="true" />
        {cfg.label}
      </span>
      {cfg.note}
    </p>
  );
}
