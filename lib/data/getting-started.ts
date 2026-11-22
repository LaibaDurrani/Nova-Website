export interface GettingStartedStep {
  step: number;
  title: string;
  description: string;
  code?: string;
  available: boolean; // false = show "Preview, not yet available" badge
}

export const GETTING_STARTED_STEPS: GettingStartedStep[] = [
  {
    step: 1,
    title: "Download Nova",
    description:
      "Download the Nova engine binary for Windows or Linux. The download is not yet available — Nova is under active development.",
    available: false,
  },
  {
    step: 2,
    title: "Create a project",
    description:
      "Use the Nova Editor to create a new project, or scaffold one from the command line. The editor is planned; no implementation exists yet.",
    available: false,
  },
  {
    step: 3,
    title: "Write systems in C++",
    description:
      "Define components as plain structs and systems as free functions. The engine iterates your dense component arrays directly — no virtual calls.",
    code: `// Illustrative sketch — not final API
struct Velocity { float x, y, z; };

void MoveSystem(Registry& reg, float dt) {
    for (auto& [vel, pos] : reg.view<Velocity, Transform>()) {
        pos.position += vel * dt;
    }
}`,
    available: false,
  },
];
