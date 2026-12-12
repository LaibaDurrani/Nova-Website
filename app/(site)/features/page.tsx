import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { FEATURES, FEATURE_CATEGORIES } from "@/lib/data/features";
import { PageHeader } from "@/components/shared/PageHeader";
import { FeatureCard } from "@/components/features/FeatureCard";
import { LayerStack } from "@/components/features/LayerStack";
import { CTABand } from "@/components/shared/CTABand";

export const metadata: Metadata = {
  title: "Features",
  description:
    "Nova's features: sparse-set ECS storage, signature-based systems, gameplay in C++, an integrated " +
    "editor and 2D games on Windows, with 3D and Linux planned. Plus the layered architecture behind them.",
};

export default function FeaturesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Features"
        title="What Nova can do."
        description="Each feature is marked done, in progress or planned. Most link to the docs page that explains how to use it."
      >
        <nav aria-label="Feature categories" className="flex flex-wrap gap-2">
          {[...FEATURE_CATEGORIES, { id: "architecture", title: "Architecture" }].map((c) => (
            <a
              key={c.id}
              href={`#${c.id}`}
              className="rounded-full border border-border bg-surface-1 px-4 py-1.5 text-sm text-text-muted transition-colors hover:border-accent/40 hover:text-text-primary"
            >
              {c.title}
            </a>
          ))}
        </nav>
      </PageHeader>

      <div className="mx-auto flex max-w-7xl flex-col gap-20 px-6 py-16 lg:px-10 lg:py-20">
        {FEATURE_CATEGORIES.map((cat) => {
          const items = FEATURES.filter((f) => f.category === cat.id);
          return (
            <section key={cat.id} id={cat.id} className="scroll-mt-24">
              <div className="mb-8 max-w-2xl">
                <h2 className="text-3xl font-bold tracking-tight text-text-primary">{cat.title}</h2>
                <p className="mt-2 text-base text-text-muted">{cat.description}</p>
              </div>
              <div className={`grid grid-cols-1 gap-5 ${items.length === 1 ? "" : items.length % 3 === 0 ? "md:grid-cols-2 xl:grid-cols-3" : "md:grid-cols-2"}`}>
                {items.map((f) => (
                  <FeatureCard key={f.id} feature={f} />
                ))}
              </div>
            </section>
          );
        })}

        {/* Architecture */}
        <section id="architecture" className="scroll-mt-24">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
            <div className="flex flex-col gap-4">
              <h2 className="text-3xl font-bold tracking-tight text-text-primary">Architecture</h2>
              <p className="text-base leading-relaxed text-text-muted">
                Nova is a small Core with layers on top. Core holds the ECS, behaviors and math types.
                Platform, Graphics and Physics build on Core, World builds on those, and Runtime ties
                them together into the game loop. No module depends on one above it.
              </p>
              <p className="text-base leading-relaxed text-text-muted">
                The Editor sits on top of everything and uses the same interfaces as gameplay code, so
                anything the editor can do, your game can do too.
              </p>
              <Link
                href="/docs/engine-details/architecture"
                className="inline-flex w-fit items-center gap-1 text-sm font-semibold text-accent transition-colors hover:text-accent-bright"
              >
                Architecture docs <ChevronRight size={15} aria-hidden="true" />
              </Link>
            </div>
            <LayerStack />
          </div>
        </section>
      </div>

      <CTABand
        title="Start building."
        description="Install Nova and make your first game, or read how the engine works inside."
        actions={[
          { label: "Get started", href: "/docs/getting-started/installation" },
          { label: "View roadmap", href: "/roadmap", variant: "secondary" },
        ]}
      />
    </>
  );
}
