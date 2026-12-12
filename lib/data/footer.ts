import { GITHUB_URL } from "./nav";

export interface FooterLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface FooterColumn {
  heading: string;
  links: FooterLink[];
}

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    heading: "Engine",
    links: [
      { label: "Features", href: "/features" },
      { label: "Architecture", href: "/features#architecture" },
      { label: "Showcase", href: "/showcase" },
      { label: "Download", href: "/download" },
      { label: "Roadmap", href: "/roadmap" },
    ],
  },
  {
    heading: "Learn",
    links: [
      { label: "Documentation", href: "/docs" },
      { label: "Getting started", href: "/docs/getting-started/key-concepts" },
      { label: "Blog", href: "/blog" },
      { label: "RSS feed", href: "/rss.xml" },
    ],
  },
  {
    heading: "Project",
    links: [
      { label: "About", href: "/about" },
      { label: "Community", href: "/community" },
      ...(GITHUB_URL ? [{ label: "Source code", href: GITHUB_URL, external: true }] : []),
      { label: "License", href: "/license" },
      { label: "Privacy", href: "/privacy" },
    ],
  },
];
