# Progresso — Landing Page (Lone Mídia)

## 2026-12-16 — Lead da Meta só a partir de R$ 100 mil/mês
- Pedido do Roberto: em 7 dias de anúncio, 8 de 10 cadastros eram de até R$ 30 mil/mês. O cliente-alvo é a partir de R$ 100 mil.
- Causa: o `Lead` disparava para todo cadastro, e as campanhas otimizam por ele, então a Meta aprendia a trazer empresa pequena.
- Agora: `Lead` (e `LeadQualificado`) só para faixa a partir de R$ 100 mil; abaixo, `CadastroAbaixoICP` (trackCustom, não é conversão de campanha). Cadastro sem faixa continua disparando `Lead`.
- GA4: `generate_lead` para todos e `qualify_lead` para os qualificados (dá para importar só o qualificado no Google Ads).
- Corte do ICP do comercial e do `qualificado` desceu de R$ 150 mil para R$ 100 mil (`FATURAMENTO_QUALIFICADO` em `content.ts`).
- Todo cadastro continua chegando no Lone OS e na planilha, só muda o que a Meta conta.

## 2026-12-14 — Faixas de faturamento novas e LeadQualificado a partir de R$ 150 mil ✅ NO AR
- Pedido do Roberto: o cliente-alvo da Lone agora fatura a partir de R$ 150 mil/mês, e o formulário cortava em R$ 100 mil sem separar os R$ 150 mil.
- Faixas: até R$ 30 mil · R$ 30–50 mil · R$ 50–100 mil · R$ 100–150 mil · R$ 150–300 mil · R$ 300–600 mil · R$ 600 mil–1 milhão · acima de R$ 1 milhão.
- `faturamentoQualificado()` em `content.ts` decide o qualificado em um lugar só: `LeadQualificado` (Pixel), `qualificado` (GA4), `lead_qualificado` (ChatGPT Ads) e o ICP do comercial (`icp.ts`, notas base novas).
- O Lone OS recebe o rótulo da faixa junto (`faturamentoRotulo`), então não precisou de mudança lá.
- Não mudou: os textos públicos "acima de R$ 100 mil/mês" (Hero, LpHero, imagem de compartilhamento e descrição da página de anúncio). Ficou para o Roberto decidir.
- Build local não roda no sandbox (Google Fonts bloqueado); tipos e lint passaram. Prévia conferida em /diagnostico (8 faixas no passo 2) e promovida à produção na Vercel; www.lonemidia.com conferido com as faixas novas.

## 2026-12-09 — Lead com telefone e clique do anúncio (fbc) para a Meta
- `trackLead` passa e-mail, WhatsApp (com 55) e nome para a correspondência avançada do pixel antes do Lead.
- `MetaPixel` grava o cookie `_fbc` a partir do `fbclid` quando ele falta, e guarda o fbclid na sessão.
- Motivo: na Meta o Lead tinha e-mail, IP, navegador e fbp, mas sem telefone e sem fbc, então parte dos cadastros não era ligada ao clique do anúncio.

## 2026-10-03 — segurança: Next 16.3.8 e formulário blindado ✅ NO AR
- **Next.js 16.2.7 → 16.3.8.** A versão antiga tinha falhas conhecidas, 3 críticas: execução remota de
  código no `next/og` (que o site usa nas imagens de compartilhamento), na otimização de imagem com
  AVIF e em servidor Windows; mais SSRF, DoS e cache confusion (altas e moderadas). Consulta feita
  direto na base de vulnerabilidades do npm (o projeto usa bun.lock; `npm audit` sem lockfile não
  audita nada). `bun.lock` atualizado com `npx bun@1.3.14 install` (sem bun instalado no Mac);
  build de produção local passou.
- **/api/lead:**
  - Sem Upstash e sem Turnstile na Vercel, não havia limite nenhum de envios. Agora há limite na
    memória da função: 5 por IP e 30 no total a cada 10 min.
  - O mesmo pedido repetido não é reenviado.
  - `_ts` virou obrigatório: sem ele, o envio é descartado em silêncio.
  - A origem é checada em produção mesmo sem `NEXT_PUBLIC_SITE_URL` (www e sem www contam como o
    mesmo site).
  - `GET` em produção responde só `{ ok: true }`: antes mostrava os nomes das envs configuradas.
- Testado na prévia só com envios barrados (sem `_ts`, inválidos): 422 × 5 e 429 no 6º.
- **Ainda recomendado:** Turnstile (chaves no Cloudflare da Lone) ou Upstash, para limite de verdade
  entre instâncias.
- **Disco do Mac lotou durante a auditoria** (1,6 GB livres). Foram limpos o cache do npm (3,6 GB) e os
  arquivos temporários da sessão; ficaram 5,4 GB livres. A causa de fundo é o WhatsApp (memória do
  Roberto).

## 2026-10-03 — casos reais com gráfico (Mercadão e Djana) ❌ RETIRADOS no mesmo dia
- Números do Roberto: **Mercadão da Construção**, faturamento por mês de R$ 200 mil para R$ 500 mil em
  3 meses; **Djana**, +80% de faturamento (sem período informado; o texto diz "com a Lone"). `CASOS` em
  `content.ts`.
- Aba Anúncio: "Resultado real" do Mercadão com gráfico de barras antes → 3 meses depois (2,5x) e link
  para o depoimento do Diego. Substituiu o "Onde o seu cliente vê o anúncio".
- ~~Acima dos vídeos de depoimento: faixa com os dois casos~~ → **retirada** no mesmo dia ("não gostei
  muito, vamos retirar isso do site").
- ~~Caso do Mercadão na aba Anúncio~~ → **retirado** também ("vamos voltar ao jeito que estava"): a aba
  voltou para "Onde o seu cliente vê o anúncio". Os números ficam só aqui, para uso futuro.
- Contrato (fidelidade, aviso prévio, conta de anúncio): o Roberto não quer falar disso no site.

## 2026-10-03 — melhorias da pesquisa de mercado (lote 1) ✅ NO AR
Decisões do Roberto: prazo de resposta "menos de 4h" (ficou "em menos de 4 horas úteis", porque o
time atende seg–sex 8h–18h), **sem preço no site**, CNPJ e endereço no site.
- **Prazo** em `SITE.prazoResposta`, usado no formulário, na FAQ, na tela pós-envio, no fim dos posts e
  na chamada final. **A arte "Pronto para vender mais" ainda diz "em até 48h"**: o designer precisa refazer.
- **Tela pós-envio** com "Falar agora no WhatsApp": mensagem pronta com primeiro nome e empresa.
- **Nota do Google** (`NotaGoogle`, `SITE.google`: 4,8 · 18 avaliações, conferida em 02/10) no topo e
  nos depoimentos; a última estrela é parcial (não arredonda para 5). Atualizar quando a nota mudar.
- **Como funciona** em 4 passos (nova seção depois das soluções), só com entregáveis que existem.
- **Rodapé e política de privacidade** com LM Assessoria e Marketing Ltda, CNPJ 62.074.361/0001-30 e
  endereço (os mesmos dos contratos do lone-os). JSON-LD ganhou `legalName`, `taxID` e `address`.
- **Aviso de cookies** em faixa fina (o cartão cobria o formulário no celular).
- **Celular mais curto**: blog com 2 posts na lista; painel fictício só no desktop.
- Pendentes de dado: casos com número (Mercadão e Djana: falta a unidade e o período), selos.

## 2026-10-03 — consertos da auditoria: Meta, robots.txt e peso da página ✅ NO AR
- **API de Conversões da Meta estava bloqueada pelo próprio site.** O Pixel da Lone (1486183085339158)
  tem um gateway da API de Conversões ("openbridge" na config do Pixel: um endereço na AWS e outro no
  Google Cloud), e a CSP do `next.config.ts` não liberava os dois no `connect-src`. Resultado: só o
  envio pelo navegador chegava na Meta. Liberados os dois endereços.
- `robots.txt` sem a diretiva `Host` (não é padrão; o Lighthouse marcava o arquivo como inválido).
- Capas dos 6 vídeos em WebP (~370 → ~235 KB) e as duas artes com cópia de 960 px para o celular
  (~200 → ~45 KB cada), escolhida pelo navegador via `srcSet` em `ArteBanner.tsx`.
- Lighthouse antes (celular): desempenho 83, acessibilidade 100, boas práticas 75, SEO 92.

## 2026-10-03 — aba Anúncio: "Onde o seu cliente vê o anúncio" ✅ NO AR
- O "Resultado do mês" fictício saiu: o Roberto achou "sem sentido". Pesquisa em 13 agências (V4,
  Agência Mestre, Nagase, Case, Monks, Construmarketing, Criativando, Mix7, Upster, KlientBoost,
  Disruptive, WebFX, Directive): **nenhuma usa resultado inventado como prova**; 12 de 13 mostram caso
  real com 1-2 números; a V4, na aba de mídia, mostra só os logos das plataformas.
- No lugar: Instagram e Facebook (quem ainda não conhece a loja) → Google (quem já procura) → WhatsApp
  da loja com a origem anotada. Sem número.
- **Próximo passo combinado:** caso real em ficha, no estilo da Criativando ("Drogaria na Zona Oeste ·
  Facebook Ads · R$ 700/mês · 1.383 conversas em 6 meses"), com números do lone-os (metric_snapshots)
  de um cliente que o Roberto escolher; nome só com autorização do cliente.

## 2026-10-03 — aba Anúncio: "Resultado do mês" com gráfico no lugar da tabela de campanhas ✅ NO AR
- Pedido do Roberto: "R$ 1.000 investidos, 80 mensagens, X em vendas, com um gráfico". Três números
  (Investido R$ 1.000 · Mensagens 80, R$ 12,50 cada · Em vendas R$ 10.200, 12 vendas) e um gráfico de
  barras de vendas por semana (2, 3, 3 e 4 vendas × R$ 850). Rotulado "Exemplo" (não é cliente real);
  a conta é a mesma da calculadora (`ANUNCIO_EXEMPLO` em `content.ts`, o cartão calcula o resto).
- Antes tentei um funil em faixas que estreitavam; o Roberto achou feio. O formato que ele aprovou é o
  mesmo do cartão "Crescimento nas redes" (números em quadros + gráfico).
- No celular, "Em vendas" ocupa a linha inteira (não cabe num terço do cartão).
- Trocar por um caso real só com número do cliente e autorização dele.
## 2026-10-03 — arte dos sócios entre o formulário e "O que a Lone faz" ✅ NO AR
- Arte final do time de design (`public/socios/estudamos-com-quem-e-referencia.webp`), com a cópia da
  opção 2 sugerida ao Roberto: "Estudamos com quem é referência no Brasil para a sua empresa vender
  mais" — Lucas Bueno (placa de mestre Subido PRO) e Roberto Lino (troféu G4 Traction).
  **Muda a decisão de 30/09** ("sem foto nenhuma, nem dos sócios"): agora os sócios aparecem, nessa arte.
- As duas artes (sócios e "Pronto para vender mais") usam o mesmo molde, `ArteBanner.tsx`: imagem
  inteira e clicável até o formulário, título oculto no HTML, e no celular/tablet (abaixo de lg) a frase
  e o botão de verdade embaixo, porque as letras pequenas da arte não se leem.
- Ideal ainda: versão em pé da arte dos sócios (1080×1350) para o celular.
- O ramo/pasta de teste (`teste/arte-socios`, `~/dev/lone-midia-site-teste`) foi apagado.

## 2026-10-03 — "Clientes Lone" virou "Alguns dos nossos clientes" ✅ NO AR
- Título da seção de logos trocado a pedido do Roberto (com "clientes" em ênfase, como os outros
  títulos); saiu o "Algumas das marcas:" do fim do texto, que ficou repetido.

## 2026-10-03 — 6 depoimentos, nova ordem do fim da página e rodapé enxuto ✅ NO AR
- **Depoimentos:** +3 reels que o Roberto mandou — Diego (Mercadão da Construção), Kayo (Calábria
  Decorações, Iguaba Grande) e Lu (WT Shopping). Nomes pela fala/legenda de cada vídeo; cidade só
  quando dita. A grade de 3 virou fileira com encaixe: 4 por vez no desktop com setas, arrastar no
  celular. Mesmo com 6 vídeos a seção ficou do mesmo tamanho. Corrigido o alt "WT Shoping".
- **Ordem da home** (pedido dele): depoimentos → arte "Pronto para vender mais" → blog → perguntas
  frequentes no fim → rodapé. A arte virou `ChamadaFinal.tsx`; nas outras páginas continua em cima do
  rodapé (`<Footer chamada={false} />` só na home).
- **Rodapé enxuto** ("muito grande e muita informação"): saiu a coluna "Navegue" (repetia o menu do
  topo); logo, frase e contatos numa linha; links das cidades/serviços/ramos em texto corrido
  (continuam todos, pelo SEO); Política, Âncora e "voltar ao topo" numa linha. ~835 → 398 px no
  desktop. Página inicial 8.760 → 8.292 px mesmo com 3 vídeos a mais.

## 2026-10-03 — aba "Mídia" virou "Anúncio", com os símbolos do Meta e do Google Ads na descrição ✅ NO AR
- Pedido do Roberto: "nessa parte de mídia, na verdade tem que ser anúncio". Aba "Anúncio", resumo
  "Meta Ads e Google Ads", painel "01 / 04 · Anúncio" e link "Saiba mais sobre anúncios".
- Os símbolos coloridos do Meta e do Google Ads ficam num selo branco **na descrição** da aba, antes
  de "Meta Ads e Google Ads"; o megafone continua no ícone (primeiro coloquei os símbolos no lugar
  do ícone e o Roberto pediu na descrição). `MetaIcon` e `GoogleAdsIcon` em `BrandIcons.tsx`,
  traçados dos SVGs do Wikimedia Commons.
- Teste da arte dos sócios (formato) fica no ramo `teste/arte-socios`, na pasta
  `~/dev/lone-midia-site-teste` (prévia local na porta 3011); não entra em publicação.

## 2026-10-03 — arte do time de design na chamada final ✅ NO AR
- A faixa azul "Pronto pra sua empresa vender mais?" (fim de todas as páginas, em `Footer.tsx`)
  virou a arte que o Roberto mandou (`public/chamada/pronto-para-vender-mais.webp`, 1912×823),
  inteira e clicável até o formulário — o botão "Entre em contato com a Lone" é parte da imagem.
- Abaixo de 1024 px as letras pequenas da arte não se leem: embaixo dela entram a frase e o botão
  "Quero meu diagnóstico" de verdade. O título continua no HTML (oculto) para leitor de tela e Google.
- Se o designer tiver a arte em resolução maior (2× = ~2400 px de largura), trocar o arquivo: em tela
  retina a 1216 px ela fica levemente macia.

## 2026-10-02 (noite, 13) — Unamar no mapa ✅ NO AR
- Pedido do Roberto: "falta no mapa adicionar Unamar, Cabo Frio, temos clientes lá". Unamar ganhou
  pino próprio (nº 9, entre Búzios e Rio das Ostras), na posição do OpenStreetMap; continua contando
  "10 cidades" (Unamar é distrito de Cabo Frio) e aparece como "Unamar (Cabo Frio)" na lista do celular.
- O rótulo de Búzios estava exatamente onde o pino de Unamar caiu: virou "Búzios", à direita do pino.
- Página de Cabo Frio: o insight de Tamoios e o texto de clientes citam Unamar.

## 2026-10-02 (noite, 12) — ficha do Google: descrição nova e 2 postagens ✅ NO AR
- Duas postagens publicadas na ficha "Lone Mídia" com as artes de `public/ficha-google/`: "Entenda o
  que a Lone faz" e "Por que nos contratar" (3 anos, +70 clientes ativos, +R$ 70 milhões, G4
  Traction). Botão "Saiba mais" para o site com UTM própria de cada post, para a planilha mostrar
  quantos pedidos vieram de cada um. A cópia para as fichas dos clientes foi pulada nas duas.
- Descrição da ficha reescrita (em revisão do Google). Texto em [PERFIL-GOOGLE.md](PERFIL-GOOGLE.md).
- "+70 clientes ativos" confirmado pelo Roberto: saiu o CONFIRMAR de `content.ts` e a pergunta 4 de
  [OPEN-QUESTIONS.md](OPEN-QUESTIONS.md). Nada visual mudou no site (sem deploy).

## 2026-10-02 (noite, 11) — Search Console da conta da Lone ✅
- Propriedade **https://www.lonemidia.com/** (prefixo de URL) criada e **verificada** na conta
  lonemidiamkt@gmail.com, pelo arquivo `public/google4d08b5d8bb431f2c.html` — **não remover**.
  (O TXT `google-site-verification` que já estava no DNS da Cloudflare é de outra conta.)
- Sitemap `sitemap.xml` enviado (29 endereços; logo após o envio o painel mostrou "não foi possível
  buscar", normal em propriedade nova — o arquivo abre 200 para o Googlebot).
- Indexação solicitada da home (estava com o título antigo) e de `/agencia-de-marketing` (este
  ficou em teste quando o Chrome desconectou; conferir). Faltam pedir: cabo-frio, macae, araruama,
  /trafego-pago, /quanto-custa-agencia-de-marketing, /calculadora-de-trafego-pago,
  /marketing-para/lojas-de-material-de-construcao (limite de ~10 pedidos por dia; o sitemap já cobre).
- Atenção: há Chrome de outra pessoa (Carlos Augusto, augusto.matos2002@gmail.com) conectado à
  extensão Claude in Chrome da conta do Roberto.
- **Indexação pedida** (Chrome do Roberto, conta da Lone): home, /agencia-de-marketing, cabo-frio,
  macae, araruama, /trafego-pago, /calculadora-de-trafego-pago, /marketing-para/lojas-de-material-de-construcao.
  O guia /quanto-custa-agencia-de-marketing **já estava indexado** (com caminho de navegação válido).
- **Instagram @lonemidia:** bio trocada (143/150). Antiga, para voltar se quiser: "O crescimento da
  sua empresa começa aqui 📈 / • Já alavancamos o faturamento de + de 100 clientes / • Comece uma nova
  história hoje 👇🏻". **Nome não mudou:** conta com Meta Verified só aceita trocar o nome pelo app do
  celular → "Lone Mídia | Agência de Marketing · Região dos Lagos" (e categoria "Agência de marketing"
  no lugar de "Produto/serviço").

## 2026-10-02 (noite, 10) — post "furada?", IndexNow, kits de cadastro ✅ NO AR
- Post `/blog/marketing-digital-e-furada` (pergunta em 9 das 11 buscas locais), com os motivos de
  cancelamento da RD Station 2026; ligado ao guia de preço e ao hub da região.
- IndexNow: chave em `public/815525a8f4e2f1a56c7ac6445ce14cc2.txt`, `node scripts/indexnow.mjs`
  depois de cada publicação (202 Accepted, 29 endereços). Avisa o Bing, que alimenta ChatGPT/Copilot.
- Search Console: o domínio já tem um TXT `google-site-verification` no DNS (Cloudflare) — alguém já
  verificou antes. Falta o Roberto entrar com a conta Google no navegador do app para conferir quem é
  dono, enviar o sitemap e pedir indexação. Mesmo para o Instagram (nome e bio propostos na conversa).
- Kits para o Roberto: [PERFIL-GOOGLE.md](PERFIL-GOOGLE.md) e [CADASTROS.md](CADASTROS.md) (criar
  conta nos diretórios é dele).

## 2026-10-02 (noite, 9) — site novo em produção + SEO por cidade, serviço e ramo ✅ NO AR
O Roberto deu o OK ("pode publicar") e pediu SEO "muito bem construído", da região e do Brasil.
- **Produção:** o site novo entrou no ar em www.lonemidia.com. O antigo tinha 3 botões de WhatsApp
  para `wa.me/5500000000000` e canonical em `lonemidia.com.br`; os dois corrigidos.
- **Pesquisa** ([SEO-PESQUISA.md](SEO-PESQUISA.md)): autocompletar do Google (ninguém busca
  "assessoria"; busca é "agência de marketing" + cidade), concorrência real por cidade (o topo é da
  ficha do Google; a Lone não aparece em nenhuma das 11 buscas), dados das 10 cidades com fonte
  ([SEO-CIDADES.md](SEO-CIDADES.md)).
- **18 páginas novas** (`src/lib/seo/` + `components/seo/PaginaSeoView.tsx`): hub da região com
  mapa e tabela, 8 cidades, 4 serviços, 3 ramos, calculadora de tráfego pago e guia de preço. Cada
  uma com formulário, FAQ, fontes, JSON-LD (Service, BreadcrumbList, FAQPage), imagem de
  compartilhamento (`/og/p/...`) e links no rodapé. Home com título "agência de marketing e vendas",
  dados estruturados com catálogo de serviços, abas de soluções levando às páginas. `llms.txt`.
- Post de construção renomeado para "Ideias de marketing…" (redireciona do endereço antigo).
- Auditoria: 19 páginas 200, um H1 cada, canonical próprio, descrições ≤160, nenhum link interno
  quebrado, nenhum erro de console, sem rolagem lateral; calculadora testada com número brasileiro.
- **Depende do Roberto:** ficha do Google ([PERFIL-GOOGLE.md](PERFIL-GOOGLE.md)), Search Console,
  preço "a partir de", clientes por cidade, diretórios, bio do Instagram.

## 2026-10-02 (noite, 8) — segmentos da carteira da Lone no formulário ✅ (não publicado)
- O Roberto notou que faltava construção. A lista era a genérica do site antigo (e-commerce,
  infoproduto, financeiro). Agora segue a carteira: Material de construção, Tintas e pisos,
  Madeireira, Distribuidora e atacado, Outras lojas e varejo, Farmácia e manipulação, Saúde e
  estética, Contabilidade e serviços, Energia solar e elétrica, Pet shop e veterinária, Indústria,
  Imobiliário, Educação, E-commerce, Outro. O texto vai como está para a planilha e o WhatsApp.
- Em notebook (1024–1279 px) a coluna do formulário é estreita e os campos em par cortavam o texto
  escolhido: entre `lg` e `xl` os pares empilham. "Abaixo de R$ 100 mil/mês" virou "Abaixo de
  R$ 100 mil" (cortava a partir de 1280 px). Medido de 360 a 1440 px: nenhum texto cortado.
- Destino do pedido (sem mudança): mensagem no WhatsApp da Lone e linha na planilha Google, em
  paralelo (ver INTEGRACOES.md). Os valores na Vercel estão marcados como sensíveis; não dá para
  ler e confirmar o número de destino pela CLI.

## 2026-10-02 (noite, 7) — formulário mais leve, botão do topo, Google Analytics pronto ✅ (não publicado)
Depois do diagnóstico do site, o Roberto mandou seguir com o que não dependia dele.
- **Formulário:** desafio virou opcional (era obrigatório com mínimo de 10 letras); e-mail deixou
  de pedir "corporativo" ("Qual o seu melhor e-mail?"); dicas encurtadas para caber no campo em
  360 px e no computador (a da empresa já cortava). Na mensagem do WhatsApp do time, desafio vazio
  aparece como "(não preencheu)".
- **Botão do topo e da chamada final:** "Contrate a Lone" → "Quero meu diagnóstico" (no celular,
  "Diagnóstico grátis"; cabe de 360 px para cima, abaixo de 357 px o botão some e o menu leva ao
  formulário). Medido sem rolagem lateral de 320 a 1280 px.
- **Google Analytics 4:** `components/GoogleAnalytics.tsx`, liga só com `NEXT_PUBLIC_GA_ID` e só
  depois do "Aceitar" (como a política promete). Evento `generate_lead` no sucesso do formulário.
  Regras de segurança (CSP) liberam o Google; política de privacidade cita o GA. Testado com ID
  falso e rede interceptada: nada antes do aceite; depois, script carrega sem bloqueio e o
  evento chega.
- **Search Console:** metadado de verificação lido de `GOOGLE_SITE_VERIFICATION` (opcional; o
  melhor é verificar pelo DNS).
- Pendências do diagnóstico que dependem do Roberto em [OPEN-QUESTIONS.md](OPEN-QUESTIONS.md).

## 2026-10-02 (noite, 6) — fundo com qualidade de tela retina; WhatsApp fora do topo ✅ (não publicado)
- O fundo desfocado da leva anterior parecia imagem de baixa resolução e tinha manchas no
  degradê. Refeito por `scripts/fundo-marca.py` a partir da arte original (agora guardada em
  `assets/arte/`): limpa os blocos do JPEG, deixa o traço do arco azul-claro e nítido, amplia
  para 2880 px e salva em AVIF (29 KB; 9 KB no celular) com WebP de reserva. O escurecimento
  continua no CSS (0,36) — é o que faz as manchas da compressão sumirem.
- Botão de WhatsApp tirado do cabeçalho (ícone no computador e botão no menu do celular): todo
  pedido passa pelo formulário, que qualifica por faturamento. O número segue no rodapé.

## 2026-10-02 (noite, 5) — fundo da marca no site todo, mais escuro ✅ (não publicado)
Pedido do Roberto: o topo estava "sujo" (linha do arco passando atrás do texto) e o fundo
precisava estar nas outras telas também.
- Fundo virou uma camada única fixa na tela (`FundoMarca`, no layout), atrás de todas as
  seções e do blog; seções de fundo night ficaram transparentes e as `coal` viraram `coal/75`.
- Mais escuro: opacidade 0,36 e as linhas finas dos arcos desfocadas na própria imagem (agora
  são brilho, não traço). WebP caiu para 27 KB / 9 KB.
- Véu extra onde se lê muito (post do blog, política, rodapé). Classe `.luz` removida (sem uso).
- Conferido em 1440×900 e 390×844 (topo, soluções, painel, clientes, mapa, depoimentos, blog,
  dúvidas, rodapé, índice e post do blog).

## 2026-10-02 (noite, 4) — fundo da marca no topo ✅ (não publicado)
- Arte de fundo enviada pelo Roberto entrou só no topo (atrás do título e do formulário), em WebP
  (41 KB desktop / 10 KB celular), com camada escura para leitura. Recomendado não usar no site
  todo: compete com o texto nas seções de leitura e não acompanha página longa.
- Botão do formulário encurtado no celular ("Quero meu diagnóstico") para não quebrar linha.

## 2026-10-02 (noite, 3) — blog com dados de mercado e acabamento de SEO ✅ (não publicado)
Pedido do Roberto: blog só para SEO, "bem construído", com informação de mercado; **não colocar no ar**.
- **Pesquisa de mercado** feita por um agente separado, com cada número conferido na página da fonte:
  WhatsApp e Instagram (Opinion Box 2026, DataReportal 2026), avaliações (Harmo/Reclame AQUI),
  busca local (ajuda do Google), velocidade de resposta (HBR 2011, EUA), IA (RD Station 2026,
  HubSpot 2025), material de construção (Anamaco, IBGE PMC). Região: Censo 2022 e CEMPRE 2024
  pela API do IBGE (1.244.491 moradores; 55.681 empresas e organizações nas 10 cidades).
  Tudo em [BLOG-FONTES.md](BLOG-FONTES.md); o que não deu para verificar ficou de fora.
- **7 posts** (5 reescritos com dados + 2 novos: "Marketing na Região dos Lagos" e "Marketing para
  loja de material de construção"), cada um com palavra-chave e lista de fontes com link.
- **Acabamento:** caminho de navegação, índice "Neste post", JSON-LD BlogPosting (com
  `citation`, `dateModified`) + BreadcrumbList, autor, "Leia também", imagem de compartilhamento
  por post em `/og/blog/[slug]` (fora do segmento do post — como `opengraph-image.tsx` o dev do
  Turbopack quebrava a página com "require is not defined"), feed RSS em `/blog/rss.xml`.
- Pauta de 15 temas por palavra-chave local/nicho em [BLOG-PAUTA.md](BLOG-PAUTA.md). Volume de
  busca não medido — validar no Search Console depois de publicar.

## 2026-10-02 (noite, 2) — blog no molde da V4, abas Conteúdo e CRM, seção de dados menor ✅
- **Blog na home** como o "Blog posts/notícias" da V4: post em destaque à esquerda (capa, selo,
  título, data, "Ler matéria") e lista de 4 com miniatura à direita. Sem foto: capas desenhadas
  em código (`components/blog/CapaPost.tsx`, degradê marinho → royal, grade e ícone do tema),
  também no índice `/blog` e no topo de cada post. Dois posts novos (crescimento das redes;
  planejamento e reunião de alinhamento) — 5 rascunhos aguardando aprovação.
- **Aba Conteúdo:** entrou "Dashboard de crescimento das redes" e o exemplo virou o painel
  "Crescimento nas redes" (novos seguidores, alcance, visitas ao perfil, curva do mês).
- **Aba CRM (Âncora):** "controle total do seu atendimento" — controle das mensagens,
  multicanal, rastreio de vendas, dashboard do comercial, funil e agenda; exemplo virou uma caixa
  de entrada do Âncora (canal, etapa e origem de cada conversa + números do mês).
- **"Dados e IA"** ficou compacta: as 6 frentes em linha curta ao lado do painel de exemplo.
- Armadilha: `CapaPost` forçava `relative` e anulava o `absolute` do destaque (altura 0).

## 2026-10-02 (noite) — reels no lugar dos vídeos, seção de painel e IA, blog ✅
- **Depoimentos:** os 5 vídeos antigos saíram; entraram os 3 reels que o Roberto escolheu
  (Bazar Ribeiro, Hentzy Acabamentos, Djana), baixados do Instagram com autorização dele
  (endereço do MP4 pego na página `/embed/captioned/` do reel, 720×1280) e servidos pelo próprio
  site. Capas extraídas com AVFoundation. Grade de 3 cards verticais (9:16); no celular, fileira
  com rolagem lateral. Swiper removido.
- **Nova seção "Dados e IA a favor da venda"** (`PainelIA.tsx`): exemplo do painel de resultados
  (dados fictícios, rotulado) + painel, IA, relatórios, reunião de alinhamento, planejamento e
  benchmarking. A aba Mídia ganhou painel, relatório, benchmarking e IA na lista.
- **Blog** em `/blog` e `/blog/[slug]` com 3 posts (IA na Lone, painel de anúncios, benchmarking),
  rascunhos aguardando aprovação do Roberto; JSON-LD BlogPosting, sitemap, chamada para o
  formulário no fim de cada post; destaque com os 3 posts na home. Menu ganhou "Blog" e passou a
  usar caminhos absolutos (`/#…`) para funcionar fora da home. Pixel e banner de cookies foram
  para o layout (valem no blog também).

## 2026-10-02 (tarde) — parede de clientes e mapa com 10 cidades ✅
- **Logos:** entraram ACM Distribuidora, Max Contabilidade, Reformar, Arte em Manipulação e
  Engetec; saíram (por enquanto) Clara Mamede, Estação Fitness, Ponto Auto, Drogaria Solar, Auto
  Repare, Dinho Cell, Inovar e Vila Agropet (originais em `logos-guardados/`). Parede com 18 =
  6×3 no desktop e 3×6 no celular. Mercadão da Construção aguarda o arquivo.
- `scripts/logos-brancos.py` ganhou método por arquivo: `fundo-branco` (ACM, Arte), `solido`
  (Max), `vaza-cor` (Engetec: raio vazado no círculo branco); Reformar recortado só no logo de
  cima, parando na pílula "Casa & Construção" (a régua de linhas pegava o selo da Coral junto).
- **Mapa:** Maricá, Rio das Ostras e Macaé entram como cidades com cliente; malha regerada
  (norte cortado logo acima da sede de Macaé, senão o interior do município achatava o litoral);
  rótulos reposicionados; pinos 0,85× no desktop e 1,3× no celular; "10 cidades com cliente"
  volta aos números. Setores e textos ajustados aos clientes que ficaram.
- Os prints que o Roberto mandou eram da prévia antiga (`hgiarc6bh`); a `io4mwdyux` já era a v3.1.

## 2026-10-02 — v3.1: fonte da LP da V4 e formulário no topo ✅
Pedido do Roberto (prints da prévia + LP da V4 "Faça de 2026 o ano mais lucrativo"): trocar a
fonte, melhorar "Tudo que sua empresa precisa…" e o formulário. [ADR 0009](adr/0009-plex-e-formulario-no-topo.md).
- **Fonte:** IBM Plex Sans (identificada pelo print da LP; a V4 bloqueia o navegador e o curl),
  títulos em caixa baixa com ênfase em itálico bold.
- **Topo = LP da V4:** selo de faturamento, título, prova, lista com fios, 4 logos; cartão branco
  "Fale com um especialista" com o formulário. No celular o formulário vem logo após o título.
- **Soluções:** abas grandes preenchidas + painel com contador, lista e exemplo.
- **Formulário:** campos claros com borda, 56px, erro vermelho legível no branco; seção antiga
  removida (um formulário só).
- og.jpg refeito em Plex (TTF do repositório oficial da IBM; o caminho do google/fonts devolve HTML).
- Não deu para abrir a gravação de tela (pasta TemporaryItems bloqueada pelo macOS).

## 2026-09-30 (tarde) — v3: repaginação total, sem foto, azul das artes ✅
O Roberto reprovou a v2: "repaginar total", sem foto nenhuma, nada do site antigo; mandou as
artes do Instagram como referência do azul. Decisão em [ADR 0008](adr/0008-v3-sem-foto-azul-das-artes.md).
- **Cor:** medida com PIL em duas artes do @lonemidia → royal `#1F4BFA`, marinho `#031248`.
  Fundo passou de preto para marinho; tarja branca e caixa azul copiadas das artes.
- **Saiu:** fotos dos sócios (e `public/team`, `public/hero`, `public/icons`, `public/misc`),
  "Lone Growth", mote, chamada "O mercado não espera", "+100%" (número do site antigo),
  seções Método/Âncora/Entregáveis. **Ficou do antigo:** só os vídeos de depoimento.
- **Entrou:** topo só tipografia; soluções em abas com 4 cartões de exemplo rotulados
  (relatório, calendário, conversa de WhatsApp, jornada no Âncora); formulário com campos
  brancos; "+200 clientes atendidos" (arte fixada no Instagram); og.jpg sem foto.
- Mantidos por serem pedido dele via V4 (não do site antigo): parede de clientes e mapa.
- **Armadilha:** o dev server não recarregou o `globals.css` novo (body ainda `#09090b`);
  só reiniciando. Conferir `getComputedStyle(document.body).backgroundColor` depois de trocar token.

## 2026-09-30 — Redesign v2 no padrão V4 (branch `redesign-v4`, prévia) ✅
Pedido do Roberto: site "feio e mal construído"; espelhar a V4 Company (parede de clientes, números
com mapa, cor da marca com força), mapa só da Região dos Lagos, +R$ 70 mi e +70 clientes ativos,
Âncora CRM como parte do método. Decisão em [ADR 0007](adr/0007-redesign-v4-azul-barlow.md).
- **Erros encontrados no site no ar:** título do hero sobre o rosto dos sócios (ilegível no celular);
  telas inteiras vazias esperando animação de entrada; preço embaralhado (`R$ !0,8@`); WhatsApp do
  topo/menu/rodapé para `wa.me/5500000000000`; canonical/og:url/sitemap para `lonemidia.com.br`
  (`NEXT_PUBLIC_SITE_URL` nunca foi cadastrada); sem imagem de compartilhamento; `#solucoes` era a
  value-stack.
- **Correção urgente** (commit separado na `main`, ainda não publicado): domínio real e WhatsApp
  oficial (22) 98153-0700 (o mesmo do handoff da prospecção no lone-os).
- **Página nova:** barra azul fixa; hero com tese + sócios recortados no palco azul; faixa de
  setores; 21 logos brancos; números com ↗ e contagem; mapa SVG da Região dos Lagos (IBGE + Lagoa
  de Araruama do OSM) com pinos; método em 4 passos numa moldura; seção azul do Âncora com a jornada
  de um lead (rotulada "Ilustração"); depoimentos em vídeo; entregáveis reais da proposta;
  formulário "menos de um minuto"; FAQ com JSON-LD; faixa final e rodapé com contatos.
- **SEO:** título/descrição novos, `og.jpg` 1200×630, JSON-LD `ProfessionalService` com
  `areaServed` nas cidades, FAQPage.
- **Limpeza:** saem framer-motion e gsap; removidos 19 componentes da direção antiga.
- **Scripts:** `scripts/gera-mapa.py` (baixa IBGE/OSM sozinho) e `scripts/logos-brancos.py`
  (reproduz `public/clientes/` idêntico).
- **Projeto movido para `~/dev/lone-midia-site`:** no Desktop (sincronizado com iCloud) o `tsc`
  passava de 2 min; em `~/dev`, 3 s.
- `tsc` limpo, `next build` limpo, detector do impeccable sem achados, 0 overflow em 375px, console
  limpo. Os 2 erros de lint (ConsentBanner, LeadForm) já existiam e não foram tocados.
- **Pendente:** ver o bloco "Redesign v2" em [OPEN-QUESTIONS.md](OPEN-QUESTIONS.md).

## 2026-06-16 — Depoimentos viram carrossel de vídeos ✅
- Seção `#resultados` deixou de ser cards de texto e virou **carrossel (Swiper 12)** de vídeos de clientes
  ([TestimonialCarousel](../src/components/sections/TestimonialCarousel.tsx)).
- **Vídeos:** 5 `.MOV` 4K HEVC (do editor) transcodados via ffmpeg p/ **MP4 H.264 720p** + faststart + poster JPG
  em `public/depoimentos/` (1–2 MB cada; HEVC não toca em Chrome/Firefox). `.MOV` originais ficam fora do repo.
- **Enquadramento:** vídeo 16:9 dentro de frame **4:5** via `object-cover`; `posX` (em [content.ts](../src/lib/content.ts)
  `TESTIMONIAL_VIDEOS`) regula o recorte no eixo X. Hoje todos em `50%` — ajustar por vídeo.
- **Pendente:** nomes/cargos reais dos clientes (não inventados — campos `name`/`role` vazios; label só aparece se preenchido).

## 2026-06-16 — Favicon por modo (dark/light) ✅
- `public/favicon-light.png` / `favicon-dark.png` via `metadata.icons` com `media: (prefers-color-scheme: …)`;
  `favicon.ico` movido de `src/app/` p/ `public/` como fallback (evita link concorrente auto-injetado pelo Next).

## 2026-06-16 — Adaptação mobile do hero ✅
- **Imagem dedicada no mobile:** `public/hero/bg-hero-mob.png` via `<picture>` em
  [HeroBackdrop](../src/components/sections/HeroBackdrop.tsx) (`source media (min-width:768px)` = desktop) — baixa só
  a versão certa por breakpoint. `object-top` no mobile, `object-center` no desktop; parallax mantido.
- **Mais imagem à mostra:** `pt-[60vw]` no container do hero (só mobile; `sm:pt-32` no resto) empurra o conteúdo p/ baixo.
- **Cards de prova:** stat "+40 negócios" **removido** de [content.ts](../src/lib/content.ts) (só 2 agora, mobile e desktop).
  No mobile os cards viraram **row** (valor + label lado a lado, era column) e o label caiu p/ `text-xs` (~12px).

## 2026-06-12 — Hero full-bleed + Meta Pixel ativo ✅
- **Hero ocupa a viewport:** altura agora `calc(100svh − var(--announce-h))` — sobra exatamente a faixa azul de ICP no topo.
  `TopBar` e `Navbar` medem a própria altura (`ResizeObserver`) e publicam `--announce-h`/`--navbar-h` em `:root` (fallback em
  [globals.css](../src/app/globals.css) p/ evitar layout shift no SSR). A navbar passa a **sobrepor** o hero via
  `margin-bottom: calc(var(--navbar-h) * -1)` no `<header>` sticky, então a imagem cobre a tela toda atrás dela.
- **Overlay removido:** saíram os dois scrims (`from-night…`) sobre a imagem — pedido do Pedro. Restou só o `GlowBlob` azul.
- **Posição da imagem:** `object-top` no mobile (topo colado no topo da tela) → `md:object-center` no desktop. Parallax mantido.
- **Layout do hero (ref. do Pedro):** stats viraram **cards flutuantes empilhados à direita** (`absolute`, `lg+`, leve
  stagger horizontal por `translateX`); no mobile/tablet caem no fluxo (`lg:hidden`). Carrossel de logos saiu do container
  próprio e foi pra **dentro do bloco de texto** (`max-w-2xl`), logo abaixo dos CTAs — tudo concentrado em 100vh.
- **Meta Pixel ligado:** `NEXT_PUBLIC_META_PIXEL_ID=1486183085339158` no `.env.local` (componente já existia, carregava só
  pós-consentimento). Falta cadastrar a var na Vercel. Detalhes em [INTEGRACOES.md](INTEGRACOES.md#meta-pixel).
- **Preço "secreto" no ValueStack:** no lugar de "O investimento é apresentado…" entra o componente
  [ScramblePrice](../src/components/ui/ScramblePrice.tsx) — `R$ ??,??` embaralhando **só números + caracteres especiais**,
  sem nunca parar num valor (efeito teaser; valor real só no diagnóstico). SSR determinístico (`?`) p/ não quebrar
  hidratação, slots de largura fixa p/ não tremer, `aria-hidden` + `sr-only` p/ a11y, respeita `prefers-reduced-motion`.
- `bun run build` limpo.

## 2026-06-08 — Animações cinematográficas (Framer Motion) ✅
- **Decisão de lib:** só **Framer Motion**, sem GSAP ([ADR 0006](adr/0006-animacoes-framer-motion.md)) — um sistema
  só, React-first, `useReducedMotion` integrado. `gsap` vira dep não usada (pode remover depois).
- **Primitivos:** `Stagger`/`StaggerItem` ([ui/Stagger.tsx](../src/components/ui/Stagger.tsx)) — cascata coesa por
  grupo, substituindo o `delay={i*0.08}` manual. `Reveal` mantido p/ blocos isolados.
- **Hero:** fundo com parallax no scroll ([HeroBackdrop.tsx](../src/components/sections/HeroBackdrop.tsx)) +
  headline/copy/CTAs/stats em cascata.
- **CinematicDisplay:** display gigante sobe e cresce ao atravessar a viewport
  ([CinematicHeadline.tsx](../src/components/sections/CinematicHeadline.tsx)) — usa o hook `data-cinematic`.
- **LoneGrowth / Testimonials:** grids migrados p/ `Stagger`. **CTA primário:** sheen no hover (puro CSS).
- Tudo `transform`/`opacity` (60fps), com fallback `prefers-reduced-motion`. `bun run build` limpo; lint sem novos
  problemas (só o baseline pré-existente); `/api/lead` testado pós-mudança (segue `degraded:false`).

## 2026-06-08 — Repo no GitHub + leads entregues no WhatsApp (Evolution API) ✅
- **Versionamento:** projeto inicializado em git e publicado em `github.com/phzus/lone-midia-landing-page`
  (branch `main`). `.claude/` (skills locais) ficou **fora** do repo; `.env*` segue ignorado — nenhum segredo subiu.
- **Destino dos leads resolvido:** antes o lead caía só em `console.warn` e se perdia (n8n sem credenciais).
  Decisão do Pedro = notificar **direto no WhatsApp** via Evolution API self-hosted (`evo.lonemidia.com`,
  instância `agent-prospec` / 5522981816966 → destino **5522981530700**). Ver [ADR 0004](adr/0004-leads-whatsapp-evolution-direto.md).
- **Implementação:** `src/lib/evolution.ts` (`forwardToWhatsApp` + mensagem formatada com ICP/score/UTM/link wa.me);
  `/api/lead` agora dispara WhatsApp **e** n8n (opcional) em paralelo; `degraded` só se nenhum destino confirmar.
- **Registro durável no Google Sheets** ([ADR 0005](adr/0005-registro-leads-google-sheets-apps-script.md)):
  `src/lib/sheets.ts` (`forwardToSheets`) faz POST `form-urlencoded` ao Apps Script Web App da planilha do Pedro
  (lê `e.parameter` → append na aba "Leads"). Agora `/api/lead` dispara WhatsApp + Sheets + n8n (opcional) em paralelo.
- **Testado end-to-end:** Evolution direto (HTTP 201), Apps Script ("Requisição recebida com sucesso!") e POST real
  em `/api/lead` → `degraded:false` com WhatsApp + Sheets entregues. `bun run build` limpo.
  (⚠️ ficaram 3 linhas de teste na planilha — apagar.)
- **Pendente:** cadastrar `EVOLUTION_*`, `LEAD_WHATSAPP_TO` e `SHEETS_WEBAPP_URL` na Vercel antes do deploy.

## 2026-06-05 — Landing construída, buildando e rodando ✅
- **Stack confirmado:** Next.js 16.2.7 (App Router, Turbopack) + React 19 + Tailwind v4 + **Bun** (ADR 0003).
  Libs: framer-motion 12, gsap 3.15, zod **v4**, react-hook-form 7, @marsidev/react-turnstile, @upstash/ratelimit, lucide-react v1.
- **Assets reais** integrados (Drive `.../Página de Captura 1.0`): logo + símbolo, `bg-hero-desk.png` (fundadores+glow),
  ícones dos 4 pilares (SVG), 21 logos de clientes, fotos lucas/roberto → `public/`.
- **Design system** em `globals.css` (@theme): tokens noir + grain + vinheta + glow + glass + marquee. Helvetica Now
  Display via fallback (`.woff2` pendentes do Drive).
- **Seções implementadas:** TopBar (ICP), Navbar (glass + mobile), Hero (bg composto + headline split + stats + logos),
  LoneGrowth (4 pilares 01–04), CinematicDisplay (display gigante), Testimonials (placeholder honesto), ValueStack
  (preço escondido → "valor no diagnóstico"), FinalCta, LeadFormSection, Footer (logotipo gigante).
- **Captura:** `LeadForm` (RHF + Zod) → `/api/lead` (validação server, honeypot/time-trap/rate-limit/Turnstile,
  HMAC, idempotência, retry, classificação ICP) → n8n (degrada sem credenciais). Meta Pixel gated por consentimento
  + ConsentBanner + `/politica-de-privacidade`. SEO: metadata/OG, sitemap, robots, JSON-LD. Headers de segurança (CSP etc.).
- **`bun run build` passou limpo**; dev server OK em http://localhost:3000 (home e privacidade 200).
- **Fixes:** ícones de marca (lucide v1 removeu brand icons) → SVGs próprios; CSP dev com `unsafe-eval`; `suppressHydrationWarning` (extensão ColorZilla).
- **Pendente:** animações GSAP scroll-driven; assets de fonte; depoimentos/logos reais; envs de produção (n8n, Pixel, Turnstile, domínio).

## 2026-06-05 — Decisões aprovadas + início da construção
- **Direção visual aprovada** (noir cinematográfico; azul só pra ação).
- **Preço:** decisão = manter value-stack mas **esconder o número** → "valor apresentado no diagnóstico"
  (resolve OPEN-QUESTION #1; CTA de orçamento vira CTA de diagnóstico).
- **Prova social:** placeholder honesto por ora — depoimentos e logos ficam pendentes (OQ #2/#3).
- **Decisão de fluxo:** Claude vai **construir a landing** a partir do PRD (não passar pra outro agente agora).
- Scaffold Next.js (App Router + TS + Tailwind) iniciado.

## 2026-06-05 — Análise consolidada + PRD fechado
- **Workflow de análise concluído** (3 agentes, ~164k tokens). Resultados consolidados nas docs:
  - [DESIGN.md](DESIGN.md): direção visual "noir cinematográfico premium" — paleta de 15 tokens
    (azul só p/ ação), Helvetica Now Display via `next/font/local`, 9 efeitos (grain/vinheta/spotlight/
    glow/glass), tratamento das 8 seções, motion e riscos perf/a11y.
  - [COPY.md](COPY.md): reescrita seção a seção (mse-copy/Anti-AI) — headline de resultado, método
    com 4 pilares 01–04, faixas de faturamento, aviso LGPD honesto; typos corrigidos; placeholders
    marcados (preço, depoimentos).
  - [INTEGRACOES.md](INTEGRACOES.md) + [adr/0002](adr/0002-captura-leads-n8n.md): captura
    Route Handler → n8n (HMAC, idempotência, retry/fallback) → Sheets + WhatsApp + Meta CAPI;
    anti-spam (honeypot/time-trap/rate-limit/Turnstile); LGPD (consentimento, base legal, política pública).
  - [PRD.md](PRD.md): **fechado p/ handoff** — escopo, arquitetura, NFRs, critérios de aceite, fora de escopo.
- **Referência confirmada:** evolução estética inspirada em otusmedia.com, mantendo azul #0040FF + near-black.
- Pendências atualizadas em [OPEN-QUESTIONS.md](OPEN-QUESTIONS.md) (15 itens; 4 de alta prioridade).

## 2026-06-05 — Briefing + extração do Figma + análise
- **Briefing respondido** e registrado em [BRIEFING-CLIENTE.md](BRIEFING-CLIENTE.md): cliente = a própria
  Lone Mídia (tráfego pago + assessoria de vendas); objetivo = form de qualificação → reunião (ICP);
  lead → n8n (byvot) → planilha + WhatsApp; Meta Pixel; LGPD sim.
- **ICP definido:** empresas faturando **> R$100 mil/mês** (faixa-topo do design).
- **Figma acessado** via API REST (token em `Programação/.figma-credentials`). Landing = frame 83:2.
  Extraída paleta, fontes e **copy completa** (122 blocos) → `C:/tmp/figma/landing_extract.md`.
  Tokens baseline em [DESIGN.md](DESIGN.md); estrutura/seções em [PROJETO.md](PROJETO.md).
- **Achados:** depoimentos e preço são placeholder; typos no design ("Metologia", "Lone Gowth");
  duplicação do bloco de método; fonte intencional (Helvetica Now Display) ≠ Figma (Inter).
- **Referência estética:** cliente quer pegada "sinistra/cinematográfica" tipo otusmedia.com.
- **Workflow de análise** (ultracode) disparado: 3 agentes paralelos (direção visual, copy de
  conversão, integrações/segurança). Resultados alimentam DESIGN/COPY/INTEGRACOES/PRD.
- Pendências priorizadas em [OPEN-QUESTIONS.md](OPEN-QUESTIONS.md) (preço, depoimentos, logos, fonte, domínio, n8n).

## 2026-06-05 — Setup do "segundo cérebro" + skills
- **Estrutura de docs-vivos** criada (padrão adaptado do seo-ballsnbrains, com camada de
  marketing): `PRD`, `BRIEFING-CLIENTE`, `PROJETO`, `DESIGN`, `COPY`, `INTEGRACOES`,
  `PROGRESSO`, `OPEN-QUESTIONS` e `adr/`.
- **CLAUDE.md** escrito com as regras de auto-atualização, uso das skills e **baseline de
  segurança & boas práticas** (foco do projeto).
- **Skills instaladas** em `.claude/skills/`: `ui-ux-pro-max` (design) e `mse-copy` (copy de
  conversão). Framework de apoio `mse-funnel-labs` copiado para `.claude/mse-funnel-labs/`
  (paths que o mse-copy referencia). `mse-copy` adaptado para PT-BR / contexto deste projeto.
- **Decisão de stack** registrada em [adr/0001-stack-nextjs-tailwind-vercel.md](adr/0001-stack-nextjs-tailwind-vercel.md): Next.js (App Router) + Tailwind + Vercel.

## Status atual
**Fase:** Briefing & planejamento (PRD ainda em rascunho)
**Próximo:** preencher [BRIEFING-CLIENTE.md](BRIEFING-CLIENTE.md) → finalizar [PRD.md](PRD.md) para handoff.
