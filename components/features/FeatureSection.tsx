import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { StatusChip } from "@/components/shared/StatusChip";
import type { Feature } from "@/lib/data/features";

interface FeatureSectionProps {
  feature: Feature;
  index: number;
}

export function FeatureSection({ feature, index }: FeatureSectionProps) {
  const isEven = index % 2 === 0;

  return (
    <section
      id={feature.anchor}
      className={`rounded-xl border border-border p-8 lg:p-12 scroll-mt-28 ${
        isEven ? "bg-surface-1" : "bg-surface-2"
      }`}
    >
      <div className="flex flex-wrap items-start gap-3 mb-6">
        <span className="text-[10px] font-mono text-text-dim uppercase tracking-widest">
          {String(index + 1).padStart(2, "0")}
        </span>
        <StatusChip status={feature.status} />
        {feature.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-border bg-surface-0 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-text-subtle"
          >
            {tag}
          </span>
        ))}
      </div>

      <h2 className="text-2xl font-black uppercase leading-tight text-text-primary lg:text-3xl mb-4">
        {feature.title}
      </h2>

      <p className="text-base leading-relaxed text-text-muted max-w-2xl mb-4">
        {feature.description}
      </p>

      <p className="text-sm leading-relaxed text-text-subtle max-w-2xl mb-6">
        {feature.detail}
      </p>

      <Link
        href={feature.docsHref}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:text-accent-bright transition-colors"
      >
        Read in docs <ChevronRight size={14} aria-hidden="true" />
      </Link>
    </section>
  );
}
