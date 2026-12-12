import type { Metadata } from "next";
import { PageHeader } from "@/components/shared/PageHeader";
import { CTABand } from "@/components/shared/CTABand";

export const metadata: Metadata = {
  title: "About",
  description:
    "Nova is a lightweight ECS game engine in C++, built as a final year project at the School of " +
    "Electrical Engineering and Computer Science (SEECS), NUST.",
};

const PEOPLE = [
  { name: "Ali Ahmad", role: "Developer" },
  { name: "Laiba Durrani", role: "Developer" },
  { name: "Dr. Farzana Jabeen", role: "Supervisor" },
  { name: "Dr. Gibrail Islam", role: "Co-supervisor" },
];

const GOALS = [
  { title: "Lightweight", body: "A small engine whose every part the team understands and can reason about." },
  { title: "Fast by default", body: "Cache-friendly sparse-set storage and direct iteration, with no virtual dispatch in hot loops." },
  { title: "One language", body: "Engine, editor and gameplay all in C++, so nothing is lost crossing a language boundary." },
  { title: "Built to grow", body: "A small Core with independent layers, so new systems can be added without rewriting the foundation." },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About"
        title="A game engine you can fully understand."
        description="Nova is a final year project at the School of Electrical Engineering and Computer Science (SEECS), National University of Sciences and Technology (NUST), Pakistan."
      />

      <div className="mx-auto flex max-w-7xl flex-col gap-20 px-6 py-16 lg:px-10 lg:py-20">
        <section className="flex max-w-3xl flex-col gap-4 text-lg leading-relaxed text-text-muted">
          <h2 className="text-3xl font-bold tracking-tight text-text-primary">The project</h2>
          <p>
            ECS engines are fast, but many have no editor, so every change means editing code and
            recompiling. Engines with editors usually run gameplay in a second language, and pay a cost
            each time gameplay code calls into the engine.
          </p>
          <p>
            Nova combines the two: a data-oriented ECS core, a built-in graphical editor, and gameplay
            written in C++, the engine&apos;s own language. It is not trying to match Unity, Unreal or
            Godot in scope. The goal is a lightweight engine with an architecture that can grow.
          </p>
        </section>

        <section>
          <h2 className="mb-8 text-3xl font-bold tracking-tight text-text-primary">Design goals</h2>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {GOALS.map((g) => (
              <div key={g.title} className="rounded-xl border border-border bg-surface-1 p-6">
                <h3 className="mb-2 text-lg font-bold text-text-primary">{g.title}</h3>
                <p className="text-sm leading-relaxed text-text-muted">{g.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="mb-8 text-3xl font-bold tracking-tight text-text-primary">Team</h2>
          <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PEOPLE.map((p) => (
              <li key={p.name} className="flex items-center gap-4 rounded-xl border border-border bg-surface-1 p-5">
                <span
                  aria-hidden="true"
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-accent/30 bg-accent/10 text-sm font-bold text-accent"
                >
                  {p.name.replace("Dr. ", "").split(" ").map((w) => w[0]).join("")}
                </span>
                <div>
                  <p className="font-semibold text-text-primary">{p.name}</p>
                  <p className="text-sm text-text-subtle">{p.role}</p>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-text-subtle">
            School of Electrical Engineering and Computer Science, NUST, Islamabad.
          </p>
        </section>
      </div>

      <CTABand
        title="See what we're building."
        actions={[
          { label: "Explore features", href: "/features" },
          { label: "View roadmap", href: "/roadmap", variant: "secondary" },
        ]}
      />
    </>
  );
}
