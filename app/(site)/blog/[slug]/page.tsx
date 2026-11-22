import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { blogSource } from "@/lib/source";
import { getMDXComponents } from "@/mdx-components";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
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
            "radial-gradient(ellipse 80% 50% at 50% -10%, rgba(56,189,248,0.07) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-3xl px-6 pt-[calc(var(--header-h)+2rem)] pb-20 lg:px-10">
        <Link
          href="/blog"
          className="mb-8 inline-flex items-center gap-1.5 text-xs text-text-muted hover:text-text-primary transition-colors"
        >
          <ArrowLeft size={12} aria-hidden="true" /> Back to devlog
        </Link>

        <Breadcrumbs
          items={[
            { label: "Blog", href: "/blog" },
            { label: post.data.title },
          ]}
          className="mb-8"
        />

        <header className="mb-12 space-y-4">
          <time
            dateTime={post.data.date}
            className="text-[10px] font-mono uppercase tracking-widest text-text-subtle"
          >
            {new Date(post.data.date).toLocaleDateString("en-US", {
              year: "numeric", month: "long", day: "numeric",
            })}
          </time>
          <h1 className="text-[clamp(1.8rem,4vw,3rem)] font-black uppercase leading-[0.92] tracking-tight text-gradient-blue">
            {post.data.title}
          </h1>
          {post.data.description && (
            <p className="text-base leading-relaxed text-text-muted max-w-xl">
              {post.data.description}
            </p>
          )}
          {post.data.author && (
            <p className="text-xs text-text-subtle">
              By {post.data.author as string}
            </p>
          )}
          {post.data.tags && (post.data.tags as string[]).length > 0 && (
            <div className="flex flex-wrap gap-1.5 pt-2">
              {(post.data.tags as string[]).map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-border bg-surface-1 px-2.5 py-0.5 text-[10px] font-medium text-text-subtle"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </header>

        <article className="prose prose-invert prose-sm max-w-none
          prose-headings:font-black prose-headings:uppercase prose-headings:tracking-tight
          prose-h1:text-text-primary prose-h2:text-text-primary prose-h3:text-text-primary
          prose-p:text-text-muted prose-p:leading-relaxed
          prose-a:text-accent prose-a:no-underline hover:prose-a:text-accent-bright
          prose-code:text-accent prose-code:bg-surface-2 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:text-sm
          prose-pre:bg-surface-2 prose-pre:border prose-pre:border-border prose-pre:rounded-xl
          prose-blockquote:border-l-accent prose-blockquote:text-text-muted
          prose-strong:text-text-primary
          prose-hr:border-border">
          <MDX components={getMDXComponents()} />
        </article>
      </div>
    </div>
  );
}
