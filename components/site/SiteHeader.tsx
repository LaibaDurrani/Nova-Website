"use client";

/**
 * SiteHeader — fixed top bar with a flat primary nav.
 *
 * Writes its own height to the --header-h CSS variable on <html> so pages
 * (and the mobile drawer) can offset content without hard-coding a value.
 */

import { useRef, useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { useSearchContext } from "fumadocs-ui/contexts/search";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X as MenuClose, Sun, Moon, Search, Download } from "lucide-react";
import { cn } from "@/lib/cn";
import { NAV_ITEMS, GITHUB_URL } from "@/lib/data/nav";
import { LogoMark } from "@/components/site/LogoMark";
import { GitHubIcon } from "@/components/site/GitHubIcon";

// ─── Logo ────────────────────────────────────────────────────────────────────
function Logo() {
  // Raised 2px so the wordmark shares a baseline with the nav links.
  return (
    <Link href="/" aria-label="Nova home" className="group flex shrink-0 -translate-y-0.5 items-center gap-2">
      <span className="flex opacity-90 transition-opacity group-hover:opacity-100">
        <LogoMark />
      </span>
      <span className="text-[19px] font-brand font-semibold leading-none tracking-tight text-text-primary">Nova</span>
    </Link>
  );
}

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

// ─── Theme toggle ─────────────────────────────────────────────────────────────
function ThemeToggle() {
  // true on the client, false during SSR — avoids a theme-icon hydration mismatch
  const mounted = useSyncExternalStore(() => () => {}, () => true, () => false);
  const { resolvedTheme, setTheme } = useTheme();
  if (!mounted) return <span className="h-8 w-8" aria-hidden="true" />;
  const dark = resolvedTheme !== "light";
  return (
    <button
      type="button"
      aria-label={`Switch to ${dark ? "light" : "dark"} mode`}
      onClick={() => setTheme(dark ? "light" : "dark")}
      className="rounded-md p-2 text-text-muted transition-colors hover:bg-surface-2 hover:text-text-primary"
    >
      {dark ? <Sun size={16} aria-hidden="true" /> : <Moon size={16} aria-hidden="true" />}
    </button>
  );
}

// ─── Main export ──────────────────────────────────────────────────────────────
export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [prevPathname, setPrevPathname] = useState(pathname);
  const { setOpenSearch } = useSearchContext();
  const headerRef = useRef<HTMLElement>(null);

  // Close mobile menu on route change (adjust state during render, not in an effect)
  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setMenuOpen(false);
  }

  // Glass background once the page has scrolled
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    fn();
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  // Publish header height as --header-h
  useEffect(() => {
    const update = () => {
      if (headerRef.current) {
        document.documentElement.style.setProperty("--header-h", `${headerRef.current.offsetHeight}px`);
      }
    };
    update();
    const ro = new ResizeObserver(update);
    if (headerRef.current) ro.observe(headerRef.current);
    return () => ro.disconnect();
  }, []);

  // Close mobile menu on Escape
  useEffect(() => {
    if (!menuOpen) return;
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") setMenuOpen(false); };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [menuOpen]);

  return (
    <>
      <header ref={headerRef} className="fixed inset-x-0 top-0 z-50">
        <div
          className={cn(
            "border-b transition-colors duration-300",
            scrolled || menuOpen ? "glass-strong border-border" : "border-transparent bg-transparent"
          )}
        >
          <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-6 lg:px-10">
            <Logo />

            {/* Desktop nav */}
            <nav aria-label="Primary" className="hidden flex-1 items-center gap-1 lg:flex">
              {NAV_ITEMS.map((item) => {
                const active = isActive(pathname, item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "rounded-md px-3 py-2 text-sm font-medium transition-colors",
                      active ? "bg-surface-2 text-text-primary" : "text-text-muted hover:bg-surface-2 hover:text-text-primary"
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            {/* Desktop actions */}
            <div className="hidden items-center gap-1.5 lg:flex">
              <button
                type="button"
                onClick={() => setOpenSearch(true)}
                className="mr-1 flex items-center xl:w-52 gap-2 whitespace-nowrap rounded-md border border-border bg-surface-1/60 px-3 py-1.5 text-sm text-text-subtle transition-colors hover:border-accent/40 hover:text-text-muted"
              >
                <Search size={14} aria-hidden="true" />
                <span className="hidden xl:inline">Search docs</span>
                <span className="sr-only xl:hidden">Search docs</span>
                <kbd className="ml-auto hidden rounded border border-border bg-surface-2 px-1.5 font-mono text-text-muted text-[11px] xl:inline">Ctrl K</kbd>
              </button>
              {GITHUB_URL && (
                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Nova on GitHub"
                  className="rounded-md p-2 text-text-muted transition-colors hover:bg-surface-2 hover:text-text-primary"
                >
                  <GitHubIcon size={17} />
                </a>
              )}
              <ThemeToggle />
              <Link
                href="/download"
                className="ml-1 inline-flex items-center gap-1.5 rounded-md bg-accent px-4 py-2 text-sm font-semibold text-surface-0 transition-colors hover:bg-accent-bright"
              >
                <Download size={14} aria-hidden="true" /> Download
              </Link>
            </div>

            {/* Mobile actions */}
            <div className="flex items-center gap-1 lg:hidden">
              <button
                type="button"
                onClick={() => setOpenSearch(true)}
                aria-label="Search documentation"
                className="rounded-md p-2 text-text-muted transition-colors hover:text-text-primary"
              >
                <Search size={18} aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                aria-expanded={menuOpen}
                aria-controls="mobile-nav"
                onClick={() => setMenuOpen((v) => !v)}
                className="rounded-md p-2 text-text-muted transition-colors hover:text-text-primary"
              >
                {menuOpen ? <MenuClose size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile drawer — sits directly below the header */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-nav"
            key="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            style={{ top: "var(--header-h)" }}
            className="fixed inset-x-0 z-40 max-h-[80vh] overflow-y-auto border-b border-border glass-strong lg:hidden"
          >
            <nav aria-label="Mobile" className="flex flex-col px-6 py-3">
              {NAV_ITEMS.map((item) => {
                const active = isActive(pathname, item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "border-b border-border/40 py-3.5 text-base font-medium last:border-0",
                      active ? "text-accent" : "text-text-muted hover:text-text-primary"
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <div className="mt-3 flex items-center justify-between gap-3 border-t border-border/40 pt-4">
                <div className="flex items-center gap-1">
                  <ThemeToggle />
                  <a
                    href={GITHUB_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Nova on GitHub"
                    className="rounded-md p-2 text-text-muted transition-colors hover:bg-surface-2 hover:text-text-primary"
                  >
                    <GitHubIcon size={17} />
                  </a>
                </div>
                <Link
                  href="/download"
                  className="inline-flex items-center gap-1.5 rounded-md bg-accent px-4 py-2 text-sm font-semibold text-surface-0"
                >
                  <Download size={14} aria-hidden="true" /> Download
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
