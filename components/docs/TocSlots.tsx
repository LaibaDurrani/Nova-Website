"use client";

import type { ComponentProps } from "react";
import { TOC, TOCPopover } from "fumadocs-ui/layouts/docs/page/slots/toc";

export { TOCProvider } from "fumadocs-ui/layouts/docs/page/slots/toc";

// Fumadocs renders the table of contents outside any landmark, and the mobile popover
// uses a bare <header>, which screen readers report as a second page banner.
// Wrapping both in a labelled <nav> fixes that; `contents` keeps the layout unchanged.
// Screen readers only see the visible one, but each still needs its own name.

export function TocMain(props: ComponentProps<typeof TOC>) {
  return (
    <nav aria-label="On this page" className="contents">
      <TOC {...props} />
    </nav>
  );
}

export function TocPopover(props: ComponentProps<typeof TOCPopover>) {
  return (
    <nav aria-label="On this page menu" className="contents">
      <TOCPopover {...props} />
    </nav>
  );
}
