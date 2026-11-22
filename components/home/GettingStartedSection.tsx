import { GETTING_STARTED_STEPS } from "@/lib/data/getting-started";

export function GettingStartedSection() {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
      {GETTING_STARTED_STEPS.map((step) => (
        <div
          key={step.step}
          className="relative flex flex-col gap-4 rounded-xl border border-border bg-surface-1 p-6"
        >
          {/* Step number */}
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-accent/30 bg-accent/8 text-xs font-black text-accent">
            {step.step}
          </span>

          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="text-sm font-semibold text-text-primary">{step.title}</h3>
            {!step.available && (
              <span className="rounded-full border border-border bg-surface-2 px-2.5 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-text-subtle">
                Preview — not yet available
              </span>
            )}
          </div>

          <p className="text-xs leading-relaxed text-text-muted">{step.description}</p>

          {step.code && (
            <pre className="rounded-lg border border-border bg-surface-0 px-4 py-3 text-[10px] font-mono text-text-muted overflow-x-auto leading-relaxed">
              <code>{step.code}</code>
            </pre>
          )}
        </div>
      ))}
    </div>
  );
}
