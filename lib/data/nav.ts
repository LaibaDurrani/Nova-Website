// TODO: replace GITHUB_URL with the real Nova repository URL when available.
export const GITHUB_URL = "";

export interface NavItem {
  label: string;
  href: string;
  external?: boolean;
  disabled?: boolean;
  badge?: string;
}

export interface NavGroup {
  label: string;
  items: NavItem[];
}

export const NAV_GROUPS: NavGroup[] = [
  {
    label: "Engine",
    items: [
      { label: "Features", href: "/features" },
      { label: "Architecture", href: "/architecture" },
    ],
  },
  {
    label: "Learn",
    items: [
      { label: "Docs", href: "/docs" },
      { label: "Tutorials", href: "/download", badge: "Coming Soon", disabled: true },
      { label: "Blog", href: "/blog" },
    ],
  },
  {
    label: "Project",
    items: [
      { label: "Roadmap", href: "/roadmap" },
      { label: "Showcase", href: "/showcase" },
      { label: "About", href: "/about" },
    ],
  },
  {
    label: "Community",
    items: [
      // TODO: replace href with real GitHub Discussions URL when available
      { label: "GitHub", href: GITHUB_URL || "#github-todo", external: !GITHUB_URL },
      { label: "Contribute", href: "/contribute" },
    ],
  },
];
