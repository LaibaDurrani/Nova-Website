import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "404 — Page not found",
};

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-surface-0 bg-grid px-6 pt-[var(--header-h)] text-center">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 40% at 50% 50%, rgba(56,189,248,0.07) 0%, transparent 70%)",
        }}
      />
      <div className="relative z-10 space-y-6 max-w-lg">
        <span className="block text-[6rem] font-black leading-none text-text-dim">
          404
        </span>
        <h1 className="text-2xl font-black uppercase tracking-tight text-gradient-blue">
          Page not found.
        </h1>
        <p className="text-base text-text-muted">
          This page doesn&apos;t exist — or not yet. Nova is under active development
          and some pages may not be built yet.
        </p>
        <div className="flex flex-wrap gap-3 justify-center pt-2">
          <Link
            href="/"
            className="rounded bg-accent px-6 py-3 text-sm font-semibold uppercase tracking-wider text-surface-0 transition hover:bg-accent-bright"
          >
            Back to home
          </Link>
          <Link
            href="/docs"
            className="rounded border border-border px-6 py-3 text-sm font-medium uppercase tracking-wider text-text-muted transition hover:border-accent/40 hover:text-text-primary"
          >
            Read the docs
          </Link>
        </div>
      </div>
    </div>
  );
}
