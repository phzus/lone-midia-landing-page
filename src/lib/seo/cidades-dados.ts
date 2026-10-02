import type { Fonte } from "@/lib/blog";
import type { Faq, Item } from "./tipos";

// Dados das 10 cidades com cliente Lone. Números do IBGE puxados da API oficial em 02/10/2026
// (Censo 2022 tab. 4709 — crescimento sobre a população de 2010 compatibilizada, var. 5936;
// CEMPRE 2024 tab. 9509; distritos tab. 9923). Fatos locais com link. Levantamento completo,
// definições e o que ficou sem fonte em docs/SEO-CIDADES.md.
//
// PIB fica de fora de propósito: em 6 das 10 cidades ele é puxado pela extração de petróleo no
// mar atribuída ao município (Saquarema tem o maior PIB per capita do Brasil) e não mede o
// comércio local. O salário médio do CEMPRE é o pago pelas empresas da cidade, não a renda de
// quem mora nela.

export type DadosCidade = {
  slug: string;
  nome: string;
  codigoIbge: number;
  /** Só as cidades com procura no autocompletar do Google ganham página. */
  temPagina: boolean;
  /** Frase própria da cidade na meta description (o resto do texto é igual entre cidades). */
  gancho?: string;
  populacao2022: number;
  crescimentoPct: number;
  empresas2024: number;
  pessoalOcupado2024: number;
  salarioMedioSM: number;
  intro: string;
  leituraNumeros: readonly string[];
  economia: readonly string[];
  insights: Item[];
  faq: Faq[];
  clientes: readonly string[];
  /** Frase sobre clientes da cidade — só com cidade confirmada. */
  clientesTexto?: string;
  vizinhas: readonly string[];
  relacionadoExtra?: readonly string[];
  fontesLocais: Fonte[];
};

const DISTRITOS: Fonte = {
  titulo: "Censo Demográfico 2022: população residente por distrito (tabela 9923)",
  editora: "IBGE",
  ano: "2023",
  url: "https://sidra.ibge.gov.br/tabela/9923",
};
const ROYALTIES_2024: Fonte = {
  titulo: "Estudo revela proporção de royalties na receita municipal dos dez maiores recebedores de rendas petrolíferas (PMCRP, dados da ANP)",
  editora: "Economia & Negócios",
  ano: "2025",
  url: "https://economianegocios.com.br/2025/12/18/estudo-revela-proporcao-de-royalties-na-receita-municipal-dos-dez-maiores-recebedores-de-rendas-petroliferas-do-brasil/",
};
const PIB_2023: Fonte = {
  titulo: "PIB dos Municípios 2023: apresentação de divulgação",
  editora: "IBGE",
  ano: "2025",
  url: "https://agenciadenoticias.ibge.gov.br/media/com_mediaibge/arquivos/1e2c78c479a33a0071c218abef9afb8b.pdf",
};
const PIB_ATIVIDADES: Fonte = {
  titulo: "PIB dos Municípios: valor adicionado por atividade, 2021 (tabela 5938)",
  editora: "IBGE",
  ano: "2023",
  url: "https://sidra.ibge.gov.br/tabela/5938",
};

const COMUM_FAQ_TEMPORADA = (cidade: string): Faq => ({
  pergunta: `Vale a pena anunciar para turista em ${cidade}?`,
  resposta: `Para quem vende para visitante (alimentação, hospedagem, passeios, moda praia), vale, principalmente na alta temporada e nos feriados. Para o comércio do dia a dia (material de construção, farmácia, serviços), o foco é o morador, o ano inteiro. Muita empresa de ${cidade} precisa das duas campanhas, com oferta e público diferentes.`,
});

export const DADOS_CIDADES: readonly DadosCidade[] = [
  {
    slug: "cabo-frio",
    nome: "Cabo Frio",
    codigoIbge: 3300704,
    temPagina: true,
    gancho: "Do morador ao turista da temporada.",
    populacao2022: 222161,
    crescimentoPct: 19.3,
    empresas2024: 11831,
    pessoalOcupado2024: 66260,
    salarioMedioSM: 1.8,
    intro:
      "Cabo Frio é a cidade com mais empresas entre as dez que a Lone atende: 11.831 empresas e outras organizações atuantes em 2024, para 222 mil moradores, segundo o IBGE. E é uma cidade que muda de tamanho no verão. A Lone ajuda empresas de Cabo Frio a vender o ano inteiro: para quem mora aqui, para quem chega na temporada e com atendimento que dá conta da procura.",
    leituraNumeros: [
      "Quase 12 mil empresas disputando a atenção de 222 mil moradores, num mercado que no verão recebe muito mais gente. E Cabo Frio não é só o Centro: o distrito de Tamoios tem 72.021 moradores, 32% da cidade. Anunciar só para o primeiro distrito deixa um terço do público de fora.",
    ],
    economia: [
      "Criada em 1615, Cabo Frio é a cidade mais antiga entre as dez da carteira da Lone. Depois da extração de petróleo atribuída ao município, a maior atividade econômica é a de serviços, segundo o IBGE.",
      "A Rua dos Biquínis, na Gamboa, reúne mais de 100 lojas de moda praia e é apresentada pela prefeitura como o maior shopping de moda praia a céu aberto do mundo. Desde 2017, Cabo Frio tem por lei estadual o título de Capital da Moda Praia do Rio de Janeiro.",
      "No Réveillon 2025/2026, a prefeitura estimou 1,5 milhão de pessoas em três dias de festa na Praia do Forte e em Tamoios. É o retrato da cidade: uma base fixa de moradores e picos enormes de visitantes.",
    ],
    insights: [
      { titulo: "Morador e turista, campanhas separadas", texto: "Quem mora em Cabo Frio compra o ano todo; quem visita compra na temporada. Oferta, público e mensagem diferentes, cada um na sua campanha." },
      { titulo: "Tamoios também é Cabo Frio", texto: "Com 72 mil moradores, o segundo distrito, onde fica Unamar, pede anúncio e oferta próprios, com o raio certo de cada loja. A Lone tem clientes lá." },
      { titulo: "Temporada se planeja antes", texto: "Verba, criativo e estoque para dezembro a março são decididos em outubro e novembro, não na semana do Réveillon." },
      { titulo: "Muita concorrência, resposta rápida", texto: "Com quase 12 mil empresas na cidade, ganha quem responde primeiro no WhatsApp e manda o orçamento certo." },
    ],
    faq: [COMUM_FAQ_TEMPORADA("Cabo Frio")],
    clientes: ["Max Contabilidade", "Império dos Pisos", "Araruama Tintas", "Armazém do Ferro", "Contele Solar Energy", "Bodyskin"],
    // Unamar: Roberto, 02/10/2026 ("unamar cabo frio temos clientes lá").
    clientesTexto: "A Max Contabilidade, escritório contábil de Cabo Frio, é uma das empresas atendidas pela Lone, que também tem clientes em Unamar, no distrito de Tamoios.",
    vizinhas: ["sao-pedro-da-aldeia", "buzios", "araruama"],
    fontesLocais: [
      DISTRITOS,
      PIB_ATIVIDADES,
      { titulo: "Rua dos Biquínis: polo de moda praia com mais de 100 lojas", editora: "Secretaria de Turismo de Cabo Frio", ano: "2022", url: "https://turismo.cabofrio.rj.gov.br/rua-dos-biquinis-2/" },
      { titulo: "Cabo Frio é nomeada Capital da Moda Praia do Estado do Rio de Janeiro", editora: "Folha dos Lagos", ano: "2017", url: "https://www.folhadoslagos.com/economia/cabo-frio-e-nomeada-capital-da-moda-praia-do-estado-do-rio-de-janeiro/6685/" },
      { titulo: "Cabo Frio celebra a chegada de 2026 com maior Réveillon da história (público estimado pela prefeitura)", editora: "Prefeitura de Cabo Frio", ano: "2026", url: "https://noticias.cabofrio.rj.gov.br/cabo-frio-celebra-a-chegada-de-2026-com-maior-reveillon-da-historia/" },
      { titulo: "Ficha do município de Cabo Frio (criação em 1615)", editora: "INEPAC", ano: "s.d.", url: "http://www.inepac.rj.gov.br/application/assets/img/site/CaboFrio.pdf" },
    ],
  },
  {
    slug: "macae",
    nome: "Macaé",
    codigoIbge: 3302403,
    temPagina: true,
    gancho: "Para o varejo e para o setor de energia.",
    populacao2022: 246391,
    crescimentoPct: 19.2,
    empresas2024: 11337,
    pessoalOcupado2024: 160446,
    salarioMedioSM: 5.6,
    intro:
      "Macaé tem o maior salário médio entre as cidades que a Lone atende: 5,6 salários mínimos nas empresas e organizações da cidade em 2024, o dobro da média do Brasil (2,8), segundo o IBGE. É a Capital da Energia do estado, base da Bacia de Campos, e um mercado com poder de compra alto e muita empresa disputando o mesmo cliente.",
    leituraNumeros: [
      "São 160 mil pessoas trabalhando em empresas e organizações instaladas em Macaé (o IBGE conta onde a pessoa trabalha, não onde mora). O salário médio é o que as empresas daqui pagam, não a renda de quem mora na cidade, mas mostra o tamanho do dinheiro que circula em Macaé todo mês.",
    ],
    economia: [
      "Macaé foi declarada Capital do Petróleo por lei estadual em 2011 e, em 2023, passou a ser Capital da Energia. É a base operacional da Bacia de Campos, que respondeu por 20% da produção nacional de petróleo e gás em 2025, segundo análise do Ineep com dados da ANP.",
      "Em 2024, a cidade recebeu R$ 1,40 bilhão em royalties e participações especiais, 30% da receita municipal, segundo estudo com dados da ANP. Diferente de vizinhas mais dependentes do petróleo, em Macaé a maior atividade econômica é a de serviços (IBGE, 2021).",
      "Em março, o Macaé Energy, encontro do setor de energia promovido pela Firjan, reuniu cerca de 6 mil inscritos em 2026.",
    ],
    insights: [
      { titulo: "Dois mercados na mesma cidade", texto: "Venda para empresa (fornecedores e serviços para o setor de energia) e venda para morador pedem anúncio, canal e conversa diferentes." },
      { titulo: "Cliente mais exigente", texto: "Poder de compra alto vem com expectativa alta: Instagram bem cuidado, resposta rápida e orçamento sem erro." },
      { titulo: "Quem trabalha aqui e mora fora", texto: "Nem todo mundo que trabalha em Macaé mora na cidade. O anúncio pode mirar quem está em Macaé durante o dia, não só quem dorme nela." },
      { titulo: "Agenda do setor de energia", texto: "Para quem vende para empresas do setor, campanhas e conteúdo acompanham o calendário dele, como o Macaé Energy em março." },
    ],
    faq: [
      {
        pergunta: "Como anunciar para empresas em Macaé?",
        resposta:
          "Em venda para empresa, o anúncio no Google pega quem já busca o serviço, o conteúdo precisa mostrar capacidade técnica e o comercial acompanha uma negociação mais longa, com mais de um decisor. Campanha para empresa e campanha para morador não se misturam.",
      },
    ],
    clientes: ["Império dos Pisos", "Armazém do Ferro", "Contele Solar Energy", "Max Contabilidade", "ACM Distribuidora", "Engetec"],
    vizinhas: ["rio-das-ostras", "cabo-frio"],
    relacionadoExtra: ["/crm-para-whatsapp"],
    fontesLocais: [
      { titulo: "Agora é lei: Macaé é oficialmente a Capital do Petróleo (Lei estadual 6.081/2011)", editora: "Prefeitura de Macaé", ano: "2011", url: "https://macae.rj.gov.br/noticias/leitura/noticia/agora-e-lei-macae-e-oficialmente-a-capital-do-petroleo" },
      { titulo: "Lei estadual nº 10.178/2023: Macaé, Capital da Energia", editora: "Jusbrasil", ano: "2023", url: "https://www.jusbrasil.com.br/legislacao/2051284632/lei-10178-23-rio-de-janeiro-rj" },
      { titulo: "Ineep: produção de petróleo na Bacia de Campos cresce (20% da produção nacional em 2025, dados da ANP)", editora: "CNN Brasil", ano: "2026", url: "https://www.cnnbrasil.com.br/infra/ineep-producao-de-petroleo-na-bacia-de-campos-cresce-mas-ainda-e-a-terceira-menor-em-25-anos/" },
      ROYALTIES_2024,
      PIB_ATIVIDADES,
      { titulo: "Macaé Energy 2026 consolida município como capital nacional da energia", editora: "TN Petróleo", ano: "2026", url: "https://tnpetroleo.com.br/noticia/macae-energy-2026-consolida-municipio-como-capital-nacional-da-energia/" },
    ],
  },
  {
    slug: "rio-das-ostras",
    nome: "Rio das Ostras",
    codigoIbge: 3304524,
    temPagina: true,
    gancho: "Para uma cidade em pleno crescimento.",
    populacao2022: 156491,
    crescimentoPct: 48.1,
    empresas2024: 6753,
    pessoalOcupado2024: 43587,
    salarioMedioSM: 3.5,
    intro:
      "Rio das Ostras teve o segundo maior crescimento entre as cidades que a Lone atende: a população subiu 48,1% entre os Censos de 2010 e 2022 e chegou a 156 mil moradores, segundo o IBGE. Cidade que cresce é mercado em formação: tem gente nova chegando todo mês, escolhendo onde vai comprar.",
    leituraNumeros: [
      "Com 6.753 empresas e organizações e salário médio de 3,5 salários mínimos (o segundo maior da lista, atrás só de Macaé), Rio das Ostras junta poder de compra com uma população que ainda está formando os seus hábitos de compra. Quem aparece primeiro tende a virar a loja de referência.",
    ],
    economia: [
      "A Zona Especial de Negócios (ZEN), criada em 2004, tem 1 milhão de m² e abriga 69 empresas, a maioria de serviços de apoio ao setor de petróleo e gás, segundo a prefeitura. A vizinhança com Macaé pesa na economia e no perfil de quem mora na cidade.",
      "No feriado de Corpus Christi, o Rio das Ostras Jazz & Blues Festival, gratuito, é apontado pela prefeitura como o maior evento da baixa temporada.",
    ],
    insights: [
      { titulo: "Cliente novo todo mês", texto: "Quem acabou de se mudar procura de tudo: material de construção, móveis, serviços. Anúncio para quem chegou à cidade encontra gente sem fornecedor fixo." },
      { titulo: "Virar a referência no Google", texto: "Perfil da Empresa no Google completo e avaliações em dia pesam muito para quem ainda não conhece a cidade." },
      { titulo: "Baixa temporada também tem pico", texto: "O Jazz & Blues no Corpus Christi movimenta a cidade em junho. Oferta e anúncio podem acompanhar." },
      { titulo: "Vizinha de Macaé", texto: "O polo de energia de Macaé fica ao lado, e a ZEN de Rio das Ostras atende o mesmo setor. Para quem vende para empresas, os dois mercados se somam." },
    ],
    faq: [
      {
        pergunta: "Como divulgar uma loja nova em Rio das Ostras?",
        resposta:
          "Comece pelo Perfil da Empresa no Google e por um Instagram com produto, endereço e caminho para o WhatsApp. Depois, anúncio por raio para os bairros próximos da loja, com oferta de apresentação. Em cidade que cresce, quem aparece cedo larga na frente.",
      },
    ],
    clientes: ["Império dos Pisos", "Araruama Tintas", "Armazém do Ferro", "Reformar Casa & Construção", "Contele Solar Energy", "Bodyskin"],
    clientesTexto: "A Hentzy Acabamentos, de Rio das Ostras, gravou um depoimento sobre o trabalho com a Lone (está nesta página).",
    vizinhas: ["macae", "cabo-frio"],
    fontesLocais: [
      { titulo: "Zona Especial de Negócios (ZEN)", editora: "Prefeitura de Rio das Ostras", ano: "2026", url: "https://www.riodasostras.rj.gov.br/zen/" },
      { titulo: "Rio das Ostras confirma datas do Jazz & Blues Festival 2026", editora: "Prefeitura de Rio das Ostras", ano: "2025", url: "https://www.riodasostras.rj.gov.br/rio-das-ostras-confirma-datas-do-jazz-blues-festival-2026/" },
    ],
  },
  {
    slug: "marica",
    nome: "Maricá",
    codigoIbge: 3302700,
    temPagina: true,
    gancho: "Anúncio por distrito, de Itaipuaçu ao Centro.",
    populacao2022: 197277,
    crescimentoPct: 54.9,
    empresas2024: 6108,
    pessoalOcupado2024: 43759,
    salarioMedioSM: 2.5,
    intro:
      "Maricá teve o maior crescimento entre as dez cidades que a Lone atende: a população subiu 54,9% entre os Censos de 2010 e 2022, para 197 mil moradores, e o número de empresas e organizações cresceu 17,9% só de 2022 a 2024, segundo o IBGE. É uma cidade ganhando comércio, e cliente, todo ano.",
    leituraNumeros: [
      "São 6.108 empresas e organizações para quase 200 mil moradores, uma das menores proporções da região: ainda há espaço para crescer. E a cidade é espalhada. Itaipuaçu (59 mil moradores), Inoã (36 mil) e Ponta Negra (23 mil) somam mais gente que o distrito-sede.",
    ],
    economia: [
      "O PIB de Maricá foi o 4º maior do Brasil em 2023, puxado pela extração de petróleo atribuída ao município, e a cidade lidera o recebimento de royalties no país: R$ 4,24 bilhões em 2024, 63% da receita municipal. O PIB não mede o comércio local, mas os royalties movimentam a cidade.",
      "Parte desse dinheiro circula pela Mumbuca, moeda social que só vale no comércio de Maricá: em 2023 eram 80 mil contas e 13 mil estabelecimentos cadastrados, segundo a prefeitura.",
    ],
    insights: [
      { titulo: "Cada distrito, um raio", texto: "Itaipuaçu, Inoã, Ponta Negra e o Centro têm distâncias e públicos diferentes. Anúncio para a cidade inteira gasta verba com quem não vai atravessar Maricá." },
      { titulo: "Diga que aceita Mumbuca", texto: "Se a sua loja aceita a moeda social, isso entra no anúncio e no Instagram. É um motivo concreto para escolher você." },
      { titulo: "Gente nova procurando fornecedor", texto: "Com a população crescendo rápido, todo mês tem morador novo sem loja de confiança. Quem aparece primeiro vira a referência." },
      { titulo: "Perfil no Google em dia", texto: "Em cidade que cresce, muita busca é \"perto de mim\". Endereço, horário e avaliações certos fazem a diferença." },
    ],
    faq: [
      {
        pergunta: "Como anunciar em Maricá sem gastar com quem está longe?",
        resposta:
          "Separando a cidade por raio ou por bairro (Itaipuaçu, Inoã, Ponta Negra, Centro) e criando a campanha para a área que a loja realmente atende. Para delivery ou serviço que vai até o cliente, o raio pode ser maior.",
      },
    ],
    clientes: ["Império dos Pisos", "Araruama Tintas", "Armazém do Ferro", "Bruno Tintas", "Contele Solar Energy", "Max Contabilidade"],
    clientesTexto: "O Bazar Ribeiro, com lojas em Saquarema e Maricá, gravou um depoimento sobre o trabalho com a Lone (está nesta página).",
    vizinhas: ["saquarema", "araruama"],
    fontesLocais: [
      DISTRITOS,
      PIB_2023,
      ROYALTIES_2024,
      { titulo: "Maricá lidera recebimento de royalties de petróleo no país (dados da ANP)", editora: "BandNews FM", ano: "2026", url: "https://www.band.com.br/bandnews-fm/rio-de-janeiro/noticias/marica-lidera-recebimento-de-royalties-de-petroleo-no-pais-202608131806" },
      { titulo: "Moeda social de Maricá completa dez anos com 80 mil contas correntes", editora: "Agência Brasil", ano: "2023", url: "https://agenciabrasil.ebc.com.br/geral/noticia/2023-06/moeda-social-de-marica-completa-dez-anos-com-80-mil-contas-correntes" },
    ],
  },
  {
    slug: "araruama",
    nome: "Araruama",
    codigoIbge: 3300209,
    temPagina: true,
    gancho: "Do Centro aos distritos da lagoa.",
    populacao2022: 129671,
    crescimentoPct: 15.5,
    empresas2024: 5100,
    pessoalOcupado2024: 35588,
    salarioMedioSM: 1.7,
    intro:
      "Araruama é um dos maiores mercados da Região dos Lagos: 129 mil moradores no Censo 2022 e 5.100 empresas e organizações atuantes em 2024, segundo o IBGE. É também uma das cidades onde a Lone tem mais clientes, principalmente no varejo de material de construção e tintas.",
    leituraNumeros: [
      "O número de empresas subiu 13,5% de 2022 a 2024 (de 4.494 para 5.100). E Araruama é maior do que o Centro: Iguabinha, São Vicente de Paula, Morro Grande e Praia Seca somam mais de 41 mil moradores, com distâncias que mudam o raio de cada loja.",
    ],
    economia: [
      "A cidade fica às margens da Lagoa de Araruama, o maior sistema lagunar hipersalino permanente do planeta, com cerca de 220 km², segundo o Geoparque Costões e Lagunas.",
      "Diferente de várias vizinhas, onde o PIB é puxado pelo petróleo, em Araruama a maior atividade econômica é a de serviços, seguida pela administração pública (IBGE, 2021). Foi o 11º município do país que mais ganhou participação no PIB nacional de 2022 para 2023.",
      "O aniversário da cidade, em 6 de fevereiro, virou evento: em 2026 foram quatro noites de shows gratuitos na orla do Centro, segundo a prefeitura.",
    ],
    insights: [
      { titulo: "Os distritos contam", texto: "Iguabinha, São Vicente de Paula, Morro Grande e Praia Seca são públicos com distância própria. O anúncio da loja do Centro não precisa pagar para aparecer em todos." },
      { titulo: "Varejo de construção forte", texto: "Loja de tinta, piso, ferragem e material de construção disputam o mesmo cliente. Ganha quem mostra o produto aplicado e responde rápido o orçamento." },
      { titulo: "Fevereiro movimentado", texto: "Aniversário da cidade e Carnaval colados. Bom momento para oferta e para reforçar a marca." },
      { titulo: "Serviço e comércio na frente", texto: "Com a economia puxada por serviços, o cliente compra perto. Perfil no Google e WhatsApp em dia valem tanto quanto o anúncio." },
    ],
    faq: [
      {
        pergunta: "A Lone atende loja de material de construção em Araruama?",
        resposta:
          "Atende. Armazém do Ferro, Araruama Tintas e Bruno Tintas estão entre as empresas do varejo de construção de Araruama atendidas pela Lone.",
      },
    ],
    clientes: ["Armazém do Ferro", "Araruama Tintas", "Bruno Tintas", "Império dos Pisos", "Madeirão", "Reformar Casa & Construção"],
    clientesTexto: "Armazém do Ferro, Araruama Tintas e Bruno Tintas, do varejo de construção de Araruama, estão entre as empresas atendidas pela Lone.",
    vizinhas: ["sao-pedro-da-aldeia", "saquarema", "cabo-frio"],
    relacionadoExtra: ["/marketing-para/lojas-de-material-de-construcao"],
    fontesLocais: [
      DISTRITOS,
      { titulo: "Araruama: a Lagoa de Araruama, maior sistema lagunar hipersalino permanente", editora: "Geoparque Costões e Lagunas", ano: "s.d.", url: "https://www.geoparquecostoeselagunas.com/araruama/" },
      PIB_2023,
      PIB_ATIVIDADES,
      { titulo: "Record Sunset Rio comemora os 167 anos de Araruama com quatro dias de shows", editora: "Prefeitura de Araruama", ano: "2026", url: "https://www.araruama.rj.gov.br/noticia/record-sunset-rio-comemora-os-167-anos-de-araruama-com-quatro-dias-de-grandes-shows-nacionais" },
    ],
  },
  {
    slug: "sao-pedro-da-aldeia",
    nome: "São Pedro da Aldeia",
    codigoIbge: 3305208,
    temPagina: true,
    gancho: "Para o comércio de bairro.",
    populacao2022: 104029,
    crescimentoPct: 18.5,
    empresas2024: 3480,
    pessoalOcupado2024: 22083,
    salarioMedioSM: 2.1,
    intro:
      "São Pedro da Aldeia tem 104 mil moradores no Censo 2022 e uma economia diferente da das vizinhas: a maior atividade é a administração pública, seguida por serviços e comércio, segundo o IBGE, e a cidade é sede da Base Aérea Naval da Marinha. É um mercado de morador, que compra perto de casa o ano inteiro.",
    leituraNumeros: [
      "São 3.480 empresas e organizações para 104 mil moradores, uma das menores proporções da região. Menos concorrência por cliente, mas com um risco: quando não acha o que procura perto, o morador vai comprar na cidade vizinha. Aparecer para quem está em São Pedro segura essa venda aqui.",
    ],
    economia: [
      "A administração pública responde pela maior parte da economia (34,5% do valor adicionado em 2021, segundo o IBGE), seguida por serviços e comércio.",
      "A cidade é sede da Base Aérea Naval de São Pedro da Aldeia desde 1966 e se apresenta como Morada da Aviação Naval. No dia do padroeiro, 29 de junho, a procissão marítima e terrestre sai do Porto da Aldeia até o Centro, segundo a prefeitura.",
    ],
    insights: [
      { titulo: "Morador o ano inteiro", texto: "Com menos peso do turismo, a venda é constante. Campanha de base o ano todo, com reforço nas datas do seu ramo." },
      { titulo: "Segurar a venda na cidade", texto: "Anúncio por raio e Perfil da Empresa no Google bem feito mostram que tem o que o cliente procura sem precisar sair de São Pedro." },
      { titulo: "Renda estável", texto: "Com emprego público e militar com peso na economia, crediário, parcelamento e programa de fidelidade são bons argumentos." },
      { titulo: "Datas da cidade", texto: "O 29 de junho, dia do padroeiro, movimenta o Centro. Entra no calendário da pauta." },
    ],
    faq: [
      {
        pergunta: "Vale anunciar no Instagram em São Pedro da Aldeia?",
        resposta:
          "Vale, com público por raio e oferta para o morador. Numa cidade com menos empresas por habitante, quem anuncia com constância aparece mais e vira lembrança na hora da compra.",
      },
    ],
    clientes: ["Madeireira D'Aldeia", "Império dos Pisos", "Araruama Tintas", "Armazém do Ferro", "Max Contabilidade", "Contele Solar Energy"],
    vizinhas: ["cabo-frio", "araruama"],
    fontesLocais: [
      PIB_ATIVIDADES,
      { titulo: "Base Aérea Naval de São Pedro da Aldeia (Decreto nº 58.378/1966)", editora: "Acervo Arquivístico da Marinha do Brasil", ano: "s.d.", url: "https://arquivodamarinha.marinha.mil.br/index.php/base-aerea-naval-de-sao-pedro-da-aldeia" },
      { titulo: "Exposição celebra a história da Aviação Naval em São Pedro da Aldeia", editora: "Prefeitura de São Pedro da Aldeia", ano: "2022", url: "https://pmspa.rj.gov.br/exposicao-aberta-em-sao-pedro-da-aldeia-celebra-historia-da-aviacao-naval/" },
      { titulo: "São Pedro da Aldeia celebra o dia do padroeiro (29 de junho)", editora: "Prefeitura de São Pedro da Aldeia", ano: "2026", url: "https://pmspa.rj.gov.br/sao-pedro-da-aldeia-celebra-o-dia-do-padroeiro-nesta-segunda-feira-29/" },
    ],
  },
  {
    slug: "saquarema",
    nome: "Saquarema",
    codigoIbge: 3305505,
    temPagina: true,
    gancho: "Do Centro a Bacaxá, na temporada e no surfe.",
    populacao2022: 89559,
    crescimentoPct: 20.5,
    empresas2024: 5469,
    pessoalOcupado2024: 28327,
    salarioMedioSM: 2.0,
    intro:
      "Saquarema recebe a etapa brasileira do Circuito Mundial de Surfe na Praia de Itaúna, com contrato até 2028. São 89 mil moradores no Censo 2022 e 5.469 empresas e organizações em 2024: a segunda maior concentração de empresas por morador entre as dez cidades que a Lone atende, segundo o IBGE.",
    leituraNumeros: [
      "Muita empresa por morador significa disputa: o cliente tem opção e escolhe quem aparece e responde melhor. E a cidade tem dois centros. O distrito de Bacaxá, com 41.913 moradores, é mais populoso que o próprio distrito-sede (31.964).",
    ],
    economia: [
      "O PIB per capita de Saquarema foi o maior do Brasil em 2023, efeito da extração de petróleo atribuída ao município, e os royalties somaram R$ 2,01 bilhões em 2024, 66% da receita da prefeitura. O número não mede o comércio, mas mostra o dinheiro público que circula na cidade.",
      "A etapa do Mundial de Surfe, em junho, teve público recorde de 410 mil pessoas em 2025, segundo a prefeitura. E o Círio de Nazareth, celebrado desde 1630, movimenta hotéis, restaurantes e comércio entre o fim de agosto e o começo de setembro.",
    ],
    insights: [
      { titulo: "Bacaxá e Centro, dois públicos", texto: "Os dois maiores distritos têm comércio e público próprios. Anúncio e oferta podem ser separados." },
      { titulo: "Junho do surfe", texto: "A etapa do Mundial traz visitante de fora em junho, fora do verão. Para alimentação, hospedagem e varejo, é uma segunda temporada." },
      { titulo: "Setembro do Círio", texto: "Dez dias de movimento entre agosto e setembro. Entra no calendário de quem vende para visitante." },
      { titulo: "Concorrência densa", texto: "Com tanta empresa por morador, o que diferencia é constância no Instagram, prova de cliente e resposta rápida." },
    ],
    faq: [COMUM_FAQ_TEMPORADA("Saquarema")],
    clientes: ["Império dos Pisos", "Araruama Tintas", "Armazém do Ferro", "Bruno Tintas", "Max Contabilidade", "Contele Solar Energy"],
    clientesTexto: "O Bazar Ribeiro, com lojas em Saquarema e Maricá, gravou um depoimento sobre o trabalho com a Lone (está nesta página).",
    vizinhas: ["marica", "araruama"],
    fontesLocais: [
      DISTRITOS,
      { titulo: "PIB dos Municípios 2023: tabelas completas (100 maiores PIB per capita)", editora: "IBGE", ano: "2025", url: "https://ftp.ibge.gov.br/Pib_Municipios/2022_2023/xlsx/tabelas_completas_2023.xlsx" },
      ROYALTIES_2024,
      { titulo: "Saquarema garante etapa do Mundial de Surfe até 2028 (público da edição 2025, segundo a prefeitura)", editora: "Prefeitura de Saquarema", ano: "2025", url: "https://www.saquarema.rj.gov.br/saquarema-garante-etapa-do-mundial-de-surfe-ate-2028/" },
      { titulo: "Saquarema prepara 396º Círio de Nazareth", editora: "ErreJota Notícias", ano: "2026", url: "https://errejotanoticias.com.br/saquarema-prepara-396o-cirio-de-nazareth-com-dez-dias-de-fe-tradicao-e-atracoes-culturais/" },
    ],
  },
  {
    slug: "buzios",
    nome: "Búzios",
    codigoIbge: 3300233,
    temPagina: true,
    gancho: "Para morador, turista e temporada de cruzeiros.",
    populacao2022: 40006,
    crescimentoPct: 45.2,
    empresas2024: 3344,
    pessoalOcupado2024: 21674,
    salarioMedioSM: 1.7,
    intro:
      "Armação dos Búzios tem a maior concentração de empresas entre as dez cidades que a Lone atende: 3.344 empresas e organizações, cerca de 79 para cada mil habitantes, segundo o IBGE. É vitrine internacional, com temporada de cruzeiros e uma população que chega a quadruplicar no verão.",
    leituraNumeros: [
      "A população cresceu 45,2% entre 2010 e 2022. E 21.674 pessoas trabalham em empresas e organizações da cidade, mais da metade do número de moradores: um retrato do peso do turismo e dos serviços em Búzios.",
    ],
    economia: [
      "A vila de pescadores virou balneário internacional a partir dos anos 1960, frequentado sobretudo por franceses e argentinos, segundo o histórico oficial do município.",
      "A temporada de cruzeiros 2025/2026, de outubro a abril, trouxe cerca de 300 mil turistas, segundo a Secretaria de Turismo. No verão, a população chega a quadruplicar, segundo a prefeitura.",
    ],
    insights: [
      { titulo: "Vender para quem está de passagem", texto: "Anúncio para quem está na cidade agora, com oferta clara e caminho curto até o WhatsApp ou o endereço." },
      { titulo: "Português e espanhol", texto: "Com público argentino forte, anúncio e destaques do Instagram também em espanhol podem fazer diferença para quem atende turista." },
      { titulo: "Outubro a abril, temporada longa", texto: "Cruzeiros e verão emendam. Verba e equipe de atendimento se planejam para meses, não para um fim de semana." },
      { titulo: "Morador também compra", texto: "Fora da temporada, quem sustenta o caixa é o morador e quem trabalha na cidade. Campanha de base o ano todo." },
    ],
    faq: [COMUM_FAQ_TEMPORADA("Búzios")],
    clientes: ["Império dos Pisos", "Araruama Tintas", "Armazém do Ferro", "Bodyskin", "Max Contabilidade", "Contele Solar Energy"],
    vizinhas: ["cabo-frio", "sao-pedro-da-aldeia"],
    fontesLocais: [
      { titulo: "O município: história de Armação dos Búzios", editora: "Portal da Transparência de Búzios", ano: "s.d.", url: "https://transparencia.buzios.rj.gov.br/omunicipio" },
      { titulo: "Temporada de cruzeiros em Búzios 2025/2026 termina com recorde de 300 mil turistas", editora: "ABIH-RJ", ano: "2026", url: "https://abihrj.com.br/noticias/temporada-de-cruzeiros-em-buzios-2025-2026-termina-com-recorde-de-300-mil-turistas" },
      { titulo: "Búzios cria Taxa de Turismo Sustentável (população quadruplica no verão, segundo a prefeitura)", editora: "Prefeitura de Búzios", ano: "2025", url: "https://buzios.rj.gov.br/buzios-se-alinha-as-principais-cidades-turisticas-do-brasil-com-criacao-da-taxa-de-turismo-sustentavel-para-turistas-e-visitantes/" },
    ],
  },
  // Sem página própria (nenhuma sugestão de busca no autocompletar): só no hub da região.
  {
    slug: "arraial-do-cabo",
    nome: "Arraial do Cabo",
    codigoIbge: 3300258,
    temPagina: false,
    populacao2022: 30986,
    crescimentoPct: 12.7,
    empresas2024: 1484,
    pessoalOcupado2024: 10491,
    salarioMedioSM: 1.7,
    intro: "",
    leituraNumeros: [],
    economia: [],
    insights: [],
    faq: [],
    clientes: [],
    vizinhas: [],
    fontesLocais: [],
  },
  {
    slug: "iguaba-grande",
    nome: "Iguaba Grande",
    codigoIbge: 3301876,
    temPagina: false,
    populacao2022: 27920,
    crescimentoPct: 22.2,
    empresas2024: 775,
    pessoalOcupado2024: 5947,
    salarioMedioSM: 1.9,
    intro: "",
    leituraNumeros: [],
    economia: [],
    insights: [],
    faq: [],
    clientes: [],
    vizinhas: [],
    fontesLocais: [],
  },
];
