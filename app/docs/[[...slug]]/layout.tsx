import { DocsLayout } from "fumadocs-ui/layouts/docs";
import { source } from "@/lib/source";
import { baseOptions } from "@/lib/layout.shared";
import { FloatingThemeToggle } from "@/components/docs/FloatingThemeToggle";
import type { ReactNode } from "react";

export default function Layout({ children }: { children: ReactNode }) {
  return (
    // The theme switch lives in the bottom-right corner instead of the sidebar footer.
    <DocsLayout tree={source.getPageTree()} {...baseOptions()} themeSwitch={{ enabled: false }}>
      {children}
      <FloatingThemeToggle />
    </DocsLayout>
  );
}
