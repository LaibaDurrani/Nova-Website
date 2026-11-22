// TODO: replace GITHUB_URL with the real Nova repository URL when available.
export const GITHUB_URL = "";

export interface FooterLink {
  label: string;
  href: string;
  external?: boolean;
  badge?: string;
}

export interface FooterColumn {
  heading: string;
  links: FooterLink[];
}

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    heading: "Nova Engine",
    links: [
      { label: "Download", href: "/download", badge: "Coming Soon" },
      { label: "Docs", href: "/docs" },
      { label: "Features", href: "/features" },
      // TODO: replace with real source repo URL when available
      { label: "Source", href: GITHUB_URL || "#source-todo" },
    ],
  },
  {
    heading: "Project",
    links: [
      { label: "Blog", href: "/blog" },
      { label: "Roadmap", href: "/roadmap" },
      { label: "About", href: "/about" },
      { label: "Community", href: "/community" },
      { label: "Contribute", href: "/contribute" },
      { label: "License", href: "/license" },
      { label: "Privacy", href: "/privacy" },
    ],
  },
  {
    heading: "Resources",
    links: [
      { label: "Showcase", href: "/showcase" },
      { label: "Press Kit", href: "/press" },
    ],
  },
];

// TODO: replace each href with real social/community URL when available.
export interface SocialLink {
  label: string;
  href: string;
  icon: "github" | "twitter" | "discord";
}

export const SOCIAL_LINKS: SocialLink[] = [
  { label: "GitHub", href: GITHUB_URL || "#github-todo", icon: "github" },
];
