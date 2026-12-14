import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { blogSource } from "@/lib/source";
import { getMDXComponents } from "@/mdx-components";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return blogSource.getPages().map((post) => ({
    slug: post.slugs[post.slugs.length - 1],
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = blogSource.getPage([slug]);
  if (!post) return {};
  return {
    title: post.data.title,
    description: post.data.description,
    openGraph: {
      title: post.data.title,
      description: post.data.description,
      type: "article",
      publishedTime: post.data.date,
      siteName: "Nova Engine",
      // Setting openGraph here replaces the inherited image, so point at the shared card.
      images: "/opengraph-image",
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = blogSource.getPage([slug]);
  if (!post) notFound();

  const MDX = post.data.body;

  return (
    <div className="bg-surface-0 min-h-screen">
      {/* Top glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-64"
        style={{
          background:
            "radial-gradient(ellipse 80% 50% at 50% -10%, rgba(108,151,217,0.07) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-3xl px-6 pt-[calc(var(--header-h)+2rem)] pb-20 lg:px-10">
        <Link
          href="/blog"
          className="mb-10 inline-flex items-center gap-1.5 text-sm text-text-muted transition-colors hover:text-text-primary"
        >
          <ArrowLeft size={14} aria-hidden="true" /> All posts
        </Link>


        <header className="mb-12 space-y-4">
          <time
            dateTime={post.data.date}
            className="font-mono text-xs uppercase tracking-widest text-text-subtle"
          >
            {new Date(post.data.date).toLocaleDateString("en-US", {
              year: "numeric", month: "long", day: "numeric",
            })}
          </time>
          <h1 className="text-[clamp(2rem,4vw,3rem)] font-bold leading-[1.1] tracking-tight text-text-primary">
            {post.data.title}
          </h1>
          {post.data.description && (
            <p className="max-w-2xl text-lg leading-relaxed text-text-muted">
              {post.data.description}
            </p>
          )}
          {post.data.author && (
            <p className="text-sm text-text-subtle">
              By {post.data.author as string}
            </p>
          )}
          {post.data.tags && (post.data.tags as string[]).length > 0 && (
            <div className="flex flex-wrap gap-1.5 pt-2">
              {(post.data.tags as string[]).map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-border bg-surface-1 px-2.5 py-0.5 text-xs font-medium text-text-subtle"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </header>

        <article className="prose max-w-none">
          <MDX components={getMDXComponents()} />
        </article>
      </div>
    </div>
  );
}
