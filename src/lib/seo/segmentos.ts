import { F, type Fonte } from "@/lib/blog";
import type { PaginaSeo } from "./tipos";

// Páginas por ramo. Escolhidos pela carteira da Lone e pela procura real no autocompletar do
// Google (docs/SEO-PESQUISA.md): material de construção, energia solar e loja física/comércio
// local. Contabilidade e estética ficaram de fora por enquanto: as buscas são dominadas por
// agências especializadas e os conselhos (CFC, CFM) têm regra própria de publicidade.

const ANAMACO_2025: Fonte = {
  titulo: "Estudo: cenário do varejo de material de construção no Brasil (faturamento e número de lojas em 2025)",
  editora: "Instituto de Pesquisas Anamaco",
  ano: "2026",
  url: "https://anamaco.com.br/post/estudo-cenario-varejo-material-construcao-brasil/",
};
const PMC_2025: Fonte = {
  titulo: "Pesquisa Mensal de Comércio, dezembro de 2025 (volume de vendas por atividade)",
  editora: "IBGE",
  ano: "2026",
  url: "https://ftp.ibge.gov.br/Comercio_e_Servicos/Pesquisa_Mensal_de_Comercio/Fasciculo_Indicadores_IBGE/2025/pmc_202512caderno.pdf",
};
const ANAMACO_DIGITAL: Fonte = {
  titulo: "Pesquisa revela avanço das vendas digitais no varejo de material de construção (cerca de 2 mil lojistas)",
  editora: "Anamaco",
  ano: "2026",
  url: "https://anamaco.com.br/post/pesquisa-revela-avanco-das-vendas-digitais-no-varejo-de-material-de-construcao/",
};
const SOLAR_2026: Fonte = {
  titulo: "Setor solar supera projeções para 2026 (dados da ABSOLAR: 77,6 GW instalados, 54 GW em geração distribuída)",
  editora: "Canal Solar",
  ano: "2026",
  url: "https://canalsolar.com.br/setor-solar-supera-projecoes-apesar-desafios/",
};
const SOLAR_PROJECAO: Fonte = {
  titulo: "ABSOLAR projeta queda de 7% na potência adicionada em 2026; juros perto de 15% ao ano entre os obstáculos",
  editora: "pv magazine Brasil",
  ano: "2025",
  url: "https://www.pv-magazine-brasil.com/2025/12/10/absolar-projeta-queda-de-7-no-mercado-solar-em-2026-com-impacto-de-curtailment/",
};
const LEI_14300: Fonte = {
  titulo: "Lei nº 14.300, de 6 de janeiro de 2022: marco legal da micro e minigeração distribuída",
  editora: "Presidência da República",
  ano: "2022",
  url: "https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2022/lei/l14300.htm",
};

const CONSTRUCAO: PaginaSeo = {
  caminho: "/marketing-para/lojas-de-material-de-construcao",
  tipo: "segmento",
  rotulo: "Material de construção",
  title: "Marketing para loja de material de construção",
  description:
    "Marketing para loja de material de construção, tintas, pisos e madeireira: anúncio por raio, Instagram com produto aplicado e WhatsApp que fecha.",
  palavraChave: "marketing para loja de material de construção",
  kicker: "Material de construção, tintas, pisos e madeireira",
  h1: "Agência de marketing para loja de material de construção",
  enfase: "loja de material de construção",
  intro:
    "Material de construção é um dos ramos que a Lone mais atende: loja de tinta, de piso, madeireira, ferragem, distribuidora. A gente conhece o cliente desse balcão: compra perto de casa ou da obra, pede orçamento pelo WhatsApp e decide por quem responde primeiro e manda o orçamento certo.",
  pontos: [
    "Anúncio por raio, com os produtos que giram todo dia",
    "Instagram com o produto aplicado, não só a lata",
    "Roteiro de atendimento e retomada de orçamento",
  ],
  secoes: [
    {
      id: "setor",
      titulo: "O setor em números",
      enfase: "em números",
      numeros: [
        { valor: "R$ 238,9 bi", rotulo: "faturamento do varejo de material de construção em 2025", fonte: 0 },
        { valor: "160.627", rotulo: "lojas no país, 69,5% com até quatro funcionários", fonte: 0 },
        { valor: "−0,2%", rotulo: "volume de vendas em 2025, descontada a inflação", fonte: 1 },
        { valor: "~97%", rotulo: "dos lojistas vendem pelo WhatsApp", fonte: 2 },
      ],
      paragrafos: [
        "Um setor enorme, feito na maioria de lojas pequenas, e que não cresceu em volume. Quando o mercado não cresce, quem vende mais está tirando cliente de alguém. E como quase todo lojista já está no WhatsApp, a diferença está em quem aparece primeiro, responde mais rápido e manda o orçamento certo.",
      ],
    },
    {
      id: "o-que-funciona",
      titulo: "O que funciona no marketing de material de construção",
      enfase: "o que funciona",
      itens: [
        { titulo: "Mirar por raio", texto: "O cliente compra perto de casa ou da obra. Anunciar para o estado inteiro gasta verba com quem nunca vai até a loja." },
        { titulo: "Anunciar o que gira", texto: "Tinta, piso, cimento e ferragem têm procura todo dia e trazem conversa constante. Oferta de ocasião entra como reforço." },
        { titulo: "Mostrar o produto aplicado", texto: "Piso na sala, parede pintada, deck pronto. O cliente compra o resultado, não a lata." },
        { titulo: "Anúncio que abre conversa", texto: "O objetivo é o botão do WhatsApp, não a curtida. Conversa é orçamento." },
        { titulo: "Perguntar antes do preço", texto: "Ambiente, metragem, prazo da obra. O orçamento sai certo e o cliente percebe atenção." },
        { titulo: "Retomar o orçamento parado", texto: "Obra anda devagar. Com CRM, o orçamento que não fechou hoje é lembrado quando a obra avança." },
      ],
      link: { href: "/blog/ideias-de-marketing-para-loja-de-material-de-construcao", texto: "Ler: ideias de marketing para loja de material de construção" },
    },
    {
      id: "como-a-lone-trabalha",
      titulo: "Como a Lone trabalha com lojas do setor",
      enfase: "lojas do setor",
      passos: [
        { titulo: "Diagnóstico", texto: "Anúncios, Instagram e atendimento olhados juntos, com o que a loja vende mais e o que está parado." },
        { titulo: "Tráfego por raio", texto: "Campanhas no Meta e no Google para as categorias que giram, com o WhatsApp como destino." },
        { titulo: "Instagram de loja", texto: "Produto aplicado, oferta da semana e as datas fortes do setor na pauta." },
        { titulo: "Comercial e CRM", texto: "Roteiro de atendimento, retomada de orçamento e o Âncora mostrando o que virou venda." },
      ],
    },
  ],
  faq: [
    {
      pergunta: "Como divulgar uma loja de material de construção?",
      resposta:
        "Com anúncio por raio no Instagram, Facebook e Google para os produtos que giram, um Instagram que mostre o produto aplicado e o Perfil da Empresa no Google bem cuidado. E com atendimento rápido no WhatsApp, porque é lá que o orçamento acontece.",
    },
    {
      pergunta: "Vale a pena tráfego pago para loja de material de construção?",
      resposta:
        "Vale quando o anúncio tem objetivo de conversa e público perto da loja, e quando o atendimento dá conta de responder rápido. Anúncio bom com atendimento lento só aumenta o número de orçamentos perdidos.",
    },
    {
      pergunta: "Quais produtos anunciar?",
      resposta:
        "Os que têm procura constante e margem para pagar o anúncio: tinta, piso, revestimento, cimento, ferragem. Oferta de ocasião e queima de estoque entram como reforço, não como base.",
    },
    {
      pergunta: "A Lone atende loja de tinta e madeireira também?",
      resposta:
        "Atende. Loja de tinta, de piso e revestimento, madeireira, ferragem e distribuidora fazem parte da carteira da Lone na Região dos Lagos.",
    },
  ],
  fontes: [ANAMACO_2025, PMC_2025, ANAMACO_DIGITAL],
  clientes: ["Império dos Pisos", "Araruama Tintas", "Bruno Tintas", "Armazém do Ferro", "Reformar Casa & Construção", "Madeireira D'Aldeia", "Madeirão", "ACM Distribuidora"],
  depoimentos: true,
  relacionados: ["/trafego-pago", "/consultoria-comercial", "/marketing-para/loja-fisica", "/calculadora-de-trafego-pago", "/agencia-de-marketing"],
  servico: "Marketing para lojas de material de construção",
  atualizado: "2026-10-02",
};

const SOLAR: PaginaSeo = {
  caminho: "/marketing-para/energia-solar",
  tipo: "segmento",
  rotulo: "Energia solar",
  title: "Marketing para empresa de energia solar",
  description:
    "Marketing para empresa de energia solar: anúncio que qualifica o lead pela conta de luz, atendimento para a venda longa e CRM para não perder orçamento.",
  palavraChave: "marketing para energia solar",
  kicker: "Energia solar fotovoltaica",
  h1: "Marketing para empresa de energia solar que fecha projeto",
  enfase: "fecha projeto",
  intro:
    "Vender energia solar não é vender por impulso. O cliente pesquisa, compara, pede mais de um orçamento e só decide quando confia na empresa e entende a conta. O marketing tem que trazer o lead certo, e o comercial tem que acompanhar uma venda que pode levar semanas.",
  pontos: [
    "Anúncio que qualifica pela conta de luz",
    "Instagram que mostra obra entregue e prova",
    "CRM com retomada de orçamento na hora certa",
  ],
  secoes: [
    {
      id: "mercado",
      titulo: "Um mercado grande e mais disputado",
      enfase: "mais disputado",
      numeros: [
        { valor: "77,6 GW", rotulo: "de energia solar instalada no Brasil, segundo a ABSOLAR", fonte: 0 },
        { valor: "54 GW", rotulo: "em geração distribuída: os sistemas de casas, comércios e empresas", fonte: 0 },
        { valor: "−7%", rotulo: "projeção da ABSOLAR para a potência adicionada em 2026", fonte: 1 },
      ],
      paragrafos: [
        "O setor cresceu muito, e por isso mesmo ficou mais disputado. Com juros altos e a projeção de ritmo menor em 2026, vende mais quem chega primeiro no cliente certo, explica melhor a economia e não deixa o orçamento esfriar.",
        "Desde a Lei 14.300, de 2022, as regras de compensação da energia gerada mudaram para quem instala depois da transição. Isso entrou na conversa de venda: o cliente pergunta, e a empresa precisa responder com clareza.",
      ],
    },
    {
      id: "o-que-funciona",
      titulo: "O que funciona no marketing de energia solar",
      enfase: "o que funciona",
      itens: [
        { titulo: "Qualificar pela conta de luz", texto: "Perguntar o valor médio da conta, o tipo de imóvel e se o telhado é próprio separa curioso de comprador antes do orçamento." },
        { titulo: "Mostrar obra entregue", texto: "Sistema instalado, cliente real, conta antes e depois (com autorização). Prova pesa mais do que promessa." },
        { titulo: "Explicar a economia", texto: "Payback, financiamento e o que mudou com a lei, em linguagem de cliente. Quem explica melhor passa mais confiança." },
        { titulo: "Responder rápido", texto: "O cliente de solar pede orçamento para mais de uma empresa. Quem responde primeiro e com o orçamento certo larga na frente." },
        { titulo: "Acompanhar a venda longa", texto: "Visita técnica, proposta, financiamento: cada etapa no CRM, com lembrete para retomar." },
        { titulo: "Separar residencial de empresa", texto: "Comércio e indústria têm conta, decisão e argumento diferentes. Anúncio e roteiro também." },
      ],
    },
    {
      id: "como-a-lone-trabalha",
      titulo: "Como a Lone trabalha com empresas de energia solar",
      enfase: "energia solar",
      passos: [
        { titulo: "Diagnóstico", texto: "Origem dos leads de hoje, tempo de resposta e quantos orçamentos viram contrato." },
        { titulo: "Campanhas com qualificação", texto: "Anúncio no Meta e no Google com perguntas que filtram o lead antes do atendimento." },
        { titulo: "Conteúdo de prova", texto: "Obras entregues, depoimentos e explicação da economia no Instagram." },
        { titulo: "Funil no CRM", texto: "Cada proposta com etapa e lembrete, e o Âncora mostrando qual campanha trouxe o contrato." },
      ],
    },
  ],
  faq: [
    {
      pergunta: "Como conseguir clientes para energia solar?",
      resposta:
        "Com anúncio que já qualifica o lead (conta de luz, tipo de imóvel), Instagram com obras entregues e prova social, e um comercial que responde rápido e acompanha a proposta até o fechamento. Em venda de ticket alto, perder o timing do orçamento custa caro.",
    },
    {
      pergunta: "Anúncio de energia solar funciona no Instagram?",
      resposta:
        "Funciona para gerar procura, principalmente com prova (obra entregue, economia real) e com público por região. O Google complementa, pegando quem já está pesquisando por instalação.",
    },
    {
      pergunta: "Como qualificar um lead de energia solar?",
      resposta:
        "Pergunte o valor médio da conta de luz, se o imóvel é próprio, o tipo de telhado e se pretende financiar. Com isso, o orçamento sai mais certo e o time não gasta visita técnica com quem não vai comprar.",
    },
    {
      pergunta: "A Lone atende empresa de energia solar?",
      resposta:
        "Atende. A Contele Solar Energy é uma das empresas da carteira da Lone.",
    },
  ],
  fontes: [SOLAR_2026, SOLAR_PROJECAO, LEI_14300],
  clientes: ["Contele Solar Energy", "Armazém do Ferro", "Império dos Pisos", "Max Contabilidade", "ACM Distribuidora", "Araruama Tintas"],
  relacionados: ["/crm-para-whatsapp", "/trafego-pago", "/consultoria-comercial", "/agencia-de-marketing"],
  servico: "Marketing para empresas de energia solar",
  atualizado: "2026-10-02",
};

const LOJA_FISICA: PaginaSeo = {
  caminho: "/marketing-para/loja-fisica",
  tipo: "segmento",
  rotulo: "Loja física e comércio local",
  title: "Marketing para loja física e comércio local",
  description:
    "Como atrair clientes para loja física: anúncio por raio, Perfil da Empresa no Google, Instagram que passa confiança e atendimento rápido no WhatsApp.",
  palavraChave: "marketing para loja física",
  kicker: "Varejo e comércio local",
  h1: "Marketing para loja física: do anúncio ao balcão",
  enfase: "do anúncio ao balcão",
  intro:
    "O cliente de loja física pesquisa no celular e compra no balcão. Ele vê um anúncio ou busca no Google, olha o Instagram e as avaliações, chama no WhatsApp e só então vai até a loja. Marketing para comércio local é cuidar de cada uma dessas etapas, porque a venda pode se perder em qualquer uma.",
  pontos: [
    "Anúncio por raio para quem pode ir até a loja",
    "Perfil da Empresa no Google e avaliações em dia",
    "WhatsApp que responde rápido e convida para a loja",
  ],
  secoes: [
    {
      id: "caminho",
      titulo: "O caminho do cliente até a sua loja",
      enfase: "até a sua loja",
      numeros: [
        { valor: "82%", rotulo: "dos consumidores ainda compram em lojas físicas", fonte: 0 },
        { valor: "96%", rotulo: "checam avaliações antes de escolher uma loja física", fonte: 1 },
        { valor: "77%", rotulo: "dos usuários de WhatsApp conversam com empresas pelo app", fonte: 2 },
      ],
      passos: [
        { titulo: "Descobre", texto: "Vê o seu anúncio no Instagram ou busca no Google o que precisa, perto de onde está." },
        { titulo: "Confere", texto: "Olha o seu Instagram, as avaliações no Google, o endereço e o horário." },
        { titulo: "Chama", texto: "Manda mensagem no WhatsApp para perguntar preço, estoque ou prazo." },
        { titulo: "Vai até a loja", texto: "Se a resposta veio rápido e certa, ele aparece no balcão." },
      ],
    },
    {
      id: "o-que-fazer",
      titulo: "Como atrair clientes para loja física",
      enfase: "loja física",
      itens: [
        { titulo: "Anúncio por raio", texto: "Instagram, Facebook e Google mostrando a loja para quem mora ou trabalha perto e tem perfil de compra." },
        { titulo: "Perfil da Empresa no Google", texto: "Endereço, horário, fotos, produtos e respostas às avaliações. É o que aparece em \"perto de mim\"." },
        { titulo: "Instagram que passa confiança", texto: "Produto, preço quando faz sentido, bastidor e prova de cliente. O perfil decide se a pessoa chama." },
        { titulo: "WhatsApp que convida", texto: "Resposta rápida, pergunta certa e o convite para ver o produto na loja." },
        { titulo: "Datas e ofertas do bairro", texto: "Pauta com as datas fortes do seu ramo e da sua cidade, inclusive a alta temporada nas cidades de praia." },
        { titulo: "Medir o que virou venda", texto: "Com CRM, você sabe quantas conversas vieram do anúncio e quantas viraram compra no balcão." },
      ],
    },
  ],
  faq: [
    {
      pergunta: "Como atrair clientes para loja física?",
      resposta:
        "Apareça para quem está perto (anúncio por raio e Perfil da Empresa no Google), passe confiança quando a pessoa conferir (Instagram e avaliações) e responda rápido quando ela chamar no WhatsApp, convidando para ver na loja.",
    },
    {
      pergunta: "Como divulgar minha loja no Google?",
      resposta:
        "Comece pelo Perfil da Empresa no Google: categoria certa, endereço, horário, fotos e respostas às avaliações. Segundo o próprio Google, relevância, distância e destaque definem quem aparece nas buscas locais. Depois, anúncio no Google para quem busca o que você vende.",
    },
    {
      pergunta: "Como divulgar minha loja no Instagram?",
      resposta:
        "Com constância, produto mostrado em uso, oferta clara e caminho para o WhatsApp em todo post. E com anúncio para quem está no seu raio, porque o alcance orgânico sozinho chega a pouca gente nova.",
    },
    {
      pergunta: "Tráfego pago funciona para comércio local?",
      resposta:
        "Funciona quando o público é local e o objetivo é conversa ou visita. A conta do investimento começa pela meta de vendas e pelo ticket médio da loja.",
    },
  ],
  fontes: [F.cndl, F.avaliacoes, F.whatsapp2026, F.googleLocal],
  clientes: ["Araruama Tintas", "Bruno Tintas", "Império dos Pisos", "WT Shoping", "Veterinária Regional", "Bodyskin", "Armazém do Ferro", "Madeirão"],
  depoimentos: true,
  relacionados: ["/trafego-pago", "/marketing-para/lojas-de-material-de-construcao", "/social-media", "/calculadora-de-trafego-pago", "/agencia-de-marketing"],
  servico: "Marketing para loja física e comércio local",
  atualizado: "2026-10-02",
};

export const SEGMENTOS_SEO = [CONSTRUCAO, SOLAR, LOJA_FISICA] as const;
