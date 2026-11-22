import type { BaseLayoutProps } from "fumadocs-ui/layouts/shared";

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: "Nova Docs",
      url: "/docs",
    },
    links: [
      {
        text: "Back to Home",
        url: "/",
      },
    ],
  };
}
