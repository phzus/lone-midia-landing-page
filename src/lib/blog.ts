// Posts do blog. Rascunhos escritos em 02/10/2026 a pedido do Roberto ("mini blog sobre marketing
// e IA") e aguardando a aprovação dele. Regras: nada de número de cliente, nenhuma promessa de
// resultado, e tudo o que se diz sobre a Lone tem que ser rotina real (ver PRODUCT.md).

export type Bloco =
  | { tipo: "p"; texto: string }
  | { tipo: "h2"; texto: string }
  | { tipo: "lista"; itens: readonly string[] }
  | { tipo: "destaque"; texto: string };

export type Post = {
  slug: string;
  titulo: string;
  /** Trecho do título que vai em itálico bold. */
  enfase: string;
  resumo: string;
  tag: "IA" | "Anúncios" | "Estratégia" | "Redes sociais";
  data: string; // AAAA-MM-DD
  autor: string;
  corpo: readonly Bloco[];
};

export const POSTS: readonly Post[] = [
  {
    slug: "como-a-lone-usa-ia",
    titulo: "Como a Lone usa IA no marketing dos clientes, e onde ela não entra",
    enfase: "onde ela não entra",
    resumo:
      "IA não substitui estratégia. Ela tira do caminho o trabalho repetitivo e deixa o time com mais tempo para o que vende. Mostramos onde ela entra e onde a decisão continua sendo de gente.",
    tag: "IA",
    data: "2026-10-02",
    autor: "Equipe Lone Mídia",
    corpo: [
      {
        tipo: "p",
        texto:
          "Todo mundo fala de inteligência artificial no marketing. Pouca gente explica o que ela faz, na prática, no dia a dia de uma empresa que precisa vender. Aqui vai o nosso jeito de usar, sem mistério e sem promessa milagrosa.",
      },
      { tipo: "h2", texto: "Onde a IA entra" },
      {
        tipo: "lista",
        itens: [
          "Leitura das campanhas: a IA cruza os números dos anúncios e aponta o que mudou, como custo por conversa subindo, criativo cansando ou verba indo para o lugar errado.",
          "Criativos: ela compara os anúncios que mais trouxeram conversa e ajuda o time a entender o porquê, para a próxima peça já nascer melhor.",
          "Revisão de arte: antes de chegar até você, a arte é conferida contra o briefing (texto, preço, data, contato). Ajuda a não deixar passar o erro bobo.",
          "Atendimento: no grupo de WhatsApp com o cliente, a IA ajuda a organizar os pedidos que chegam e lembra o time do que está pendente.",
          "Tendências: ela acompanha o que está crescendo no seu ramo, e isso vira sugestão de pauta para o seu Instagram.",
        ],
      },
      { tipo: "h2", texto: "Onde a IA não entra" },
      {
        tipo: "p",
        texto:
          "Decisão de verba, estratégia, conversa com o cliente e aprovação final são do time. A IA sugere; quem conhece o seu negócio decide. É por isso que todo mês tem reunião de alinhamento com gente, não com robô.",
      },
      {
        tipo: "destaque",
        texto: "A IA aponta o que mudou. O time decide o que fazer com isso.",
      },
      { tipo: "h2", texto: "O que muda para você" },
      {
        tipo: "lista",
        itens: [
          "Resposta mais rápida quando um anúncio começa a piorar.",
          "Menos retrabalho nas artes.",
          "Relatório com a leitura do que fazer, não só número solto.",
          "Mais tempo do time no que realmente vende: estratégia e comercial.",
        ],
      },
      {
        tipo: "p",
        texto:
          "No fim, IA é ferramenta. O que faz a sua empresa vender é anúncio certo, conteúdo que sustenta o anúncio e um atendimento que fecha. A tecnologia só deixa esse trabalho mais rápido e mais bem medido.",
      },
    ],
  },
  {
    slug: "dashboard-de-crescimento-das-redes",
    titulo: "Dashboard de crescimento das redes: o que acompanhar no seu Instagram",
    enfase: "o que acompanhar",
    resumo:
      "Seguidor novo é bom, mas não é tudo. Os números do Instagram que mostram se o perfil está ajudando a vender, e como ler a evolução mês a mês.",
    tag: "Redes sociais",
    data: "2026-10-02",
    autor: "Equipe Lone Mídia",
    corpo: [
      {
        tipo: "p",
        texto:
          "O Instagram é a vitrine que o cliente visita antes de chamar no WhatsApp. Por isso, no painel de resultados da Lone, ao lado dos anúncios, existe a aba Crescimento nas redes: ela mostra se o perfil da sua empresa está ganhando força com o tempo.",
      },
      { tipo: "h2", texto: "Os números que valem a pena" },
      {
        tipo: "lista",
        itens: [
          "Novos seguidores: o crescimento líquido do mês, já descontando quem deixou de seguir.",
          "Alcance: quantas pessoas diferentes viram os seus posts. Mostra se o conteúdo está saindo da bolha.",
          "Visitas ao perfil: quem se interessou o bastante para olhar a sua página inteira.",
          "Cliques no WhatsApp e no link: o momento em que o seguidor vira contato.",
          "Engajamento: curtidas, comentários, salvamentos e compartilhamentos, que indicam o que o seu público quer ver mais.",
        ],
      },
      {
        tipo: "destaque",
        texto: "Seguidor que não visita o perfil nem chama no WhatsApp é número, não cliente.",
      },
      { tipo: "h2", texto: "Como ler a evolução" },
      {
        tipo: "p",
        texto:
          "Compare sempre com o mês anterior e olhe a tendência de três meses. Um post que estoura é ótimo, mas o que constrói a marca é a constância: alcance subindo aos poucos, mais visitas ao perfil e mais gente chamando no WhatsApp.",
      },
      { tipo: "h2", texto: "Onde o conteúdo e o anúncio se encontram" },
      {
        tipo: "p",
        texto:
          "Quem chega pelo anúncio quase sempre passa pelo perfil antes de chamar. Um Instagram parado, sem post recente, derruba a confiança e desperdiça a verba. É por isso que, na Lone, conteúdo e tráfego são planejados juntos: o post sustenta o anúncio, e o anúncio leva gente nova para o post.",
      },
      { tipo: "h2", texto: "O que fazer com esses números" },
      {
        tipo: "lista",
        itens: [
          "Repita os formatos que mais trouxeram visita ao perfil.",
          "Coloque na pauta as datas fortes do seu ramo, com antecedência.",
          "Use os comentários e as perguntas do Direct como ideia de post.",
          "Leve a evolução para a reunião de alinhamento do mês.",
        ],
      },
    ],
  },
  {
    slug: "planejamento-e-reuniao-de-alinhamento",
    titulo: "Planejamento e reunião de alinhamento: como a gente organiza o mês do seu marketing",
    enfase: "organiza o mês",
    resumo:
      "Antes do mês começar, durante e no fechamento: o ritmo que faz anúncio, conteúdo e comercial andarem juntos, e o que você leva para a reunião.",
    tag: "Estratégia",
    data: "2026-10-02",
    autor: "Equipe Lone Mídia",
    corpo: [
      {
        tipo: "p",
        texto:
          "Marketing que vende não é feito no improviso. Na Lone, cada mês do cliente tem três momentos: o planejamento, o acompanhamento semanal e a reunião de alinhamento. É esse ritmo que impede o anúncio de ir para um lado e o comercial para o outro.",
      },
      { tipo: "h2", texto: "Antes do mês: planejamento estratégico" },
      {
        tipo: "lista",
        itens: [
          "Meta de cada campanha e quanto de verba ela recebe.",
          "Pauta do Instagram, com as datas fortes do seu ramo.",
          "Ofertas e produtos que vão ganhar destaque.",
          "O que o concorrente está fazendo, para a gente se diferenciar.",
        ],
      },
      { tipo: "h2", texto: "Durante o mês: acompanhamento" },
      {
        tipo: "p",
        texto:
          "Você acompanha o painel de resultados, atualizado todo dia, e recebe o relatório de crescimento toda semana no WhatsApp, com a leitura do que mudou e do que vamos ajustar. Se um anúncio piora, a gente mexe antes do mês acabar.",
      },
      { tipo: "h2", texto: "No fechamento: reunião de alinhamento" },
      {
        tipo: "p",
        texto:
          "Todo mês tem uma conversa com o time para olhar o que funcionou, o que não funcionou e o plano do mês seguinte. É aqui que número vira decisão.",
      },
      {
        tipo: "destaque",
        texto: "Ninguém conhece o seu caixa melhor que você. Traga os números da loja para a reunião.",
      },
      { tipo: "h2", texto: "O que levar para a reunião" },
      {
        tipo: "lista",
        itens: [
          "Quantas vendas vieram de clientes que chegaram pelo WhatsApp e pelo Instagram.",
          "Produtos que saíram mais e os que estão parados no estoque.",
          "Promoções, datas ou novidades da loja para o próximo mês.",
          "O que os clientes têm perguntado no atendimento.",
        ],
      },
      {
        tipo: "p",
        texto:
          "Com isso na mesa, o plano do mês seguinte deixa de ser palpite e passa a ser ajuste fino em cima do que a sua empresa realmente vende.",
      },
    ],
  },
  {
    slug: "painel-de-anuncios-4-numeros",
    titulo: "Painel de anúncios: os 4 números que importam para a sua empresa",
    enfase: "os 4 números que importam",
    resumo:
      "Conversas, investido, custo por conversa e pessoas alcançadas. Como ler cada um, comparar com o período anterior e saber quando vale se preocupar.",
    tag: "Anúncios",
    data: "2026-10-02",
    autor: "Equipe Lone Mídia",
    corpo: [
      {
        tipo: "p",
        texto:
          "Na Lone, o cliente acompanha os anúncios num painel de resultados atualizado todo dia. Mas número sozinho não ajuda ninguém: o que importa é saber ler. Estes são os quatro que a gente olha primeiro.",
      },
      { tipo: "h2", texto: "1. Conversas" },
      {
        tipo: "p",
        texto:
          "Quantas pessoas chamaram a sua empresa no WhatsApp ou no Direct a partir do anúncio. É o número mais perto da venda que o anúncio consegue entregar. Curtida e visualização são bons sinais, mas não pagam boleto.",
      },
      { tipo: "h2", texto: "2. Investido" },
      {
        tipo: "p",
        texto:
          "Quanto saiu de verba no período. Serve para conferir se o ritmo está de acordo com o planejado: verba que acaba antes do fim do mês deixa a sua empresa fora do ar justamente quando o cliente está procurando.",
      },
      { tipo: "h2", texto: "3. Custo por conversa" },
      {
        tipo: "p",
        texto:
          "É o investido dividido pelas conversas. Exemplo: R$ 300 investidos que trouxeram 20 conversas dão R$ 15 por conversa. Esse é o número que diz se o anúncio está ficando mais caro ou mais barato para trazer gente interessada.",
      },
      {
        tipo: "destaque",
        texto:
          "Um dia ruim não é tendência. Olhe 7 ou 14 dias antes de tirar conclusão.",
      },
      { tipo: "h2", texto: "4. Pessoas alcançadas" },
      {
        tipo: "p",
        texto:
          "Quantas pessoas diferentes viram os seus anúncios. Alcance alto com poucas conversas costuma indicar público ou oferta desalinhados. Alcance baixo com custo por conversa bom pode ser sinal de que dá para crescer a verba.",
      },
      { tipo: "h2", texto: "Compare sempre com o período anterior" },
      {
        tipo: "p",
        texto:
          "O painel compara cada número com o mesmo período do mês passado. É essa comparação que mostra se a sua empresa está evoluindo. E vale lembrar da época do ano: o seu ramo tem meses mais fortes e mais fracos, e isso entra na leitura.",
      },
      { tipo: "h2", texto: "O que o painel não mostra sozinho" },
      {
        tipo: "p",
        texto:
          "Conversa não é venda. O que acontece depois do primeiro \"oi\" depende do atendimento. Por isso a gente liga o anúncio ao comercial: com o Âncora CRM, cada venda fica ligada ao anúncio que trouxe o cliente, e o painel deixa de ser só o começo da história.",
      },
    ],
  },
  {
    slug: "benchmarking-de-concorrencia",
    titulo: "Benchmarking de concorrência: como olhar o concorrente sem copiar",
    enfase: "sem copiar",
    resumo:
      "Onde ver os anúncios e o Instagram do concorrente, o que anotar e como transformar isso em vantagem para a sua empresa, sem virar cópia.",
    tag: "Estratégia",
    data: "2026-10-02",
    autor: "Equipe Lone Mídia",
    corpo: [
      {
        tipo: "p",
        texto:
          "Olhar o concorrente não é espionagem nem falta de criatividade. É entender o que o seu cliente está vendo antes de chegar até você. O segredo está em usar o que você encontra para se diferenciar, e não para imitar.",
      },
      { tipo: "h2", texto: "Onde olhar" },
      {
        tipo: "lista",
        itens: [
          "Biblioteca de Anúncios da Meta: é pública e mostra os anúncios ativos de qualquer página no Facebook e no Instagram.",
          "Instagram do concorrente: com que frequência ele posta, quais formatos usa e o que o público comenta.",
          "Google: como ele aparece na busca e no Google Maps, e quantas avaliações tem.",
        ],
      },
      { tipo: "h2", texto: "O que anotar" },
      {
        tipo: "lista",
        itens: [
          "A oferta: preço, condição, prazo e entrega.",
          "O argumento principal: preço, qualidade, rapidez ou atendimento.",
          "O formato que mais aparece: vídeo, foto, carrossel.",
          "Do que os clientes reclamam nos comentários e nas avaliações.",
          "O que ele não fala, porque é ali que costuma estar a sua oportunidade.",
        ],
      },
      { tipo: "h2", texto: "Como usar sem copiar" },
      {
        tipo: "p",
        texto:
          "Copiar coloca você em segundo lugar na cabeça do cliente. O caminho é o contrário: se todo mundo fala de preço, fale de prazo ou de atendimento. Se ninguém mostra o produto em uso, mostre. Se os clientes do concorrente reclamam de demora, deixe claro que com você é diferente.",
      },
      {
        tipo: "destaque",
        texto: "O melhor achado do benchmarking é aquilo que ninguém do seu ramo está dizendo.",
      },
      { tipo: "h2", texto: "Como a Lone faz" },
      {
        tipo: "p",
        texto:
          "Na Lone, o benchmarking de concorrência entra no planejamento estratégico, antes de montar campanha e pauta, e volta à mesa nas reuniões de alinhamento. Assim o anúncio e o Instagram da sua empresa nascem sabendo contra quem estão disputando atenção.",
      },
    ],
  },
];

export function minutosDeLeitura(post: Post): number {
  const texto = post.corpo
    .map((b) => (b.tipo === "lista" ? b.itens.join(" ") : b.texto))
    .join(" ");
  return Math.max(1, Math.round(texto.split(/\s+/).length / 200));
}

export function dataPorExtenso(data: string): string {
  const [a, m, d] = data.split("-").map(Number);
  const meses = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
  return `${d} de ${meses[m - 1]} de ${a}`;
}
