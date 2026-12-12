import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { PageHeader } from "@/components/shared/PageHeader";

export const metadata: Metadata = {
  title: "License",
  description: "Nova is free and open source under the GNU General Public License, version 3 (GPL v3).",
};

const RIGHTS = [
  { title: "Use", body: "Run Nova for any purpose, including commercial projects." },
  { title: "Study and change", body: "Read the source and modify it however you like." },
  { title: "Share", body: "Give copies of Nova, or your changed version, to anyone." },
];

export default function LicensePage() {
  return (
    <>
      <PageHeader
        eyebrow="License"
        title="Free and open source."
        description="Nova is licensed under the GNU General Public License, version 3 (GPL v3). The full text is in the LICENSE file at the root of the engine repository."
      />

      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <div className="flex max-w-3xl flex-col gap-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {RIGHTS.map((r) => (
              <div key={r.title} className="rounded-xl border border-border bg-surface-1 p-6">
                <h2 className="mb-1.5 text-base font-semibold text-text-primary">{r.title}</h2>
                <p className="text-sm leading-relaxed text-text-muted">{r.body}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-4 rounded-xl border border-border bg-surface-1 p-8 text-sm leading-relaxed text-text-muted">
            <h2 className="text-base font-semibold text-text-primary">The one condition: share alike</h2>
            <p>
              If you distribute Nova, or a modified version of it, you must make its source code
              available under the same GPL v3 terms.
            </p>
            <h2 className="mt-2 text-base font-semibold text-text-primary">Games made with Nova</h2>
            <p>
              A Nova game links the engine libraries into its executable. Under the GPL, distributing
              such a game means distributing it under GPL-compatible terms, with its source code. If
              you plan to release a closed-source game, check the license terms carefully first.
            </p>
            <h2 className="mt-2 text-base font-semibold text-text-primary">Third-party libraries</h2>
            <p>
              Nova uses libraries such as GLFW, Box2D and Dear ImGui, each under its own license. The
              full list is in the documentation.
            </p>
            <div className="mt-2 flex flex-wrap gap-x-6 gap-y-2">
              <Link
                href="/docs/about/license"
                className="inline-flex items-center gap-1 font-semibold text-accent transition-colors hover:text-accent-bright"
              >
                License details and libraries <ChevronRight size={14} aria-hidden="true" />
              </Link>
              <a
                href="https://www.gnu.org/licenses/gpl-3.0.html"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-accent transition-colors hover:text-accent-bright"
              >
                Full GPL v3 text <ChevronRight size={14} aria-hidden="true" />
              </a>
            </div>
          </div>

          <p className="text-xs text-text-subtle">
            This page is a plain-language summary, not legal advice. The license text is what applies.
          </p>
        </div>
      </div>
    </>
  );
}
