import { cn } from "@/lib/cn";
import { LOGO_PATHS, LOGO_VIEWBOX } from "./logo-paths";

/** The Nova mark (public/logo.svg), in the theme's accent colour. Shared by the header, footer and docs nav. */
export function LogoMark({ size = "sm", className }: { size?: "sm" | "lg"; className?: string }) {
  return (
    <svg
      viewBox={LOGO_VIEWBOX}
      aria-hidden="true"
      // The star makes the mark top-heavy; nudge it up so the bottom of the "n" sits on the wordmark's baseline.
      className={cn("block shrink-0 -translate-y-[17%] text-accent", size === "lg" ? "h-8 w-8" : "h-[22px] w-[22px]", className)}
    >
      {LOGO_PATHS.map((d) => (
        <path key={d.slice(0, 16)} d={d} fill="currentColor" />
      ))}
    </svg>
  );
}
