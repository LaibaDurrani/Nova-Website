import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { STATUS_CONFIG } from "@/lib/data/roadmap";
import { projectStatus, type ShowcaseProject } from "@/lib/data/showcase";

/** Cover for a project that has no screenshot yet: an abstract 2D tile grid or 3D wireframe. */
function PlaceholderCover({ kind }: { kind: "2D" | "3D" }) {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-surface-0">
      <div className="absolute inset-0 bg-grid opacity-50" aria-hidden="true" />
      {kind === "2D" ? (
        <svg viewBox="0 0 160 90" className="relative h-3/4 w-auto" aria-hidden="true">
          {/* ground tiles */}
          {Array.from({ length: 10 }, (_, i) => (
            <rect key={i} x={i * 16} y={72} width={15} height={15} rx={2} className="fill-accent/25" />
          ))}
          {/* platforms */}
          {[0, 1, 2].map((i) => (
            <rect key={`p${i}`} x={44 + i * 16} y={46} width={15} height={8} rx={2} className="fill-accent/40" />
          ))}
          {[0, 1].map((i) => (
            <rect key={`q${i}`} x={108 + i * 16} y={28} width={15} height={8} rx={2} className="fill-violet/40" />
          ))}
          {/* player and pickups */}
          <rect x={20} y={56} width={12} height={15} rx={3} className="fill-accent" />
          <circle cx={68} cy={36} r={4} className="fill-violet" />
          <circle cx={124} cy={18} r={4} className="fill-violet" />
        </svg>
      ) : (
        <svg viewBox="0 0 160 90" className="relative h-3/4 w-auto" aria-hidden="true" fill="none" strokeWidth={1.2}>
          {/* floor grid in perspective */}
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <line key={`v${i}`} x1={80} y1={50} x2={-10 + i * 30} y2={90} className="stroke-accent/20" />
          ))}
          {[60, 70, 82].map((y) => (
            <line key={`h${y}`} x1={0} y1={y} x2={160} y2={y} className="stroke-accent/20" />
          ))}
          {/* cube */}
          <path d="M80 18 L104 30 L80 42 L56 30 Z" className="stroke-accent" />
          <path d="M56 30 L56 56 L80 68 L80 42" className="stroke-accent" />
          <path d="M104 30 L104 56 L80 68" className="stroke-accent" />
          {/* sphere */}
          <circle cx={126} cy={56} r={10} className="stroke-violet" />
          <ellipse cx={126} cy={56} rx={10} ry={3.5} className="stroke-violet/60" />
        </svg>
      )}
    </div>
  );
}

export function ShowcaseCard({ project }: { project: ShowcaseProject }) {
  const status = projectStatus(project);
  const cfg = STATUS_CONFIG[status];
  const released = status === "done";

  const body = (
    <>
      <div className="relative aspect-video overflow-hidden border-b border-border">
        {project.image ? (
          <Image
            src={project.image}
            alt={`Screenshot of ${project.title}`}
            fill
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <PlaceholderCover kind={project.kind} />
        )}
        <span className="absolute left-3 top-3 rounded-md border border-border bg-surface-0/80 px-2 py-0.5 font-mono text-xs font-semibold text-text-primary backdrop-blur">
          {project.kind}
        </span>
        {!released && (
          <span
            className="absolute right-3 top-3 rounded-full border px-2.5 py-0.5 text-xs font-medium backdrop-blur"
            style={{ color: cfg.color, background: cfg.bg, borderColor: cfg.border }}
          >
            {cfg.label}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-3 p-6">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-xl font-bold tracking-tight text-text-primary">{project.title}</h3>
            <p className="text-sm text-text-subtle">by {project.author}</p>
          </div>
          {project.href && (
            <ArrowUpRight
              size={20}
              aria-hidden="true"
              className="shrink-0 text-text-subtle transition-colors group-hover:text-accent"
            />
          )}
        </div>
        <p className="text-sm leading-relaxed text-text-muted">{project.description}</p>
        <ul className="mt-auto flex flex-wrap gap-1.5 pt-2" aria-label="Demonstrates">
          {project.highlights.map((h) => (
            <li
              key={h}
              className="rounded-full border border-border bg-surface-0 px-2.5 py-0.5 text-xs font-medium text-text-subtle"
            >
              {h}
            </li>
          ))}
        </ul>
      </div>
    </>
  );

  const cls =
    "group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-surface-1 transition-colors";

  return project.href ? (
    <Link href={project.href} className={`${cls} hover:border-accent/40`}>
      {body}
    </Link>
  ) : (
    <article className={cls}>{body}</article>
  );
}
