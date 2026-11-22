import type { Metadata } from "next";
import { SHOWCASE_ITEMS } from "@/lib/data/showcase";
import { PageHeader } from "@/components/shared/PageHeader";
import { CTABand } from "@/components/shared/CTABand";

export const metadata: Metadata = {
  title: "Showcase",
  description: "Planned 2D and 3D demonstration projects for Nova. No demos exist yet.",
};

export default function ShowcasePage() {
  return (
    <>
      <PageHeader
        eyebrow="Showcase"
        title="Demos, planned."
        description={
          "Demonstration games and scenes built with Nova are planned for a future milestone. " +
          "No demos exist yet — this page will be updated as they are built."
        }
      />

      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {SHOWCASE_ITEMS.map((item) => (
            <div
              key={item.id}
              className="flex flex-col gap-5 rounded-xl border border-border bg-surface-1 p-6"
            >
              {/* Placeholder visual */}
              <div className="flex h-48 items-center justify-center rounded-lg border border-dashed border-border bg-surface-0">
                <div className="text-center space-y-2">
                  <span className="block text-3xl font-black text-text-dim">{item.type}</span>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-text-dim">
                    no assets yet
                  </span>
                </div>
              </div>
              <div className="flex items-start justify-between gap-2">
                <h2 className="text-base font-semibold text-text-primary">{item.title}</h2>
              </div>
              <p className="text-sm leading-relaxed text-text-muted">{item.description}</p>
            </div>
          ))}
        </div>

        <p className="mt-10 text-center text-xs text-text-subtle">
          Showcase entries will be added when demonstration software exists.
          No screenshots, videos, or assets from unbuilt software will be shown.
        </p>
      </div>

      <CTABand
        eyebrow="Follow development"
        title="Watch the engine get built."
        description="Development updates are posted to the blog. The roadmap tracks each milestone."
        actions={[
          { label: "Read the blog", href: "/blog" },
          { label: "View roadmap",  href: "/roadmap", variant: "secondary" },
        ]}
      />
    </>
  );
}
