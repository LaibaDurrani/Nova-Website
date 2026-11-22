export type FeatureStatus = "planned" | "inprogress" | "done";

export interface Feature {
  id: string;
  anchor: string;
  title: string;
  shortTitle: string;
  status: FeatureStatus;
  description: string;
  detail: string;
  docsHref: string;
  tags: string[];
}

export const FEATURES: Feature[] = [
  {
    id: "sparse-set-storage",
    anchor: "sparse-set-storage",
    title: "Sparse-Set Component Storage",
    shortTitle: "Sparse-Set Storage",
    status: "planned",
    description:
      "Component data is stored in paginated sparse sets. The sparse array maps entity IDs to indices into a tightly packed dense array, keeping component data contiguous in memory.",
    detail:
      "Cache-friendly iteration is the goal. Because the dense array holds all live component data back-to-back, the CPU can prefetch ahead without touching dead memory slots. Swap-and-pop removal keeps the dense array tight without gaps.",
    docsHref: "/docs/about/introduction",
    tags: ["ECS", "Memory", "Cache"],
  },
  {
    id: "direct-iteration",
    anchor: "direct-iteration",
    title: "Direct Component Iteration",
    shortTitle: "Direct Iteration",
    status: "planned",
    description:
      "Systems walk the dense component array directly, with no virtual dispatch and no indirection through a base-class hierarchy.",
    detail:
      "Because components are plain data structs and systems are free functions, the compiler can inline and vectorise iteration loops. There are no vtable lookups, no dynamic casts, and no hidden allocations.",
    docsHref: "/docs/about/introduction",
    tags: ["ECS", "Performance", "Systems"],
  },
  {
    id: "native-cpp-scripting",
    anchor: "native-cpp-scripting",
    title: "Native C++ Gameplay Scripting",
    shortTitle: "Native C++ Scripting",
    status: "planned",
    description:
      "Gameplay logic is written in the same C++ as the engine itself. There is no scripting language bridge, no data marshalling, and no foreign-function overhead.",
    detail:
      "The engine and the game code compile as a single binary. What you write in a system is what executes at runtime — no interpreter, no JIT warmup, no language-boundary copy.",
    docsHref: "/docs/about/introduction",
    tags: ["C++", "Scripting", "No Boundary"],
  },
  {
    id: "integrated-editor",
    anchor: "integrated-editor",
    title: "Integrated Graphical Editor",
    shortTitle: "Integrated Editor",
    status: "planned",
    description:
      "A built-in GUI editor sits as a layer on top of the engine's own modules. It provides viewport, hierarchy, and inspector panels.",
    detail:
      "The editor is not a separate application that communicates with the engine over a socket — it is a GUI layer that accesses engine internals through the same stable interfaces used by gameplay code.",
    docsHref: "/docs/about/introduction",
    tags: ["Editor", "GUI"],
  },
  {
    id: "2d",
    anchor: "2d",
    title: "2D Rendering",
    shortTitle: "2D",
    status: "planned",
    description:
      "2D sprite and shape rendering via the Graphics module, built on top of the ECS core.",
    detail:
      "Sprites, tilemaps, and 2D physics are planned as first-class features. Implementation details are still being designed.",
    docsHref: "/docs/about/introduction",
    tags: ["2D", "Graphics"],
  },
  {
    id: "3d",
    anchor: "3d",
    title: "3D Rendering",
    shortTitle: "3D",
    status: "planned",
    description:
      "3D mesh rendering, transform hierarchy, and camera system via the Graphics module.",
    detail:
      "The 3D pipeline will sit above Core in the layered architecture, using the same ECS primitives as 2D. Exact rendering API (OpenGL, Vulkan, or other) is TBD.",
    docsHref: "/docs/about/introduction",
    tags: ["3D", "Graphics"],
  },
  {
    id: "cross-platform",
    anchor: "cross-platform",
    title: "Windows + Linux",
    shortTitle: "Windows + Linux",
    status: "planned",
    description:
      "The Platform layer abstracts windowing and input for Windows and Linux. macOS support is not currently planned.",
    detail:
      "The Platform module provides OS-specific windowing, input handling, and file I/O, keeping all other layers free of OS dependencies.",
    docsHref: "/docs/about/introduction",
    tags: ["Platform", "Windows", "Linux"],
  },
];
