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
          className="group flex flex-col gap-3 rounded-xl border border-border bg-surface-1 p-6 transition-all duration-200 hover:border-accent/40 hover:bg-surface-2"
        >
          <time
            dateTime={post.data.date}
            className="text-[10px] font-mono uppercase tracking-widest text-text-subtle"
          >
            {new Date(post.data.date).toLocaleDateString("en-US", {
              year: "numeric",
              month: "short",
              day: "numeric",
            })}
          </time>
          <h3 className="text-sm font-semibold text-text-primary leading-snug">
            {post.data.title}
          </h3>
          {post.data.description && (
            <p className="text-xs leading-relaxed text-text-muted flex-1 line-clamp-3">
              {post.data.description}
            </p>
          )}
          <span className="flex items-center gap-1 text-xs font-medium text-accent opacity-0 transition-opacity group-hover:opacity-100">
            Read post <ArrowRight size={11} aria-hidden="true" />
          </span>
        </Link>
      ))}
    </div>
  );
}
