// Página de anúncio (diagnostico.lonemidia.com, também em /diagnostico). Um objetivo só: o pedido de
// diagnóstico. Sem menu, sem links de saída, fora do Google (noindex). Pesquisa em
// docs/LANDING-ANUNCIO.md.
import { SITE } from "@/lib/site";

/** Versões por ramo, escolhidas pelo link do anúncio (?ramo=construcao). O título repete a
 *  promessa do anúncio e a região: a pesquisa de 03/10/2026 achou 6 agências anunciando para "dono de
 *  loja de material de construção" e nenhuma da Região dos Lagos. Sem `ramo` (ou com um desconhecido),
 *  vale a versão geral. `segmento` já marca o ramo no formulário (pula o 1º passo); `primeiro` põe na
 *  frente os depoimentos do mesmo ramo. */
export const VERSOES = {
  geral: {
    titulo: "Marketing que vira venda na sua empresa",
    enfase: "vira venda",
    subtitulo:
      "Somos da Região dos Lagos e atendemos de Maricá a Macaé. No diagnóstico gratuito, uma conversa de 30 minutos por vídeo, um especialista olha seus anúncios, seu Instagram e o seu atendimento no WhatsApp e mostra o que mudar para vender mais.",
    segmento: undefined,
    primeiro: [] as readonly string[],
  },
  construcao: {
    titulo: "Mais clientes para a sua loja de material de construção na Região dos Lagos",
    enfase: "Mais clientes",
    subtitulo:
      "Mostramos onde a sua loja perde venda: no anúncio, no Instagram e no atendimento do WhatsApp. Somos daqui e atendemos de Maricá a Macaé.",
    segmento: "Material de construção",
    primeiro: ["Mercadão da Construção", "Bazar Ribeiro", "Hentzy Acabamentos"] as readonly string[],
  },
  solar: {
    titulo: "Mais orçamentos de energia solar virando contrato na Região dos Lagos",
    enfase: "virando contrato",
    subtitulo:
      "Anúncio para quem tem conta de luz alta perto de você e atendimento no WhatsApp que leva o orçamento até a assinatura. Somos daqui e atendemos de Maricá a Macaé.",
    segmento: "Energia solar e elétrica",
    primeiro: [] as readonly string[],
  },
  varejo: {
    titulo: "Mais clientes chamando a sua loja no WhatsApp na Região dos Lagos",
    enfase: "Mais clientes",
    subtitulo:
      "Anúncio no Instagram e no Google para quem está perto da sua loja, Instagram que vende e atendimento que fecha. Somos daqui e atendemos de Maricá a Macaé.",
    segmento: "Outras lojas e varejo",
    primeiro: ["Bazar Ribeiro", "WT Shopping", "Calábria Decorações"] as readonly string[],
  },
} as const;

export type Ramo = keyof typeof VERSOES;

export function versao(ramo: string | undefined) {
  return VERSOES[(ramo && ramo in VERSOES ? ramo : "geral") as Ramo];
}

/** O que a pessoa leva do diagnóstico (seção com a arte "Entenda o que a Lone faz"). */
export const DIAGNOSTICO_ITENS = [
  "Seus anúncios no Instagram, no Facebook e no Google, ou por onde começar se você ainda não anuncia",
  "O seu Instagram: o que atrai cliente e o que só gera curtida",
  "O seu atendimento no WhatsApp: quanto responde, em quanto tempo e quanto fecha",
  "Um plano com meta de venda e a verba de anúncio que faz sentido para ela",
] as const;

/** Por que a Lone (seção com a arte "Por que nos contratar"). Só fatos confirmados pelo Roberto. */
export const MOTIVOS = [
  "3 anos de assessoria e mais de 70 clientes ativos",
  "Mais de R$ 70 milhões em faturamento gerado para os nossos clientes",
  "Anúncio, Instagram e atendimento pelo mesmo time, sem fornecedor culpando o outro",
  "Painel atualizado todo dia, relatório toda semana no WhatsApp e reunião todo mês",
  "Sócios formados no Subido PRO e no G4 Traction",
] as const;

// Formato do diagnóstico (Roberto, 03/10/2026): conversa de 30 minutos por vídeo. Quem fatura abaixo
// de R$ 100 mil recebe a mesma tela e o mesmo WhatsApp depois do envio (decisão dele, mesmo dia).
export const DUVIDAS_LP = [
  {
    pergunta: "O diagnóstico é gratuito mesmo?",
    resposta: "É. Sem custo e sem compromisso de contratar.",
  },
  {
    pergunta: "O que eu recebo no diagnóstico?",
    resposta:
      "Uma conversa de 30 minutos por vídeo com um especialista da Lone. Ele olha seus anúncios, seu Instagram e o seu atendimento no WhatsApp e te mostra o que está travando as vendas e o que mudar primeiro, com um plano e a verba que faz sentido para a sua meta.",
  },
  {
    pergunta: "Pra que tipo de empresa é?",
    resposta:
      "Para empresas que já vendem e faturam acima de R$ 100 mil por mês: material de construção, tintas e pisos, energia solar, distribuidoras, contabilidade, estética e varejo, de Maricá a Macaé.",
  },
  {
    pergunta: "Preciso já anunciar?",
    resposta:
      "Não. Se você ainda não anuncia, o diagnóstico mostra por onde começar e quanto investir para a sua meta.",
  },
  {
    pergunta: "Em quanto tempo vocês respondem?",
    resposta: `Um especialista te chama no WhatsApp ${SITE.prazoResposta} (de segunda a sexta, das 8h às 18h). Depois de enviar o formulário, você também pode abrir a conversa na hora.`,
  },
] as const;
