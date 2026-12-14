import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/cn";

interface CTAAction {
  label: string;
  href: string;
  variant?: "primary" | "secondary";
  disabled?: boolean;
}

interface CTABandProps {
  eyebrow?: string;
  title: ReactNode;
  description?: string;
  actions?: CTAAction[];
  className?: string;
  children?: ReactNode;
}

export function CTABand({
  eyebrow,
  title,
  description,
  actions,
  className,
  children,
}: CTABandProps) {
  return (
    <section
      className={cn(
        "relative overflow-hidden border-t border-border bg-surface-0 py-20 lg:py-28",
        className
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 100% 80% at 50% 100%, rgba(108,151,217,0.07) 0%, rgba(167,139,250,0.04) 40%, transparent 70%)",
        }}
      />
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-40" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center lg:px-10">
        {eyebrow && (
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            {eyebrow}
          </p>
        )}

        <h2 className="text-3xl font-bold tracking-tight text-text-primary sm:text-5xl">
          {title}
        </h2>

        {description && (
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-text-muted">
            {description}
          </p>
        )}

        {actions && actions.length > 0 && (
          <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            {actions.map((action) =>
              action.disabled ? (
                <span
                  key={action.label}
                  className="inline-flex cursor-not-allowed items-center gap-2 rounded-md border border-border px-6 py-3 text-sm font-semibold text-text-subtle opacity-50"
                >
                  {action.label}
                </span>
              ) : action.variant === "secondary" ? (
                <Link
                  key={action.label}
                  href={action.href}
                  className="inline-flex items-center gap-2 rounded-md border border-border bg-surface-1/60 px-6 py-3 text-sm font-semibold text-text-primary transition-colors hover:border-accent/40"
                >
                  {action.label}
                </Link>
              ) : (
                <Link
                  key={action.label}
                  href={action.href}
                  className="group inline-flex items-center gap-2 rounded-md bg-accent px-6 py-3 text-sm font-semibold text-surface-0 transition-colors hover:bg-accent-bright"
                >
                  {action.label}
                  <ArrowRight
                    size={14}
                    className="transition-transform group-hover:translate-x-0.5"
                  />
                </Link>
              )
            )}
          </div>
        )}

        {children}
      </div>
    </section>
  );
}
