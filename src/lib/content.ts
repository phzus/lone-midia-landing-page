// Conteúdo da landing (v3, 30/09/2026). Todo número tem fonte (ver PRODUCT.md > Evidence on Hand);
// o que ainda não foi confirmado está marcado com CONFIRMAR e listado em docs/OPEN-QUESTIONS.md.

export const NUMEROS = [
  { valor: 70, prefixo: "R$ ", sufixo: " mi", rotulo: "de faturamento gerado para clientes", fonte: "Roberto, 30/09/2026" },
  { valor: 200, prefixo: "+", sufixo: "", rotulo: "clientes atendidos", fonte: "arte fixada no Instagram @lonemidia" },
  // +70 confirmado de novo pelo Roberto em 02/10/2026 (a bio antiga do Instagram dizia "+80").
  { valor: 70, prefixo: "+", sufixo: "", rotulo: "clientes ativos hoje", fonte: "Roberto, 30/09 e 02/10/2026" },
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
  { id: 3300233, nome: "Armação dos Búzios", noMapa: "Búzios" }, // nome inteiro não cabe ao lado do pino
  { id: 3304524, nome: "Rio das Ostras" },
  { id: 3302403, nome: "Macaé" },
] as const;

// Bairros e distritos com cliente longe da sede do município: pino próprio no mapa (posição em
// LOCAIS_LAGOS de src/lib/mapa-lagos.ts), logo depois da cidade de `depoisDe`, sem contar como
// cidade. Roberto, 02/10/2026: "unamar cabo frio temos clientes lá" — Unamar fica em Tamoios, o
// 2º distrito de Cabo Frio, no litoral entre Búzios e Rio das Ostras.
export const LOCAIS_COM_CLIENTE = [
  { id: "unamar", nome: "Unamar", cidade: "Cabo Frio", depoisDe: 3300233 },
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
  { nome: "WT Shopping", src: "/clientes/12.png", w: 65, h: 64 },
  { nome: "MR Distribuidora", src: "/clientes/15.png", w: 72, h: 64 },
  { nome: "Lagos Padrão", src: "/clientes/20.png", w: 93, h: 60 },
  { nome: "Atlas", src: "/clientes/19.png", w: 64, h: 64 },
] as const;

export type Demo = "anuncio" | "crescimento" | "conversa" | "ancora";

// As quatro frentes que a Lone opera. Entregáveis: proposta comercial (docs/BRIEFING-CLIENTE.md),
// rotina do lone-os (relatório semanal, reunião mensal, datas comemorativas) e README do Âncora.
export const SOLUCOES = [
  {
    id: "midia",
    aba: "Anúncio", // Roberto, 03/10/2026: "na verdade tem que ser anúncio" (era "Mídia")
    resumo: "Meta Ads e Google Ads",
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
    demo: "anuncio",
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
      "Dashboard de crescimento das redes",
      "Reunião mensal de alinhamento",
    ],
    demo: "crescimento",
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
    resumo: "Controle total do atendimento",
    titulo: "Âncora CRM: controle total do seu atendimento",
    enfase: "controle total",
    texto:
      "Todas as conversas da sua empresa num lugar só, com a origem de cada cliente. Você vê quem chamou, quem foi atendido, o que virou venda e qual anúncio trouxe essa venda.",
    itens: [
      "Controle total das mensagens da sua equipe",
      "Multicanal: WhatsApp, Instagram Direct e Messenger numa caixa só",
      "Rastreio de vendas, do anúncio ao caixa",
      "Dashboard de resultados do comercial",
      "Funil de vendas e agenda com lembrete",
    ],
    demo: "ancora",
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
export const CONVERSA_EXEMPLO = [
  { de: "lead", texto: "Oi! Vi o anúncio. Quanto tá o porcelanato?" },
  { de: "loja", texto: "Oi, Carla! Pra te passar o valor certinho: é pra qual ambiente e mais ou menos quantos m²?" },
  { de: "lead", texto: "Sala, uns 30 m²" },
  { de: "loja", texto: "Perfeito. Separei 2 opções que ficam lindas em sala. Te mando as fotos com o total já calculado pros 30 m²?" },
] as const;

export const CRESCIMENTO_EXEMPLO = {
  kpis: [
    { rotulo: "Novos seguidores", valor: "+312", delta: "+28%" },
    { rotulo: "Alcance", valor: "18.920", delta: "+24%" },
    { rotulo: "Visitas ao perfil", valor: "2.140", delta: "+17%" },
  ],
  // seguidores acumulados no mês, semana a semana
  serie: [0, 38, 71, 120, 164, 210, 268, 312],
  pauta: "12 posts no mês · Dia das Crianças (12/10) na pauta",
} as const;

export const ANCORA_EXEMPLO = {
  conversas: [
    { nome: "Carla Mendes", canal: "whatsapp", trecho: "Fechado! Pode mandar o boleto", etapa: "Venda", origem: "Oferta de inverno" },
    { nome: "João Pedro", canal: "instagram", trecho: "Tem pra pronta entrega?", etapa: "Em conversa", origem: "Remarketing" },
    { nome: "Ana Lúcia", canal: "messenger", trecho: "Pode ser amanhã às 10h", etapa: "Reunião", origem: "Google · pesquisa" },
    { nome: "Marcos Silva", canal: "whatsapp", trecho: "Oi, vi o anúncio", etapa: "Novo", origem: "Oferta de inverno" },
  ],
  numeros: [
    { rotulo: "Conversas hoje", valor: "37" },
    { rotulo: "Em negociação", valor: "14" },
    { rotulo: "Vendas rastreadas no mês", valor: "R$ 41.300" },
  ],
} as const;


// Casos reais com número (Roberto, 03/10/2026: Mercadão "em 3 meses saiu de 200 para 500" e Djana
// "crescimento de 80%", os dois em faturamento). Só o que ele informou: o Mercadão em R$ mil por mês;
// a Djana em %, sem período (não informado). Os dois aparecem com nome nos depoimentos em vídeo.
// Hoje só o Mercadão aparece (aba Anúncio); a faixa com os dois acima dos vídeos saiu a pedido dele.
export const CASOS = [
  {
    cliente: "Mercadão da Construção",
    ramo: "Material de construção",
    depoimento: "Diego",
    antes: 200,
    depois: 500,
    destaque: "R$ 200 mil → R$ 500 mil",
    legenda: "de faturamento por mês, em 3 meses",
    rotuloAntes: "Antes",
    rotuloDepois: "3 meses depois",
    valorAntes: "R$ 200 mil",
    valorDepois: "R$ 500 mil",
  },
  {
    cliente: "Djana",
    ramo: "",
    depoimento: "Igor",
    antes: 100,
    depois: 180,
    destaque: "+80%",
    legenda: "de faturamento com a Lone",
    rotuloAntes: "Antes",
    rotuloDepois: "Com a Lone",
    valorAntes: "",
    valorDepois: "+80%",
  },
] as const;

// Depoimentos em vídeo: reels do @lonemidia escolhidos pelo Roberto (3 em 02/10/2026, mais 3 em
// 03/10/2026), baixados do Instagram (720x1280, H.264) para tocar no próprio site. Nomes e empresas
// vêm da legenda e da fala de cada vídeo; cidade só quando o vídeo ou a legenda diz.
export const TESTIMONIAL_VIDEOS = [
  {
    src: "/depoimentos/bazar-ribeiro.mp4",
    poster: "/depoimentos/bazar-ribeiro.webp",
    name: "Paulo César",
    company: "Bazar Ribeiro",
    cidade: "Saquarema e Maricá",
    reel: "https://www.instagram.com/reel/Db3ee--sir3/",
  },
  {
    src: "/depoimentos/hentzy-acabamentos.mp4",
    poster: "/depoimentos/hentzy-acabamentos.webp",
    name: "Vitória",
    company: "Hentzy Acabamentos",
    cidade: "Rio das Ostras",
    reel: "https://www.instagram.com/reel/DZyCK8BD5ih/",
  },
  {
    src: "/depoimentos/djana.mp4",
    poster: "/depoimentos/djana.webp",
    name: "Igor",
    company: "Djana",
    cidade: "",
    reel: "https://www.instagram.com/reel/DZqAVDnup-r/",
  },
  {
    src: "/depoimentos/mercadao-da-construcao.mp4",
    poster: "/depoimentos/mercadao-da-construcao.webp",
    name: "Diego", // "Meu nome é Diego" (fala) e legenda do reel
    company: "Mercadão da Construção",
    cidade: "",
    reel: "https://www.instagram.com/reel/DYiNlGtjbAU/",
  },
  {
    src: "/depoimentos/calabria-decoracoes.mp4",
    poster: "/depoimentos/calabria-decoracoes.webp",
    name: "Kayo", // legenda: "o depoimento do Kayo", "a maior loja de móveis de Iguaba"
    company: "Calábria Decorações",
    cidade: "Iguaba Grande",
    reel: "https://www.instagram.com/reel/DXKguB5APfa/",
  },
  {
    src: "/depoimentos/wt-shopping.mp4",
    poster: "/depoimentos/wt-shopping.webp",
    name: "Lu", // fala do Roberto no vídeo: "o que a Lu aqui da WT"
    company: "WT Shopping",
    cidade: "",
    reel: "https://www.instagram.com/reel/DZDixVSB_qk/",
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
      "Em menos de 4 horas úteis (de segunda a sexta, das 8h às 18h) um especialista te chama no WhatsApp. Depois de enviar o formulário, você também pode abrir a conversa na hora.",
  },
] as const;

// ---- Opções do formulário (compartilhadas com lead-schema.ts) ----
// Segmentos do formulário, na ordem da carteira da Lone (os mesmos ramos de SETORES e da parede
// de clientes). A lista antiga era genérica (infoproduto, financeiro) e não tinha construção,
// que é o ramo da maioria dos clientes — o Roberto reclamou em 02/10/2026. O texto escolhido vai
// como está para a planilha e para a mensagem do WhatsApp do time.
export const SEGMENTOS = [
  "Material de construção",
  "Tintas e pisos",
  "Madeireira",
  "Distribuidora e atacado",
  "Outras lojas e varejo",
  "Farmácia e manipulação",
  "Saúde e estética",
  "Contabilidade e serviços",
  "Energia solar e elétrica",
  "Pet shop e veterinária",
  "Indústria",
  "Imobiliário",
  "Educação",
  "E-commerce",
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
  { value: "ate_100k", label: "Abaixo de R$ 100 mil" },
  { value: "100k_300k", label: "R$ 100 mil a R$ 300 mil" },
  { value: "300k_500k", label: "R$ 300 mil a R$ 500 mil" },
  { value: "500k_1mi", label: "R$ 500 mil a R$ 1 mi" },
  { value: "acima_1mi", label: "Acima de R$ 1 mi" },
];

export type FaturamentoValue = (typeof FATURAMENTO_VALUES)[number];
