import { cn } from "@/lib/cn";

type BadgeVariant = "accent" | "inprogress" | "done" | "outline";

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

const variantClasses: Record<BadgeVariant, string> = {
  accent:     "bg-accent/10 text-accent border border-accent/30",
  inprogress: "bg-blue-500/10 text-blue-300 border border-blue-500/30",
  done:       "bg-emerald-500/10 text-emerald-300 border border-emerald-500/30",
  outline:    "bg-transparent text-text-muted border border-border",
};

export function Badge({ children, variant = "outline", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium",
        variantClasses[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
