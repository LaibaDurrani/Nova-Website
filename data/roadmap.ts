export type StatusKey = "planned" | "inprogress" | "done";

export interface RoadmapItem {
  id: string;
  label: string;
  description: string;
  status: StatusKey;
}

export const STATUS_CONFIG: Record<StatusKey, { label: string; color: string; bg: string; border: string }> = {
  planned:    { label: "Planned",     color: "#8b9eb5", bg: "rgba(139,158,181,0.07)", border: "rgba(139,158,181,0.2)"  },
  inprogress: { label: "In Progress", color: "#38bdf8", bg: "rgba(56,189,248,0.07)",  border: "rgba(56,189,248,0.3)"   },
  done:       { label: "Done",        color: "#34d399", bg: "rgba(52,211,153,0.07)",   border: "rgba(52,211,153,0.3)"   },
};

// Update statuses here as development progresses
export const ROADMAP_ITEMS: RoadmapItem[] = [
  { id: "website",    label: "Website Placeholder", description: "Project placeholder site and documentation skeleton.",            status: "inprogress" },
  { id: "ecs-core",   label: "ECS Core",             description: "Entity, Component, System registry and sparse-set storage.",     status: "planned" },
  { id: "platform",   label: "Platform Layer",       description: "Windowing, input, and OS abstraction.",                          status: "planned" },
  { id: "graphics",   label: "Graphics",             description: "2D/3D rendering pipeline.",                                      status: "planned" },
  { id: "physics",    label: "Physics",              description: "Collision detection and rigid-body movement.",                    status: "planned" },
  { id: "audio",      label: "Audio",                description: "Audio mixing and playback system.",                              status: "planned" },
  { id: "runtime",    label: "Runtime",              description: "Scene management, game loop, lifecycle coordination.",            status: "planned" },
  { id: "scripting",  label: "C++ Scripting",        description: "Behaviour scripting layer in native C++.",                       status: "planned" },
  { id: "editor",     label: "Nova Editor",          description: "Built-in graphical editor application.",                         status: "planned" },
  { id: "showcase",   label: "Showcase Projects",    description: "2D and 3D demonstration games.",                                 status: "planned" },
  { id: "docs",       label: "Documentation",        description: "Setup guides, architecture docs, and API reference.",            status: "inprogress" },
];
