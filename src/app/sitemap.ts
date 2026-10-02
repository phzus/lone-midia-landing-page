import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";
import { POSTS } from "@/lib/blog";
import { PAGINAS_SEO } from "@/lib/seo/registro";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE.url,
      changeFrequency: "weekly",
      priority: 1,
    },
    // Páginas de SEO: hub da região, cidades, serviços, segmentos e a calculadora.
    ...PAGINAS_SEO.map((p) => ({
      url: `${SITE.url}${p.caminho}`,
      lastModified: p.atualizado,
      changeFrequency: "monthly" as const,
      priority: p.tipo === "cidade" ? 0.7 : 0.8,
    })),
    { url: `${SITE.url}/blog`, changeFrequency: "weekly", priority: 0.7 },
    ...POSTS.map((p) => ({
      url: `${SITE.url}/blog/${p.slug}`,
      lastModified: p.data,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    {
      url: `${SITE.url}/politica-de-privacidade`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}
