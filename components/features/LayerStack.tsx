// Server component — the layered architecture as a stacked diagram.

const LAYERS: { name: string; desc: string; color: string; modules?: { name: string; desc: string }[] }[] = [
  { name: "Editor", desc: "GUI layer for building and testing projects", color: "var(--nova-green)" },
  { name: "Runtime", desc: "Game loop, scenes, transforms", color: "var(--nova-success)" },
  { name: "World", desc: "Tilemaps from Tiled, with collision", color: "var(--nova-cyan)" },
  {
    name: "Modules",
    desc: "Each built on Core",
    color: "var(--nova-violet)",
    modules: [
      { name: "Platform", desc: "Window, input, files" },
      { name: "Graphics", desc: "OpenGL sprites, cameras" },
      { name: "Physics", desc: "2D physics with Box2D" },
    ],
  },
  { name: "Core", desc: "ECS · behaviors · math types", color: "var(--nova-accent)" },
];

export function LayerStack() {
  return (
    <figure className="flex flex-col gap-2" aria-label="Nova architecture: Core at the bottom; Platform, Graphics and Physics on top of it; then World, Runtime and the Editor.">
      {LAYERS.map((layer) => (
        <div
          key={layer.name}
          className="rounded-xl border bg-surface-1 p-4 sm:p-5"
          style={{ borderColor: `color-mix(in srgb, ${layer.color} 30%, transparent)` }}
        >
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <span className="text-base font-bold" style={{ color: layer.color }}>{layer.name}</span>
            <span className="text-sm text-text-muted">{layer.desc}</span>
          </div>
          {layer.modules && (
            <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
              {layer.modules.map((m) => (
                <div key={m.name} className="rounded-lg border border-border bg-surface-0 px-3 py-2.5">
                  <div className="text-sm font-semibold text-text-primary">{m.name}</div>
                  <div className="text-xs text-text-subtle">{m.desc}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      ))}
    </figure>
  );
}
