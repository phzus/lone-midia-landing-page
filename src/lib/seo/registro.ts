import { POSTS } from "@/lib/blog";
import type { PaginaSeo } from "./tipos";
import { SERVICOS } from "./servicos";
import { SEGMENTOS_SEO } from "./segmentos";
import { CIDADES_SEO, HUB_REGIAO } from "./cidades";
import { CALCULADORA } from "./ferramentas";
import { GUIA_PRECO } from "./guias";

/** Todas as páginas de SEO: alimentam o mapa do site, as imagens de compartilhamento, o rodapé
 *  e os blocos "Veja também". */
export const PAGINAS_SEO: readonly PaginaSeo[] = [
  HUB_REGIAO,
  ...CIDADES_SEO,
  ...SERVICOS,
  ...SEGMENTOS_SEO,
  CALCULADORA,
  GUIA_PRECO,
];

export function paginaSeo(caminho: string): PaginaSeo | undefined {
  return PAGINAS_SEO.find((p) => p.caminho === caminho);
}

/** Rótulo e resumo de qualquer caminho interno citado em "Veja também" (página de SEO ou post). */
export function resumoDoCaminho(caminho: string): { rotulo: string; texto: string } | undefined {
  const p = paginaSeo(caminho);
  if (p) return { rotulo: p.title, texto: p.description };
  const post = POSTS.find((x) => `/blog/${x.slug}` === caminho);
  if (post) return { rotulo: post.titulo, texto: post.resumo };
  return undefined;
}
