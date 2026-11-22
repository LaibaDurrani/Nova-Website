import { Card } from "@/components/shared/Card";
import { Code2, FileText, Bug } from "lucide-react";

const CARDS = [
  {
    title: "Write code",
    description: "Help build the engine: ECS core, platform layer, graphics, editor. All in C++.",
    href: "/contribute#code",
    icon: <Code2 size={16} />,
  },
  {
    title: "Write docs",
    description: "Improve guides, explain concepts, and help others understand the architecture.",
    href: "/contribute#document",
    icon: <FileText size={16} />,
  },
  {
    title: "Report issues",
    description: "Found a bug or a gap in the docs? Open an issue on GitHub.",
    href: "/contribute#report",
    icon: <Bug size={16} />,
  },
];

export function GetInvolved() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      {CARDS.map((c) => (
        <Card
          key={c.title}
          title={c.title}
          description={c.description}
          href={c.href}
          icon={c.icon}
        />
      ))}
    </div>
  );
}
