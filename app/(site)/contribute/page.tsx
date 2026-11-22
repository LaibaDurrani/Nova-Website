import type { Metadata } from "next";
import { PageHeader } from "@/components/shared/PageHeader";
import { Card } from "@/components/shared/Card";
import { CTABand } from "@/components/shared/CTABand";
import { Code2, FileText, Bug } from "lucide-react";

export const metadata: Metadata = {
  title: "Contribute",
  description: "Contribute to Nova: code, documentation, or bug reports. All in C++.",
};

export default function ContributePage() {
  return (
    <>
      <PageHeader
        eyebrow="Contribute"
        title="Help build Nova."
        description={
          "Contributions are welcome. " +
          "Code is C++, documentation is Markdown and MDX."
        }
      />

      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10 space-y-14">
        <div id="code" className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Card
            title="Write code"
            description="Help build the engine: ECS core, platform layer, graphics pipeline, or editor. All C++. TODO: link to contribution guide when repo is public."
            href="#code"
            icon={<Code2 size={16} />}
          />
          <Card
            title="Write docs"
            description="Improve guides, explain ECS concepts, and help others understand the architecture. Docs are Markdown and MDX."
            href="#document"
            icon={<FileText size={16} />}
          />
          <Card
            title="Report issues"
            description="Found a bug or a gap in the docs? Open an issue on GitHub. TODO: link to issue tracker when repo is public."
            href="#report"
            icon={<Bug size={16} />}
          />
        </div>

        {/* How to start */}
        <section className="rounded-xl border border-border bg-surface-1 p-8 max-w-2xl">
          <h2 className="mb-4 text-base font-semibold uppercase tracking-wide text-text-primary">
            How to start
          </h2>
          <ol className="space-y-3 text-sm text-text-muted list-decimal list-inside">
            <li>
              Read the{" "}
              <a href="/docs/about/introduction" className="text-accent hover:text-accent-bright transition-colors">
                introduction docs
              </a>{" "}
              to understand the architecture.
            </li>
            <li>
              {/* TODO: replace with real GitHub URL */}
              Find the repository on GitHub (TODO — link when public) and read the
              contribution guide in <code className="font-mono text-text-muted">CONTRIBUTING.md</code>.
            </li>
            <li>Open an issue before starting a large change to avoid duplicate work.</li>
            <li>Submit a pull request with a clear description of what changed and why.</li>
          </ol>
        </section>
      </div>

      <CTABand
        eyebrow="Questions?"
        title="Join the community."
        actions={[
          { label: "Community", href: "/community" },
        ]}
      />
    </>
  );
}
