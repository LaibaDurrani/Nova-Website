export type FeatureStatus = "planned" | "inprogress" | "done";

export type FeatureCategory = "core" | "workflow" | "platforms";

export const FEATURE_CATEGORIES: { id: FeatureCategory; title: string; description: string }[] = [
  {
    id: "core",
    title: "Core engine",
    description: "A data-oriented ECS core, and gameplay code that runs as fast as the engine.",
  },
  {
    id: "workflow",
    title: "Workflow",
    description: "Build and test scenes visually, without leaving the engine.",
  },
  {
    id: "platforms",
    title: "Rendering & platforms",
    description: "2D today on Windows, with 3D and Linux planned on the same ECS foundation.",
  },
];

export interface Feature {
  id: string;
  category: FeatureCategory;
  anchor: string;
  title: string;
  shortTitle: string;
  status: FeatureStatus;
  description: string;
  detail: string;
  /** Link to the docs page for this feature. Omit until that page exists. */
  docsHref?: string;
  tags: string[];
}

export const FEATURES: Feature[] = [
  {
    id: "sparse-set-storage",
    category: "core",
    docsHref: "/docs/engine-details/sparse-sets",
    anchor: "sparse-set-storage",
    title: "Sparse-set component storage",
    shortTitle: "Sparse-set storage",
    status: "done",
    description:
      "Each component type is stored in its own sparse set: a packed dense array of components plus a paged sparse index from entity ID to slot.",
    detail:
      "Adding, removing and finding a component are all constant time. Removal swaps the last component into the gap, so the dense array never has holes, and the sparse index is allocated in 1024-entry pages only where entities exist.",
    tags: ["ECS", "Memory"],
  },
  {
    id: "signature-systems",
    category: "core",
    docsHref: "/docs/engine-details/ecs-internals",
    anchor: "signature-systems",
    title: "Signature-based systems",
    shortTitle: "Systems",
    status: "done",
    description:
      "Each system declares the components it needs as a signature. The ECS keeps every system's entity list up to date as components are added and removed.",
    detail:
      "Systems never search for their entities. When an entity's components change, the ECS compares its signature with each system's and adds or removes it, notifying the system through OnEntityAdded and OnEntityRemoved.",
    tags: ["ECS", "Systems"],
  },
  {
    id: "native-cpp-scripting",
    category: "core",
    docsHref: "/docs/manual/scripting",
    anchor: "native-cpp-scripting",
    title: "Gameplay in C++",
    shortTitle: "C++ behaviors",
    status: "done",
    description:
      "Gameplay is written as behaviors: C++ classes with OnStart, OnUpdate and OnDestroy that you attach to entities. There is no scripting language or bridge in between.",
    detail:
      "The editor compiles your behaviors with CMake and reloads them without restarting. Fields you expose with ReflectFields appear in the inspector, and a built game links them straight into the executable.",
    tags: ["C++", "Scripting", "Hot reload"],
  },
  {
    id: "integrated-editor",
    category: "workflow",
    docsHref: "/docs/getting-started/the-editor",
    anchor: "integrated-editor",
    title: "Integrated editor",
    shortTitle: "Editor",
    status: "inprogress",
    description:
      "Build scenes visually with a viewport, hierarchy, inspector, asset browser and console, with undo and redo for every change.",
    detail:
      "The editor runs the engine in the same process and uses the same API as your game. Compile Scripts reloads your behaviors, and Build & Run produces a standalone game.",
    tags: ["Editor", "Undo/redo", "Build & Run"],
  },
  {
    id: "2d",
    category: "platforms",
    docsHref: "/docs/manual/sprites-and-animation",
    anchor: "2d",
    title: "2D games",
    shortTitle: "2D",
    status: "done",
    description:
      "Sprites with sprite sheets and animation, cameras, Box2D physics, and tilemaps loaded from Tiled.",
    detail:
      "Rendering uses OpenGL 3.3 with z-index and Y-sorting. Physics supports static, dynamic and kinematic bodies, sensors, collision layers and MoveAndSlide for character movement.",
    tags: ["2D", "Graphics", "Physics", "Tilemaps"],
  },
  {
    id: "3d",
    category: "platforms",
    anchor: "3d",
    title: "3D rendering and physics",
    shortTitle: "3D",
    status: "planned",
    description:
      "3D rendering, and 3D physics with Jolt, built on the same ECS and editor as 2D.",
    detail:
      "Jolt is already a project dependency. The 3D renderer has not been started yet.",
    tags: ["3D", "Graphics", "Physics"],
  },
  {
    id: "windows",
    category: "platforms",
    docsHref: "/docs/about/system-requirements",
    anchor: "windows",
    title: "Windows",
    shortTitle: "Windows",
    status: "done",
    description:
      "The engine and editor build with Visual Studio and run on 64-bit Windows 10 and 11 with an OpenGL 3.3 GPU.",
    detail:
      "The Platform module wraps the window, input and file access, so the rest of the engine has no OS-specific code.",
    tags: ["Platform", "Windows"],
  },
  {
    id: "linux",
    category: "platforms",
    docsHref: "/docs/about/system-requirements",
    anchor: "linux",
    title: "Linux",
    shortTitle: "Linux",
    status: "planned",
    description:
      "Linux support for the editor and games is planned. Parts of the code already support it. macOS is not planned.",
    detail:
      "Because OS-specific code is kept in the Platform module, porting mostly means work there and in the build setup.",
    tags: ["Platform", "Linux"],
  },
];
