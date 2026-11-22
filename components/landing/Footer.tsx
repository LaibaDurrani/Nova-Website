import Link from "next/link";

// TODO: replace with real GitHub URL when available
const GITHUB_URL = "";

const footerLinks = [
  {
    heading: "Site",
    links: [
      { label: "Overview",      href: "/#about" },
      { label: "Features",      href: "/#features" },
      { label: "Architecture",  href: "/#architecture" },
      { label: "Roadmap",       href: "/#roadmap" },
    ],
  },
  {
    heading: "Docs",
    links: [
      { label: "Introduction",  href: "/docs/about/introduction" },
      { label: "Concepts",      href: "/docs" },
      { label: "Architecture",  href: "/docs" },
      { label: "API Reference", href: "/docs" },
    ],
  },
  {
    heading: "Project",
    links: [
      ...(GITHUB_URL ? [{ label: "GitHub", href: GITHUB_URL }] : []),
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative border-t border-border bg-surface-0">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <div className="grid grid-cols-2 gap-12 lg:grid-cols-[2fr_1fr_1fr_1fr]">

          {/* Brand */}
          <div className="col-span-2 lg:col-span-1 flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="grid grid-cols-3 gap-[3px]">
                {[1, 0.6, 0.3, 0.6, 1, 0.6, 0.3, 0.6, 1].map((o, i) => (
                  <span
                    key={i}
                    className="h-[5px] w-[5px] rounded-[1px] bg-accent"
                    style={{ opacity: o }}
                  />
                ))}
              </span>
              <span className="text-sm font-black uppercase tracking-[0.25em] text-text-primary">NOVA</span>
            </div>
            <p className="text-xs leading-relaxed text-text-subtle max-w-xs">
              A lightweight, ECS-based game engine written in C++.
            </p>
            <p className="text-[11px] text-text-dim">
              Under active development. Nothing is released yet.
            </p>
          </div>

          {/* Link columns */}
          {footerLinks.map((col) => (
            <div key={col.heading} className="flex flex-col gap-4">
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-text-subtle">
                {col.heading}
              </span>
              <ul className="flex flex-col gap-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      target={"external" in l && l.external ? "_blank" : undefined}
                      rel={"external" in l && l.external ? "noopener noreferrer" : undefined}
                      className="text-xs text-text-muted transition-colors hover:text-text-primary"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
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
