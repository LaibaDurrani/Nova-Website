import type { MetadataRoute } from "next";
import { blogSource } from "@/lib/source";

const BASE = process.env.NEXT_PUBLIC_SITE_URL ?? "https://nova-engine.vercel.app";

const STATIC_ROUTES = [
  "/", "/features", "/architecture", "/roadmap",
  "/download", "/showcase", "/blog", "/about", "/community",
  "/contribute", "/press", "/license", "/privacy", "/docs",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map((path) => ({
    url: `${BASE}${path}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: path === "/" ? 1.0 : 0.7,
  }));

  const blogEntries: MetadataRoute.Sitemap = blogSource.getPages().map((post) => ({
    url: `${BASE}${post.url}`,
    lastModified: new Date(post.data.date),
    changeFrequency: "yearly",
    priority: 0.5,
  }));

  return [...staticEntries, ...blogEntries];
}
