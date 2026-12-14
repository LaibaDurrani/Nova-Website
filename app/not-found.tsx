import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "404 — Page not found",
};

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-surface-0 bg-grid px-6 text-center">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 40% at 50% 50%, rgba(108,151,217,0.07) 0%, transparent 70%)",
        }}
      />
      <div className="relative z-10 space-y-6 max-w-lg">
        <span className="block font-mono text-[6rem] font-bold leading-none text-accent/40">
          404
        </span>
        <h1 className="text-3xl font-bold tracking-tight text-text-primary">
          Page not found.
        </h1>
        <p className="text-base text-text-muted">
          This page doesn&apos;t exist. It may have moved while the site is being built.
        </p>
        <div className="flex flex-wrap gap-3 justify-center pt-2">
          <Link
            href="/"
            className="rounded-md bg-accent px-6 py-3 text-sm font-semibold text-surface-0 transition hover:bg-accent-bright"
          >
            Back to home
          </Link>
          <Link
            href="/docs"
            className="rounded-md border border-border px-6 py-3 text-sm font-semibold text-text-primary transition hover:border-accent/40"
          >
            Read the docs
          </Link>
        </div>
      </div>
    </div>
  );
}
