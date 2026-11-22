import { cn } from "@/lib/cn";

interface ComingSoonBadgeProps {
  className?: string;
  size?: "sm" | "md" | "lg";
}

export function ComingSoonBadge({ className, size = "md" }: ComingSoonBadgeProps) {
  const sizeClasses = {
    sm: "px-2.5 py-1 text-xs",
    md: "px-4 py-1.5 text-sm",
    lg: "px-6 py-2 text-base",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 font-medium text-accent animate-gentle-pulse",
        sizeClasses[size],
        className
      )}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
      Coming Soon
    </span>
  );
}
