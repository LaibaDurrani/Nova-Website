import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { PageHeader } from "@/components/shared/PageHeader";

export const metadata: Metadata = {
  title: "License",
  description: "Nova is free and open source under the MIT License.",
};

const RIGHTS = [
  { title: "Use", body: "Run Nova for any purpose, including commercial projects." },
  { title: "Study and change", body: "Read the source and modify it however you like." },
  { title: "Share and sell", body: "Distribute Nova or your changed version, free or paid, open or closed source." },
];

export default function LicensePage() {
  return (
    <>
      <PageHeader
        eyebrow="License"
        title="Free and open source."
        description="Nova is licensed under the MIT License. The full text is in the LICENSE file at the root of the engine repository."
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
            <h2 className="text-base font-semibold text-text-primary">The one condition: keep the notice</h2>
            <p>
              If you distribute Nova, or a substantial part of it, include its copyright notice and the
              MIT License text. You do not have to publish your own source code.
            </p>
            <h2 className="mt-2 text-base font-semibold text-text-primary">Games made with Nova</h2>
            <p>
              Your game is yours. You can release it under any license, closed or open source, and
              sell it. Because a Nova game links the engine libraries into its executable, include
              Nova&apos;s license notice with the game, for example in its credits or a third-party
              notices file.
            </p>
            <h2 className="mt-2 text-base font-semibold text-text-primary">No warranty</h2>
            <p>
              Nova is provided &ldquo;as is&rdquo;, without warranty of any kind. The authors are not
              liable for any claim or damages arising from its use.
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
                href="https://opensource.org/license/mit"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-accent transition-colors hover:text-accent-bright"
              >
                Full MIT License text <ChevronRight size={14} aria-hidden="true" />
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
