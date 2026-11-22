// Server component — static fact strip.

const FACTS = [
  { value: "C++",      label: "End to end",             sub: "Engine, gameplay & editor" },
  { value: "Zero",     label: "Language boundary",       sub: "No marshalling cost" },
  { value: "Sparse",   label: "Cache-friendly storage",  sub: "Dense packed component arrays" },
  { value: "Win+Linux",label: "Target platforms",        sub: "Planned" },
];

export function FactStrip() {
  return (
    <div
      className="grid grid-cols-2 gap-px border border-border bg-border sm:grid-cols-4"
      aria-label="Key design facts"
    >
      {FACTS.map((f) => (
        <div key={f.label} className="flex flex-col gap-1 bg-surface-1 px-6 py-5">
          <span className="text-xl font-black tracking-tight text-text-primary">
            {f.value}
          </span>
          <span className="text-xs font-semibold uppercase tracking-wider text-text-muted">
            {f.label}
          </span>
          <span className="text-[10px] text-text-subtle">{f.sub}</span>
        </div>
      ))}
    </div>
  );
}
