import { cn } from "@/lib/cn";
import type { FeatureStatus } from "@/lib/data/features";
import type { StatusKey } from "@/lib/data/roadmap";

type ChipStatus = FeatureStatus | StatusKey | "coming-soon" | "concept";

interface StatusChipProps {
  status: ChipStatus;
  className?: string;
}

const CONFIG: Record<
  Exclude<ChipStatus, "planned">,
  { label: string; color: string; bg: string; border: string; dot: string }
> = {
  done: {
    label: "Done",
    color: "text-emerald-300",
    bg: "bg-emerald-500/10",
    border: "border-emerald-500/30",
    dot: "bg-emerald-400",
  },
  inprogress: {
    label: "In Progress",
    color: "text-accent",
    bg: "bg-accent/10",
    border: "border-accent/30",
    dot: "bg-accent",
  },
  "coming-soon": {
    label: "Coming Soon",
    color: "text-accent",
    bg: "bg-accent/10",
    border: "border-accent/30",
    dot: "bg-accent",
  },
  concept: {
    label: "Concept",
    color: "text-violet",
    bg: "bg-violet/10",
    border: "border-violet/30",
    dot: "bg-violet",
  },
};

export function StatusChip({ status, className }: StatusChipProps) {
  if (status === "planned") return null;

  const cfg = CONFIG[status];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider",
        cfg.color,
        cfg.bg,
        cfg.border,
        className
      )}
    >
      <span className={cn("h-1.5 w-1.5 rounded-full shrink-0", cfg.dot)} aria-hidden="true" />
      {cfg.label}
    </span>
  );
}
