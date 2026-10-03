import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    // Sem "host": a diretiva não é padrão (só o Yandex lia) e o Lighthouse marca o robots.txt como inválido.
    sitemap: `${SITE.url}/sitemap.xml`,
  };
}
