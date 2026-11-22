"use client";

import {
  useState,
  useEffect,
  useRef,
  useCallback,
  type KeyboardEvent,
} from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { motion, AnimatePresence } from "motion/react";
import {
  Menu,
  X,
  Sun,
  Moon,
  Search,
  Download,
  ChevronDown,
} from "lucide-react";
import { cn } from "@/lib/cn";
import { NAV_GROUPS } from "@/lib/data/nav";

// ─────────────────────────────────────────────────────────────
// Logo mark — same 3×3 grid motif as the existing Navbar
// ─────────────────────────────────────────────────────────────
function LogoMark() {
  return (
    <Link
      href="/"
      aria-label="Nova home"
      className="group flex items-center gap-3 shrink-0"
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
  );
}

// ─────────────────────────────────────────────────────────────
// Desktop dropdown panel for one nav group
// ─────────────────────────────────────────────────────────────
interface GroupDropdownProps {
  label: string;
  items: (typeof NAV_GROUPS)[number]["items"];
  pathname: string;
  onClose: () => void;
}

function GroupDropdown({
  label,
  items,
  pathname,
  onClose,
}: GroupDropdownProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  // Close on outside click
  useEffect(() => {
    if (!open) return;
    function handler(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [open]);

  // Close on Escape
  const handleKeyDown = useCallback(
    (e: KeyboardEvent<HTMLButtonElement>) => {
      if (e.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    },
    []
  );

  const isGroupActive = items.some((item) => pathname.startsWith(item.href));

  return (
    <div ref={ref} className="relative">
      <button
        ref={triggerRef}
        aria-expanded={open}
        aria-haspopup="true"
        onKeyDown={handleKeyDown}
        onClick={() => setOpen((v) => !v)}
        className={cn(
          "group flex items-center gap-1 px-3 py-2 text-xs font-medium uppercase tracking-widest transition-colors duration-200 rounded",
          isGroupActive
            ? "text-text-primary"
            : "text-text-muted hover:text-text-primary"
        )}
      >
        {label}
        <ChevronDown
          size={12}
          aria-hidden="true"
          className={cn(
            "transition-transform duration-200",
            open && "rotate-180"
          )}
        />
        {/* active indicator */}
        {isGroupActive && (
          <span className="absolute inset-x-3 bottom-0.5 h-px bg-accent" />
        )}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            key="dropdown"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            role="menu"
            aria-label={`${label} menu`}
            className="absolute left-0 top-[calc(100%+8px)] z-50 min-w-[180px] rounded-xl border border-border glass-strong py-2 shadow-xl shadow-black/30"
          >
            {items.map((item) => {
              const active = pathname === item.href;
              if (item.disabled) {
                return (
                  <span
                    key={item.label}
                    role="menuitem"
                    aria-disabled="true"
                    className="flex items-center justify-between px-4 py-2.5 text-xs text-text-dim cursor-not-allowed select-none"
                  >
                    {item.label}
                    {item.badge && (
                      <span className="ml-2 rounded-full bg-surface-3 px-2 py-0.5 text-[9px] uppercase tracking-wider text-text-subtle border border-border">
                        {item.badge}
                      </span>
                    )}
                  </span>
                );
              }
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  role="menuitem"
                  onClick={() => {
                    setOpen(false);
                    onClose();
                  }}
                  {...(item.external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className={cn(
                    "flex items-center justify-between px-4 py-2.5 text-xs transition-colors duration-150",
                    active
                      ? "text-accent font-medium"
                      : "text-text-muted hover:text-text-primary hover:bg-surface-2"
                  )}
                >
                  {item.label}
                  {item.badge && (
                    <span className="ml-2 rounded-full bg-accent/10 border border-accent/25 px-2 py-0.5 text-[9px] uppercase tracking-wider text-accent">
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Mobile accordion item for one nav group
// ─────────────────────────────────────────────────────────────
interface MobileGroupProps {
  label: string;
  items: (typeof NAV_GROUPS)[number]["items"];
  pathname: string;
  onNavigate: () => void;
}

function MobileGroup({ label, items, pathname, onNavigate }: MobileGroupProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-border/40 last:border-0">
      <button
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between py-3.5 text-sm font-medium text-text-muted transition-colors hover:text-text-primary"
      >
        {label}
        <ChevronDown
          size={14}
          aria-hidden="true"
          className={cn("transition-transform duration-200", open && "rotate-180")}
        />
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="mobile-items"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="flex flex-col gap-0 pb-2 pl-3">
              {items.map((item) => {
                const active = pathname === item.href;
                if (item.disabled) {
                  return (
                    <span
                      key={item.label}
                      className="flex items-center justify-between py-2 text-sm text-text-dim cursor-not-allowed"
                    >
                      {item.label}
                      {item.badge && (
                        <span className="text-[10px] text-text-subtle bg-surface-3 border border-border rounded-full px-2 py-0.5">
                          {item.badge}
                        </span>
                      )}
                    </span>
                  );
                }
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={onNavigate}
                    {...(item.external
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className={cn(
                      "flex items-center justify-between py-2 text-sm transition-colors",
                      active
                        ? "text-accent font-medium"
                        : "text-text-muted hover:text-text-primary"
                    )}
                  >
                    {item.label}
                    {item.badge && (
                      <span className="text-[10px] text-accent bg-accent/10 border border-accent/25 rounded-full px-2 py-0.5">
                        {item.badge}
                      </span>
                    )}
                  </Link>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Theme toggle — only renders once mounted to avoid hydration mismatch
// ─────────────────────────────────────────────────────────────
function ThemeToggle() {
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme } = useTheme();

  useEffect(() => setMounted(true), []);
  if (!mounted) return <span className="w-7 h-7" aria-hidden="true" />;

  return (
    <button
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className="rounded p-1.5 text-text-subtle transition-colors hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
    >
      {theme === "dark" ? (
        <Sun size={15} aria-hidden="true" />
      ) : (
        <Moon size={15} aria-hidden="true" />
      )}
    </button>
  );
}

// ─────────────────────────────────────────────────────────────
// Main NavDropdown export
// ─────────────────────────────────────────────────────────────
export function NavDropdown() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    fn();
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // Close mobile menu on Escape
  useEffect(() => {
    if (!menuOpen) return;
    const handler = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [menuOpen]);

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
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3.5 lg:px-10">
          {/* Left: Logo */}
          <LogoMark />

          {/* Centre: group dropdowns */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-1"
          >
            {NAV_GROUPS.map((group) => (
              <GroupDropdown
                key={group.label}
                label={group.label}
                items={group.items}
                pathname={pathname}
                onClose={() => {}}
              />
            ))}
          </nav>

          {/* Right cluster */}
          <div className="hidden lg:flex items-center gap-2">
            {/* Search shortcut → docs search */}
            <Link
              href="/docs"
              aria-label="Search documentation"
              title="Search docs"
              className="flex items-center gap-1.5 rounded border border-border px-3 py-1.5 text-xs text-text-muted transition-all duration-200 hover:border-accent/40 hover:text-accent"
            >
              <Search size={12} aria-hidden="true" />
              <span className="hidden xl:inline">Search docs</span>
              <kbd className="hidden xl:inline-flex items-center rounded bg-surface-2 border border-border px-1.5 py-0.5 text-[9px] font-mono text-text-dim">
                /
              </kbd>
            </Link>

            <ThemeToggle />

            {/* Download button — disabled, Coming Soon */}
            <span
              aria-disabled="true"
              title="Download not yet available"
              className="inline-flex cursor-not-allowed items-center gap-1.5 rounded bg-surface-2 border border-border px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-text-subtle opacity-70 select-none"
            >
              <Download size={12} aria-hidden="true" />
              Download
            </span>
          </div>

          {/* Mobile burger */}
          <button
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMenuOpen((v) => !v)}
            className="lg:hidden rounded p-2 text-text-muted hover:text-text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            {menuOpen ? (
              <X size={18} aria-hidden="true" />
            ) : (
              <Menu size={18} aria-hidden="true" />
            )}
          </button>
        </div>
      </header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-nav"
            key="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-[57px] z-40 glass-strong border-b border-border lg:hidden max-h-[80vh] overflow-y-auto"
          >
            <nav
              aria-label="Mobile navigation"
              className="flex flex-col px-6 py-4"
            >
              {NAV_GROUPS.map((group) => (
                <MobileGroup
                  key={group.label}
                  label={group.label}
                  items={group.items}
                  pathname={pathname}
                  onNavigate={() => setMenuOpen(false)}
                />
              ))}

              {/* Mobile bottom bar */}
              <div className="mt-5 flex items-center justify-between gap-3 border-t border-border/40 pt-4">
                <ThemeToggle />
                <span
                  aria-disabled="true"
                  className="inline-flex cursor-not-allowed items-center gap-1.5 rounded bg-surface-2 border border-border px-4 py-2 text-xs font-semibold uppercase tracking-wider text-text-subtle opacity-70"
                >
                  <Download size={12} aria-hidden="true" />
                  Download — Coming Soon
                </span>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
