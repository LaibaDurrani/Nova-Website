import Link from "next/link";
import { FEATURES } from "@/lib/data/features";
import { StatusChip } from "@/components/shared/StatusChip";
import { ArrowRight } from "lucide-react";

export function FeatureGrid() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {FEATURES.map((f) => (
        <Link
          key={f.id}
          href={`/features#${f.anchor}`}
          className="group flex flex-col gap-3 rounded-xl border border-border bg-surface-1 p-6 transition-all duration-200 hover:border-accent/40 hover:bg-surface-2"
        >
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-sm font-semibold text-text-primary leading-snug">
              {f.shortTitle}
            </h3>
            <StatusChip status={f.status} />
          </div>
          <p className="text-xs leading-relaxed text-text-muted flex-1">
            {f.description}
          </p>
          <span className="flex items-center gap-1 text-xs font-medium text-accent opacity-0 transition-opacity group-hover:opacity-100">
            Learn more <ArrowRight size={11} aria-hidden="true" />
          </span>
        </Link>
      ))}
    </div>
  );
}
