import type { Metadata } from "next";
import { FEATURES } from "@/lib/data/features";
import { PageHeader } from "@/components/shared/PageHeader";
import { FeatureSection } from "@/components/features/FeatureSection";
import { StickyFeatureNav } from "@/components/features/StickyFeatureNav";
import { CTABand } from "@/components/shared/CTABand";

export const metadata: Metadata = {
  title: "Features",
  description:
    "Every design decision in Nova: sparse-set storage, direct iteration, native C++ scripting, " +
    "integrated editor, 2D, 3D, and cross-platform support. All planned.",
};

export default function FeaturesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Features"
        title="Engineered from the core."
        description="Seven design decisions that define how Nova works. Every item below is planned — nothing is released yet."
      />

      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <div className="flex gap-12 lg:items-start">
          {/* Sticky side nav — client component for active-link tracking */}
          <StickyFeatureNav />

          {/* Feature sections */}
          <div className="flex-1 space-y-6 min-w-0">
            {FEATURES.map((feature, i) => (
              <FeatureSection key={feature.id} feature={feature} index={i} />
            ))}
          </div>
        </div>
      </div>

      <CTABand
        eyebrow="Understand the full picture"
        title="See how the layers fit together."
        description="Features live inside a layered architecture. Core is ECS. Everything else builds on top."
        actions={[
          { label: "Architecture", href: "/architecture" },
        ]}
      />
    </>
  );
}
