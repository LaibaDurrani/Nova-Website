import Link from "next/link";
import { blogSource } from "@/lib/source";
import { ArrowRight } from "lucide-react";

export function DevlogStrip() {
  const posts = [...blogSource.getPages()]
    .sort((a, b) => (a.data.date < b.data.date ? 1 : -1))
    .slice(0, 3);

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {posts.map((post) => (
        <Link
          key={post.url}
          href={post.url}
          className="group flex flex-col gap-3 rounded-xl border border-border bg-surface-0 p-6 transition-colors hover:border-accent/40"
        >
          <time
            dateTime={post.data.date}
            className="font-mono text-xs uppercase tracking-widest text-text-subtle"
          >
            {new Date(post.data.date).toLocaleDateString("en-US", {
              year: "numeric",
              month: "short",
              day: "numeric",
            })}
          </time>
          <h3 className="text-lg font-bold leading-snug text-text-primary">
            {post.data.title}
          </h3>
          {post.data.description && (
            <p className="line-clamp-3 flex-1 text-sm leading-relaxed text-text-muted">
              {post.data.description}
            </p>
          )}
          <span className="flex items-center gap-1 text-sm font-semibold text-accent">
            Read post <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </span>
        </Link>
      ))}
    </div>
  );
}
