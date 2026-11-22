// Server component — pure SVG/div diagram, no interactivity needed.

function PipelineStep({
  label,
  sub,
  color = "accent",
}: {
  label: string;
  sub?: string;
  color?: "accent" | "violet" | "muted";
}) {
  const border =
    color === "accent"
      ? "border-accent/40 bg-accent/8 text-accent"
      : color === "violet"
        ? "border-violet/40 bg-violet/8 text-violet"
        : "border-border bg-surface-3 text-text-muted";

  return (
    <div
      className={`flex flex-col items-center justify-center rounded-lg border px-4 py-3 text-center ${border}`}
    >
      <span className="text-xs font-semibold uppercase tracking-wider leading-tight">
        {label}
      </span>
      {sub && (
        <span className="mt-0.5 text-[9px] opacity-60 uppercase tracking-widest">
          {sub}
        </span>
      )}
    </div>
  );
}

function Arrow() {
  return (
    <div className="flex items-center justify-center shrink-0 w-6" aria-hidden="true">
      <svg width="20" height="12" viewBox="0 0 20 12" fill="none">
        <path
          d="M0 6h16M12 2l4 4-4 4"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-text-dim"
        />
      </svg>
    </div>
  );
}

function BoundaryMarker() {
  return (
    <div className="flex flex-col items-center gap-1 shrink-0" aria-hidden="true">
      <div className="h-8 w-px bg-gradient-to-b from-transparent via-red-400/60 to-transparent" />
      <span className="rounded-full border border-red-400/30 bg-red-400/10 px-2 py-0.5 text-[8px] font-mono uppercase tracking-widest text-red-400/80">
        boundary
      </span>
      <div className="h-8 w-px bg-gradient-to-b from-transparent via-red-400/60 to-transparent" />
    </div>
  );
}

export function LanguageBoundary() {
  return (
    <figure className="rounded-xl border border-border bg-surface-1 p-6 overflow-hidden">
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-6">

        {/* ── Column A: typical engine with boundary ── */}
        <div>
          <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-text-subtle">
            Typical engine
          </p>
          <div className="flex items-center flex-wrap gap-1">
            <PipelineStep label="Gameplay" sub="C# / GDScript" color="muted" />
            <Arrow />
            <BoundaryMarker />
            <Arrow />
            <PipelineStep label="Engine" sub="C / C++" color="muted" />
            <Arrow />
            <PipelineStep label="Runtime" sub="Native" color="muted" />
          </div>
          <p className="mt-3 text-[10px] text-text-subtle leading-relaxed">
            Gameplay runs in a managed runtime. Data crosses a language boundary
            on every call into the engine.
          </p>
        </div>

        {/* ── Column B: Nova single-language pipeline ── */}
        <div>
          <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-accent">
            Nova
          </p>
          <div className="flex items-center flex-wrap gap-1">
            <PipelineStep label="Gameplay" sub="C++" color="accent" />
            <Arrow />
            <PipelineStep label="Engine" sub="C++" color="accent" />
            <Arrow />
            <PipelineStep label="Runtime" sub="C++" color="accent" />
          </div>
          <p className="mt-3 text-[10px] text-text-subtle leading-relaxed">
            One language end to end. No marshalling, no interpreter, no foreign-function
            overhead. What you write is what runs.
          </p>
        </div>
      </div>

      <figcaption className="mt-6 border-t border-border pt-4 text-[10px] text-text-dim">
        Simplified illustration based on the project proposal. Not a benchmark or
        verified measurement.
      </figcaption>
    </figure>
  );
}
