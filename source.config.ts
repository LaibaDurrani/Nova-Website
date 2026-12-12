import { defineDocs, defineConfig, defineCollections } from "fumadocs-mdx/config";
import { pageSchema } from "fumadocs-core/source/schema";
import { z } from "zod";

export const docs = defineDocs({
  dir: "content/docs",
  docs: {
    schema: pageSchema.extend({
      // How far the thing a page describes has got. Shown as a badge under
      // the title, so readers can tell design intent from shipped code.
      //   design      — describes intended behaviour; nothing implemented yet
      //   in-progress — partially implemented; details may change
      //   implemented — matches the code in the repository
      status: z.enum(["design", "in-progress", "implemented"]).optional(),
    }),
  },
});

export const blog = defineCollections({
  type: "doc",
  dir: "content/blog",
  schema: pageSchema.extend({
    // date must be a valid ISO date string, e.g. "2026-11-17"
    date: z.string(),
    author: z.string().optional(),
    tags: z.array(z.string()).optional(),
  }),
});

export default defineConfig();
