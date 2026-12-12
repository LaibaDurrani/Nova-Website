// Moved from data/roadmap.ts and extended with phase grouping.
// Update status fields here as development progresses.
// Colours are CSS variables so they switch with the light/dark theme.

export type StatusKey = "planned" | "inprogress" | "done";

export interface RoadmapItem {
  id: string;
  label: string;
  description: string;
  status: StatusKey;
  phase: number;
}

export const STATUS_CONFIG: Record<
  StatusKey,
  { label: string; color: string; bg: string; border: string }
> = {
  planned: {
    label: "Planned",
    color: "var(--nova-text-muted)",
    bg: "color-mix(in srgb, var(--nova-text-muted) 7%, transparent)",
    border: "color-mix(in srgb, var(--nova-text-muted) 25%, transparent)",
  },
  inprogress: {
    label: "In progress",
    color: "var(--nova-accent)",
    bg: "color-mix(in srgb, var(--nova-accent) 8%, transparent)",
    border: "color-mix(in srgb, var(--nova-accent) 35%, transparent)",
  },
  done: {
    label: "Done",
    color: "var(--nova-success)",
    bg: "color-mix(in srgb, var(--nova-success) 8%, transparent)",
    border: "color-mix(in srgb, var(--nova-success) 35%, transparent)",
  },
};

export const ROADMAP_ITEMS: RoadmapItem[] = [
  // Phase 1 — Foundation
  {
    id: "website",
    label: "Website & documentation",
    description: "Project website, documentation site and devlog.",
    status: "inprogress",
    phase: 1,
  },
  {
    id: "ecs-core",
    label: "ECS core",
    description: "Entities, paged sparse-set component storage, and systems that track entities by component signature.",
    status: "done",
    phase: 1,
  },
  {
    id: "platform",
    label: "Platform layer",
    description: "Window, named input actions and file access on Windows.",
    status: "done",
    phase: 1,
  },
  // Phase 2 — Runtime
  {
    id: "runtime",
    label: "Runtime",
    description: "Game loop, scene loading and saving, and parent–child transforms.",
    status: "done",
    phase: 2,
  },
  {
    id: "scripting",
    label: "C++ behaviors",
    description: "Gameplay written as C++ behavior classes, compiled and hot-reloaded by the editor.",
    status: "done",
    phase: 2,
  },
  {
    id: "graphics",
    label: "2D graphics",
    description: "OpenGL 3.3 sprite rendering with sprite sheets, animation and cameras.",
    status: "done",
    phase: 2,
  },
  // Phase 3 — Systems
  {
    id: "physics",
    label: "2D physics",
    description: "Box2D rigid bodies, colliders, sensors and collision layers.",
    status: "done",
    phase: 3,
  },
  {
    id: "tilemaps",
    label: "Tilemaps",
    description: "Tile maps loaded from Tiled JSON files, with tile collision.",
    status: "done",
    phase: 3,
  },
  {
    id: "audio",
    label: "Audio",
    description: "Sound playback and mixing with OpenAL.",
    status: "planned",
    phase: 3,
  },
  {
    id: "3d",
    label: "3D rendering and physics",
    description: "A 3D renderer, and 3D physics with Jolt, on the same ECS.",
    status: "planned",
    phase: 3,
  },
  // Phase 4 — Editor & release
  {
    id: "editor",
    label: "Nova Editor",
    description: "Scene viewport, hierarchy, inspector, asset browser, undo/redo and Build & Run.",
    status: "inprogress",
    phase: 4,
  },
  {
    id: "api-reference",
    label: "API reference",
    description: "Reference docs generated from the public headers.",
    status: "inprogress",
    phase: 4,
  },
  {
    id: "showcase-2d",
    label: "2D showcase",
    description: "A playable 2D demo built with Nova.",
    status: "planned",
    phase: 4,
  },
  {
    id: "showcase-3d",
    label: "3D showcase",
    description: "A playable 3D demo scene built with Nova.",
    status: "planned",
    phase: 4,
  },
  {
    id: "linux",
    label: "Linux support",
    description: "Building and running the editor and games on Linux.",
    status: "planned",
    phase: 4,
  },
  {
    id: "release",
    label: "First release",
    description: "A packaged download of the engine and editor, so you don't need to build from source.",
    status: "planned",
    phase: 4,
  },
];

export const PHASES = [1, 2, 3, 4] as const;

export const PHASE_LABELS: Record<(typeof PHASES)[number], string> = {
  1: "Phase 1 — Foundation",
  2: "Phase 2 — Runtime",
  3: "Phase 3 — Systems",
  4: "Phase 4 — Editor & release",
};
