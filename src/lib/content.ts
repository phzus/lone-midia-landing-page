// Conteúdo da landing (v3, 30/09/2026). Todo número tem fonte (ver PRODUCT.md > Evidence on Hand);
// o que ainda não foi confirmado está marcado com CONFIRMAR e listado em docs/OPEN-QUESTIONS.md.

export const NUMEROS = [
  { valor: 70, prefixo: "R$ ", sufixo: " mi", rotulo: "de faturamento gerado para clientes", fonte: "Roberto, 30/09/2026" },
  { valor: 200, prefixo: "+", sufixo: "", rotulo: "clientes atendidos", fonte: "arte fixada no Instagram @lonemidia" },
  // CONFIRMAR: o Roberto disse +70 (30/09); a bio do Instagram diz "+80 empresas ativas".
  { valor: 70, prefixo: "+", sufixo: "", rotulo: "clientes ativos hoje", fonte: "Roberto, 30/09/2026" },
] as const;

// Cidades com cliente ativo (ids do IBGE, iguais aos de src/lib/mapa-lagos.ts), do oeste para o
// leste — a ordem vira o número do pino. Roberto, 02/10/2026: além das 7 da Região dos Lagos que
// estavam no mapa, "temos clientes de Macaé, Rio das Ostras também, Maricá".
export const CIDADES_LAGOS = [
  { id: 3302700, nome: "Maricá" },
  { id: 3305505, nome: "Saquarema" },
  { id: 3300209, nome: "Araruama" },
  { id: 3301876, nome: "Iguaba Grande" },
  { id: 3305208, nome: "São Pedro da Aldeia" },
  { id: 3300704, nome: "Cabo Frio" },
  { id: 3300258, nome: "Arraial do Cabo" },
  { id: 3300233, nome: "Armação dos Búzios" },
  { id: 3304524, nome: "Rio das Ostras" },
  { id: 3302403, nome: "Macaé" },
] as const;

// Ramos dos clientes que aparecem na parede de logos e nos depoimentos.
export const SETORES = [
  "Material de construção",
  "Tintas",
  "Pisos e revestimentos",
  "Madeireiras",
  "Distribuidoras",
  "Farmácia de manipulação",
  "Contabilidade",
  "Energia solar",
  "Elétrica",
  "Pet shop e veterinária",
  "Estética",
  "Suplementos",
] as const;

// Versões brancas geradas de public/logos/ (scripts/logos-brancos.py).
// w/h: tamanho de exibição que equilibra a área visual de cada marca.
// Roberto, 02/10/2026: saíram (por enquanto) Clara Mamede, Estação Fitness, Ponto Auto, Drogaria
// Solar, Auto Repare, Dinho Cell, Inovar e Vila Agropet — originais em logos-guardados/. Entraram ACM,
// Max, Reformar, Arte em Manipulação e Engetec. FALTA o logo do Mercadão da Construção.
// 18 logos = 3 linhas de 6 no desktop e 6 de 3 no celular; mudando a quantidade, rever as colunas.
export const CLIENTES = [
  { nome: "Império dos Pisos", src: "/clientes/05.png", w: 122, h: 46 },
  { nome: "Araruama Tintas", src: "/clientes/18.png", w: 94, h: 60 },
  { nome: "Bruno Tintas", src: "/clientes/11.png", w: 162, h: 35 },
  { nome: "Armazém do Ferro", src: "/clientes/17.png", w: 135, h: 41 },
  { nome: "ACM Distribuidora", src: "/clientes/22.png", w: 110, h: 51 },
  { nome: "Reformar Casa & Construção", src: "/clientes/24.png", w: 125, h: 45 },
  { nome: "Contele Solar Energy", src: "/clientes/14.png", w: 123, h: 46 },
  { nome: "Max Contabilidade", src: "/clientes/23.png", w: 137, h: 41 },
  { nome: "Madeireira D'Aldeia", src: "/clientes/13.png", w: 148, h: 38 },
  { nome: "Madeirão", src: "/clientes/08.png", w: 178, h: 31 },
  { nome: "Arte em Manipulação", src: "/clientes/25.png", w: 114, h: 49 },
  { nome: "Engetec", src: "/clientes/26.png", w: 158, h: 35 },
  { nome: "Bodyskin", src: "/clientes/09.png", w: 128, h: 44 },
  { nome: "Veterinária Regional", src: "/clientes/10.png", w: 90, h: 62 },
  { nome: "WT Shoping", src: "/clientes/12.png", w: 65, h: 64 },
  { nome: "MR Distribuidora", src: "/clientes/15.png", w: 72, h: 64 },
  { nome: "Lagos Padrão", src: "/clientes/20.png", w: 93, h: 60 },
  { nome: "Atlas", src: "/clientes/19.png", w: 64, h: 64 },
] as const;

export type Demo = "relatorio" | "calendario" | "conversa" | "jornada";

// As quatro frentes que a Lone opera. Entregáveis: proposta comercial (docs/BRIEFING-CLIENTE.md),
// rotina do lone-os (relatório semanal, reunião mensal, datas comemorativas) e README do Âncora.
export const SOLUCOES = [
  {
    id: "midia",
    aba: "Mídia",
    resumo: "Anúncio no Meta e no Google",
    titulo: "Tráfego pago que traz cliente, não curtida",
    enfase: "cliente, não curtida",
    texto:
      "Anúncio no Meta e no Google mirado em quem tem perfil e bolso pra comprar de você. Cada real investido entra com meta de venda.",
    itens: [
      "Estrutura de contas e campanhas no Meta e no Google",
      "Painel de resultados atualizado todo dia",
      "Relatório de crescimento toda semana no seu WhatsApp",
      "Benchmarking dos anúncios da concorrência",
      "IA lendo as campanhas para ajustar mais rápido",
    ],
    demo: "relatorio",
  },
  {
    id: "conteudo",
    aba: "Conteúdo",
    resumo: "Instagram pronto pra vender",
    titulo: "Instagram pronto pra quem chega do anúncio",
    enfase: "pronto pra quem chega",
    texto:
      "Antes de chamar no WhatsApp, o cliente olha o seu perfil. O nosso time de social e design deixa ele pronto pra vender.",
    itens: [
      "Planejamento estratégico do mês",
      "Artes e legendas feitas pelo nosso time de design",
      "Datas comemorativas do seu ramo na pauta",
      "Reunião mensal de alinhamento",
    ],
    demo: "calendario",
  },
  {
    id: "vendas",
    aba: "Vendas",
    resumo: "Atendimento que fecha",
    titulo: "Atendimento que fecha no WhatsApp",
    enfase: "fecha no WhatsApp",
    texto:
      "Lead bom mal atendido vira lead perdido. A gente organiza o seu comercial pra responder rápido e conduzir até o fechamento.",
    itens: [
      "Diagnóstico do seu atendimento",
      "Script de vendas pelo WhatsApp",
      "Pré-venda organizado",
      "Quebra de objeções com o seu time",
    ],
    demo: "conversa",
  },
  {
    id: "crm",
    aba: "CRM",
    resumo: "Nenhum lead se perde",
    titulo: "Âncora CRM: nenhum lead se perde",
    enfase: "nenhum lead se perde",
    texto:
      "Todo lead que o anúncio gera cai no Âncora com a campanha de origem. Você passa a ver qual anúncio vende, não só qual anúncio dá clique.",
    itens: [
      "WhatsApp, Instagram Direct e Messenger numa caixa só",
      "Funil de vendas com cada conversa no estágio certo",
      "Agenda com lembrete de reunião",
      "Venda ligada ao anúncio que trouxe o cliente",
    ],
    demo: "jornada",
  },
] as const satisfies ReadonlyArray<{
  id: string;
  aba: string;
  resumo: string;
  titulo: string;
  /** Trecho do título que vai em itálico bold. */
  enfase: string;
  texto: string;
  itens: readonly string[];
  demo: Demo;
}>;

// EXEMPLOS (dados fictícios, rotulados na tela) que mostram cada frente funcionando.
export const RELATORIO_EXEMPLO = [
  { campanha: "Oferta de inverno", leads: 38, custo: "R$ 21,40" },
  { campanha: "Remarketing", leads: 12, custo: "R$ 14,90" },
  { campanha: "Google · pesquisa", leads: 19, custo: "R$ 27,10" },
] as const;

export const CONVERSA_EXEMPLO = [
  { de: "lead", texto: "Oi! Vi o anúncio. Quanto tá o porcelanato?" },
  { de: "loja", texto: "Oi, Carla! Pra te passar o valor certinho: é pra qual ambiente e mais ou menos quantos m²?" },
  { de: "lead", texto: "Sala, uns 30 m²" },
  { de: "loja", texto: "Perfeito. Separei 2 opções que ficam lindas em sala. Te mando as fotos com o total já calculado pros 30 m²?" },
] as const;

// ILUSTRAÇÃO (dados fictícios, rotulados na tela): o caminho de um lead dentro do Âncora.
export const JORNADA_LEAD = [
  { hora: "09:12", evento: "Clicou no anúncio", detalhe: "Instagram · campanha “Oferta de inverno”" },
  { hora: "09:13", evento: "Chamou no WhatsApp", detalhe: "Conversa aberta no Âncora com a origem" },
  { hora: "09:31", evento: "Qualificado pelo time", detalhe: "Perfil e faturamento conferidos" },
  { hora: "Dia 2", evento: "Reunião marcada", detalhe: "Na agenda do Âncora, com lembrete" },
  { hora: "Dia 4", evento: "Venda fechada · R$ 4.800", detalhe: "Atribuída à “Oferta de inverno”", venda: true },
] as const;

// Depoimentos em vídeo: os 3 reels do @lonemidia escolhidos pelo Roberto (02/10/2026), baixados
// do Instagram (720x1280, H.264) para tocar no próprio site. Nomes e empresas vêm da legenda e da
// fala de cada vídeo; cidade só quando o vídeo diz.
export const TESTIMONIAL_VIDEOS = [
  {
    src: "/depoimentos/bazar-ribeiro.mp4",
    poster: "/depoimentos/bazar-ribeiro.jpg",
    name: "Paulo César",
    company: "Bazar Ribeiro",
    cidade: "Saquarema e Maricá",
    reel: "https://www.instagram.com/reel/Db3ee--sir3/",
  },
  {
    src: "/depoimentos/hentzy-acabamentos.mp4",
    poster: "/depoimentos/hentzy-acabamentos.jpg",
    name: "Vitória",
    company: "Hentzy Acabamentos",
    cidade: "Rio das Ostras",
    reel: "https://www.instagram.com/reel/DZyCK8BD5ih/",
  },
  {
    src: "/depoimentos/djana.mp4",
    poster: "/depoimentos/djana.jpg",
    name: "Igor",
    company: "Djana",
    cidade: "",
    reel: "https://www.instagram.com/reel/DZqAVDnup-r/",
  },
];

export const DUVIDAS = [
  {
    pergunta: "O diagnóstico é gratuito mesmo?",
    resposta:
      "É. Um especialista olha seus anúncios, seu Instagram e seu atendimento e te mostra o que mudar pra vender mais. Sem custo e sem compromisso de contratar.",
  },
  {
    pergunta: "O que a Lone faz, na prática?",
    resposta:
      "Cuida do anúncio no Meta e no Google, do conteúdo do Instagram, do atendimento comercial no WhatsApp e do CRM, com o Âncora ligando cada venda ao anúncio de origem. Tudo pelo mesmo time.",
  },
  {
    pergunta: "Pra que tipo de empresa é?",
    resposta:
      "Pra empresa que já vende e quer vender mais, com previsibilidade. Hoje atendemos de loja de material de construção a farmácia de manipulação, contabilidade e clínica de estética, de Maricá a Macaé.",
  },
  {
    pergunta: "Quanto custa?",
    resposta:
      "Depende do seu cenário e da verba de anúncio que faz sentido pra sua meta. O valor é apresentado no diagnóstico, junto com o plano.",
  },
  {
    pergunta: "Em quanto tempo vocês respondem?",
    resposta:
      "Em até 48 horas um especialista te chama no WhatsApp. Se preferir adiantar, o nosso WhatsApp está no fim da página.",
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
