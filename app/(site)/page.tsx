import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, Boxes, Code2, PanelsTopLeft } from "lucide-react";

import { blogSource } from "@/lib/source";
import { HeroVideo } from "@/components/home/HeroVideo";

export const metadata: Metadata = {
  title: { absolute: "Nova — A Lightweight ECS Game Engine" },
  description:
    "Nova is a lightweight, data-oriented game engine written in C++: cache-friendly sparse-set ECS, " +
    "a built-in graphical editor, and gameplay code in the same language as the engine.",
  openGraph: {
    title: "Nova — A Lightweight ECS Game Engine",
    description:
      "Sparse-set ECS, a built-in editor, and gameplay in plain C++. Open source, for Windows.",
    url: "/",
    siteName: "Nova Engine",
    type: "website",
    // Setting openGraph here replaces the inherited image, so point at the shared card.
    images: "/opengraph-image",
  },
};

const PILLARS = [
  {
    icon: Boxes,
    title: "Data-oriented ECS",
    body: "Components are plain structs in packed sparse sets. Adding, removing and finding one is constant time.",
    href: "/docs/engine-details/sparse-sets",
  },
  {
    icon: Code2,
    title: "One language: C++",
    body: "Engine, editor and gameplay are all C++. No scripting language, no bridge, one debugger.",
    href: "/docs/manual/scripting",
  },
  {
    icon: PanelsTopLeft,
    title: "Built-in editor",
    body: "Build scenes visually, then compile and reload your C++ without restarting the editor.",
    href: "/docs/getting-started/the-editor",
  },
];

// ─── layout helpers ─────────────────────────────────────────────────────────

const btnPrimary =
  "inline-flex items-center gap-2 rounded-md bg-accent px-5 py-2.5 text-sm font-medium text-surface-0 transition-colors hover:bg-accent-bright";
const btnSecondary =
  "inline-flex items-center gap-2 rounded-md border border-border-strong px-5 py-2.5 text-sm font-medium text-text-primary transition-colors hover:bg-surface-1";

function Section({ id, children }: { id: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="border-t border-border">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-24">
        {children}
      </div>
    </section>
  );
}

function SectionHeader({
  id,
  title,
  link,
}: {
  id: string;
  title: string;
  link?: { label: string; href: string };
}) {
  return (
    <div className="mb-10 flex flex-wrap items-baseline justify-between gap-4">
      <h2
        id={id}
        className="text-2xl font-semibold tracking-tight text-text-primary sm:text-3xl"
      >
        {title}
      </h2>
      {link && (
        <Link
          href={link.href}
          className="inline-flex items-center gap-1 text-sm text-text-muted transition-colors hover:text-accent"
        >
          {link.label} <ArrowRight size={14} aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}

function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

// ─────────────────────────────────────────────────────────────────────────────
export default function HomePage() {
  const posts = [...blogSource.getPages()]
    .sort((a, b) => (a.data.date < b.data.date ? 1 : -1))
    .slice(0, 3);

  return (
    <main id="main-content" className="bg-surface-0">
      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section aria-label="Introduction" className="pt-[var(--header-h)]">
        <div className="relative mx-auto max-w-[1600px] px-4 pb-16 pt-10 sm:px-6 lg:px-10 lg:pt-6">
          {/* Text: above the video on small screens, laid over it on large ones.
              Over the video it uses fixed light colours, since the recording is dark in both themes. */}
          <div className="relative z-10 mb-10 lg:absolute lg:inset-x-10 lg:top-1/2 lg:mb-0 lg:-translate-y-1/2">
            {/* On large screens the padding is measured from the video's left edge */}
            <div className="px-2 sm:px-0 lg:px-16 xl:px-24">
              <div className="max-w-2xl">
                <h1>
                  <span className="block text-[clamp(3rem,7vw,5.5rem)] font-semibold leading-none tracking-tight text-text-primary lg:text-white">
                    Nova
                  </span>
                  <span className="mt-4 block text-[clamp(1.5rem,3vw,2.25rem)] font-medium leading-tight tracking-tight text-text-primary lg:text-white">
                    A high-performance game engine
                  </span>
                </h1>

                <p className="mt-5 max-w-md text-lg leading-relaxed text-text-muted lg:text-[#c7ccd6]">
                  Sparse-set ECS, a built-in editor and gameplay written in
                  C++.
                </p>

                <div className="mt-8 flex flex-wrap gap-3">
                  <Link href="/docs" className={btnPrimary}>
                    Get started <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                  <Link
                    href="/features"
                    className={`${btnSecondary} lg:border-white/30 lg:bg-black/40 lg:text-white lg:backdrop-blur-sm lg:hover:bg-black/60`}
                  >
                    Explore features
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Video panel, sized to the recording (window title bar and Windows taskbar cropped off) */}
          <div
            className="relative overflow-hidden rounded-2xl border border-border bg-[#09090f]"
            style={{ aspectRatio: `16 / ${9 * (1 - 0.03 - 0.056)}` }}
          >
            <HeroVideo
              src="/videos/nova.mp4"
              label="Screen recording of the Nova Editor: a 2D platformer scene with the player selected, its components in the Inspector, and a build in the console."
              cropTop={0.03}
              cropBottom={0.056}
            />
            {/* Fade that keeps the overlaid text readable (large screens only) */}
            <div
              aria-hidden="true"
              className="absolute inset-0 hidden bg-gradient-to-r from-[#09090f]/95 via-[#09090f]/55 to-transparent lg:block"
            />
          </div>
        </div>
      </section>

      {/* ── Why Nova ─────────────────────────────────────────────────────── */}
      <Section id="why">
        <div className="grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
          <div>
            <h2
              id="why"
              className="text-2xl font-semibold tracking-tight text-text-primary sm:text-3xl"
            >
              Fast by design, easy to see.
            </h2>
            <p className="mt-4 leading-relaxed text-text-muted">
              Code-only ECS engines are fast but slow to iterate on. Engines
              with editors usually script gameplay in a second language. Nova
              gives you both speed and an editor, in one language.
            </p>
          </div>

          <ul className="divide-y divide-border border-y border-border">
            {PILLARS.map(({ icon: Icon, title, body, href }) => (
              <li key={title}>
                <Link href={href} className="group flex gap-4 py-6">
                  <Icon
                    size={18}
                    aria-hidden="true"
                    className="mt-1 shrink-0 text-text-subtle transition-colors group-hover:text-accent"
                  />
                  <span className="flex-1">
                    <span className="block font-medium text-text-primary transition-colors group-hover:text-accent">
                      {title}
                    </span>
                    <span className="mt-1 block text-sm leading-relaxed text-text-muted">
                      {body}
                    </span>
                  </span>
                  <ArrowRight
                    size={16}
                    aria-hidden="true"
                    className="mt-1 shrink-0 text-text-subtle transition-colors group-hover:text-accent"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* ── News ─────────────────────────────────────────────────────────── */}
      <Section id="news">
        <SectionHeader
          id="news"
          title="Latest news"
          link={{ label: "All posts", href: "/blog" }}
        />
        <ul className="divide-y divide-border border-y border-border">
          {posts.map((post) => (
            <li key={post.url}>
              <Link
                href={post.url}
                className="group grid gap-1 py-5 sm:grid-cols-[10rem_1fr] sm:gap-8"
              >
                <time
                  dateTime={post.data.date}
                  className="text-sm text-text-subtle"
                >
                  {formatDate(post.data.date)}
                </time>
                <span>
                  <span className="block font-medium text-text-primary transition-colors group-hover:text-accent">
                    {post.data.title}
                  </span>
                  {post.data.description && (
                    <span className="mt-1 block text-sm leading-relaxed text-text-muted">
                      {post.data.description}
                    </span>
                  )}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      {/* ── Closing ──────────────────────────────────────────────────────── */}
      <section aria-labelledby="start" className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-6 px-6 py-16 lg:px-10">
          <div>
            <h2
              id="start"
              className="text-2xl font-semibold tracking-tight text-text-primary"
            >
              Start with the docs.
            </h2>
            <p className="mt-2 text-text-muted">
              Install Nova, tour the editor and make your first game.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/docs" className={btnPrimary}>
              Read the docs <ArrowRight size={15} aria-hidden="true" />
            </Link>
            <Link href="/community" className={btnSecondary}>
              Get involved
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
