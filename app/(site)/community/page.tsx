import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/shared/PageHeader";
import { Card } from "@/components/shared/Card";
import { CTABand } from "@/components/shared/CTABand";
import { MessageSquare, GitBranch } from "lucide-react";

export const metadata: Metadata = {
  title: "Community",
  description: "Join the Nova community — GitHub Discussions and contributions.",
};

export default function CommunityPage() {
  return (
    <>
      <PageHeader
        eyebrow="Community"
        title="Build it together."
        description={
          "Nova is a small project with a growing community. " +
          "The best place to ask questions and follow development is GitHub Discussions."
        }
      />

      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10 space-y-14">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Card
            title="GitHub Discussions"
            description="Ask questions, share ideas, and follow development threads. TODO: link coming once the repo is public."
            // TODO: replace with real GitHub Discussions URL
            href="#github-discussions-todo"
            icon={<MessageSquare size={16} />}
            badge={
              <span className="rounded-full border border-border bg-surface-2 px-2 py-0.5 text-[9px] uppercase tracking-wider text-text-subtle">
                TODO
              </span>
            }
          />
          <Card
            title="Contribute"
            description="Help build the engine: code, documentation, and bug reports are all welcome."
            href="/contribute"
            icon={<GitBranch size={16} />}
          />
        </div>

        {/* Code of conduct placeholder */}
        <div className="rounded-xl border border-border bg-surface-1 p-8 max-w-2xl">
          <h2 className="mb-3 text-base font-semibold text-text-primary">Community guidelines</h2>
          <p className="text-sm leading-relaxed text-text-muted">
            Nova follows a respectful, constructive community standard. Contributions and
            questions are welcome. Harassment and bad-faith behaviour are not.
          </p>
          <p className="mt-3 text-xs text-text-subtle">
            Formal code of conduct will be linked once the repository is public.
          </p>
        </div>
      </div>

      <CTABand
        eyebrow="Get involved"
        title="Something to build together."
        actions={[
          { label: "Contribute", href: "/contribute" },
        ]}
      />
    </>
  );
}
