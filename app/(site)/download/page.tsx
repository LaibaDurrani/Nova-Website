import type { Metadata } from "next";
import Link from "next/link";
import { Monitor, Terminal, ChevronRight } from "lucide-react";
import { PageHeader } from "@/components/shared/PageHeader";
import { CTABand } from "@/components/shared/CTABand";

export const metadata: Metadata = {
  title: "Download",
  description: "Get Nova for Windows. There is no packaged release yet, but you can build the engine and editor from source today.",
};

const PLATFORMS = [
  {
    os: "Windows",
    icon: Monitor,
    note: "Windows 10 or 11, 64-bit · OpenGL 3.3",
    action: { label: "Build from source", href: "/docs/getting-started/installation" },
    status: "No installer yet. Building takes Visual Studio, vcpkg and CMake.",
  },
  {
    os: "Linux",
    icon: Terminal,
    note: "Planned",
    action: null,
    status: "Linux support is planned. Parts of the code already support it.",
  },
];

export default function DownloadPage() {
  return (
    <>
      <PageHeader
        eyebrow="Download"
        title="Download Nova."
        description="There is no packaged release yet. You can build the engine and editor from source on Windows today, and installers will be available here once the first version ships."
      />

      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-6 py-16 lg:px-10 lg:py-20">
        <div className="grid max-w-4xl grid-cols-1 gap-5 sm:grid-cols-2">
          {PLATFORMS.map(({ os, icon: Icon, note, action, status }) => (
            <div key={os} className="flex flex-col gap-5 rounded-xl border border-border bg-surface-1 p-6">
              <div className="flex items-center gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-lg border border-border bg-surface-2 text-text-muted">
                  <Icon size={22} aria-hidden="true" />
                </span>
                <div>
                  <h2 className="text-xl font-bold text-text-primary">{os}</h2>
                  <p className="text-sm text-text-subtle">{note}</p>
                </div>
              </div>
              <p className="flex-1 text-sm leading-relaxed text-text-muted">{status}</p>
              {action ? (
                <Link
                  href={action.href}
                  className="inline-flex items-center justify-center gap-1.5 rounded-md bg-accent px-5 py-2.5 text-sm font-semibold text-surface-0 transition-colors hover:bg-accent-bright"
                >
                  {action.label} <ChevronRight size={15} aria-hidden="true" />
                </Link>
              ) : (
                <span
                  aria-disabled="true"
                  className="inline-flex cursor-not-allowed items-center justify-center rounded-md border border-border bg-surface-2 px-5 py-2.5 text-sm font-semibold text-text-subtle"
                >
                  Not available yet
                </span>
              )}
            </div>
          ))}
        </div>

        <div className="max-w-4xl rounded-xl border border-border bg-surface-1 p-6 text-sm leading-relaxed text-text-muted">
          <h2 className="mb-2 text-base font-semibold text-text-primary">What you get</h2>
          <ul className="flex list-disc flex-col gap-1 pl-5">
            <li>The Nova Editor</li>
            <li>The engine libraries: Core, Platform, Graphics, Physics, World and Runtime</li>
            <li>The engine SDK the editor uses to compile your C++ behaviors and build your game</li>
          </ul>
          <p className="mt-4">
            The first release will add an installer and 2D and 3D showcase projects to learn from.
            macOS is not planned.{" "}
            <Link href="/docs/about/system-requirements" className="inline-flex items-center font-semibold text-accent hover:text-accent-bright">
              System requirements <ChevronRight size={14} aria-hidden="true" />
            </Link>
          </p>
        </div>
      </div>

      <CTABand
        title="Want to know when the installer ships?"
        description="Releases will be announced on the devlog, which also has an RSS feed."
        actions={[
          { label: "Read the devlog", href: "/blog" },
          { label: "View roadmap", href: "/roadmap", variant: "secondary" },
        ]}
      />
    </>
  );
}
