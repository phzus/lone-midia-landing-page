import type { Fonte } from "@/lib/blog";
import type { Faq, Item, Numero, PaginaSeo } from "./tipos";
import { DADOS_CIDADES, type DadosCidade } from "./cidades-dados";

// Páginas "agência de marketing em <cidade>". Só as 8 cidades com procura no autocompletar do
// Google ganham página própria; Arraial do Cabo e Iguaba Grande (sem nenhuma sugestão de busca)
// aparecem só no hub da região, com os dados delas. Página de cidade não pode ser a mesma página
// trocando o nome (o Google trata como "doorway"): cada uma tem os números do IBGE, a economia
// local com fonte, o que muda no marketing ali e os clientes com cidade confirmada.

const FONTE_IBGE_CENSO: Fonte = {
  titulo: "Censo Demográfico 2022 e 2010: população residente por município (tabelas 4709 e 1378)",
  editora: "IBGE",
  ano: "2023",
  url: "https://sidra.ibge.gov.br/tabela/4709",
};
const FONTE_IBGE_CEMPRE: Fonte = {
  titulo: "Cadastro Central de Empresas 2024: empresas e outras organizações, pessoal ocupado e salário médio (tabela 9509)",
  editora: "IBGE",
  ano: "2026",
  url: "https://sidra.ibge.gov.br/tabela/9509",
};
const NUM = new Intl.NumberFormat("pt-BR");

function numerosDaCidade(d: DadosCidade): Numero[] {
  const n: Numero[] = [
    {
      valor: NUM.format(d.populacao2022),
      rotulo:
        d.crescimentoPct !== undefined
          ? `moradores no Censo 2022 (${d.crescimentoPct >= 0 ? "+" : ""}${d.crescimentoPct.toLocaleString("pt-BR", { maximumFractionDigits: 1 })}% desde 2010)`
          : "moradores no Censo 2022",
      fonte: 0,
    },
  ];
  n.push({ valor: NUM.format(d.empresas2024), rotulo: "empresas e outras organizações atuantes (2024)", fonte: 1 });
  n.push({ valor: NUM.format(d.pessoalOcupado2024), rotulo: "pessoas ocupadas nessas empresas e organizações (2024)", fonte: 1 });
  // Salário médio no lugar do PIB: o PIB de 6 das 10 cidades é inflado pelo petróleo no mar.
  n.push({
    valor: `${d.salarioMedioSM.toLocaleString("pt-BR")} SM`,
    rotulo: "salário médio pago pelas empresas da cidade, em salários mínimos (2024; média do Brasil: 2,8)",
    fonte: 1,
  });
  return n;
}

export function paginaDaCidade(d: DadosCidade): PaginaSeo {
  const fontes: Fonte[] = [FONTE_IBGE_CENSO, FONTE_IBGE_CEMPRE, ...d.fontesLocais];
  const faq: Faq[] = [
    {
      pergunta: `A Lone atende empresas de ${d.nome}?`,
      resposta: `Atende. ${d.nome} é uma das 10 cidades da Região dos Lagos e arredores onde a Lone tem clientes, de Maricá a Macaé. ${d.clientesTexto ?? ""}`.trim(),
    },
    ...d.faq,
    {
      pergunta: `Quanto custa uma agência de marketing em ${d.nome}?`,
      resposta:
        "Depende do que o plano precisa (tráfego, Instagram, comercial, CRM) e da verba de anúncio que faz sentido para a sua meta. Na Lone, o valor da gestão e a verba aparecem separados no diagnóstico gratuito. Para ter uma ideia da verba, use a calculadora de tráfego pago.",
    },
  ];
  const itens: Item[] = d.insights;
  return {
    caminho: `/agencia-de-marketing/${d.slug}`,
    tipo: "cidade",
    rotulo: d.nome,
    title: `Agência de marketing em ${d.nome}`,
    description: `Agência de marketing em ${d.nome}: tráfego pago, Instagram, WhatsApp e CRM pelo mesmo time. ${d.gancho ?? ""} Diagnóstico gratuito.`.replace("  ", " "),
    palavraChave: `agência de marketing ${d.nome}`,
    kicker: `${d.nome} · Região dos Lagos`,
    h1: `Agência de marketing em ${d.nome}`,
    enfase: d.nome,
    intro: d.intro,
    pontos: [
      `Anúncio no Meta e no Google para quem está em ${d.nome} e arredores`,
      "Instagram, atendimento no WhatsApp e CRM pelo mesmo time",
      "Relatório semanal no seu WhatsApp e reunião mensal",
    ],
    secoes: [
      {
        id: "numeros",
        titulo: `${d.nome} em números`,
        enfase: "em números",
        numeros: numerosDaCidade(d),
        paragrafos: d.leituraNumeros,
      },
      {
        id: "economia",
        titulo: `O que move a economia de ${d.nome}`,
        enfase: "a economia",
        paragrafos: d.economia,
      },
      {
        id: "marketing-local",
        titulo: `O que muda no marketing em ${d.nome}`,
        enfase: "no marketing",
        itens,
      },
      {
        id: "servicos",
        titulo: `O que a Lone faz pelas empresas de ${d.nome}`,
        enfase: "pelas empresas",
        lista: [
          "Tráfego pago no Meta e no Google, com público por raio e meta de venda.",
          "Instagram planejado e produzido pelo time de social e design.",
          "Consultoria comercial para o atendimento no WhatsApp fechar mais.",
          "Âncora CRM ligando cada venda ao anúncio que trouxe o cliente.",
        ],
        link: { href: "/trafego-pago", texto: "Ver como funciona o tráfego pago da Lone" },
      },
    ],
    faq,
    fontes,
    clientes: d.clientes,
    depoimentos: true,
    relacionados: [...d.vizinhas.map((v) => `/agencia-de-marketing/${v}`), "/agencia-de-marketing", "/quanto-custa-agencia-de-marketing", ...(d.relacionadoExtra ?? [])],
    servico: `Agência de marketing e vendas em ${d.nome}`,
    area: [d.nome],
    atualizado: "2026-10-02",
  };
}

export const CIDADES_SEO: readonly PaginaSeo[] = DADOS_CIDADES.filter((d) => d.temPagina).map(paginaDaCidade);

const totalPop = DADOS_CIDADES.reduce((s, d) => s + d.populacao2022, 0);
const totalEmp = DADOS_CIDADES.reduce((s, d) => s + (d.empresas2024 ?? 0), 0);
const totalOcup = DADOS_CIDADES.reduce((s, d) => s + (d.pessoalOcupado2024 ?? 0), 0);

export const HUB_REGIAO: PaginaSeo = {
  caminho: "/agencia-de-marketing",
  tipo: "hub",
  rotulo: "Região dos Lagos",
  title: "Agência de marketing na Região dos Lagos",
  description:
    "Agência de marketing e vendas da Região dos Lagos, de Maricá a Macaé: tráfego pago, Instagram, WhatsApp e CRM. Mais de R$ 70 milhões gerados para clientes.",
  palavraChave: "agência de marketing Região dos Lagos",
  kicker: "De Maricá a Macaé",
  h1: "Agência de marketing e vendas da Região dos Lagos",
  enfase: "Região dos Lagos",
  intro:
    "A Lone é da Região dos Lagos e atende empresas em 10 cidades, de Maricá a Macaé. Conhece o comércio daqui: a alta temporada nas cidades de praia, a distância entre uma cidade e outra, o cliente que pesquisa no celular e fecha no balcão. Anúncio, Instagram, atendimento e CRM, pelo mesmo time.",
  pontos: [
    "Clientes em 10 cidades, de Maricá a Macaé",
    "Mais de R$ 70 milhões em faturamento gerado para clientes",
    "Tráfego, Instagram, comercial e CRM pelo mesmo time",
  ],
  secoes: [
    {
      id: "regiao-em-numeros",
      titulo: "A região em números",
      enfase: "em números",
      numeros: [
        { valor: NUM.format(totalPop), rotulo: "moradores nas 10 cidades (Censo 2022)", fonte: 0 },
        { valor: NUM.format(totalEmp), rotulo: "empresas e outras organizações atuantes (2024)", fonte: 1 },
        { valor: NUM.format(totalOcup), rotulo: "pessoas ocupadas nessas empresas e organizações (2024)", fonte: 1 },
      ],
      paragrafos: [
        "\"Empresas e outras organizações\" é a medida do IBGE e inclui órgãos públicos e entidades sem fins lucrativos. Mesmo assim, o retrato é claro: um mercado grande, espalhado por cidades com perfis bem diferentes, do petróleo de Macaé ao turismo de Búzios e Arraial do Cabo.",
      ],
    },
    {
      id: "por-que-da-regiao",
      titulo: "Por que uma agência da região",
      enfase: "da região",
      itens: [
        { titulo: "Temporada de verão", texto: "Nas cidades de praia, a procura muda com a alta temporada e os feriados. Verba e oferta acompanham o calendário daqui." },
        { titulo: "Raio que faz sentido", texto: "Quem mora em Cabo Frio compra em Cabo Frio. Anúncio por cidade e por raio, sem pagar para aparecer para quem nunca vai até a loja." },
        { titulo: "Conhece o comércio local", texto: "Material de construção, tintas, pisos, madeireiras, distribuidoras, farmácias, contabilidade: a carteira da Lone é o comércio da região." },
        { titulo: "Mesmo time do anúncio ao fechamento", texto: "Tráfego, Instagram, comercial e CRM com um time só. Ninguém culpa o fornecedor do lado." },
      ],
    },
  ],
  faq: [
    {
      pergunta: "Quais cidades a Lone atende?",
      resposta:
        "Maricá, Saquarema, Araruama, Iguaba Grande, São Pedro da Aldeia, Cabo Frio, Arraial do Cabo, Armação dos Búzios, Rio das Ostras e Macaé: as 10 cidades onde a Lone tem clientes hoje.",
    },
    {
      pergunta: "Como escolher uma agência de marketing na Região dos Lagos?",
      resposta:
        "Peça para ver clientes da região e o que mudou nas vendas deles, entenda como a agência mede resultado (venda ou só curtida?), quem faz o atendimento do dia a dia e se tráfego, Instagram e comercial conversam entre si. Desconfie de promessa de resultado sem diagnóstico.",
    },
    {
      pergunta: "Quanto custa uma agência de marketing na Região dos Lagos?",
      resposta:
        "Depende do escopo (tráfego, Instagram, comercial, CRM) e da verba de anúncio. Na Lone, o valor da gestão e a verba aparecem separados no diagnóstico gratuito, junto com o plano.",
    },
  ],
  fontes: [FONTE_IBGE_CENSO, FONTE_IBGE_CEMPRE],
  clientes: ["Império dos Pisos", "Araruama Tintas", "Bruno Tintas", "Armazém do Ferro", "Max Contabilidade", "Contele Solar Energy"],
  depoimentos: true,
  relacionados: ["/trafego-pago", "/quanto-custa-agencia-de-marketing", "/blog/marketing-digital-e-furada", "/marketing-para/lojas-de-material-de-construcao", "/marketing-para/loja-fisica", "/calculadora-de-trafego-pago"],
  servico: "Agência de marketing e vendas",
  area: DADOS_CIDADES.map((d) => d.nome),
  atualizado: "2026-10-02",
};

export { DADOS_CIDADES };
