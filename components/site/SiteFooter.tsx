import Link from "next/link";
import { GitBranch } from "lucide-react";
import { FOOTER_COLUMNS, SOCIAL_LINKS } from "@/lib/data/footer";

// Icon map — only GitHub exists for now; extend as social links are added.
const SOCIAL_ICONS = {
  github:  <GitBranch size={15} aria-hidden="true" />,
  twitter: null,
  discord: null,
} as const;

export function SiteFooter() {
  return (
    <footer className="relative border-t border-border bg-surface-0">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10">

        {/* ── 4-column grid ── */}
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr] lg:gap-16">

          {/* Brand column */}
          <div className="col-span-2 lg:col-span-1 flex flex-col gap-5">
            {/* Wordmark */}
            <Link
              href="/"
              aria-label="Nova home"
              className="group flex items-center gap-3 w-fit"
            >
              <span
                aria-hidden="true"
                className="grid grid-cols-3 gap-[3px] opacity-90 group-hover:opacity-100 transition-opacity"
              >
                {[1, 0.6, 0.3, 0.6, 1, 0.6, 0.3, 0.6, 1].map((o, i) => (
                  <span
                    key={i}
                    className="h-[5px] w-[5px] rounded-[1px] bg-accent"
                    style={{ opacity: o }}
                  />
                ))}
              </span>
              <span className="text-sm font-black uppercase tracking-[0.25em] text-text-primary">
                NOVA
              </span>
            </Link>

            <p className="text-xs leading-relaxed text-text-subtle max-w-xs">
              A lightweight, ECS-based game engine written in C++.
              A lightweight, ECS-based game engine written in C++.
            </p>

            <p className="text-[11px] text-text-dim">
              Under active development. Nothing is released yet.
            </p>

            {/* Social icons */}
            {SOCIAL_LINKS.length > 0 && (
              <div className="flex items-center gap-3 mt-1">
                {SOCIAL_LINKS.map((s) => {
                  const icon = SOCIAL_ICONS[s.icon];
                  if (!icon) return null;
                  return (
                    <Link
                      key={s.label}
                      href={s.href}
                      aria-label={s.label}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex h-7 w-7 items-center justify-center rounded border border-border text-text-subtle transition-all duration-200 hover:border-accent/40 hover:text-accent"
                    >
                      {icon}
                    </Link>
                  );
                })}
              </div>
            )}
          </div>

          {/* Link columns */}
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.heading} className="flex flex-col gap-4">
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-text-subtle">
                {col.heading}
              </span>
              <ul className="flex flex-col gap-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      target={l.external ? "_blank" : undefined}
                      rel={l.external ? "noopener noreferrer" : undefined}
                      className="group flex items-center gap-1.5 text-xs text-text-muted transition-colors hover:text-text-primary"
                    >
                      {l.label}
                      {l.badge && (
                        <span className="rounded-full border border-border bg-surface-2 px-1.5 py-0.5 text-[9px] uppercase tracking-wider text-text-subtle">
                          {l.badge}
                        </span>
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* ── Bottom bar ── */}
        <div className="mt-14 flex flex-col gap-2 border-t border-border pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[11px] text-text-dim">
            © 2026 Nova Engine
          </p>
          <p className="text-[11px] text-text-dim">
            Built with C++
          </p>
        </div>
      </div>
    </footer>
  );
}
