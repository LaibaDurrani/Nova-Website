import type { ReactNode } from "react";
import Link from "next/link";
import { cn } from "@/lib/cn";
import { ArrowRight } from "lucide-react";

interface CardProps {
  title: string;
  description?: string;
  href?: string;
  external?: boolean;
  disabled?: boolean;
  badge?: ReactNode;
  icon?: ReactNode;
  className?: string;
  children?: ReactNode;
}

export function Card({
  title,
  description,
  href,
  external = false,
  disabled = false,
  badge,
  icon,
  className,
  children,
}: CardProps) {
  const inner = (
    <div
      className={cn(
        "group flex h-full flex-col gap-4 rounded-xl border border-border bg-surface-1 p-6 transition-all duration-200",
        href && !disabled && "hover:border-accent/40 hover:bg-surface-2",
        disabled && "opacity-60 cursor-not-allowed",
        className
      )}
    >
      {(icon || badge) && (
        <div className="flex items-start justify-between gap-3">
          {icon && (
            <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-surface-2 text-accent">
              {icon}
            </span>
          )}
          {badge && <span>{badge}</span>}
        </div>
      )}

      <div className="flex flex-1 flex-col gap-2">
        <h3 className="font-semibold text-text-primary leading-snug">{title}</h3>
        {description && (
          <p className="text-sm leading-relaxed text-text-muted">{description}</p>
        )}
        {children}
      </div>

      {href && !disabled && (
        <span className="flex items-center gap-1 text-xs font-medium text-accent opacity-0 transition-opacity group-hover:opacity-100">
          Learn more <ArrowRight size={12} />
        </span>
      )}
    </div>
  );

  if (href && !disabled) {
    return (
      <Link
        href={href}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        className="block h-full"
      >
        {inner}
      </Link>
    );
  }

  return inner;
}
