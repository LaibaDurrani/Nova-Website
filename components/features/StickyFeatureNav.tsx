"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { FEATURES } from "@/lib/data/features";
import { cn } from "@/lib/cn";

export function StickyFeatureNav() {
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const ids = FEATURES.map((f) => f.anchor);
    const observers: IntersectionObserver[] = [];

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActive(id); },
        { rootMargin: "-30% 0px -60% 0px" }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  return (
    <nav
      aria-label="Feature sections"
      className="hidden lg:block sticky top-28 self-start w-52 shrink-0"
    >
      <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-text-subtle">
        On this page
      </p>
      <ul className="space-y-0.5">
        {FEATURES.map((f) => (
          <li key={f.anchor}>
            <Link
              href={`#${f.anchor}`}
              className={cn(
                "block rounded px-3 py-2 text-xs transition-all duration-150 border-l-2",
                active === f.anchor
                  ? "border-accent text-accent bg-accent/5 font-medium"
                  : "border-transparent text-text-muted hover:text-text-primary hover:border-border"
              )}
            >
              {f.shortTitle}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
