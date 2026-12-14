// Set to the public repository URL (e.g. "https://github.com/<org>/nova") once it exists.
// While empty, every GitHub link and icon on the site stays hidden.
export const GITHUB_URL = "https://github.com/AliAhmad-M/NovaEngine";

export interface NavItem {
  label: string;
  href: string;
}

/** Primary navigation, shown flat in the header (no dropdowns). */
export const NAV_ITEMS: NavItem[] = [
  { label: "Features", href: "/features" },
  { label: "Showcase", href: "/showcase" },
  { label: "Docs", href: "/docs" },
  { label: "Roadmap", href: "/roadmap" },
  { label: "Blog", href: "/blog" },
  { label: "Community", href: "/community" },
];
