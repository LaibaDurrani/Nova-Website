import {
  DocsBody,
  DocsDescription,
  DocsPage,
  DocsTitle,
} from "fumadocs-ui/layouts/docs/page";
import { source } from "@/lib/source";
import { getMDXComponents } from "@/mdx-components";
import { DocStatus } from "@/components/docs/DocStatus";
import { TOCProvider, TocMain, TocPopover } from "@/components/docs/TocSlots";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

interface Props {
  params: Promise<{ slug?: string[] }>;
}

export default async function Page({ params }: Props) {
  const { slug } = await params;

  // `/docs` itself is served by content/docs/index.mdx
  const page = source.getPage(slug);
  if (!page) notFound();

  const MDX = page.data.body;

  return (
    <DocsPage
      toc={page.data.toc}
      full={page.data.full}
      slots={{ toc: { provider: TOCProvider, main: TocMain, popover: TocPopover } }}
    >
      <DocsTitle>{page.data.title}</DocsTitle>
      <DocsDescription>{page.data.description}</DocsDescription>
      {page.data.status && <DocStatus status={page.data.status} />}
      <DocsBody>
        <MDX components={getMDXComponents()} />
      </DocsBody>
    </DocsPage>
  );
}

export async function generateStaticParams() {
  return source.generateParams();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;

  const page = source.getPage(slug);
  if (!page) return {};

  return {
    // The index page gets the plain "Docs" title; the root template adds "| Nova".
    title: slug && slug.length > 0 ? page.data.title : "Docs",
    description: page.data.description,
  };
}
