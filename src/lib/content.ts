// Conteúdo da landing. Todo número aqui tem fonte (ver PRODUCT.md > Evidence on Hand);
// o que ainda não foi confirmado está marcado com CONFIRMAR e listado em docs/OPEN-QUESTIONS.md.

export const NUMEROS = [
  { valor: 70, prefixo: "+", sufixo: "", rotulo: "clientes ativos", fonte: "Roberto, 30/09/2026" },
  { valor: 70, prefixo: "R$ ", sufixo: " mi", rotulo: "de faturamento gerado para clientes", fonte: "Roberto, 30/09/2026" },
  { valor: 100, prefixo: "+", sufixo: "%", rotulo: "de crescimento médio nos cases que acompanhamos", fonte: "briefing, jun/2026" },
] as const;

// Sedes da Região dos Lagos (ids do IBGE, iguais aos de src/lib/mapa-lagos.ts).
// CONFIRMAR: o Roberto pediu o mapa só da Região dos Lagos; a lista de cidades com
// cliente ativo ainda não veio. Cidade sem cliente → apagar a linha (o pino e o
// número de cidades se ajustam sozinhos).
export const CIDADES_LAGOS = [
  { id: 3305505, nome: "Saquarema" },
  { id: 3300209, nome: "Araruama" },
  { id: 3301876, nome: "Iguaba Grande" },
  { id: 3305208, nome: "São Pedro da Aldeia" },
  { id: 3300704, nome: "Cabo Frio" },
  { id: 3300258, nome: "Arraial do Cabo" },
  { id: 3300233, nome: "Armação dos Búzios" },
] as const;

// Ramos dos clientes que aparecem na parede de logos e nos depoimentos.
export const SETORES = [
  "Material de construção",
  "Tintas",
  "Pisos e revestimentos",
  "Madeireiras",
  "Pet shop e veterinária",
  "Saúde e estética",
  "Farmácia",
  "Academia",
  "Suplementos",
  "Automotivo",
  "Energia solar",
  "Móveis",
  "Celulares",
  "Agropecuária",
  "Contabilidade",
] as const;

// Versões brancas geradas de public/logos/ (ver docs/PROGRESSO.md, 30/09/2026).
// w/h: tamanho de exibição que equilibra a área visual de cada marca.
export const CLIENTES = [
  { nome: "Império dos Pisos", src: "/clientes/05.png", w: 122, h: 46 },
  { nome: "Araruama Tintas", src: "/clientes/18.png", w: 94, h: 60 },
  { nome: "Bruno Tintas", src: "/clientes/11.png", w: 162, h: 35 },
  { nome: "Armazém do Ferro", src: "/clientes/17.png", w: 135, h: 41 },
  { nome: "Contele Solar Energy", src: "/clientes/14.png", w: 123, h: 46 },
  { nome: "Madeireira D'Aldeia", src: "/clientes/13.png", w: 148, h: 38 },
  { nome: "Clara Mamede Pet Shop", src: "/clientes/01.png", w: 132, h: 43 },
  { nome: "Dinho Cell", src: "/clientes/02.png", w: 111, h: 50 },
  { nome: "Inovar Móveis para Escritório", src: "/clientes/03.png", w: 149, h: 38 },
  { nome: "Ponto Auto", src: "/clientes/04.png", w: 92, h: 61 },
  { nome: "Auto Repare", src: "/clientes/06.png", w: 184, h: 30 },
  { nome: "Bodyskin", src: "/clientes/09.png", w: 128, h: 44 },
  { nome: "Estação Fitness", src: "/clientes/07.png", w: 190, h: 23 },
  { nome: "Veterinária Regional", src: "/clientes/10.png", w: 90, h: 62 },
  { nome: "Madeirão", src: "/clientes/08.png", w: 178, h: 31 },
  { nome: "Drogaria Solar", src: "/clientes/16.png", w: 118, h: 47 },
  { nome: "WT Shoping", src: "/clientes/12.png", w: 65, h: 64 },
  { nome: "MR Distribuidora", src: "/clientes/15.png", w: 72, h: 64 },
  { nome: "Lagos Padrão", src: "/clientes/20.png", w: 93, h: 60 },
  { nome: "Vila Agropet", src: "/clientes/21.png", w: 79, h: 64 },
  { nome: "Atlas", src: "/clientes/19.png", w: 64, h: 64 },
] as const;

export const PASSOS = [
  {
    titulo: "Captação segmentada",
    texto:
      "Anúncio no Meta e no Google mirado em quem tem perfil e bolso pra comprar de você, não em curioso que infla métrica.",
  },
  {
    titulo: "Qualificação no Âncora",
    texto:
      "Todo lead cai no Âncora CRM com o anúncio de origem. A gente filtra antes de chegar no seu vendedor.",
    ancora: true,
  },
  {
    titulo: "Conversão no WhatsApp",
    texto:
      "Script, pré-venda e quebra de objeções organizados pra encurtar o caminho entre o clique e o caixa.",
  },
  {
    titulo: "Escala previsível",
    texto:
      "Com as três girando, a verba sobe sabendo quanto volta. Crescer deixa de ser aposta e vira processo.",
  },
] as const;

export const ANCORA_PONTOS = [
  "WhatsApp, Instagram Direct e Messenger numa caixa só",
  "Funil de vendas com cada conversa no estágio certo",
  "Cada venda ligada ao anúncio que trouxe o cliente",
] as const;

// ILUSTRAÇÃO (dados fictícios, rotulados na tela): o caminho de um lead dentro do Âncora.
export const JORNADA_LEAD = [
  { hora: "09:12", evento: "Clicou no anúncio", detalhe: "Instagram · campanha “Oferta de inverno”" },
  { hora: "09:13", evento: "Chamou no WhatsApp", detalhe: "Conversa aberta no Âncora com a origem" },
  { hora: "09:31", evento: "Qualificado pelo time", detalhe: "Perfil e faturamento conferidos" },
  { hora: "Dia 2", evento: "Reunião marcada", detalhe: "Na agenda do Âncora, com lembrete" },
  { hora: "Dia 4", evento: "Venda fechada · R$ 4.800", detalhe: "Atribuída à “Oferta de inverno”", venda: true },
] as const;

// Da proposta comercial real (docs/BRIEFING-CLIENTE.md > Oferta real).
export const ENTREGAVEIS = [
  {
    frente: "Anúncio",
    itens: [
      "Auditoria das campanhas que você já roda",
      "Estrutura de contas no Meta e no Google",
      "Otimização do orçamento de mídia",
      "Relatório com leitura estratégica: lucro, não curtida",
    ],
  },
  {
    frente: "Comercial",
    itens: [
      "Diagnóstico do seu atendimento",
      "Script de vendas pelo WhatsApp",
      "Pré-venda organizado",
      "Quebra de objeções e reuniões estratégicas",
    ],
  },
  {
    frente: "CRM",
    itens: [
      "Âncora CRM operado pela Lone",
      "WhatsApp, Direct e Messenger no mesmo lugar",
      "Funil com cada lead no estágio certo",
      "Venda atribuída ao anúncio de origem",
    ],
  },
] as const;

// Vídeos de depoimento (clientes reais). Frame 4:5; vídeo 16:9 com object-cover —
// `posX` regula o recorte horizontal (eixo X) p/ enquadrar a pessoa no centro.
export const TESTIMONIAL_VIDEOS = [
  { src: "/depoimentos/depoimento-01.mp4", poster: "/depoimentos/depoimento-01.jpg", posX: "50%", name: "Vanessa", company: "Império dos Pisos" },
  { src: "/depoimentos/depoimento-02.mp4", poster: "/depoimentos/depoimento-02.jpg", posX: "50%", name: "Wanderson", company: "Araruama Tintas" },
  { src: "/depoimentos/depoimento-03.mp4", poster: "/depoimentos/depoimento-03.jpg", posX: "40%", name: "Cristiane", company: "Contele Solar" },
  { src: "/depoimentos/depoimento-04.mp4", poster: "/depoimentos/depoimento-04.jpg", posX: "50%", name: "Matheus", company: "Paradise Suplementos" },
  { src: "/depoimentos/depoimento-05.mp4", poster: "/depoimentos/depoimento-05.jpg", posX: "38%", name: "Bruno", company: "Bruno Tintas" },
];

export const DUVIDAS = [
  {
    pergunta: "O diagnóstico é gratuito mesmo?",
    resposta:
      "É. Um especialista analisa seus anúncios, seu funil e seu comercial e te mostra o que mudar pra vender mais. Sem custo e sem compromisso de contratar.",
  },
  {
    pergunta: "Pra quem é a assessoria da Lone?",
    resposta:
      "Pra empresas que já faturam acima de R$ 100 mil por mês e querem previsibilidade: anúncio trazendo o cliente certo e comercial preparado pra fechar.",
  },
  {
    pergunta: "A Lone cuida só do anúncio?",
    resposta:
      "Não. Cuidamos do anúncio no Meta e no Google, do comercial (script, pré-venda, quebra de objeções) e do CRM, com o Âncora ligando cada venda ao anúncio que trouxe o cliente.",
  },
  {
    pergunta: "Quanto custa?",
    resposta:
      "Depende do seu cenário e da verba de anúncio que faz sentido pra sua meta. O valor é apresentado no diagnóstico, junto com o plano.",
  },
  {
    pergunta: "Em quanto tempo vocês respondem?",
    resposta:
      "Em até 48 horas um especialista te chama no WhatsApp com o diagnóstico. Se preferir adiantar, o WhatsApp da Lone está no rodapé.",
  },
] as const;

// ---- Opções do formulário (compartilhadas com lead-schema.ts) ----
export const SEGMENTOS = [
  "E-commerce",
  "Serviços",
  "Saúde & Estética",
  "Educação",
  "Imobiliário",
  "Financeiro",
  "Indústria",
  "Varejo físico",
  "Infoproduto",
  "Outro",
] as const;

export const FATURAMENTO_VALUES = [
  "ate_100k",
  "100k_300k",
  "300k_500k",
  "500k_1mi",
  "acima_1mi",
] as const;

export const FATURAMENTO_FAIXAS: ReadonlyArray<{
  value: (typeof FATURAMENTO_VALUES)[number];
  label: string;
}> = [
  { value: "ate_100k", label: "Abaixo de R$ 100 mil/mês" },
  { value: "100k_300k", label: "R$ 100 mil a R$ 300 mil" },
  { value: "300k_500k", label: "R$ 300 mil a R$ 500 mil" },
  { value: "500k_1mi", label: "R$ 500 mil a R$ 1 mi" },
  { value: "acima_1mi", label: "Acima de R$ 1 mi" },
];

export type FaturamentoValue = (typeof FATURAMENTO_VALUES)[number];
