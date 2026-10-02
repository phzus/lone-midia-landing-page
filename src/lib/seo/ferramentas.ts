import type { PaginaSeo } from "./tipos";

// Ferramenta gratuita: responde "quanto investir em tráfego pago" (por dia, por mês, para ter
// retorno, no Instagram — todas no autocompletar do Google). Não usa número de mercado: a conta
// é do próprio visitante. Os valores iniciais são exemplo e a tela diz isso.

export const CALCULADORA: PaginaSeo = {
  caminho: "/calculadora-de-trafego-pago",
  tipo: "ferramenta",
  rotulo: "Calculadora de tráfego pago",
  title: "Quanto investir em tráfego pago: calculadora",
  description:
    "Calcule quanto investir em tráfego pago por mês e por dia a partir da meta de vendas, do ticket médio, da taxa de fechamento e do custo por conversa.",
  palavraChave: "quanto investir em tráfego pago",
  kicker: "Calculadora gratuita",
  h1: "Quanto investir em tráfego pago pra bater a sua meta",
  enfase: "bater a sua meta",
  intro:
    "A verba de anúncio certa não sai do que sobra no caixa: sai da meta de vendas. Coloque os seus números e veja quantas vendas e conversas você precisa, e quanto isso custa por mês e por dia.",
  pontos: [
    "Conta feita a partir da sua meta de vendas",
    "Verba por mês e por dia",
    "Sem cadastro: o cálculo fica no seu navegador",
  ],
  secoes: [
    {
      id: "como-funciona",
      titulo: "Como a conta funciona",
      enfase: "a conta",
      passos: [
        { titulo: "Vendas necessárias", texto: "Meta de faturamento com anúncio ÷ ticket médio." },
        { titulo: "Conversas necessárias", texto: "Vendas ÷ taxa de fechamento. Se 2 de cada 10 conversas compram, a taxa é 20%." },
        { titulo: "Verba do mês", texto: "Conversas × custo por conversa." },
        { titulo: "Verba por dia", texto: "Verba do mês ÷ 30. É o número que vai no gerenciador de anúncios." },
      ],
    },
    {
      id: "de-onde-tirar",
      titulo: "De onde tirar cada número",
      enfase: "cada número",
      itens: [
        { titulo: "Ticket médio", texto: "Faturamento do mês ÷ número de vendas. Use o das vendas que chegam pelo WhatsApp, se tiver separado." },
        { titulo: "Taxa de fechamento", texto: "Conte duas semanas de conversas e quantas viraram venda. Sem CRM, uma planilha simples já serve para começar." },
        { titulo: "Custo por conversa", texto: "No gerenciador de anúncios: valor investido ÷ conversas iniciadas. Se você nunca anunciou, comece com um teste pequeno e meça." },
        { titulo: "Meta com anúncio", texto: "Só a parte do faturamento que você quer que venha de cliente novo trazido pelo anúncio, não o faturamento total da loja." },
      ],
    },
    {
      id: "o-que-nao-mostra",
      titulo: "O que a calculadora não mostra",
      enfase: "não mostra",
      lista: [
        "Lucro: faturamento por real investido não é margem. Confira se o seu lucro por venda paga o custo por venda.",
        "Tempo de teste: as primeiras semanas servem para descobrir público e criativo; o custo por conversa costuma mudar.",
        "Sazonalidade: em cidade de praia, alta e baixa temporada mudam a procura e o custo.",
        "Atendimento: se a taxa de fechamento é baixa, aumentar a verba só aumenta a conversa perdida. Às vezes o melhor investimento é no comercial.",
      ],
      link: { href: "/consultoria-comercial", texto: "Ver a consultoria comercial da Lone" },
    },
  ],
  faq: [
    {
      pergunta: "Quanto investir em tráfego pago por dia?",
      resposta:
        "Divida a verba do mês por 30. A verba do mês sai da conta: vendas que você precisa, conversas para gerar essas vendas e o custo de cada conversa. Use a calculadora acima com os seus números.",
    },
    {
      pergunta: "Quanto investir em tráfego pago para ter retorno?",
      resposta:
        "O suficiente para gerar as conversas que a sua taxa de fechamento transforma na meta, desde que o lucro de cada venda pague o custo de cada venda. Se a margem não paga, o problema não é a verba: é preço, ticket ou atendimento.",
    },
    {
      pergunta: "Quanto investir em tráfego pago no Instagram?",
      resposta:
        "A conta é a mesma para Instagram, Facebook ou Google. O que muda é o custo por conversa de cada canal, que você descobre testando e acompanhando no painel.",
    },
    {
      pergunta: "Qual o investimento mínimo em tráfego pago?",
      resposta:
        "As plataformas aceitam verbas baixas, mas verba pequena demais demora para gerar dados e não deixa tirar conclusão. O mínimo que faz sentido é o que gera conversas suficientes para você medir a taxa de fechamento em poucas semanas.",
    },
    {
      pergunta: "A verba de anúncio inclui o valor da agência?",
      resposta:
        "Não. A verba é o que vai para o Meta e o Google; a gestão da agência é outro valor. Na Lone, os dois aparecem separados no diagnóstico gratuito.",
    },
  ],
  relacionados: ["/quanto-custa-agencia-de-marketing", "/trafego-pago", "/marketing-para/loja-fisica", "/blog/painel-de-anuncios-4-numeros"],
  servico: "Calculadora de investimento em tráfego pago",
  atualizado: "2026-10-02",
};
