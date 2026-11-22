import Link from "next/link";
import { BookOpen, Video, MessageSquare } from "lucide-react";
import { Card } from "@/components/shared/Card";

const CARDS = [
  {
    title: "Documentation",
    description: "Architecture docs, ECS concepts, and API sketches. Grows alongside the engine.",
    href: "/docs",
    icon: <BookOpen size={16} />,
    disabled: false,
    badge: null,
  },
  {
    title: "Tutorials",
    description: "Step-by-step guides for building with Nova. Planned for a future milestone.",
    href: "/download",
    icon: <Video size={16} />,
    disabled: true,
    badge: "Coming Soon",
  },
  {
    title: "GitHub Discussions",
    description: "Ask questions, share ideas, and follow development.",
    // TODO: replace with real GitHub Discussions URL when available
    href: "#github-discussions-todo",
    icon: <MessageSquare size={16} />,
    disabled: false,
    badge: "TODO",
  },
];

export function LearnCards() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      {CARDS.map((c) => (
        <Card
          key={c.title}
          title={c.title}
          description={c.description}
          href={c.href}
          disabled={c.disabled}
          icon={c.icon}
          badge={
            c.badge ? (
              <span className="rounded-full border border-border bg-surface-2 px-2 py-0.5 text-[9px] uppercase tracking-wider text-text-subtle">
                {c.badge}
              </span>
            ) : undefined
          }
        />
      ))}
    </div>
  );
}
