import type { ReactNode } from "react";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";

/**
 * Shared layout for all public site routes.
 * /docs keeps its own Fumadocs layout and is unaffected.
 *
 * SiteHeader is a fixed wrapper that writes --header-h to <html> so pages
 * can offset their content without hard-coding a pixel value.
 */
export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <SiteHeader />
      {children}
      <SiteFooter />
    </>
  );
}
