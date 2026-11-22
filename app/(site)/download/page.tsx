import type { Metadata } from "next";
import { PageHeader } from "@/components/shared/PageHeader";
import { CTABand } from "@/components/shared/CTABand";
import { ComingSoonBadge } from "@/components/ui/ComingSoonBadge";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Download",
  description: "Nova is not yet available for download. Under active development.",
};

export default function DownloadPage() {
  return (
    <>
      <PageHeader
        eyebrow="Download"
        title="Coming Soon."
        status="coming-soon"
        description={
          "Nova is under active development. No binary or source release is available yet. " +
          "Follow the roadmap to track progress."
        }
      />

      <div className="mx-auto max-w-4xl px-6 py-16 lg:px-10 space-y-10">
        <div className="rounded-xl border border-accent/20 bg-accent/5 p-8 text-center space-y-5">
          <ComingSoonBadge size="lg" />
          <p className="text-base text-text-muted max-w-lg mx-auto">
            When Nova is ready for its first release, downloads will appear here for
            Windows and Linux. macOS support is not currently planned.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link href="/roadmap" className="inline-flex items-center gap-2 rounded border border-border px-5 py-2.5 text-sm font-medium text-text-muted transition hover:border-accent/40 hover:text-text-primary">
              View roadmap
            </Link>
            <Link href="/blog" className="inline-flex items-center gap-2 rounded bg-accent px-5 py-2.5 text-sm font-semibold text-surface-0 transition hover:bg-accent-bright">
              Follow the devlog
            </Link>
          </div>
        </div>

        {/* Platform targets */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {[
            { os: "Windows", note: "Target platform — planned" },
            { os: "Linux",   note: "Target platform — planned" },
          ].map((p) => (
            <div key={p.os} className="rounded-xl border border-border bg-surface-1 p-6 flex items-center gap-4">
              <span className="text-2xl font-black text-text-primary">{p.os}</span>
              <span className="rounded-full border border-border bg-surface-2 px-2.5 py-0.5 text-[10px] uppercase tracking-wider text-text-subtle">
                {p.note}
              </span>
            </div>
          ))}
        </div>
      </div>

      <CTABand
        eyebrow="In the meantime"
        title="Read the docs."
        description="The documentation covers the architecture, ECS concepts, and design goals — available now."
        actions={[
          { label: "Read the docs",  href: "/docs" },
          { label: "View roadmap",   href: "/roadmap", variant: "secondary" },
        ]}
      />
    </>
  );
}
