# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Dono ou gestor de empresa que já fatura acima de R$ 100 mil/mês, majoritariamente
da Região dos Lagos (RJ), chegando por anúncio no Instagram ou por indicação, quase
sempre no celular. Já gastou com anúncio que não virou venda ou com agência que
entregou relatório de curtida. Quer saber em um minuto se a Lone vende de verdade
e deixar os dados para uma conversa.

## Product Purpose

Site de vendas da **Lone Mídia**, assessoria de marketing e vendas. Ele existe para
transformar visita em **pedido de diagnóstico gratuito** (formulário qualificado por
segmento, faixa de faturamento e maior desafio). Sucesso = lead qualificado entregue
ao time pelo WhatsApp e registrado na planilha, sem perda.

## Positioning

A Lone opera **anúncio, comercial e CRM como uma engrenagem só** (método Lone Growth)
e é a assessoria de vendas que domina a **Região dos Lagos**. Diferencial que um
concorrente nacional não copia: presença local com +70 clientes ativos e o
**Âncora CRM**, o CRM WhatsApp-first que a Lone opera para os clientes e que liga o
anúncio à conversa e a conversa à venda.

## Operating Context

- Lead do formulário → `/api/lead` → WhatsApp do time (Evolution API) + planilha
  Google (Apps Script). n8n opcional. Meta Pixel com opt-out.
- Depoimentos em vídeo gravados com clientes reais.
- Referência declarada pelo Roberto (30/09/2026): **site da V4 Company** — parede de
  clientes, números com mapa e o uso decidido da cor da marca.

## Capabilities and Constraints

- Next.js 16 (App Router) + Tailwind v4 + Bun, deploy na Vercel (projeto `lonemidia`,
  time `lonemidias-projects`). Domínio `www.lonemidia.com` (apex redireciona).
- Repositório `phzus/lone-midia-landing-page` (do Pedro); o token da Lone só lê.
- Formulário, anti-spam (honeypot, time-trap, Turnstile, rate-limit) e LGPD já
  existem e **não mudam de comportamento** no redesign.
- WhatsApp oficial: (22) 98153-0700.

## Brand Commitments

- Nome **Lone Mídia**, logo branco com símbolo azul (`public/brand/`).
- **Cor = a das artes do Instagram @lonemidia** (royal `#1F4BFA` sobre marinho `#031248`),
  indicada pelo Roberto em 30/09/2026.
- **Sem foto de pessoa no site** e **nada do site antigo** (texto, fotos, "Lone Growth") —
  Roberto, 30/09/2026. Única exceção: os vídeos de depoimento dos clientes.
- Âncora CRM é apresentado como **parte do método**, com link para âncoracrm.com.
- Preço da assessoria não aparece no site (decisão de junho/2026).

## Evidence on Hand

- **+R$ 70 milhões** em faturamento gerado para clientes (Roberto, 30/09/2026).
- **+70 clientes ativos** (Roberto, 30/09/2026). ⚠️ A bio do Instagram diz "+80 empresas ativas".
- **+200 clientes atendidos** (arte fixada no Instagram @lonemidia).
- Bio do Instagram (verificado): "Assessoria focada em vendas · Tráfego pago + comercial pra
  sua empresa vender mais · Peça seu diagnóstico gratuito".
- Serviço de conteúdo/social: a Lone produz feed de cliente (ex.: @max_contabilidade), com
  time de design, pauta com datas comemorativas por nicho, reunião mensal e relatório
  semanal no WhatsApp do cliente (rotinas do lone-os).
- 18 logos na parede (`public/clientes/`, originais em `public/logos/`), lista do Roberto em
  02/10/2026: Império dos Pisos, Araruama Tintas, Bruno Tintas, Armazém do Ferro, ACM
  Distribuidora, Reformar Casa & Construção, Contele Solar, Max Contabilidade, Madeireira
  D'Aldeia, Madeirão, Arte em Manipulação, Engetec, Bodyskin, Veterinária Regional, WT Shoping,
  MR Distribuidora, Lagos Padrão, Atlas. Fora "por enquanto" (em `logos-guardados/`): Clara
  Mamede, Estação Fitness, Ponto Auto, Drogaria Solar, Auto Repare, Dinho Cell, Inovar, Vila
  Agropet. Falta o logo do Mercadão da Construção.
- Cidades com cliente (Roberto, 02/10/2026): Maricá, Saquarema, Araruama, Iguaba Grande, São
  Pedro da Aldeia, Cabo Frio, Arraial do Cabo, Búzios, Rio das Ostras e Macaé.
- 3 depoimentos em vídeo (`public/depoimentos/`), reels do @lonemidia escolhidos pelo
  Roberto em 02/10/2026: Paulo César (Bazar Ribeiro, Saquarema e Maricá), Vitória (Hentzy
  Acabamentos, Rio das Ostras), Igor (Djana). Os 5 vídeos antigos saíram.
- Painel de resultados do cliente (print do Roberto, 02/10/2026): abas "Anúncios" e
  "Crescimento nas redes", períodos 7/14 dias/este mês/mês passado, conversas, investido,
  custo por conversa, pessoas alcançadas, comparação com o mesmo período do mês anterior, top
  criativos, botão "Falar com a equipe", atualizado todo dia. No site entra só como exemplo com
  dados fictícios — nunca o print real (expõe verba de cliente).
- Rotinas que o Roberto listou como serviço (02/10/2026): IA no dia a dia, painel/dashboard,
  social media, planejamento estratégico, reunião de alinhamento, relatórios de crescimento,
  benchmarking de concorrência.
- Fotos recortadas dos sócios Lucas e Roberto (`public/team/`).
- Âncora CRM (`~/Developer/lone-crm-3/README.md` e CHANGELOG): WhatsApp-first, com Instagram
  Direct e Messenger no mesmo lugar, funil, agenda com lembrete e atribuição anúncio → conversa →
  venda (`ctwa_clid` → Meta CAPI). Em produção desde 08/2026, operado pela Lone para os clientes.
- Max Contabilidade (Cabo Frio) é cliente da Lone (a Lone produz o feed @max_contabilidade) —
  sustenta "Contabilidade" na faixa de setores.
- Entregáveis reais da assessoria (proposta comercial): auditoria de campanhas,
  estrutura de contas Meta e Google, otimização de orçamento, relatórios com leitura
  estratégica, diagnóstico do atendimento, script de WhatsApp, organização do
  pré-venda, quebra de objeções, reuniões estratégicas.
- **Não existe** (não inventar): métricas por case, prêmios, certificações de
  parceiro Meta/Google, CNPJ no site, sobrenome do Lucas.

## Product Principles

1. Prova antes de pedido: número, logo e vídeo real aparecem antes do formulário.
2. Um pedido só, repetido: "Quero meu diagnóstico gratuito". WhatsApp é canal
   secundário.
3. Nada inventado: número sem fonte não entra; pendência fica marcada no código.
4. Local é vantagem: Região dos Lagos no centro, não escondida.
5. O lead nunca se perde: o formulário continua entregando em dois destinos.

## Accessibility & Inclusion

Texto ≥ 4,5:1 (display grande ≥ 3:1), alvos de toque ≥ 44px, `prefers-reduced-motion`
desliga toda animação, vídeos com rótulo acessível.
