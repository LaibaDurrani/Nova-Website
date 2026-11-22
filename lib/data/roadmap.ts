// Moved from data/roadmap.ts and extended with phase grouping.
// Update status fields here as development progresses.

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
    color: "#8b9eb5",
    bg: "rgba(139,158,181,0.07)",
    border: "rgba(139,158,181,0.2)",
  },
  inprogress: {
    label: "In Progress",
    color: "#38bdf8",
    bg: "rgba(56,189,248,0.07)",
    border: "rgba(56,189,248,0.3)",
  },
  done: {
    label: "Done",
    color: "#34d399",
    bg: "rgba(52,211,153,0.07)",
    border: "rgba(52,211,153,0.3)",
  },
};

export const ROADMAP_ITEMS: RoadmapItem[] = [
  // Phase 1 — Foundation
  {
    id: "website",
    label: "Website & Docs Skeleton",
    description: "Project placeholder site and documentation skeleton.",
    status: "inprogress",
    phase: 1,
  },
  {
    id: "ecs-core",
    label: "ECS Core",
    description:
      "Entity, Component, System registry and paginated sparse-set storage.",
    status: "planned",
    phase: 1,
  },
  {
    id: "platform",
    label: "Platform Layer",
    description: "Windowing, input, and OS abstraction for Windows and Linux.",
    status: "planned",
    phase: 1,
  },
  // Phase 2 — Runtime
  {
    id: "runtime",
    label: "Runtime",
    description: "Scene management, game loop, and lifecycle coordination.",
    status: "planned",
    phase: 2,
  },
  {
    id: "scripting",
    label: "C++ Scripting",
    description: "Behaviour scripting layer in native C++.",
    status: "planned",
    phase: 2,
  },
  {
    id: "graphics",
    label: "Graphics",
    description: "2D and 3D rendering pipeline.",
    status: "planned",
    phase: 2,
  },
  // Phase 3 — Extended Systems
  {
    id: "physics",
    label: "Physics",
    description: "Collision detection and rigid-body movement.",
    status: "planned",
    phase: 3,
  },
  {
    id: "audio",
    label: "Audio",
    description: "Audio mixing and playback system.",
    status: "planned",
    phase: 3,
  },
  // Phase 4 — Editor & Showcase
  {
    id: "editor",
    label: "Nova Editor",
    description: "Built-in graphical editor application.",
    status: "planned",
    phase: 4,
  },
  {
    id: "showcase",
    label: "Showcase Projects",
    description: "2D and 3D demonstration games.",
    status: "planned",
    phase: 4,
  },
  // Ongoing
  {
    id: "docs",
    label: "Documentation",
    description: "Setup guides, architecture docs, and API reference.",
    status: "inprogress",
    phase: 1,
  },
  {
    id: "reference",
    label: "Technical Reference",
    description: "Architecture notes and API reference.",
    status: "planned",
    phase: 4,
  },
];

export const PHASE_LABELS: Record<number, string> = {
  1: "Phase 1 — Foundation",
  2: "Phase 2 — Runtime",
  3: "Phase 3 — Extended Systems",
  4: "Phase 4 — Editor & Showcase",
};
