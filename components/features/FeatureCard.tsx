import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { StatusChip } from "@/components/shared/StatusChip";
import type { Feature } from "@/lib/data/features";

export function FeatureCard({ feature }: { feature: Feature }) {
  return (
    <article
      id={feature.anchor}
      className="flex scroll-mt-24 flex-col gap-3 rounded-xl border border-border bg-surface-1 p-6 lg:p-8"
    >
      <div className="flex flex-wrap items-center gap-3">
        <h3 className="text-xl font-bold text-text-primary">{feature.title}</h3>
        <StatusChip status={feature.status} />
      </div>
      <p className="text-base leading-relaxed text-text-muted">{feature.description}</p>
      <p className="flex-1 text-sm leading-relaxed text-text-subtle">{feature.detail}</p>
      {feature.docsHref && (
        <Link
          href={feature.docsHref}
          className="mt-1 inline-flex w-fit items-center gap-1 text-sm font-semibold text-accent transition-colors hover:text-accent-bright"
        >
          Read in docs <ChevronRight size={15} aria-hidden="true" />
        </Link>
      )}
    </article>
  );
}
