import { ROADMAP_ITEMS, type StatusKey } from "./roadmap";

/**
 * Projects made with Nova and its editor.
 *
 * Official projects are tied to a roadmap milestone, so their status always matches /roadmap.
 * Community projects can be added once Nova has a public release: give them `author`, an
 * `image` (a 16:9 screenshot in /public/showcase/) and a `href` to the game or its source.
 * Never add a screenshot or video of something that has not actually been built.
 */
export interface ShowcaseProject {
  id: string;
  title: string;
  description: string;
  kind: "2D" | "3D";
  author: string;
  /** Roadmap milestone id; the project's status is read from it. */
  roadmapId?: string;
  /** Status for projects that are not on the roadmap (community projects). */
  status?: StatusKey;
  /** What the project demonstrates. */
  highlights: string[];
  image?: string;
  href?: string;
}

export const SHOWCASE_PROJECTS: ShowcaseProject[] = [
  {
    id: "showcase-2d",
    title: "2D showcase",
    description:
      "A small playable 2D game built entirely in the Nova Editor, with gameplay written as C++ behaviors.",
    kind: "2D",
    author: "Nova team",
    roadmapId: "showcase-2d",
    highlights: ["Sprites", "2D physics", "Tilemaps", "C++ behaviors"],
  },
  {
    id: "showcase-3d",
    title: "3D showcase",
    description:
      "A 3D scene assembled in the editor that exercises the renderer, physics and many entities at once.",
    kind: "3D",
    author: "Nova team",
    roadmapId: "showcase-3d",
    highlights: ["3D rendering", "Physics", "Many entities", "Editor workflow"],
  },
];

export function projectStatus(p: ShowcaseProject): StatusKey {
  if (p.roadmapId) {
    return ROADMAP_ITEMS.find((r) => r.id === p.roadmapId)?.status ?? "planned";
  }
  return p.status ?? "planned";
}
