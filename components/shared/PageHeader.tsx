import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { StatusChip } from "./StatusChip";
import type { FeatureStatus } from "@/lib/data/features";
import type { StatusKey } from "@/lib/data/roadmap";

type ChipStatus = FeatureStatus | StatusKey | "coming-soon" | "concept";

interface PageHeaderProps {
  eyebrow?: string;
  title: ReactNode;
  titleGradient?: "white" | "blue" | "violet";
  description?: string;
  status?: ChipStatus;
  className?: string;
  children?: ReactNode;
}

export function PageHeader({
  eyebrow,
  title,
  titleGradient = "blue",
  description,
  status,
  className,
  children,
}: PageHeaderProps) {
  const gradientClass =
    titleGradient === "white"
      ? "text-gradient-white"
      : titleGradient === "violet"
        ? "text-gradient-violet"
        : "text-gradient-blue";

  return (
    <header
      className={cn(
        "relative overflow-hidden border-b border-border bg-surface-0 pb-16 lg:pb-20",
        "pt-[calc(var(--header-h)+3.5rem)] lg:pt-[calc(var(--header-h)+5rem)]",
        className
      )}
    >
      {/* Background */}
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-40" aria-hidden="true" />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[60vh]"
        style={{
          background:
            "radial-gradient(ellipse 80% 50% at 50% -10%, rgba(108,151,217,0.08) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
        {eyebrow && (
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            {eyebrow}
          </p>
        )}

        <div className="flex flex-wrap items-start gap-4">
          <h1
            className={cn(
              "max-w-4xl text-[clamp(2.25rem,5vw,3.75rem)] font-bold leading-[1.05] tracking-tight",
              gradientClass
            )}
          >
            {title}
          </h1>
          {status && status !== "planned" && (
            <div className="mt-3">
              <StatusChip status={status} />
            </div>
          )}
        </div>

        {description && (
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-text-muted">
            {description}
          </p>
        )}

        {children && <div className="mt-8">{children}</div>}
      </div>
    </header>
  );
}
