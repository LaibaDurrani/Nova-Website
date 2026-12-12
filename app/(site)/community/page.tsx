import type { Metadata } from "next";
import Link from "next/link";
import { Code2, FileText, Bug, MessageSquare, ChevronRight } from "lucide-react";
import { PageHeader } from "@/components/shared/PageHeader";
import { Card } from "@/components/shared/Card";
import { CTABand } from "@/components/shared/CTABand";
import { GITHUB_URL } from "@/lib/data/nav";

export const metadata: Metadata = {
  title: "Community",
  description: "Get involved with Nova: contribute code or docs, report issues, and follow development.",
};

const WAYS = [
  {
    title: "Write code",
    description: "Help build the ECS core, platform layer, graphics, physics or editor. Everything is C++.",
    href: "/docs/community/contributing",
    icon: <Code2 size={18} />,
  },
  {
    title: "Improve the docs",
    description: "Explain a concept better, fix a mistake, or fill a gap. Docs are MDX files.",
    href: "/docs/community/writing-docs",
    icon: <FileText size={18} />,
  },
  {
    title: "Report issues",
    description: "Found a bug, or something in the docs that does not make sense? Tell us.",
    href: GITHUB_URL ? `${GITHUB_URL}/issues` : "/docs/community/contributing",
    external: Boolean(GITHUB_URL),
    icon: <Bug size={18} />,
  },
  ...(GITHUB_URL
    ? [{
        title: "Discussions",
        description: "Ask questions, share ideas and follow development threads.",
        href: `${GITHUB_URL}/discussions`,
        external: true,
        icon: <MessageSquare size={18} />,
      }]
    : []),
];

const STEPS = [
  { title: "Learn the design", body: "Read the architecture overview, especially the rule that layers depend on Core, never the other way round.", href: "/docs/engine-details/architecture" },
  { title: "Open an issue first", body: "For anything bigger than a small fix, describe the change before writing code, so work is not duplicated." },
  { title: "Send a pull request", body: "Explain what changed and why, link the issue, and include tests for changes to Core." },
];

export default function CommunityPage() {
  return (
    <>
      <PageHeader
        eyebrow="Community"
        title="Help build Nova."
        description="Nova is an open project. Code, documentation and bug reports are all welcome, and you don't need to be an engine expert to help."
      />

      <div className="mx-auto flex max-w-7xl flex-col gap-20 px-6 py-16 lg:px-10 lg:py-20">
        <section>
          <h2 className="mb-8 text-3xl font-bold tracking-tight text-text-primary">Ways to contribute</h2>
          <div className={`grid grid-cols-1 gap-5 sm:grid-cols-2 ${WAYS.length > 3 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
            {WAYS.map((w) => (
              <Card key={w.title} title={w.title} description={w.description} href={w.href} external={w.external} icon={w.icon} />
            ))}
          </div>
          {!GITHUB_URL && (
            <p className="mt-5 text-sm text-text-subtle">
              The source repository, issue tracker and discussions will be linked here once the repository is public.
            </p>
          )}
        </section>

        <section className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="mb-8 text-3xl font-bold tracking-tight text-text-primary">How to start</h2>
            <ol className="flex flex-col gap-6">
              {STEPS.map((s, i) => (
                <li key={s.title} className="flex gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-accent/30 bg-accent/10 text-sm font-bold text-accent">
                    {i + 1}
                  </span>
                  <div className="flex flex-col gap-1">
                    <h3 className="text-base font-semibold text-text-primary">{s.title}</h3>
                    <p className="text-sm leading-relaxed text-text-muted">{s.body}</p>
                    {s.href && (
                      <Link href={s.href} className="inline-flex w-fit items-center gap-1 text-sm font-semibold text-accent hover:text-accent-bright">
                        Architecture overview <ChevronRight size={15} aria-hidden="true" />
                      </Link>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="h-fit rounded-xl border border-border bg-surface-1 p-8">
            <h2 className="mb-3 text-xl font-bold text-text-primary">Community guidelines</h2>
            <p className="text-sm leading-relaxed text-text-muted">
              Be respectful and constructive. Questions from beginners are as welcome as patches from
              experts. Harassment and bad-faith behaviour are not tolerated.
            </p>
            <p className="mt-3 text-sm text-text-subtle">
              A formal code of conduct will be published with the repository.
            </p>
          </div>
        </section>
      </div>

      <CTABand
        title="Stay up to date."
        description="Development updates are posted to the devlog as each milestone lands."
        actions={[
          { label: "Read the devlog", href: "/blog" },
          { label: "View roadmap", href: "/roadmap", variant: "secondary" },
        ]}
      />
    </>
  );
}
