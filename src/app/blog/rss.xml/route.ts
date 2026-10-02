import { POSTS } from "@/lib/blog";
import { SITE } from "@/lib/site";

// Feed RSS do blog (Google Discover, leitores de feed e agregadores encontram os posts por aqui).
export const dynamic = "force-static";

const escapar = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export function GET() {
  const itens = POSTS.map((p) => {
    const url = `${SITE.url}/blog/${p.slug}`;
    return `    <item>
      <title>${escapar(p.titulo)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <description>${escapar(p.resumo)}</description>
      <category>${escapar(p.tag)}</category>
      <pubDate>${new Date(`${p.data}T12:00:00-03:00`).toUTCString()}</pubDate>
    </item>`;
  }).join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Blog da ${escapar(SITE.name)}</title>
    <link>${SITE.url}/blog</link>
    <description>Marketing, vendas e IA, sem enrolação.</description>
    <language>pt-BR</language>
    <atom:link href="${SITE.url}/blog/rss.xml" rel="self" type="application/rss+xml" />
${itens}
  </channel>
</rss>`;

  return new Response(xml, { headers: { "content-type": "application/rss+xml; charset=utf-8" } });
}
