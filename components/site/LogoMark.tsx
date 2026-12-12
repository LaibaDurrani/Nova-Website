import { cn } from "@/lib/cn";

/** The 3×3 Nova mark. Shared by the header, footer and docs nav. */
export function LogoMark({ size = "sm" }: { size?: "sm" | "lg" }) {
  const dot = size === "lg" ? "h-[7px] w-[7px]" : "h-[5px] w-[5px]";
  return (
    <span aria-hidden="true" className={cn("grid grid-cols-3", size === "lg" ? "gap-[4px]" : "gap-[3px]")}>
      {[1, 0.6, 0.3, 0.6, 1, 0.6, 0.3, 0.6, 1].map((o, i) => (
        <span key={i} className={cn(dot, "rounded-[1px] bg-accent")} style={{ opacity: o }} />
      ))}
    </span>
  );
}
