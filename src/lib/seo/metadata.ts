import type { Metadata } from "next";
import type { PaginaSeo } from "./tipos";

/** Metadados de uma página de SEO: título, descrição, canonical e imagem de compartilhamento
 *  gerada em /og/p/<caminho>. */
export function metadataDaPagina(p: PaginaSeo): Metadata {
  const og = `/og/p${p.caminho}`;
  return {
    title: p.title,
    description: p.description,
    keywords: [p.palavraChave],
    alternates: { canonical: p.caminho },
    openGraph: {
      type: "website",
      title: p.title,
      description: p.description,
      url: p.caminho,
      images: [{ url: og, width: 1200, height: 630, alt: p.title }],
    },
    twitter: { card: "summary_large_image", images: [og] },
  };
}
