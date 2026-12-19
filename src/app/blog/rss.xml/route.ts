import { posts } from "@/lib/blog";
import { SITE_URL, profile } from "@/lib/site";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function GET() {
  const items = posts
    .slice(0, 50)
    .map(
      (p) => `<item>
  <title>${esc(p.title)}</title>
  <link>${SITE_URL}/blog/${p.slug}</link>
  <guid isPermaLink="true">${SITE_URL}/blog/${p.slug}</guid>
  <pubDate>${new Date(`${p.date}T${p.time}:00+05:30`).toUTCString()}</pubDate>
  <description>${esc(p.description)}</description>
${p.tags.map((t) => `  <category>${esc(t)}</category>`).join("\n")}
</item>`,
    )
    .join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
  <title>The Agentic AI Journal · ${esc(profile.name)}</title>
  <link>${SITE_URL}/blog</link>
  <atom:link href="${SITE_URL}/blog/rss.xml" rel="self" type="application/rss+xml" />
  <description>Daily notes on Agentic AI, GenAI training and AI careers in India.</description>
  <language>en-in</language>
${items}
</channel>
</rss>`;
  return new Response(xml, { headers: { "content-type": "application/rss+xml; charset=utf-8" } });
}
