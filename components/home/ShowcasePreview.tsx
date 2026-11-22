import Link from "next/link";
import { SHOWCASE_ITEMS } from "@/lib/data/showcase";

export function ShowcasePreview() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {SHOWCASE_ITEMS.map((item) => (
        <div
          key={item.id}
          className="flex flex-col gap-4 rounded-xl border border-border bg-surface-1 p-6"
        >
          {/* Placeholder visual */}
          <div className="flex h-32 items-center justify-center rounded-lg border border-dashed border-border bg-surface-0">
            <span className="text-[10px] font-mono uppercase tracking-widest text-text-dim">
              {item.type} demo — no assets yet
            </span>
          </div>
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-sm font-semibold text-text-primary">{item.title}</h3>
          </div>
          <p className="text-xs leading-relaxed text-text-muted">{item.description}</p>
        </div>
      ))}
      <div className="sm:col-span-2 text-center pt-2">
        <Link
          href="/showcase"
          className="text-xs font-medium text-accent hover:text-accent-bright transition-colors"
        >
          View all showcase projects →
        </Link>
      </div>
    </div>
  );
}
