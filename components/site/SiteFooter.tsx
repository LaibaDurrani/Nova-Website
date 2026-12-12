import Link from "next/link";
import { FOOTER_COLUMNS } from "@/lib/data/footer";
import { LogoMark } from "@/components/site/LogoMark";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-surface-0">
      <div className="mx-auto max-w-7xl px-6 py-14 lg:px-10">
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:grid-cols-[2fr_1fr_1fr_1fr] lg:gap-16">
          {/* Brand */}
          <div className="col-span-2 flex flex-col gap-4 sm:col-span-3 lg:col-span-1">
            <Link href="/" aria-label="Nova home" className="flex w-fit items-center gap-3">
              <LogoMark />
              <span className="text-sm font-black uppercase tracking-[0.25em] text-text-primary">NOVA</span>
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-text-muted">
              A lightweight ECS game engine with a built-in editor, written entirely in C++.
            </p>
            <p className="inline-flex w-fit items-center gap-2 rounded-full border border-accent/25 bg-accent/5 px-3 py-1 text-xs font-medium text-accent">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
              In development · no release yet
            </p>
          </div>

          {FOOTER_COLUMNS.map((col) => (
            <div key={col.heading} className="flex flex-col gap-4">
              <h2 className="text-xs font-semibold uppercase tracking-[0.15em] text-text-subtle">
                {col.heading}
              </h2>
              <ul className="flex flex-col gap-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      {...(l.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="text-sm text-text-muted transition-colors hover:text-text-primary"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-border pt-6 text-xs text-text-subtle sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Nova Engine</p>
          <p>
            A final year project at{" "}
            <Link href="/about" className="text-text-muted hover:text-text-primary">NUST SEECS</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
