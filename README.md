# Nova Engine — Website

The official website for Nova, a lightweight ECS-based game engine written in C++.
Final year project at NUST SEECS, Pakistan.

> **Status:** Nova is under active development. No release is available yet.

## Tech stack

- **Next.js 16** (App Router, webpack build)
- **Tailwind CSS v4** (design tokens in `app/globals.css`)
- **Fumadocs** (docs at `/docs`, MDX blog)
- **Motion** (animations)
- **TypeScript strict**

## Running locally

```bash
npm install
npm run dev      # Turbopack dev server on http://localhost:3000
npm run build    # webpack production build
npm run lint
```

## Project structure

```
app/
  (site)/            # Public pages — shared SiteHeader + SiteFooter
    page.tsx         # Home (/)
    features/        # /features
    architecture/    # /architecture
    roadmap/         # /roadmap
    download/        # /download (Coming Soon)
    showcase/        # /showcase
    about/           # /about
    community/       # /community
    contribute/      # /contribute
    blog/            # /blog + /blog/[slug]
    press/           # /press
    license/         # /license
    privacy/         # /privacy
  docs/[[...slug]]/  # /docs — Fumadocs layout (unchanged)
  layout.tsx         # Root layout
  not-found.tsx      # Custom 404
  sitemap.ts         # /sitemap.xml
  robots.ts          # /robots.txt
  rss.xml/route.ts   # /rss.xml

components/
  site/              # NavDropdown, SiteHeader, SiteFooter
  home/              # Home-page-specific components
  landing/           # Existing section components (kept as-is)
  shared/            # Primitives: PageHeader, Card, CTABand, Breadcrumbs, StatusChip
  ui/                # Badge, Button, ComingSoonBadge, Container, Section
  features/          # StickyFeatureNav, FeatureSection
  roadmap/           # MilestoneCard

lib/data/
  features.ts        # Feature list (7 items)
  roadmap.ts         # Roadmap items + phase labels
  nav.ts             # Nav group definitions
  footer.ts          # Footer column definitions
  getting-started.ts # 3 getting-started steps
  showcase.ts        # Showcase items and status data

content/
  blog/              # MDX blog posts
  docs/              # MDX docs (Fumadocs)
```

## TODO items

The following are marked TODO in the codebase and must be resolved before a public launch:

| # | Item | File |
|---|------|------|
| 1 | Real GitHub repository URL | `data/nav.ts`, `lib/data/nav.ts`, `lib/data/footer.ts`, `components/landing/Navbar.tsx`, `components/landing/Footer.tsx`, `app/(site)/community/page.tsx`, `app/(site)/contribute/page.tsx` |
| 2 | GitHub Discussions URL | `components/home/LearnCards.tsx`, `app/(site)/community/page.tsx` |
| 3 | License choice and text | `app/(site)/license/page.tsx` |
| 4 | Downloadable logo files (SVG/PNG) | `app/(site)/press/page.tsx` |
| 5 | `NEXT_PUBLIC_SITE_URL` environment variable | `app/layout.tsx`, `app/sitemap.ts`, `app/robots.ts`, `app/rss.xml/route.ts` |
| 6 | macOS support scope (currently listed as not planned) | `lib/data/features.ts`, `app/(site)/download/page.tsx` |

## Honesty rules

- Nothing is released. Unbuilt features are described accurately and are not presented as available.
- No fake testimonials, benchmarks, download counts, or screenshots of unbuilt software.
- Editor visuals are labelled "Concept mockup" in-component.
- SparseSetDemo is captioned "Illustrative sketch of the intended storage model, not final implementation."
- LanguageBoundary diagram is captioned "Simplified illustration based on the project proposal."
