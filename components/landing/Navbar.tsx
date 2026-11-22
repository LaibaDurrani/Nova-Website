"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Sun, Moon, ArrowUpRight } from "lucide-react";
import { useTheme } from "next-themes";
import { cn } from "@/lib/cn";
import { motion, AnimatePresence } from "motion/react";

const links = [
  { label: "Overview",      href: "/#about" },
  { label: "Features",      href: "/#features" },
  { label: "Architecture",  href: "/#architecture" },
  { label: "Documentation", href: "/docs" },
];

// TODO: replace with real repo URL — when set, the GitHub button will appear
const GITHUB_URL = "";

export function Navbar() {
  const [scrolled, setScrolled]   = useState(false);
  const [menuOpen, setMenuOpen]   = useState(false);
  const [mounted,  setMounted]    = useState(false);
  const { theme, setTheme }       = useTheme();

  useEffect(() => {
    setMounted(true);
    const fn = () => setScrolled(window.scrollY > 20);
    fn();
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          scrolled
            ? "glass-strong border-b border-border"
            : "bg-transparent border-b border-transparent"
        )}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">

          {/* ── Wordmark ── */}
          <Link
            href="/"
            aria-label="Nova home"
            className="group flex items-center gap-3"
          >
            {/* Grid-cell motif mark */}
            <span aria-hidden="true" className="grid grid-cols-3 gap-[3px] opacity-90 group-hover:opacity-100 transition-opacity">
              {[1,0.6,0.3, 0.6,1,0.6, 0.3,0.6,1].map((o, i) => (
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

          {/* ── Desktop centre links ── */}
          <nav aria-label="Primary" className="hidden md:flex items-center gap-1">
            {links.map((l) => (
              <Link
                key={l.label}
                href={l.href}
                className="group relative px-4 py-2 text-xs font-medium uppercase tracking-widest text-text-muted transition-colors duration-200 hover:text-text-primary"
              >
                {l.label}
                <span className="absolute inset-x-4 bottom-0.5 h-px scale-x-0 bg-accent transition-transform duration-300 group-hover:scale-x-100 origin-left" />
              </Link>
            ))}
          </nav>

          {/* ── Right cluster ── */}
          <div className="hidden md:flex items-center gap-3">
            {GITHUB_URL && (
              <Link
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 rounded border border-border px-3 py-1.5 text-xs font-medium text-text-muted transition-all duration-200 hover:border-accent/40 hover:text-accent"
              >
                GitHub <ArrowUpRight size={11} />
              </Link>
            )}
            <Link
              href="/docs"
              className="rounded bg-accent px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-surface-1 transition-all duration-200 hover:bg-accent-bright"
            >
              Coming Soon
            </Link>
            {mounted && (
              <button
                aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className="rounded p-1.5 text-text-subtle transition-colors hover:text-text-primary"
              >
                {theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
              </button>
            )}
          </div>

          {/* ── Mobile burger ── */}
          <button
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
            className="md:hidden rounded p-2 text-text-muted hover:text-text-primary transition-colors"
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </header>

      {/* ── Mobile drawer ── */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-[65px] z-40 glass-strong border-b border-border md:hidden"
          >
            <nav className="flex flex-col px-6 py-6 gap-1">
              {links.map((l) => (
                <Link
                  key={l.label}
                  href={l.href}
                  onClick={() => setMenuOpen(false)}
                  className="py-3 text-sm font-medium text-text-muted border-b border-border/40 last:border-0 hover:text-text-primary transition-colors"
                >
                  {l.label}
                </Link>
              ))}
              <Link
                href="/docs"
                onClick={() => setMenuOpen(false)}
                className="mt-4 inline-flex justify-center rounded bg-accent px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-surface-1"
              >
                Coming Soon
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
