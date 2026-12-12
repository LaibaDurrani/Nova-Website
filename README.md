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
  (site)/              # Public pages — shared SiteHeader + SiteFooter
    page.tsx           # Home (/)
    features/          # /features  (includes the architecture overview)
    download/          # /download  (build from source; no installer yet)
    showcase/          # /showcase  (projects made with Nova; data in lib/data/showcase.ts)
    roadmap/           # /roadmap
    blog/              # /blog + /blog/[slug]
    community/         # /community (how to contribute)
    about/             # /about     (project, goals, team)
    license/           # /license
    privacy/           # /privacy
  docs/[[...slug]]/    # /docs — Fumadocs
  api/search/          # Docs search endpoint (Ctrl+K)
  not-found.tsx, sitemap.ts, robots.ts, rss.xml/
  opengraph-image.tsx  # Social preview card for shared links

components/
  site/                # SiteHeader, SiteFooter, LogoMark
  home/                # Home-page sections and visuals
  features/            # FeatureCard, LayerStack
  roadmap/             # MilestoneCard
  showcase/            # ShowcaseCard
  docs/                # DocStatus badge
  shared/              # PageHeader, Card, CTABand, StatusChip

lib/data/              # nav, footer, features, roadmap, showcase — edit these to update the site
content/
  blog/                # Devlog posts (MDX)
  docs/                # Documentation (MDX) — see /docs/community/writing-docs
    api/               # Generated Engine API pages (scripts/generate-api-docs.py)
```

Removed pages redirect: `/architecture` → `/features#architecture`, `/contribute` → `/community`,
and `/press` → `/about` (until there is content for it).

## Updating the API reference

The **Engine API** section of the docs (`content/docs/api/`) is generated from the engine's
public headers (every module except Editor). Do not edit those files by hand. After the engine
headers change, regenerate them:

```powershell
cd C:\Users\noorl\TheWorldEngine
doxygen Doxyfile                                   # writes docs-out\xml\
cd C:\Nova
python scripts/generate-api-docs.py C:\Users\noorl\TheWorldEngine\docs-out\xml
```

The script rewrites `content/docs/api/` completely: one page per class, struct, enum and
interface, grouped by module, plus a "Types and constants" page per module. It needs only
Python 3.9+.

## Before a public launch

| # | Item | Where |
|---|------|-------|
| 1 | Set the repository URL. GitHub links, the footer "Source code" link and community cards appear automatically once it is set. | `GITHUB_URL` in `lib/data/nav.ts` |
| 2 | Set `NEXT_PUBLIC_SITE_URL` in the deployment environment | used by `app/layout.tsx`, `app/sitemap.ts`, `app/robots.ts`, `app/rss.xml/route.ts` |
| 3 | Update milestone statuses as work lands | `lib/data/roadmap.ts` |
| 4 | Update each docs page's `status` frontmatter as features are implemented | `content/docs/**` |

## Honesty rules

- There is no packaged release yet. Unbuilt features are described accurately and are not presented as available.
- No fake testimonials, benchmarks, download counts, or screenshots of unbuilt software.
- Editor visuals are labelled "Concept mockup" in-component.
- SparseSetDemo is captioned "Illustrative sketch of the intended storage model, not final implementation."
- Code samples are captioned "Illustrative sketch — not the final API."
