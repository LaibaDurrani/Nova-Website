import type { Metadata } from "next";
import Link from "next/link";
import { blogSource } from "@/lib/source";
import { PageHeader } from "@/components/shared/PageHeader";

export const metadata: Metadata = {
  title: "Blog",
  description: "Development updates, design decisions, and technical deep-dives from the Nova team.",
};

export default function BlogListPage() {
  const posts = [...blogSource.getPages()]
    .sort((a, b) => (a.data.date < b.data.date ? 1 : -1));

  return (
    <>
      <PageHeader
        eyebrow="Devlog"
        title="From the team."
        description="Development updates, design decisions, and technical deep-dives. Updated as work progresses."
      />

      <div className="mx-auto max-w-4xl px-6 py-16 lg:px-10">
        {posts.length === 0 ? (
          <p className="text-text-muted">No posts yet.</p>
        ) : (
          <ul className="space-y-6">
            {posts.map((post) => (
              <li key={post.url}>
                <Link
                  href={post.url}
                  className="group flex flex-col gap-3 rounded-xl border border-border bg-surface-1 p-7 transition-all duration-200 hover:border-accent/40 hover:bg-surface-2"
                >
                  <time
                    dateTime={post.data.date}
                    className="text-[10px] font-mono uppercase tracking-widest text-text-subtle"
                  >
                    {new Date(post.data.date).toLocaleDateString("en-US", {
                      year: "numeric", month: "long", day: "numeric",
                    })}
                  </time>
                  <h2 className="text-lg font-semibold text-text-primary group-hover:text-accent transition-colors">
                    {post.data.title}
                  </h2>
                  {post.data.description && (
                    <p className="text-sm leading-relaxed text-text-muted">
                      {post.data.description}
                    </p>
                  )}
                  {post.data.tags && (post.data.tags as string[]).length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {(post.data.tags as string[]).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-border bg-surface-0 px-2.5 py-0.5 text-[10px] font-medium text-text-subtle"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}
