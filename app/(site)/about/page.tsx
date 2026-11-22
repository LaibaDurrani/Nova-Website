import type { Metadata } from "next";
import { PageHeader } from "@/components/shared/PageHeader";
import { CTABand } from "@/components/shared/CTABand";

export const metadata: Metadata = {
  title: "About",
  description:
    "Nova is a data-oriented, ECS-based game engine written in C++.",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About"
        title="A principled approach to game engine design."
        description={
          "Nova is not competing with Unity or Unreal in scope — it is a " +
          "fully understood, principled architecture built to grow."
        }
      />

      <div className="mx-auto max-w-4xl px-6 py-16 lg:px-10 space-y-14">

        {/* Project overview */}
        <section>
          <h2 className="mb-5 text-xl font-black uppercase tracking-tight text-text-primary">
            The project
          </h2>
          <div className="space-y-4 text-base leading-relaxed text-text-muted">
            <p>
              Nova explores a data-oriented approach to game engine development — combining
              cache-friendly ECS architecture with an integrated graphical editor and native
              C++ gameplay logic. No language boundaries. No hidden conversion cost.
            </p>
            <p>
              The design premise is simple: use one language end to end. The engine is C++.
              Gameplay logic is C++. The editor will be C++. There is no bridge, no
              interpreter, and no JIT warmup.
            </p>
            <p>
              Nova is under active development. The website and documentation skeleton
              represent the first milestone. The ECS core is next.
            </p>
          </div>
        </section>

      </div>

      <CTABand
        eyebrow="Learn more"
        title="See what we're building."
        actions={[
          { label: "Features",  href: "/features" },
          { label: "Roadmap",   href: "/roadmap", variant: "secondary" },
        ]}
      />
    </>
  );
}
