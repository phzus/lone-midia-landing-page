import type { Fonte } from "@/lib/blog";

// Páginas de SEO (serviço, segmento, cidade e o hub da região). Pesquisa que as originou em
// docs/SEO-PESQUISA.md: o empresário busca "agência de marketing" + cidade, não "assessoria"; e
// busca por ramo ("marketing para material de construção") e por preço ("quanto investir em
// tráfego pago"). Regras das páginas: todo número de mercado com fonte em `fontes`; nada sobre a
// Lone que não seja rotina real (ver PRODUCT.md); cidade só cita cliente com cidade confirmada.

export type Faq = { pergunta: string; resposta: string };

export type Item = { titulo: string; texto: string };

export type Numero = {
  valor: string;
  rotulo: string;
  /** Índice em `fontes` (aparece como nota). */
  fonte?: number;
};

export type Secao = {
  /** Âncora da seção (id). */
  id: string;
  titulo: string;
  enfase?: string;
  paragrafos?: readonly string[];
  /** Cartões com título e texto. */
  itens?: readonly Item[];
  /** Lista simples com marcador. */
  lista?: readonly string[];
  /** Passos numerados. */
  passos?: readonly Item[];
  /** Números grandes (dados da cidade, do setor). */
  numeros?: readonly Numero[];
  /** Link de saída da seção. */
  link?: { href: string; texto: string };
};

export type TipoPagina = "servico" | "segmento" | "cidade" | "hub" | "ferramenta" | "guia";

export type PaginaSeo = {
  caminho: string;
  tipo: TipoPagina;
  /** Nome curto (caminho de navegação, links, rodapé). */
  rotulo: string;
  /** <title> sem o " · Lone Mídia". Até ~55 caracteres. */
  title: string;
  /** Meta description, até ~155 caracteres. */
  description: string;
  palavraChave: string;
  kicker: string;
  h1: string;
  enfase: string;
  intro: string;
  /** Três provas curtas embaixo da introdução. */
  pontos: readonly string[];
  secoes: readonly Secao[];
  faq: readonly Faq[];
  fontes?: readonly Fonte[];
  /** Nomes de CLIENTES (content.ts) mostrados como prova. */
  clientes?: readonly string[];
  /** Mostra os vídeos de depoimento. */
  depoimentos?: boolean;
  /** Caminhos de outras páginas para "Veja também". */
  relacionados: readonly string[];
  /** Tipo de serviço no JSON-LD (Service.serviceType). */
  servico?: string;
  /** Cidade(s) atendida(s) no JSON-LD (areaServed). */
  area?: readonly string[];
  atualizado: string; // AAAA-MM-DD
};
