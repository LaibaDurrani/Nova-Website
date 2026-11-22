import { docs, blog as blogCollection } from "@/.source/server";
import { loader } from "fumadocs-core/source";
import { toFumadocsSource } from "fumadocs-mdx/runtime/server";

// Docs — uses DocsCollectionEntry which has toFumadocsSource()
export const source = loader({
  baseUrl: "/docs",
  source: docs.toFumadocsSource(),
});

// Blog — defineCollections produces a DocCollectionEntry[] (flat, no .data/.url/.slugs).
// Feed it through loader() via the standalone toFumadocsSource so we get the
// standard Page shape (.data, .url, .slugs) used throughout the site.
export const blogSource = loader({
  baseUrl: "/blog",
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  source: toFumadocsSource(blogCollection as any[], []),
});
