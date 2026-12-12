import type { Metadata } from "next";
import { Gamepad2 } from "lucide-react";
import { SHOWCASE_PROJECTS } from "@/lib/data/showcase";
import { PageHeader } from "@/components/shared/PageHeader";
import { CTABand } from "@/components/shared/CTABand";
import { ShowcaseCard } from "@/components/showcase/ShowcaseCard";

export const metadata: Metadata = {
  title: "Showcase",
  description:
    "Games and scenes made with Nova and the Nova Editor, starting with the official 2D and 3D showcase projects.",
};

export default function ShowcasePage() {
  const official = SHOWCASE_PROJECTS.filter((p) => p.roadmapId);
  const community = SHOWCASE_PROJECTS.filter((p) => !p.roadmapId);

  return (
    <>
      <PageHeader
        eyebrow="Showcase"
        title="Made with Nova."
        description="Games and scenes built in the Nova Editor. The first entries are the team's own 2D and 3D showcase projects, which are being built alongside the engine."
      />

      <div className="mx-auto flex max-w-7xl flex-col gap-20 px-6 py-16 lg:px-10 lg:py-20">
        <section>
          <div className="mb-8 max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight text-text-primary">Official projects</h2>
            <p className="mt-3 text-base leading-relaxed text-text-muted">
              Built by the Nova team to prove the engine end to end, and shipped with Nova as projects
              you can open in the editor and learn from. Covers show a placeholder until there is a
              real screenshot.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {official.map((p) => (
              <ShowcaseCard key={p.id} project={p} />
            ))}
          </div>
        </section>

        <section>
          <h2 className="mb-8 text-3xl font-bold tracking-tight text-text-primary">From the community</h2>
          {community.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {community.map((p) => (
                <ShowcaseCard key={p.id} project={p} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center gap-4 rounded-xl border border-dashed border-border bg-surface-1/50 px-6 py-14 text-center">
              <span className="flex h-12 w-12 items-center justify-center rounded-lg border border-border bg-surface-2 text-text-muted">
                <Gamepad2 size={22} aria-hidden="true" />
              </span>
              <h3 className="text-lg font-semibold text-text-primary">Your project could be here</h3>
              <p className="max-w-lg text-sm leading-relaxed text-text-muted">
                Once Nova has its first release, games made with it will be featured here. Share
                what you build with the community and we&apos;ll add it to the showcase.
              </p>
            </div>
          )}
        </section>
      </div>

      <CTABand
        title="Build something with Nova."
        description="Follow the roadmap to see when the editor and showcase projects land."
        actions={[
          { label: "View roadmap", href: "/roadmap" },
          { label: "Join the community", href: "/community", variant: "secondary" },
        ]}
      />
    </>
  );
}
