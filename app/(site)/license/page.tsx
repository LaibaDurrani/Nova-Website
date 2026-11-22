import type { Metadata } from "next";
import { PageHeader } from "@/components/shared/PageHeader";

export const metadata: Metadata = {
  title: "License",
  description: "Nova Engine license information.",
};

export default function LicensePage() {
  return (
    <>
      <PageHeader
        eyebrow="License"
        title="License."
        description="Licensing information for Nova Engine."
      />

      <div className="mx-auto max-w-2xl px-6 py-16 lg:px-10">
        <div className="rounded-xl border border-accent/20 bg-accent/5 p-8 space-y-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
            TODO
          </p>
          <p className="text-base text-text-muted leading-relaxed">
            The license for Nova Engine has not been finalised. This page will be
            updated when the repository is made public and a license is chosen.
          </p>
          <p className="text-sm text-text-subtle">
            For now, all source code is proprietary until a public license is applied.
          </p>
        </div>
      </div>
    </>
  );
}
