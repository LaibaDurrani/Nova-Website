export interface ShowcaseItem {
  id: string;
  title: string;
  description: string;
  type: "2D" | "3D";
  status: "planned";
}

// All showcase items are planned — no software exists yet.
export const SHOWCASE_ITEMS: ShowcaseItem[] = [
  {
    id: "2d-demo",
    title: "2D Demo Game",
    description:
      "A planned 2D demonstration built with Nova's ECS and 2D rendering layer. No implementation exists yet.",
    type: "2D",
    status: "planned",
  },
  {
    id: "3d-demo",
    title: "3D Demo Scene",
    description:
      "A planned 3D demonstration built with Nova's ECS and 3D rendering pipeline. No implementation exists yet.",
    type: "3D",
    status: "planned",
  },
];
