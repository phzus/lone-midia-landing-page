import { F } from "@/lib/blog";
import type { PaginaSeo } from "./tipos";

// Páginas de serviço. Buscas que cada uma quer ganhar vieram do autocompletar do Google
// (docs/SEO-PESQUISA.md). Tudo o que se afirma sobre a Lone sai de SOLUCOES (content.ts), dos
// posts do blog e da rotina real (relatório semanal, painel diário, reunião mensal, Âncora).

const TRAFEGO: PaginaSeo = {
  caminho: "/trafego-pago",
  tipo: "servico",
  rotulo: "Tráfego pago",
  title: "Agência de tráfego pago: Meta Ads e Google Ads",
  description:
    "Gestão de tráfego pago no Meta e no Google com meta de venda, não de clique. Painel diário, relatório semanal no WhatsApp e CRM ligando a venda ao anúncio.",
  palavraChave: "agência de tráfego pago",
  kicker: "Gestão de tráfego pago",
  h1: "Agência de tráfego pago que mede venda, não clique",
  enfase: "venda, não clique",
  intro:
    "A Lone cuida dos seus anúncios no Meta (Instagram e Facebook) e no Google com um objetivo só: fazer o cliente certo chamar a sua empresa e comprar. Cada real da verba entra com meta de venda, e você acompanha o resultado num painel atualizado todo dia e num relatório que chega no seu WhatsApp toda semana.",
  pontos: [
    "Anúncio no Meta e no Google mirado em quem pode comprar",
    "Relatório de crescimento toda semana no seu WhatsApp",
    "Âncora CRM mostrando qual anúncio virou venda",
  ],
  secoes: [
    {
      id: "o-que-faz",
      titulo: "O que a Lone faz no seu tráfego pago",
      enfase: "tráfego pago",
      itens: [
        {
          titulo: "Estrutura de contas e campanhas",
          texto:
            "Conta do Meta Ads e do Google Ads organizada por objetivo: conversa no WhatsApp, pedido de orçamento, visita à loja. Campanha bagunçada mistura público e esconde o que funciona.",
        },
        {
          titulo: "Público por perfil e por raio",
          texto:
            "Para comércio local, o anúncio mira quem mora ou trabalha perto e tem perfil de compra. Anunciar para o estado inteiro gasta verba com quem nunca vai até você.",
        },
        {
          titulo: "Criativos feitos pelo time de design",
          texto:
            "Artes e vídeos produzidos pela Lone e testados lado a lado. O que traz mais conversa ganha verba; o que cansou sai do ar.",
        },
        {
          titulo: "Painel de resultados todo dia",
          texto:
            "Conversas, investimento, custo por conversa e alcance num painel atualizado diariamente, comparando com o período anterior.",
        },
        {
          titulo: "Relatório semanal no WhatsApp",
          texto:
            "Toda semana você recebe o que aconteceu, o que mudou e o que a gente vai fazer. Sem precisar abrir gerenciador de anúncio nenhum.",
        },
        {
          titulo: "Concorrência e IA",
          texto:
            "A gente acompanha os anúncios ativos dos seus concorrentes na Biblioteca de Anúncios da Meta, e a IA lê as campanhas para apontar mais cedo o que piorou.",
        },
      ],
    },
    {
      id: "meta-ou-google",
      titulo: "Meta Ads ou Google Ads?",
      enfase: "Google Ads",
      paragrafos: [
        "Os dois funcionam, mas fazem trabalhos diferentes. O Google Ads aparece para quem já está procurando: a pessoa digita \"loja de tinta perto de mim\" e a sua empresa está ali. Ele captura uma procura que já existe.",
        "O Meta Ads (Instagram e Facebook) mostra a sua oferta para quem tem o perfil certo, mas ainda não estava procurando. Ele cria a procura. No Brasil, os anúncios do Instagram podem alcançar até 147 milhões de pessoas, segundo o DataReportal (é alcance potencial, não usuário ativo).",
        "Para a maioria das empresas locais, os dois juntos rendem mais do que um sozinho. A divisão da verba sai do diagnóstico, olhando o seu ramo, o seu ticket e onde o seu cliente está.",
      ],
    },
    {
      id: "quanto-investir",
      titulo: "Quanto investir em tráfego pago",
      enfase: "Quanto investir",
      paragrafos: [
        "Não existe um valor certo para todo mundo, mas existe uma conta certa. Ela começa pela meta de vendas, e não pelo quanto sobra no caixa.",
      ],
      passos: [
        { titulo: "Quantas vendas você precisa", texto: "Meta de faturamento com anúncio ÷ ticket médio." },
        { titulo: "Quantas conversas geram essas vendas", texto: "Vendas ÷ taxa de fechamento do seu atendimento (de cada 10 conversas, quantas compram)." },
        { titulo: "Quanto custa cada conversa", texto: "Conversas × custo por conversa = verba do mês. O custo por conversa você descobre testando e acompanhando no painel." },
      ],
      link: { href: "/calculadora-de-trafego-pago", texto: "Fazer a conta na calculadora de tráfego pago" },
    },
    {
      id: "numeros",
      titulo: "Os números que a gente acompanha com você",
      enfase: "acompanha com você",
      lista: [
        "Conversas: quantas pessoas chamaram a sua empresa por causa do anúncio.",
        "Investido: quanto saiu da verba no período.",
        "Custo por conversa: investido ÷ conversas. É o número que diz se a campanha está saudável.",
        "Pessoas alcançadas: quantas pessoas diferentes viram o anúncio.",
      ],
      paragrafos: [
        "E o que nenhum gerenciador de anúncio mostra sozinho: quantas dessas conversas viraram venda. É aí que entra o Âncora CRM.",
      ],
      link: { href: "/blog/painel-de-anuncios-4-numeros", texto: "Ler: os 4 números do painel de anúncios" },
    },
  ],
  faq: [
    {
      pergunta: "O que faz uma agência de tráfego pago?",
      resposta:
        "Planeja, cria e ajusta os anúncios pagos da empresa no Meta (Instagram e Facebook) e no Google: define público, verba, criativos e objetivo, e acompanha os resultados. Na Lone, o tráfego anda junto com o Instagram, o atendimento no WhatsApp e o CRM, para medir venda e não só clique.",
    },
    {
      pergunta: "Em quanto tempo o tráfego pago dá resultado?",
      resposta:
        "O anúncio começa a entregar assim que é aprovado, então as primeiras conversas podem chegar nos primeiros dias. Já um custo por conversa estável leva algumas semanas de teste e ajuste de público e criativo. Por isso a gente acompanha por semana, e não por dia.",
    },
    {
      pergunta: "Tráfego pago funciona para loja física?",
      resposta:
        "Funciona, desde que o objetivo seja certo: abrir conversa no WhatsApp ou levar a pessoa até a loja, com público por raio de distância. Anunciar loja física para o estado inteiro é um erro comum: gasta verba com quem nunca vai até lá.",
    },
    {
      pergunta: "Preciso ter site para anunciar?",
      resposta:
        "Não necessariamente. No Meta, o anúncio pode levar direto para uma conversa no WhatsApp ou para o Instagram. Para o Google, uma página boa ajuda bastante, porque é para lá que o clique vai.",
    },
    {
      pergunta: "Quanto custa a gestão de tráfego da Lone?",
      resposta:
        "Depende de quantos canais e campanhas o seu plano precisa e da verba que faz sentido para a sua meta. A verba de anúncio e o valor da gestão são apresentados separados, no diagnóstico gratuito.",
    },
  ],
  fontes: [F.datareportal, F.adLibrary],
  clientes: ["Império dos Pisos", "Araruama Tintas", "Contele Solar Energy", "Armazém do Ferro", "Max Contabilidade", "Bodyskin"],
  depoimentos: true,
  relacionados: ["/calculadora-de-trafego-pago", "/quanto-custa-agencia-de-marketing", "/marketing-para/loja-fisica", "/social-media", "/crm-para-whatsapp", "/agencia-de-marketing"],
  servico: "Gestão de tráfego pago (Meta Ads e Google Ads)",
  atualizado: "2026-10-02",
};

const SOCIAL: PaginaSeo = {
  caminho: "/social-media",
  tipo: "servico",
  rotulo: "Social media",
  title: "Social media para empresas: Instagram que vende",
  description:
    "Social media para empresas: planejamento do mês, artes e legendas do nosso time de design, datas do seu ramo e reunião mensal. Instagram pronto pra vender.",
  palavraChave: "social media para empresas",
  kicker: "Gestão de Instagram para empresas",
  h1: "Social media que deixa o seu Instagram pronto pra vender",
  enfase: "pronto pra vender",
  intro:
    "Antes de chamar no WhatsApp, o cliente olha o seu perfil. Se ele encontra post velho, arte improvisada ou nada sobre o que você vende, a conversa nem começa. O time de social e design da Lone planeja, cria e publica o seu Instagram para ele passar confiança e trabalhar junto com o anúncio.",
  pontos: [
    "Planejamento estratégico do mês, com as datas do seu ramo",
    "Artes e legendas feitas pelo nosso time de design",
    "Reunião mensal de alinhamento com os números da loja",
  ],
  secoes: [
    {
      id: "o-que-entra",
      titulo: "O que entra no social media da Lone",
      enfase: "social media",
      itens: [
        { titulo: "Planejamento estratégico", texto: "Antes do mês começar: ofertas que vão ganhar destaque, pauta com as datas fortes do seu ramo e o que o concorrente anda fazendo." },
        { titulo: "Artes e legendas", texto: "Feitas pelo time de design da Lone, no padrão da sua marca. Toda legenda fecha com o caminho de contato." },
        { titulo: "Conferência antes de publicar", texto: "Antes de chegar até você, a arte é conferida contra o briefing (texto, preço, data, contato), com ajuda de IA. Menos erro bobo, menos retrabalho." },
        { titulo: "Dashboard de crescimento", texto: "Alcance, visitas ao perfil e crescimento das redes num painel, para a conversa ser sobre número e não sobre achismo." },
        { titulo: "Reunião mensal de alinhamento", texto: "No fechamento do mês, o que funcionou, o que vendeu na loja e o que muda no mês seguinte." },
        { titulo: "Tendências do seu ramo", texto: "A IA acompanha o que está crescendo no seu setor e isso vira sugestão de pauta." },
      ],
    },
    {
      id: "por-que",
      titulo: "Por que o Instagram pesa na venda",
      enfase: "pesa na venda",
      paragrafos: [
        "Numa pesquisa do Opinion Box com 1.102 usuários, 73% disseram que já compraram algo que descobriram no Instagram. Para quem anuncia, o perfil é a vitrine: é ali que a pessoa decide se confia o bastante para chamar.",
        "Por isso o social media da Lone não é feito separado do tráfego. A oferta que está no anúncio aparece no feed, nos destaques e na bio, e quem chega pelo anúncio encontra o que procurava.",
      ],
    },
    {
      id: "como-e-o-mes",
      titulo: "Como é um mês de trabalho",
      enfase: "um mês",
      passos: [
        { titulo: "Antes do mês", texto: "Planejamento estratégico: meta, ofertas, pauta e datas do ramo, aprovados com você." },
        { titulo: "Durante o mês", texto: "Produção e publicação das artes, acompanhamento do alcance e ajuste da pauta quando alguma coisa pede." },
        { titulo: "No fechamento", texto: "Reunião de alinhamento com os números das redes e os da loja, que só você tem." },
      ],
      link: { href: "/blog/planejamento-e-reuniao-de-alinhamento", texto: "Ler: como a gente organiza o mês do seu marketing" },
    },
  ],
  faq: [
    {
      pergunta: "O que faz um social media para empresas?",
      resposta:
        "Planeja o que a empresa vai publicar, produz as artes e legendas, publica e acompanha os resultados das redes. Na Lone, isso é feito por um time de social e design, ligado ao tráfego pago e ao atendimento.",
    },
    {
      pergunta: "Quantos posts por semana?",
      resposta:
        "Depende do plano, e a frequência é combinada no planejamento. O que importa mais do que a quantidade é a constância e a pauta certa: oferta, prova, bastidor e as datas fortes do seu ramo.",
    },
    {
      pergunta: "Social media sozinho vende?",
      resposta:
        "Ajuda muito a vender, mas raramente sozinho. O perfil dá confiança; quem traz gente nova é o anúncio e quem fecha é o atendimento. Por isso a Lone trabalha os três juntos.",
    },
    {
      pergunta: "Seguidor importa?",
      resposta:
        "Menos do que parece. A gente olha alcance, visitas ao perfil e, principalmente, quantas conversas chegam no WhatsApp. Seguidor que não compra não paga conta.",
    },
    {
      pergunta: "Quanto custa o social media da Lone?",
      resposta:
        "Depende do volume de conteúdo e se o plano inclui tráfego e comercial. O valor é apresentado no diagnóstico gratuito.",
    },
  ],
  fontes: [F.instagram2026],
  clientes: ["Bodyskin", "Araruama Tintas", "Max Contabilidade", "Veterinária Regional", "Bruno Tintas", "Contele Solar Energy"],
  relacionados: ["/trafego-pago", "/consultoria-comercial", "/blog/dashboard-de-crescimento-das-redes", "/agencia-de-marketing"],
  servico: "Gestão de redes sociais (social media)",
  atualizado: "2026-10-02",
};

const COMERCIAL: PaginaSeo = {
  caminho: "/consultoria-comercial",
  tipo: "servico",
  rotulo: "Consultoria comercial",
  title: "Consultoria comercial: venda mais pelo WhatsApp",
  description:
    "Consultoria comercial para a sua equipe responder rápido e fechar mais no WhatsApp: diagnóstico do atendimento, script de vendas e quebra de objeções.",
  palavraChave: "consultoria comercial",
  kicker: "Consultoria comercial e de vendas",
  h1: "Consultoria comercial pra sua equipe fechar mais no WhatsApp",
  enfase: "fechar mais no WhatsApp",
  intro:
    "Lead bom mal atendido vira lead perdido. Não adianta o anúncio trazer conversa se ela demora horas para ser respondida, recebe um preço solto e nunca mais é retomada. A consultoria comercial da Lone organiza o seu atendimento para responder rápido e conduzir cada conversa até o fechamento.",
  pontos: [
    "Diagnóstico do seu atendimento, conversa por conversa",
    "Script de vendas pelo WhatsApp feito para o seu ramo",
    "Marketing e comercial no mesmo time, sem empurra-empurra",
  ],
  secoes: [
    {
      id: "onde-se-perde",
      titulo: "Onde a venda se perde no WhatsApp",
      enfase: "se perde",
      paragrafos: [
        "No Brasil, 77% dos usuários de WhatsApp conversam com empresas pelo aplicativo, segundo a pesquisa Opinion Box de 2026. O cliente já está lá. O problema quase sempre está no que acontece depois que ele chama.",
        "Um estudo clássico da Harvard Business Review, com empresas dos Estados Unidos, mostrou que tentar contato com o interessado em até uma hora dá muito mais chance de conversa qualificada do que esperar. Velocidade de resposta é venda.",
      ],
      lista: [
        "Demora na primeira resposta, principalmente fora do horário.",
        "Preço jogado antes de entender o que o cliente precisa.",
        "Nenhuma pergunta sobre prazo, quantidade ou uso.",
        "Orçamento enviado e esquecido, sem retomar a conversa.",
        "Ninguém sabe quantas conversas viraram venda.",
      ],
    },
    {
      id: "o-que-faz",
      titulo: "O que a consultoria comercial faz",
      enfase: "consultoria comercial",
      itens: [
        { titulo: "Diagnóstico do atendimento", texto: "A gente olha como as conversas acontecem hoje: tempo de resposta, perguntas feitas, onde o cliente some." },
        { titulo: "Script de vendas pelo WhatsApp", texto: "Roteiro para as dúvidas que aparecem todo dia (entrega, parcelamento, prazo, quantidade). Resposta pronta não é resposta fria." },
        { titulo: "Pré-venda organizado", texto: "Quem responde, em quanto tempo, o que pergunta antes de passar preço e quando passa a conversa adiante." },
        { titulo: "Quebra de objeções", texto: "As objeções mais comuns do seu ramo, trabalhadas com o seu time: \"tá caro\", \"vou pensar\", \"vi mais barato\"." },
        { titulo: "Retomada de orçamento", texto: "Orçamento que não fechou hoje pode fechar quando a obra andar ou o caixa entrar. Com registro, ninguém esquece." },
        { titulo: "CRM para medir", texto: "Com o Âncora CRM, cada conversa fica registrada com a origem, e você vê o que virou venda." },
      ],
    },
    {
      id: "como-funciona",
      titulo: "Como funciona a consultoria comercial",
      enfase: "Como funciona",
      passos: [
        { titulo: "Diagnóstico", texto: "Leitura do atendimento atual e das conversas que não fecharam." },
        { titulo: "Roteiro", texto: "Script, perguntas de pré-venda e respostas para as objeções do seu ramo." },
        { titulo: "Implantação com o time", texto: "Roteiro e processo combinados com quem atende e ajustados no dia a dia." },
        { titulo: "Acompanhamento", texto: "Números do comercial no CRM e na reunião mensal, junto com os do marketing." },
      ],
    },
  ],
  faq: [
    {
      pergunta: "O que faz uma consultoria comercial?",
      resposta:
        "Analisa como a empresa vende hoje e organiza o processo comercial: quem atende, como responde, o que pergunta, como trata objeção e como retoma quem não fechou. O objetivo é transformar mais conversas em vendas.",
    },
    {
      pergunta: "Consultoria comercial serve para pequena empresa?",
      resposta:
        "Serve, principalmente para quem vende pelo WhatsApp e já recebe procura. Muitas vezes a empresa não precisa de mais leads, precisa atender melhor os que já chegam.",
    },
    {
      pergunta: "Qual a diferença entre consultoria comercial e agência de marketing?",
      resposta:
        "A agência traz o cliente; a consultoria comercial ajuda a fechar. Quando são times diferentes, um culpa o outro quando a venda não vem. Na Lone, marketing e comercial são do mesmo time e olham os mesmos números.",
    },
    {
      pergunta: "Preciso de um CRM?",
      resposta:
        "Para medir, sim. Sem registro, não dá para saber quantas conversas viraram venda nem retomar orçamento parado. A Lone opera com o Âncora CRM.",
    },
  ],
  fontes: [F.whatsapp2026, F.hbr],
  clientes: ["Armazém do Ferro", "Império dos Pisos", "Madeireira D'Aldeia", "ACM Distribuidora", "Reformar Casa & Construção", "Bruno Tintas"],
  relacionados: ["/crm-para-whatsapp", "/trafego-pago", "/marketing-para/lojas-de-material-de-construcao", "/agencia-de-marketing"],
  servico: "Consultoria comercial e de vendas pelo WhatsApp",
  atualizado: "2026-10-02",
};

const CRM: PaginaSeo = {
  caminho: "/crm-para-whatsapp",
  tipo: "servico",
  rotulo: "CRM para WhatsApp",
  title: "CRM para WhatsApp e Instagram: Âncora CRM",
  description:
    "CRM para WhatsApp, Instagram Direct e Messenger numa caixa só, com a origem de cada cliente: veja qual anúncio virou venda. Âncora CRM, operado pela Lone.",
  palavraChave: "CRM para WhatsApp",
  kicker: "Âncora CRM, parceiro da Lone",
  h1: "CRM para WhatsApp que mostra qual anúncio virou venda",
  enfase: "qual anúncio virou venda",
  intro:
    "O Âncora CRM junta as conversas da sua empresa num lugar só, com a origem de cada cliente. Você vê quem chamou, quem foi atendido, o que virou venda e qual anúncio trouxe essa venda. A Lone opera o Âncora junto com o seu tráfego e o seu comercial.",
  pontos: [
    "WhatsApp, Instagram Direct e Messenger numa caixa só",
    "Rastreio de vendas, do anúncio ao caixa",
    "Controle total das mensagens da sua equipe",
  ],
  secoes: [
    {
      id: "o-que-faz",
      titulo: "O que o Âncora CRM faz",
      enfase: "Âncora CRM",
      itens: [
        { titulo: "Controle das mensagens da equipe", texto: "Todas as conversas da empresa num lugar só, com quem está atendendo cada uma. Ninguém fica sem resposta porque \"achei que outro tinha visto\"." },
        { titulo: "Multicanal", texto: "WhatsApp, Instagram Direct e Messenger numa caixa só, sem pular de aplicativo." },
        { titulo: "Rastreio de vendas", texto: "Cada cliente entra com a origem: qual anúncio, qual campanha. Quando vira venda, você sabe de onde ela veio." },
        { titulo: "Dashboard do comercial", texto: "Conversas, atendimentos e vendas num painel, para o comercial ser acompanhado com número." },
        { titulo: "Funil e agenda com lembrete", texto: "Cada oportunidade numa etapa do funil, com lembrete para retomar o orçamento na hora certa." },
      ],
    },
    {
      id: "planilha",
      titulo: "Por que a planilha não dá conta",
      enfase: "não dá conta",
      paragrafos: [
        "Planilha depende de alguém lembrar de preencher. No corre do dia, ninguém lembra. O orçamento enviado na terça some na lista de conversas, e a origem do cliente se perde no primeiro \"oi\".",
        "No CRM, o registro nasce junto com a conversa. É isso que permite responder a pergunta que todo dono faz: o anúncio está trazendo venda ou só conversa?",
      ],
    },
    {
      id: "com-a-lone",
      titulo: "O Âncora com o marketing da Lone",
      enfase: "marketing da Lone",
      passos: [
        { titulo: "O anúncio traz a conversa", texto: "Campanha no Meta ou no Google leva o cliente para o WhatsApp ou para o Direct." },
        { titulo: "A conversa entra no CRM com a origem", texto: "O Âncora registra de qual anúncio veio cada cliente." },
        { titulo: "O comercial atende e conduz", texto: "Com roteiro, funil e lembrete de retomada." },
        { titulo: "A venda volta para a campanha", texto: "Você e a Lone veem qual anúncio vende, e a verba vai para ele." },
      ],
      link: { href: "https://xn--ncoracrm-hza.com", texto: "Conhecer o site do Âncora CRM" },
    },
  ],
  faq: [
    {
      pergunta: "O que é um CRM para WhatsApp?",
      resposta:
        "É um sistema que organiza as conversas de venda que acontecem no WhatsApp: quem é o cliente, quem está atendendo, em que etapa a negociação está e o que precisa ser retomado. O Âncora faz isso também para o Instagram Direct e o Messenger.",
    },
    {
      pergunta: "Qual a vantagem sobre usar só o WhatsApp Business?",
      resposta:
        "O aplicativo sozinho não mostra de qual anúncio veio cada cliente, não junta a equipe e os canais num painel e não lembra ninguém de retomar orçamento. É isso que o CRM acrescenta.",
    },
    {
      pergunta: "Dá para usar com a equipe toda?",
      resposta:
        "Dá. O Âncora foi feito para a empresa ter controle das mensagens da equipe inteira, vendo quem atende cada conversa.",
    },
    {
      pergunta: "Como o CRM ajuda no tráfego pago?",
      resposta:
        "Ele fecha a conta que o gerenciador de anúncios não fecha: quantas conversas de cada campanha viraram venda. Com isso, a verba vai para o anúncio que vende, e não para o que só gera mensagem.",
    },
  ],
  clientes: ["Armazém do Ferro", "Araruama Tintas", "Império dos Pisos", "Contele Solar Energy", "Max Contabilidade", "Madeirão"],
  relacionados: ["/consultoria-comercial", "/trafego-pago", "/marketing-para/energia-solar", "/agencia-de-marketing"],
  servico: "CRM para WhatsApp, Instagram Direct e Messenger (Âncora CRM)",
  atualizado: "2026-10-02",
};

export const SERVICOS = [TRAFEGO, SOCIAL, COMERCIAL, CRM] as const;
