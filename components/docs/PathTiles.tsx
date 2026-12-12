import Link from "next/link";
import { ArrowRight } from "lucide-react";

const TILES = [
  {
    eyebrow: "I've never made a game before",
    title: "Start with the basics",
    body: "Learn what entities, components and systems are, then build your first scene.",
    href: "/docs/getting-started/key-concepts",
    tint: "from-emerald-500/20 border-success/30 hover:border-success/60",
  },
  {
    eyebrow: "I know how to make games",
    title: "Learn how Nova works",
    body: "Install the editor, take the tour and make a small 2D game.",
    href: "/docs/getting-started/your-first-game",
    tint: "from-sky-500/20 border-accent/30 hover:border-accent/60",
  },
  {
    eyebrow: "I already use Nova",
    title: "Go deeper with the manual",
    body: "Scripting, rendering, physics, tilemaps, input and scenes in detail.",
    href: "/docs/manual/scripting",
    tint: "from-violet-500/20 border-violet/30 hover:border-violet/60",
  },
  {
    eyebrow: "I want to work on Nova itself",
    title: "Contribute to the engine",
    body: "Build from source, learn the internals and send your first change.",
    href: "/docs/community/contributing",
    tint: "from-rose-500/20 border-rose-500/30 hover:border-rose-400/60",
  },
];

/** "Pick your path" tiles for the docs home page. */
export function PathTiles() {
  return (
    <div className="not-prose my-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
      {TILES.map((t) => (
        <Link
          key={t.href}
          href={t.href}
          className={`group flex flex-col gap-2 rounded-xl border bg-gradient-to-br to-transparent p-5 transition-colors ${t.tint}`}
        >
          <span className="text-sm text-fd-muted-foreground">{t.eyebrow}</span>
          <span className="flex items-center gap-2 text-lg font-semibold text-fd-foreground">
            {t.title}
            <ArrowRight
              size={16}
              aria-hidden="true"
              className="transition-transform group-hover:translate-x-0.5"
            />
          </span>
          <span className="text-sm leading-relaxed text-fd-muted-foreground">{t.body}</span>
        </Link>
      ))}
    </div>
  );
}
