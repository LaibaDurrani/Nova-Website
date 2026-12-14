import { LogoMark } from "@/components/site/LogoMark";
import type { BaseLayoutProps } from "fumadocs-ui/layouts/shared";

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: (
        <span className="flex items-center gap-2">
          <LogoMark />
          <span className="text-sm font-black uppercase tracking-[0.25em]">Nova</span>
          <span className="text-sm font-medium text-fd-muted-foreground">Docs</span>
        </span>
      ),
      // The logo leads back to the main site.
      url: "/",
    },
  };
}
