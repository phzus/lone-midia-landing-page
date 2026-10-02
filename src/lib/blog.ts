// Posts do blog. Rascunhos escritos em 02/10/2026 a pedido do Roberto (blog de marketing e IA para
// SEO) e aguardando a aprovação dele. Regras (ver docs/BLOG-PAUTA.md): todo número de mercado tem
// fonte em `fontes`; nada de número de cliente; nenhuma promessa de resultado; tudo o que se diz
// sobre a Lone tem que ser rotina real (ver PRODUCT.md). Dados levantados em docs/BLOG-FONTES.md.

export type Bloco =
  | { tipo: "p"; texto: string }
  | { tipo: "h2"; texto: string }
  | { tipo: "lista"; itens: readonly string[] }
  | { tipo: "destaque"; texto: string };

export type Fonte = {
  /** O que a fonte diz, em uma linha (aparece na lista de fontes do post). */
  titulo: string;
  editora: string;
  ano: string;
  url: string;
};

export type Post = {
  slug: string;
  titulo: string;
  /** Trecho do título que vai em itálico bold. */
  enfase: string;
  resumo: string;
  tag: "IA" | "Anúncios" | "Estratégia" | "Redes sociais" | "Região dos Lagos" | "Varejo";
  /** Busca que o post quer ganhar (ver docs/BLOG-PAUTA.md). */
  palavraChave?: string;
  data: string; // AAAA-MM-DD
  atualizado?: string; // AAAA-MM-DD
  autor: string;
  corpo: readonly Bloco[];
  /** Todo número de mercado citado no corpo tem a fonte aqui. */
  fontes?: readonly Fonte[];
};

// Fontes usadas em mais de um post.
export const F = {
  censo: {
    titulo: "Censo Demográfico 2022: população residente por município (tabela 4709)",
    editora: "IBGE",
    ano: "2023",
    url: "https://sidra.ibge.gov.br/tabela/4709",
  },
  cempre: {
    titulo: "Cadastro Central de Empresas 2024: unidades locais, empresas e pessoal ocupado por município (tabela 9509)",
    editora: "IBGE",
    ano: "2026",
    url: "https://sidra.ibge.gov.br/tabela/9509",
  },
  datareportal: {
    titulo: "Digital 2026: Brazil (usuários de internet e alcance de anúncios por plataforma)",
    editora: "DataReportal",
    ano: "2025",
    url: "https://datareportal.com/reports/digital-2026-brazil",
  },
  whatsapp2026: {
    titulo: "WhatsApp no Brasil 2026, pesquisa Opinion Box com 1.000 usuários",
    editora: "Opinion Box, via Coletiva",
    ano: "2026",
    url: "https://coletiva.net/coletivatech/whatsapp-no-brasil-sete-em-cada-10-ja-compraram-pelo-aplicativo/",
  },
  instagram2026: {
    titulo: "Instagram no Brasil, pesquisa com 1.102 usuários",
    editora: "Opinion Box",
    ano: "2026",
    url: "https://blog.opinionbox.com/pesquisa-instagram/",
  },
  avaliacoes: {
    titulo: "96% dos consumidores checam avaliações antes de escolher uma loja física (pesquisa Harmo e Reclame AQUI)",
    editora: "Exame",
    ano: "2026",
    url: "https://exame.com/bussola/96-dos-consumidores-checam-avaliacoes-antes-de-escolher-uma-loja-fisica/",
  },
  googleLocal: {
    titulo: "Como melhorar a classificação local da empresa no Google",
    editora: "Ajuda do Perfil da Empresa no Google",
    ano: "2026",
    url: "https://support.google.com/business/answer/7091?hl=pt-BR",
  },
  hbr: {
    titulo: "The Short Life of Online Sales Leads (Oldroyd, McElheran e Elkington), estudo com empresas dos EUA",
    editora: "Harvard Business Review",
    ano: "2011",
    url: "https://hbr.org/2011/03/the-short-life-of-online-sales-leads",
  },
  rdIA: {
    titulo: "Panoramas de Marketing e Vendas 2026: inteligência artificial",
    editora: "RD Station",
    ano: "2026",
    url: "https://www.rdstation.com/pesquisas/panorama-marketing-vendas/edicao-2026/inteligencia-artificial/",
  },
  hubspotIA: {
    titulo: "AI Trends for Marketers Report, com mais de 1.000 profissionais de marketing",
    editora: "HubSpot",
    ano: "2025",
    url: "https://blog.hubspot.com/marketing/state-of-ai-report",
  },
  spam: {
    titulo: "Políticas de spam da Pesquisa Google: abuso de conteúdo em escala",
    editora: "Google Search Central",
    ano: "2026",
    url: "https://developers.google.com/search/docs/essentials/spam-policies",
  },
  adLibrary: {
    titulo: "Biblioteca de Anúncios: ferramenta pública de transparência com os anúncios ativos da Meta",
    editora: "Meta Transparency Center",
    ano: "2026",
    url: "https://transparency.meta.com/researchtools/ad-library-tools/",
  },
  rivaliq: {
    titulo: "2026 Social Media Industry Benchmark Report (taxa de engajamento mediana no Instagram)",
    editora: "Rival IQ / Quid",
    ano: "2026",
    url: "https://www.quid.com/knowledge-hub/resource-library/blog/2026-social-media-industry-benchmark-report",
  },
  thinkGoogle: {
    titulo: "Consumidor turbinado: o papel da Busca e do YouTube na jornada de compra no Brasil",
    editora: "Think with Google",
    ano: "2026",
    url: "https://business.google.com/br/think/consumer-insights/empowered-customer-report/",
  },
  cndl: {
    titulo: "Apps e sites lideram na preferência dos consumidores, mas 82% ainda compram nas lojas físicas",
    editora: "CNDL/SPC Brasil",
    ano: "2025",
    url: "https://cndl.org.br/varejosa/apps-e-sites-lideram-na-preferencia-dos-consumidores-mas-82-ainda-compram-nas-lojas-fisicas-aponta-pesquisa-cndl-spc-brasil/",
  },
} satisfies Record<string, Fonte>;

export const POSTS: readonly Post[] = [
  {
    slug: "marketing-na-regiao-dos-lagos",
    titulo: "Marketing na Região dos Lagos: o mercado de Maricá a Macaé em números",
    enfase: "de Maricá a Macaé",
    resumo:
      "Mais de 1,2 milhão de moradores e 55 mil empresas em dez cidades. O que os dados do IBGE, do WhatsApp e do Instagram dizem sobre como vender na região.",
    tag: "Região dos Lagos",
    palavraChave: "marketing digital na Região dos Lagos",
    data: "2026-10-02",
    autor: "Equipe Lone Mídia",
    corpo: [
      {
        tipo: "p",
        texto:
          "Fazer marketing digital na Região dos Lagos não é igual a fazer marketing em São Paulo. O cliente mora perto, conhece a loja, pergunta para o vizinho e, quase sempre, chama no WhatsApp antes de aparecer. Para entender o tamanho dessa oportunidade, juntamos os números oficiais das dez cidades onde a Lone tem clientes: Maricá, Saquarema, Araruama, Iguaba Grande, São Pedro da Aldeia, Cabo Frio, Arraial do Cabo, Armação dos Búzios, Rio das Ostras e Macaé.",
      },
      { tipo: "h2", texto: "O tamanho do mercado" },
      {
        tipo: "p",
        texto:
          "Pelo Censo 2022 do IBGE, essas dez cidades somam 1.244.491 moradores. As maiores são Macaé (246.391), Cabo Frio (222.161), Maricá (197.277) e Rio das Ostras (156.491). Logo atrás vêm Araruama (129.671), São Pedro da Aldeia (104.029) e Saquarema (89.559).",
      },
      {
        tipo: "p",
        texto:
          "No Cadastro Central de Empresas de 2024, também do IBGE, as mesmas cidades têm 55.681 empresas e outras organizações em atividade (o número inclui órgãos públicos e entidades sem fins lucrativos), 58.067 unidades locais e 438.162 pessoas ocupadas.",
      },
      {
        tipo: "destaque",
        texto: "1,2 milhão de pessoas e 55 mil empresas: muita gente para alcançar, e muita gente disputando a atenção dela.",
      },
      { tipo: "h2", texto: "Onde esse cliente está: Instagram e WhatsApp" },
      {
        tipo: "p",
        texto:
          "No Brasil, o Instagram alcança 147 milhões de pessoas com anúncios, o equivalente a 79,5% de quem usa internet, segundo o relatório Digital 2026 do DataReportal. E não é só vitrine: numa pesquisa da Opinion Box com 1.102 usuários, 73% disseram que já compraram algo que descobriram no Instagram, e 83% seguem pelo menos uma marca ou empresa.",
      },
      {
        tipo: "p",
        texto:
          "O WhatsApp é onde a venda acontece. Na pesquisa WhatsApp no Brasil 2026, da Opinion Box, 77% dos usuários disseram que conversam com empresas pelo aplicativo, e 7 em cada 10 já compraram um produto ou contrataram um serviço por ele.",
      },
      { tipo: "h2", texto: "O que muda numa região como a nossa" },
      {
        tipo: "lista",
        itens: [
          "Anúncio por raio: mire na cidade e no bairro de quem pode ir até a sua loja, e não no estado inteiro. Verba espalhada demais vira alcance que não compra.",
          "Calendário com a temporada: verão, feriados prolongados e as datas fortes do seu ramo mudam o movimento das cidades turísticas. A pauta e a verba precisam acompanhar isso.",
          "Cada cidade tem seu ritmo: o comércio de Macaé, muito ligado ao petróleo e gás, não se comporta igual ao de Búzios ou de Arraial. Vale separar campanha por cidade quando o público é diferente.",
          "Resposta rápida no WhatsApp: quem chama e não é atendido logo vai para o concorrente da rua de baixo.",
        ],
      },
      { tipo: "h2", texto: "A reputação no Google pesa mais do que parece" },
      {
        tipo: "p",
        texto:
          "Numa pesquisa da Harmo com o Reclame AQUI, 96% dos consumidores disseram que leem as avaliações no Google antes de escolher uma loja física, e 93% já desistiram de ir por causa de uma avaliação negativa. Para negócio local, o Perfil da Empresa no Google é tão importante quanto o Instagram.",
      },
      {
        tipo: "p",
        texto:
          "A ajuda oficial do Google explica que a posição na busca local depende de três coisas: relevância, distância e destaque. Mais avaliações e notas boas ajudam, responder às avaliações também, e não existe como pagar para subir nesse resultado. Ou seja: perfil completo, fotos reais, horário certo e avaliações respondidas.",
      },
      { tipo: "h2", texto: "Como a Lone trabalha na região" },
      {
        tipo: "p",
        texto:
          "A Lone atende empresas dessas dez cidades com tráfego pago, conteúdo para o Instagram, organização do comercial e CRM, tudo operado pelo mesmo time. A lógica é simples: anúncio mirado em quem pode comprar, perfil que passa confiança, atendimento que responde rápido e cada venda ligada ao anúncio que trouxe o cliente.",
      },
      {
        tipo: "p",
        texto:
          "Se a sua empresa está na Região dos Lagos e quer saber onde está perdendo venda, o diagnóstico é gratuito.",
      },
    ],
    fontes: [F.censo, F.cempre, F.datareportal, F.instagram2026, F.whatsapp2026, F.avaliacoes, F.googleLocal],
  },
  {
    slug: "marketing-digital-e-furada",
    titulo: "O marketing digital é uma furada? Quando funciona e quando vira dinheiro jogado fora",
    enfase: "é uma furada?",
    resumo:
      "A pergunta aparece em quase toda busca por agência de marketing na Região dos Lagos. A resposta honesta: não é, mas vira furada quando mede a coisa errada. Os sinais e o que perguntar antes de contratar.",
    tag: "Estratégia",
    palavraChave: "marketing digital é furada",
    data: "2026-10-02",
    autor: "Equipe Lone Mídia",
    corpo: [
      {
        tipo: "p",
        texto:
          "Resposta curta: não é. O cliente está no digital. Numa pesquisa do Opinion Box, 73% dos usuários disseram que já compraram algo que descobriram no Instagram, e 77% dos usuários de WhatsApp conversam com empresas pelo aplicativo. O que vira furada é o marketing que mede a coisa errada, promete o que não controla ou não conversa com quem vende.",
      },
      { tipo: "h2", texto: "Por que tanta gente acha que é furada" },
      {
        tipo: "p",
        texto:
          "As próprias agências contam por que perdem clientes. Na pesquisa Panorama 2026 da RD Station, com 349 agências e consultorias, o principal motivo de cancelamento é o cliente não perceber valor no serviço (16%), seguido de mudança de prioridades do cliente (13%) e expectativas desalinhadas (12%). Concorrência e preço aparecem com 10% cada.",
      },
      {
        tipo: "p",
        texto:
          "Na maioria das vezes, o problema não é o canal. É o combinado: o que se esperava, como se mede e quem enxerga o resultado. Quando o dono só recebe print de alcance e seguidor, ele não tem como saber se o marketing está vendendo, e conclui que não está.",
      },
      { tipo: "h2", texto: "Os 5 sinais de que o seu marketing virou furada" },
      {
        tipo: "lista",
        itens: [
          "O relatório só traz curtida, alcance e seguidor, sem nenhuma conversa nem venda.",
          "Ninguém sabe dizer quantas vendas vieram do anúncio.",
          "O anúncio traz conversa, mas ela demora horas para ser respondida.",
          "Prometeram resultado garantido antes de qualquer diagnóstico.",
          "Anúncio, Instagram e atendimento são feitos por gente que não conversa entre si.",
        ],
      },
      { tipo: "h2", texto: "Quando o marketing digital funciona" },
      {
        tipo: "lista",
        itens: [
          "Tem meta de venda: quantas vendas, de qual produto, em quanto tempo.",
          "Mira o público certo: quem pode comprar, perto de onde você vende.",
          "Tem atendimento rápido: um estudo clássico da Harvard Business Review mostrou que o contato na primeira hora tem muito mais chance de virar conversa qualificada.",
          "Mede da conversa até a venda, num CRM, e não só até o clique.",
          "Tem constância: semanas de teste e ajuste, não um anúncio de fim de semana.",
        ],
      },
      { tipo: "destaque", texto: "Marketing digital não é furada. Furada é marketing sem meta de venda." },
      { tipo: "h2", texto: "O que perguntar antes de contratar uma agência" },
      {
        tipo: "lista",
        itens: [
          "Como vocês medem resultado: por venda ou por alcance?",
          "Quem vai cuidar da minha conta no dia a dia, e em quanto tempo responde?",
          "Com que frequência eu recebo relatório, e o que vem nele além de número?",
          "Vocês olham o meu atendimento também, ou só o anúncio?",
          "Como fica a verba de anúncio e como fica o valor de vocês?",
        ],
      },
      { tipo: "h2", texto: "Como a Lone trabalha" },
      {
        tipo: "p",
        texto:
          "Na Lone, anúncio, Instagram, atendimento e CRM são do mesmo time, e ninguém culpa o fornecedor do lado quando a venda não vem. Você acompanha num painel atualizado todo dia, recebe relatório no WhatsApp toda semana e tem reunião de alinhamento todo mês. Com o Âncora CRM, cada venda fica ligada ao anúncio que trouxe o cliente. E o primeiro passo é um diagnóstico gratuito, antes de qualquer proposta.",
      },
    ],
    fontes: [
      {
        titulo: "Panorama de Marketing e Vendas 2026, agências e consultorias: motivos de perda de clientes (349 respostas)",
        editora: "RD Station",
        ano: "2026",
        url: "https://www.rdstation.com/pesquisas/panorama-marketing-vendas/edicao-2026/agencias-consultorias/clientes/",
      },
      F.instagram2026,
      F.whatsapp2026,
      F.hbr,
    ],
  },
  {
    slug: "ideias-de-marketing-para-loja-de-material-de-construcao",
    titulo: "Ideias de marketing para loja de material de construção: anúncio, Instagram e WhatsApp",
    enfase: "loja de material de construção",
    resumo:
      "Um mercado de R$ 238,9 bilhões em que quase todo lojista já vende pelo WhatsApp. Como se destacar quando todo mundo está no digital, e o que fazer antes do cliente entrar na loja.",
    tag: "Varejo",
    palavraChave: "ideias de marketing para loja de material de construção",
    data: "2026-10-02",
    autor: "Equipe Lone Mídia",
    corpo: [
      {
        tipo: "p",
        texto:
          "Loja de tinta, piso, madeira, ferro e material de construção é boa parte da carteira da Lone. E o recado desse mercado é claro: estar no digital já não é diferencial. O que separa quem cresce de quem fica parado é como a loja usa o anúncio, o Instagram e, principalmente, o WhatsApp.",
      },
      { tipo: "h2", texto: "O retrato do setor" },
      {
        tipo: "p",
        texto:
          "Segundo o Instituto de Pesquisas Anamaco, o varejo de material de construção faturou R$ 238,9 bilhões em 2025, alta nominal de 2,4% sobre 2024. São 160.627 lojas no país, e 69,5% delas têm até quatro funcionários. Ou seja: um setor enorme, feito na maioria de lojas pequenas.",
      },
      {
        tipo: "p",
        texto:
          "O volume, porém, não cresceu. Pela Pesquisa Mensal de Comércio do IBGE, as vendas de material de construção caíram 0,2% em volume em 2025 (descontada a inflação). No primeiro semestre de 2026, o volume caiu 0,8%, enquanto a receita nominal subiu 3,1%, segundo dado do IBGE citado pela Anamaco.",
      },
      {
        tipo: "destaque",
        texto: "Num mercado que não cresce em volume, quem vende mais está tirando cliente de alguém.",
      },
      { tipo: "h2", texto: "Todo mundo está no WhatsApp. E agora?" },
      {
        tipo: "p",
        texto:
          "Numa pesquisa da Anamaco com cerca de 2 mil lojistas, perto de 97% disseram que vendem pelo WhatsApp. O Instagram está em 92% das lojas pequenas e médias. Mesmo assim, a loja física ainda responde por cerca de 67% do faturamento. O cliente pesquisa e negocia pelo celular, mas boa parte da compra ainda fecha no balcão.",
      },
      {
        tipo: "p",
        texto:
          "Se a concorrência está toda no mesmo canal, a diferença está nos detalhes: quem responde primeiro, quem manda o orçamento certo, quem tem foto do produto aplicado, quem lembra o cliente da obra que está parada.",
      },
      { tipo: "h2", texto: "Anúncio que traz quem vai comprar" },
      {
        tipo: "lista",
        itens: [
          "Mire por raio: o cliente de material de construção compra perto de casa ou da obra. Anunciar para o estado inteiro gasta verba com quem nunca vai até a loja.",
          "Anuncie o que gira: categorias com procura constante (tinta, piso, cimento, ferragem) trazem conversa todo dia; oferta de ocasião entra como reforço.",
          "Mostre o produto aplicado: piso na sala, parede pintada, deck pronto. O cliente compra o resultado, não a lata.",
          "Use o botão de conversa no WhatsApp: o objetivo do anúncio é abrir a conversa, não ganhar curtida.",
        ],
      },
      { tipo: "h2", texto: "O atendimento é onde a venda se perde" },
      {
        tipo: "p",
        texto:
          "Um estudo clássico da Harvard Business Review, feito em 2011 com empresas dos Estados Unidos, mostrou que tentar contato com o interessado em até uma hora dá quase sete vezes mais chance de ter uma conversa útil com quem decide do que tentar uma hora depois. É um dado antigo e de outro país, mas o princípio vale para qualquer balcão: lead frio não volta.",
      },
      {
        tipo: "lista",
        itens: [
          "Pergunte antes de passar preço: ambiente, metragem, prazo da obra. O orçamento sai certo e o cliente percebe atenção.",
          "Tenha um roteiro: as mesmas dúvidas aparecem todo dia (entrega, parcelamento, cor, quantidade). Resposta pronta não é resposta fria.",
          "Registre cada conversa num CRM: orçamento que não fechou hoje pode fechar quando a obra andar.",
        ],
      },
      { tipo: "h2", texto: "Instagram que passa confiança" },
      {
        tipo: "p",
        texto:
          "Antes de chamar, o cliente olha o perfil. Foto real da loja, estoque, entregas feitas, obra de cliente (com autorização) e a equipe no balcão passam mais confiança que arte genérica. E as datas fortes do ramo, do verão às festas de fim de ano, entram na pauta com antecedência.",
      },
      { tipo: "h2", texto: "Como a Lone ajuda lojas do setor" },
      {
        tipo: "p",
        texto:
          "Na Lone, anúncio, conteúdo, atendimento e CRM andam juntos: o anúncio traz quem está perto e precisa do produto, o Instagram sustenta a confiança, o comercial recebe roteiro para responder rápido e o Âncora CRM liga cada venda ao anúncio de origem. Se você tem loja do ramo e quer ver onde está perdendo venda, peça o diagnóstico gratuito.",
      },
    ],
    fontes: [
      {
        titulo: "Estudo: cenário do varejo de material de construção no Brasil (faturamento e número de lojas em 2025)",
        editora: "Instituto de Pesquisas Anamaco",
        ano: "2026",
        url: "https://anamaco.com.br/post/estudo-cenario-varejo-material-construcao-brasil/",
      },
      {
        titulo: "Pesquisa Mensal de Comércio, dezembro de 2025 (volume de vendas por atividade)",
        editora: "IBGE",
        ano: "2026",
        url: "https://ftp.ibge.gov.br/Comercio_e_Servicos/Pesquisa_Mensal_de_Comercio/Fasciculo_Indicadores_IBGE/2025/pmc_202512caderno.pdf",
      },
      {
        titulo: "Varejo de material de construção no primeiro semestre de 2026",
        editora: "Anamaco",
        ano: "2026",
        url: "https://anamaco.com.br/post/varejo-material-construcao-primeiro-semestre-2026/",
      },
      {
        titulo: "Pesquisa revela avanço das vendas digitais no varejo de material de construção (cerca de 2 mil lojistas)",
        editora: "Anamaco",
        ano: "2026",
        url: "https://anamaco.com.br/post/pesquisa-revela-avanco-das-vendas-digitais-no-varejo-de-material-de-construcao/",
      },
      F.hbr,
    ],
  },
  {
    slug: "como-a-lone-usa-ia",
    titulo: "Como a Lone usa IA no marketing dos clientes, e onde ela não entra",
    enfase: "onde ela não entra",
    resumo:
      "Seis em cada dez profissionais de marketing e vendas no Brasil já usam IA no dia a dia. Mostramos onde ela ajuda de verdade, onde a decisão continua sendo de gente e por que IA para encher blog é um tiro no pé.",
    tag: "IA",
    palavraChave: "IA no marketing para pequenas empresas",
    data: "2026-10-02",
    autor: "Equipe Lone Mídia",
    corpo: [
      {
        tipo: "p",
        texto:
          "Todo mundo fala de inteligência artificial no marketing. Pouca gente explica o que ela faz, na prática, no dia a dia de uma empresa que precisa vender. Aqui vai o nosso jeito de usar, sem mistério e sem promessa milagrosa.",
      },
      { tipo: "h2", texto: "A IA já está no marketing brasileiro" },
      {
        tipo: "p",
        texto:
          "No Panorama de Marketing e Vendas 2026 da RD Station, 6 em cada 10 respondentes disseram usar IA no dia a dia de marketing e vendas, e 74% dos times de marketing já usam. Os usos mais comuns são criação de conteúdo (51%), planejamento e ideias (44%) e análise de dados e relatórios (31%). Lá fora, o relatório de tendências da HubSpot de 2025 aponta que 66% dos profissionais de marketing usam IA no trabalho.",
      },
      {
        tipo: "p",
        texto: "Ou seja: a pergunta não é mais se usar IA, e sim onde ela realmente ajuda a vender.",
      },
      { tipo: "h2", texto: "Onde a IA entra na Lone" },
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
      { tipo: "destaque", texto: "A IA aponta o que mudou. O time decide o que fazer com isso." },
      { tipo: "h2", texto: "IA para encher blog é um tiro no pé" },
      {
        tipo: "p",
        texto:
          "Uma tentação comum é usar IA para publicar dezenas de textos por mês e \"ganhar o Google\". A política de spam do Google chama isso de abuso de conteúdo em escala: gerar muitas páginas principalmente para manipular a busca, sem ajudar quem lê, não importa se foram feitas por IA, por pessoas ou pelos dois. O resultado pode ser o site inteiro perder posição.",
      },
      {
        tipo: "p",
        texto:
          "No blog da Lone, a IA ajuda a pesquisar e organizar, mas cada texto parte de experiência real e de dados com fonte, e passa por revisão antes de ir ao ar.",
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
    fontes: [F.rdIA, F.hubspotIA, F.spam],
  },
  {
    slug: "painel-de-anuncios-4-numeros",
    titulo: "Painel de anúncios: os 4 números que importam para a sua empresa",
    enfase: "os 4 números que importam",
    resumo:
      "Conversas, investido, custo por conversa e pessoas alcançadas. Como ler cada um, comparar com o período anterior e saber quando vale se preocupar.",
    tag: "Anúncios",
    palavraChave: "métricas de anúncios no Instagram e Facebook",
    data: "2026-10-02",
    autor: "Equipe Lone Mídia",
    corpo: [
      {
        tipo: "p",
        texto:
          "Anunciar no Instagram e no Facebook dá acesso a muita gente: segundo o DataReportal, os anúncios do Instagram alcançam 147 milhões de pessoas no Brasil e os do Facebook, 109 milhões. Mas alcance não paga as contas. Na Lone, o cliente acompanha os anúncios num painel de resultados atualizado todo dia, e estes são os quatro números que a gente olha primeiro.",
      },
      { tipo: "h2", texto: "1. Conversas" },
      {
        tipo: "p",
        texto:
          "Quantas pessoas chamaram a sua empresa no WhatsApp ou no Direct a partir do anúncio. É o número mais perto da venda que o anúncio consegue entregar, e faz sentido: na pesquisa WhatsApp no Brasil 2026, da Opinion Box, 77% dos usuários disseram que conversam com empresas pelo aplicativo. Curtida e visualização são bons sinais, mas não pagam boleto.",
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
      { tipo: "destaque", texto: "Um dia ruim não é tendência. Olhe 7 ou 14 dias antes de tirar conclusão." },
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
      { tipo: "h2", texto: "Conversa sem resposta é verba jogada fora" },
      {
        tipo: "p",
        texto:
          "O painel mostra quantas conversas o anúncio gerou, mas o que acontece depois do primeiro \"oi\" depende do atendimento. Um estudo da Harvard Business Review de 2011, com empresas dos Estados Unidos, mostrou que só 37% respondiam um interessado em até uma hora, e que tentar contato nessa primeira hora dava quase sete vezes mais chance de ter uma conversa útil com quem decide. O dado é antigo e de outro país, mas o recado continua: velocidade vende.",
      },
      {
        tipo: "p",
        texto:
          "Por isso a gente liga o anúncio ao comercial. Com o Âncora CRM, cada conversa fica registrada com a campanha de origem, e cada venda fica ligada ao anúncio que trouxe o cliente. O painel deixa de ser só o começo da história.",
      },
    ],
    fontes: [F.datareportal, F.whatsapp2026, F.hbr],
  },
  {
    slug: "dashboard-de-crescimento-das-redes",
    titulo: "Dashboard de crescimento das redes: o que acompanhar no seu Instagram",
    enfase: "o que acompanhar",
    resumo:
      "Seguidor novo é bom, mas não é tudo. Os números do Instagram que mostram se o perfil está ajudando a vender, e como ler a evolução mês a mês.",
    tag: "Redes sociais",
    palavraChave: "métricas do Instagram para empresas",
    data: "2026-10-02",
    autor: "Equipe Lone Mídia",
    corpo: [
      {
        tipo: "p",
        texto:
          "O Instagram é a vitrine que o cliente visita antes de chamar no WhatsApp. Numa pesquisa da Opinion Box com 1.102 usuários, 73% disseram que já compraram algo que descobriram no Instagram, 83% seguem pelo menos uma marca ou empresa e 49% já usaram o app para tirar dúvida ou reclamar com uma empresa. Por isso, no painel de resultados da Lone, ao lado dos anúncios, existe a aba Crescimento nas redes.",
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
      { tipo: "destaque", texto: "Seguidor que não visita o perfil nem chama no WhatsApp é número, não cliente." },
      { tipo: "h2", texto: "Qual engajamento é normal?" },
      {
        tipo: "p",
        texto:
          "O relatório de 2026 da Rival IQ, que acompanha 150 marcas por setor, encontrou uma taxa de engajamento mediana de 0,30% por post no Instagram, contra 0,36% em 2025. É uma referência de marcas maiores, não de pequenas empresas, mas mostra duas coisas: engajamento baixo é a regra, e está caindo. Compare o seu perfil com ele mesmo, mês a mês, e não com o do vizinho famoso.",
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
    fontes: [F.instagram2026, F.rivaliq],
  },
  {
    slug: "planejamento-e-reuniao-de-alinhamento",
    titulo: "Planejamento e reunião de alinhamento: como a gente organiza o mês do seu marketing",
    enfase: "organiza o mês",
    resumo:
      "Antes do mês começar, durante e no fechamento: o ritmo que faz anúncio, conteúdo e comercial andarem juntos, e o que você leva para a reunião.",
    tag: "Estratégia",
    palavraChave: "planejamento de marketing mensal",
    data: "2026-10-02",
    autor: "Equipe Lone Mídia",
    corpo: [
      {
        tipo: "p",
        texto:
          "Marketing que vende não é feito no improviso. Na Lone, cada mês do cliente tem três momentos: o planejamento, o acompanhamento semanal e a reunião de alinhamento. É esse ritmo que impede o anúncio de ir para um lado e o comercial para o outro.",
      },
      { tipo: "h2", texto: "Por que planejar o digital, mesmo para loja física" },
      {
        tipo: "p",
        texto:
          "A jornada de compra começa no celular, mesmo quando termina no balcão. Segundo o Think with Google, Busca e YouTube estão presentes em 84% das jornadas de descoberta de marca, produto ou loja no Brasil. E numa pesquisa da CNDL/SPC Brasil com pessoas que compram pela internet, 92% disseram que a busca de informação antes da compra é feita principalmente online, embora 82% continuem comprando também em loja física.",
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
      { tipo: "destaque", texto: "Ninguém conhece o seu caixa melhor que você. Traga os números da loja para a reunião." },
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
    fontes: [F.thinkGoogle, F.cndl],
  },
  {
    slug: "benchmarking-de-concorrencia",
    titulo: "Benchmarking de concorrência: como olhar o concorrente sem copiar",
    enfase: "sem copiar",
    resumo:
      "Onde ver os anúncios, o Instagram e as avaliações do concorrente, o que anotar e como transformar isso em vantagem para a sua empresa, sem virar cópia.",
    tag: "Estratégia",
    palavraChave: "como analisar concorrentes no Instagram",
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
          "Biblioteca de Anúncios da Meta: é uma ferramenta pública de transparência que reúne os anúncios ativos nos produtos da Meta, como Facebook e Instagram. Dá para ver o que o concorrente está anunciando agora.",
          "Instagram do concorrente: com que frequência ele posta, quais formatos usa e o que o público comenta.",
          "Google: como ele aparece na busca e no Google Maps, quantas avaliações tem e como responde a elas.",
        ],
      },
      { tipo: "h2", texto: "As avaliações dizem mais do que o anúncio" },
      {
        tipo: "p",
        texto:
          "Numa pesquisa da Harmo com o Reclame AQUI, 96% dos consumidores disseram que leem as avaliações no Google antes de escolher uma loja física, e para 76% a resposta da empresa à avaliação influencia a decisão. Ler as avaliações do concorrente mostra exatamente onde ele falha, e é ali que a sua empresa pode brilhar.",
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
      { tipo: "destaque", texto: "O melhor achado do benchmarking é aquilo que ninguém do seu ramo está dizendo." },
      { tipo: "h2", texto: "Como a Lone faz" },
      {
        tipo: "p",
        texto:
          "Na Lone, o benchmarking de concorrência entra no planejamento estratégico, antes de montar campanha e pauta, e volta à mesa nas reuniões de alinhamento. Assim o anúncio e o Instagram da sua empresa nascem sabendo contra quem estão disputando atenção.",
      },
    ],
    fontes: [F.adLibrary, F.avaliacoes, F.googleLocal],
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

export function idDoTitulo(texto: string): string {
  return texto
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function sumario(post: Post): { id: string; texto: string }[] {
  return post.corpo.flatMap((b) => (b.tipo === "h2" ? [{ id: idDoTitulo(b.texto), texto: b.texto }] : []));
}

/** Dois posts para ler em seguida: primeiro os do mesmo tema, depois os mais recentes. */
export function relacionados(post: Post, quantos = 2): Post[] {
  const outros = POSTS.filter((p) => p.slug !== post.slug);
  return [...outros.filter((p) => p.tag === post.tag), ...outros.filter((p) => p.tag !== post.tag)].slice(0, quantos);
}
