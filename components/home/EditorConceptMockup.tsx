// Server component — static illustration of the editor layout, no interactivity.

const HIERARCHY = [
  { depth: 0, label: "Level1",  active: false },
  { depth: 1, label: "Camera",  active: false },
  { depth: 1, label: "Player",  active: true  },
  { depth: 1, label: "Tilemap", active: false },
  { depth: 1, label: "Coins",   active: false },
  { depth: 2, label: "Coin",    active: false },
  { depth: 2, label: "Coin",    active: false },
];

const INSPECTOR = [
  { label: "Transform2D",      fields: ["Position (128, 320)", "Rotation 0°", "Scale (1, 1)"] },
  { label: "Sprite2D",         fields: ["Texture: player.png", "Z-index: 1"] },
  { label: "RigidBody2D",      fields: ["Type: Dynamic", "Shape: Box"] },
  { label: "PlayerController", fields: ["Speed: 250", "Jump Impulse: 400"] },
];

export function EditorConceptMockup() {
  return (
    <figure className="overflow-hidden rounded-xl border border-border shadow-2xl shadow-black/40">
      {/* Chrome bar */}
      <div className="flex items-center gap-2 border-b border-border bg-surface-2 px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-red-500/60" aria-hidden="true" />
        <span className="h-2.5 w-2.5 rounded-full bg-yellow-500/60" aria-hidden="true" />
        <span className="h-2.5 w-2.5 rounded-full bg-green-500/60" aria-hidden="true" />
        <span className="ml-3 text-[11px] font-mono text-text-subtle">Nova Editor</span>
        <span className="ml-auto rounded border border-violet/30 bg-violet/10 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-violet">
          Illustration
        </span>
      </div>

      {/* Editor layout: hierarchy | viewport | inspector */}
      <div className="flex bg-surface-0 h-[300px] text-[10px] font-mono">

        {/* Hierarchy panel */}
        <div className="w-36 shrink-0 border-r border-border bg-surface-1 flex flex-col overflow-hidden">
          <div className="border-b border-border px-3 py-2 text-[9px] uppercase tracking-widest text-text-subtle">
            Hierarchy
          </div>
          <div className="flex flex-col py-1 overflow-y-auto">
            {HIERARCHY.map((item, i) => (
              <div
                key={i}
                className="flex items-center px-2 py-1 transition-colors"
                style={{
                  paddingLeft: `${8 + item.depth * 10}px`,
                  background: item.active ? "color-mix(in srgb, var(--nova-accent) 10%, transparent)" : "transparent",
                  color: item.active ? "var(--nova-accent)" : "var(--nova-text-subtle)",
                  borderRight: item.active ? "2px solid var(--nova-accent)" : "2px solid transparent",
                }}
              >
                {item.depth > 0 && (
                  <span className="mr-1 text-text-dim">╴</span>
                )}
                {item.label}
              </div>
            ))}
          </div>
        </div>

        {/* Viewport */}
        <div className="flex-1 relative overflow-hidden bg-surface-0">
          <div className="absolute inset-0 bg-grid opacity-30" />
          {/* Fake selected entity box */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            <div
              className="h-16 w-16 rounded border-2 flex items-center justify-center"
              style={{ borderColor: "var(--nova-accent)", background: "color-mix(in srgb, var(--nova-accent) 8%, transparent)" }}
            >
              <span className="text-[8px] text-accent">Player</span>
            </div>
            {/* Selection handles */}
            {[[-8,-8],[8,-8],[8,8],[-8,8]].map(([x, y], i) => (
              <div
                key={i}
                className="absolute h-2 w-2 rounded-sm bg-accent"
                style={{
                  left: `calc(50% + ${x * 4}px)`,
                  top:  `calc(50% + ${y * 4}px)`,
                  transform: "translate(-50%,-50%)",
                }}
              />
            ))}
          </div>
          {/* Toolbar strip */}
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex items-center gap-1 rounded border border-border bg-surface-2/90 backdrop-blur-sm px-3 py-1.5">
            {["Scene", "Game"].map((t) => (
              <button
                key={t}
                className="rounded px-2 py-0.5 text-[9px] text-text-subtle hover:text-text-primary transition-colors"
                tabIndex={-1}
                aria-hidden="true"
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        {/* Inspector panel */}
        <div className="w-44 shrink-0 border-l border-border bg-surface-1 flex flex-col overflow-hidden">
          <div className="border-b border-border px-3 py-2 text-[9px] uppercase tracking-widest text-text-subtle">
            Inspector — Player
          </div>
          <div className="overflow-y-auto py-2">
            {INSPECTOR.map((comp) => (
              <div key={comp.label} className="mb-3 px-3">
                <div className="mb-1.5 text-[9px] font-semibold uppercase tracking-wider text-accent">
                  {comp.label}
                </div>
                {comp.fields.map((f) => (
                  <div key={f} className="py-0.5 text-[9px] text-text-muted truncate">
                    {f}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      <figcaption className="border-t border-border bg-surface-2 px-4 py-2.5 text-[10px] text-text-subtle">
        Illustration of the editor layout. Screenshots are coming soon.
      </figcaption>
    </figure>
  );
}
