import type { Fonte } from "@/lib/blog";
import type { PaginaSeo } from "./tipos";

// Guia de preço. "Quanto custa contratar uma agência de marketing?" apareceu em "as pessoas também
// perguntam" em 9 das 11 buscas locais (docs/SEO-PESQUISA.md) e nenhuma agência da região mostra
// preço. Só números com fonte: a pesquisa da RD Station e a tabela do SINAPRO. As faixas de
// "gestor de tráfego de R$ 500 a R$ 20 mil" só existem em blog de agência, e a página diz isso.

const RD_AGENCIAS: Fonte = {
  titulo: "Panorama de Marketing e Vendas 2026, agências e consultorias: \"Qual o ticket médio por cliente?\" (349 respostas)",
  editora: "RD Station",
  ano: "2026",
  url: "https://www.rdstation.com/pesquisas/panorama-marketing-vendas/edicao-2026/agencias-consultorias/clientes/",
};
const SINAPRO_MS: Fonte = {
  titulo: "Custos Referenciais para Serviços de Publicidade 2025 (anexo de edital publicado pelo Poder360)",
  editora: "SINAPRO/MS",
  ano: "2025",
  url: "https://static.poder360.com.br/2026/06/011-anexo-III-Sinapro-Lista-de-Custos-Referenciais-2025.pdf",
};

export const GUIA_PRECO: PaginaSeo = {
  caminho: "/quanto-custa-agencia-de-marketing",
  tipo: "guia",
  rotulo: "Quanto custa uma agência de marketing",
  title: "Quanto custa uma agência de marketing em 2026",
  description:
    "Quanto custa uma agência de marketing: o que 349 agências cobram por cliente, a tabela de referência do sindicato e o que muda o preço. Com fontes.",
  palavraChave: "quanto custa uma agência de marketing",
  kicker: "Preço de agência de marketing",
  h1: "Quanto custa uma agência de marketing em 2026",
  enfase: "Quanto custa",
  intro:
    "Resposta curta: depende do que a agência faz por você, e a verba de anúncio é um valor à parte. Mas dá para ter referência. Uma pesquisa da RD Station com 349 agências mostra quanto elas cobram por cliente hoje, e a tabela do sindicato das agências de propaganda mostra o teto. Abaixo, os números com fonte e o que realmente muda o preço.",
  pontos: [
    "Números de pesquisa, com fonte",
    "Verba de anúncio e gestão, cada um no seu lugar",
    "Como saber se o preço vale a pena",
  ],
  secoes: [
    {
      id: "quanto-cobram",
      titulo: "Quanto as agências cobram por cliente",
      enfase: "por cliente",
      numeros: [
        { valor: "34%", rotulo: "das agências têm ticket médio de até R$ 2 mil por cliente (2025)", fonte: 0 },
        { valor: "22%", rotulo: "entre R$ 2 mil e R$ 5 mil", fonte: 0 },
        { valor: "17%", rotulo: "entre R$ 5 mil e R$ 10 mil", fonte: 0 },
        { valor: "27%", rotulo: "acima de R$ 10 mil (9% de R$ 10 a 15 mil e 18% acima de R$ 15 mil)", fonte: 0 },
      ],
      paragrafos: [
        "Os números são da pesquisa Panorama de Marketing e Vendas 2026 da RD Station, com 349 agências e consultorias. A pergunta foi \"qual o ticket médio por cliente?\", sem dizer o período. As agências que responderam atendem empresas de todos os portes: médias (31%), pequenas (27%), grandes (23%) e micro (19%).",
        "O movimento dos últimos anos é de preço subindo: a fatia de agências com ticket acima de R$ 15 mil passou de 7% em 2023 para 18% em 2025, e a de até R$ 2 mil caiu de 44% para 34%.",
      ],
    },
    {
      id: "tabela-sindicato",
      titulo: "A tabela de referência do sindicato",
      enfase: "do sindicato",
      paragrafos: [
        "O SINAPRO, sindicato das agências de propaganda, publica custos referenciais usados em contratos públicos e licitações. Na tabela de 2025 do SINAPRO de Mato Grosso do Sul, a gestão de redes sociais (até três redes, com relatório mensal) aparece por R$ 14.245,05 por mês, e a gestão de campanhas de performance por 20% da verba gerenciada, com mínimo de R$ 5.705,70 por mês.",
        "É uma referência de teto, pensada para contas grandes e para o poder público, não o preço que o comércio local costuma pagar. O próprio documento recomenda que os descontos não passem de 50%.",
      ],
    },
    {
      id: "o-que-muda",
      titulo: "O que muda o preço de verdade",
      enfase: "muda o preço",
      itens: [
        { titulo: "O que está incluído", texto: "Só anúncio? Anúncio e Instagram? Também o comercial e o CRM? Cada frente a mais é trabalho a mais, e resultado a mais quando elas conversam." },
        { titulo: "Quantos canais", texto: "Meta (Instagram e Facebook), Google, ou os dois. Cada canal tem campanha, criativo e acompanhamento próprios." },
        { titulo: "Volume de conteúdo", texto: "Quantos posts, artes e vídeos por mês, e quem produz: a agência, você ou os dois." },
        { titulo: "Acompanhamento", texto: "Relatório só no fim do mês ou toda semana? Tem painel? Tem reunião? Tem alguém que responde quando você chama?" },
        { titulo: "Modelo de cobrança", texto: "Valor fixo, percentual da verba (a tabela do SINAPRO usa 20%) ou os dois. Percentual alto em verba grande pesa." },
        { titulo: "Verba de anúncio", texto: "É o dinheiro que vai para o Meta e o Google. Não é o preço da agência e deve aparecer separado na proposta." },
      ],
    },
    {
      id: "trafego",
      titulo: "Quanto custa um mês de tráfego pago",
      enfase: "um mês de tráfego pago",
      paragrafos: [
        "São dois valores: a verba de anúncio e a gestão. A verba sai de uma conta (meta de vendas, ticket médio, taxa de fechamento e custo por conversa) e pode ser feita na calculadora da Lone.",
        "Sobre a gestão: as faixas que circulam para gestor de tráfego, do tipo \"de R$ 500 a R$ 20 mil por mês\", vêm de blogs de agência, sem pesquisa por trás. O que dá para afirmar é o modelo: valor fixo, percentual da verba ou os dois. Compare o que está incluído, não só o número.",
      ],
      link: { href: "/calculadora-de-trafego-pago", texto: "Calcular a verba na calculadora de tráfego pago" },
    },
    {
      id: "vale-a-pena",
      titulo: "Como saber se o preço vale a pena",
      enfase: "vale a pena",
      lista: [
        "A agência mede venda, ou só curtida, alcance e seguidor?",
        "O relatório traz leitura do que fazer, ou só número solto?",
        "Quem é a pessoa que cuida da sua conta no dia a dia, e em quanto tempo ela responde?",
        "Tem reunião periódica para alinhar meta, oferta e o que aconteceu na loja?",
        "Anúncio, Instagram e atendimento conversam entre si, ou cada um culpa o outro?",
        "A proposta veio depois de um diagnóstico, ou antes de entenderem o seu negócio?",
      ],
    },
  ],
  faq: [
    {
      pergunta: "Quanto custa contratar uma agência de marketing por mês?",
      resposta:
        "Não existe tabela única. Na pesquisa da RD Station com 349 agências, 34% têm ticket médio de até R$ 2 mil por cliente, 22% de R$ 2 mil a R$ 5 mil, 17% de R$ 5 mil a R$ 10 mil e 27% acima de R$ 10 mil. A verba de anúncio é à parte.",
    },
    {
      pergunta: "Quanto custa um mês de tráfego pago?",
      resposta:
        "Verba de anúncio mais a gestão. A verba depende da sua meta de vendas, do ticket médio, da taxa de fechamento e do custo por conversa; a calculadora da Lone faz essa conta. A gestão é cobrada por valor fixo, por percentual da verba ou pelos dois.",
    },
    {
      pergunta: "O marketing digital é uma furada?",
      resposta:
        "Não é, mas vira furada quando mede a coisa errada. Agência que entrega curtida e seguidor e não sabe dizer quantas vendas vieram do anúncio deixa você sem como avaliar. Peça meta de venda, relatório com leitura e um jeito de ligar a conversa à venda, como um CRM.",
    },
    {
      pergunta: "Por que a Lone não mostra o preço no site?",
      resposta:
        "Porque o plano muda com o que a sua empresa precisa (tráfego, Instagram, comercial, CRM) e com a verba que faz sentido para a sua meta. O valor sai no diagnóstico gratuito, junto com o plano, com a gestão e a verba separadas.",
    },
    {
      pergunta: "Agência ou assessoria de marketing: qual a diferença no preço?",
      resposta:
        "Os nomes se misturam no mercado. O que muda o preço é o escopo: uma assessoria de marketing e vendas como a Lone cuida do anúncio, do Instagram, do atendimento comercial e do CRM juntos, enquanto muitas agências entregam só uma dessas frentes.",
    },
  ],
  fontes: [RD_AGENCIAS, SINAPRO_MS],
  relacionados: ["/calculadora-de-trafego-pago", "/blog/marketing-digital-e-furada", "/trafego-pago", "/agencia-de-marketing"],
  servico: "Guia de preço de agência de marketing",
  atualizado: "2026-10-02",
};
