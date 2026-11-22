export interface NavLink {
  label: string;
  href: string;
  external?: boolean;
}

export const navLinks: NavLink[] = [
  { label: "Features", href: "/#features" },
  { label: "Architecture", href: "/#architecture" },
  { label: "Roadmap", href: "/#roadmap" },
  { label: "Docs", href: "/docs" },
  {
    label: "GitHub",
    href: "https://github.com", // TODO: replace with real Nova GitHub URL
    external: true,
  },
];
