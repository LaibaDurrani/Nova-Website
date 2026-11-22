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
        "relative overflow-hidden bg-surface-0 py-24 lg:py-32",
        className
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 100% 80% at 50% 100%, rgba(56,189,248,0.07) 0%, rgba(167,139,250,0.04) 40%, transparent 70%)",
        }}
      />
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-40" aria-hidden="true" />
      <div className="glow-line-h absolute top-0 inset-x-0" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center lg:px-10">
        {eyebrow && (
          <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.25em] text-accent">
            {eyebrow}
          </p>
        )}

        <h2 className="text-[clamp(2rem,5vw,3.6rem)] font-black uppercase leading-[0.92] tracking-tight text-gradient-blue">
          {title}
        </h2>

        {description && (
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-text-muted">
            {description}
          </p>
        )}

        {actions && actions.length > 0 && (
          <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            {actions.map((action) =>
              action.disabled ? (
                <span
                  key={action.label}
                  className="inline-flex cursor-not-allowed items-center gap-2 rounded border border-border px-6 py-3 text-sm font-semibold uppercase tracking-wider text-text-subtle opacity-50"
                >
                  {action.label}
                </span>
              ) : action.variant === "secondary" ? (
                <Link
                  key={action.label}
                  href={action.href}
                  className="inline-flex items-center gap-2 rounded border border-border px-6 py-3 text-sm font-medium uppercase tracking-wider text-text-muted transition-all duration-200 hover:border-accent/40 hover:text-text-primary"
                >
                  {action.label}
                </Link>
              ) : (
                <Link
                  key={action.label}
                  href={action.href}
                  className="group inline-flex items-center gap-2 rounded bg-accent px-6 py-3 text-sm font-semibold uppercase tracking-wider text-surface-0 transition-all duration-200 hover:bg-accent-bright"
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
