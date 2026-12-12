import type { NextConfig } from "next";
import { createMDX } from "fumadocs-mdx/next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      // Docs pages moved when the docs were reorganised into About / Getting started / Manual /
      // Engine details / Community.
      { source: "/docs/getting-started/why-nova", destination: "/docs/about/introduction", permanent: true },
      { source: "/docs/concepts/ecs", destination: "/docs/manual/ecs", permanent: true },
      { source: "/docs/concepts/sparse-sets", destination: "/docs/engine-details/sparse-sets", permanent: true },
      { source: "/docs/concepts/iteration", destination: "/docs/engine-details/ecs-internals", permanent: true },
      { source: "/docs/concepts/one-language", destination: "/docs/manual/scripting", permanent: true },
      { source: "/docs/architecture/overview", destination: "/docs/engine-details/architecture", permanent: true },
      { source: "/docs/architecture/modules", destination: "/docs/engine-details/architecture", permanent: true },
      { source: "/docs/architecture/editor", destination: "/docs/getting-started/the-editor", permanent: true },
      { source: "/docs/contributing", destination: "/docs/community/contributing", permanent: true },
      { source: "/docs/contributing/writing-docs", destination: "/docs/community/writing-docs", permanent: true },
      // Pages merged into others during the site redesign.
      { source: "/architecture", destination: "/features#architecture", permanent: true },
      { source: "/contribute", destination: "/community", permanent: true },
      // The API reference moved from a separate Doxygen site into the docs (/docs/api).
      { source: "/docs/api-reference", destination: "/docs/api", permanent: true },
      { source: "/api-reference", destination: "/docs/api", permanent: true },
      { source: "/api-reference/:path*", destination: "/docs/api", permanent: true },
      // Removed until there is content for them (logo files, chosen license).
      { source: "/press", destination: "/about", permanent: false },
      { source: "/license", destination: "/about", permanent: false },
    ];
  },
};

const withMDX = createMDX();

export default withMDX(nextConfig);
