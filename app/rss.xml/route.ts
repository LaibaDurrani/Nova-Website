import { blogSource } from "@/lib/source";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://nova-engine.vercel.app";

export async function GET() {
  const posts = [...blogSource.getPages()].sort((a, b) =>
    a.data.date < b.data.date ? 1 : -1
  );

  const items = posts
    .map((post) => {
      const url = `${SITE_URL}${post.url}`;
      const pubDate = new Date(post.data.date).toUTCString();
      const desc = post.data.description ?? "";
      const author = (post.data.author as string | undefined) ?? "";
      return `    <item>
      <title><![CDATA[${post.data.title}]]></title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <pubDate>${pubDate}</pubDate>
      ${desc ? `<description><![CDATA[${desc}]]></description>` : ""}
      ${author ? `<author>${author}</author>` : ""}
    </item>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Nova Engine — Devlog</title>
    <link>${SITE_URL}</link>
    <atom:link href="${SITE_URL}/rss.xml" rel="self" type="application/rss+xml"/>
    <description>Development updates and technical articles from Nova Engine.</description>
    <language>en-us</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
${items}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
