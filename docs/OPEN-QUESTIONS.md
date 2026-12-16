# Open Questions

> Pendências sem resposta, por prioridade. Resolver → mover a info pro doc correto e remover daqui.

## Diagnóstico de 02/10/2026 — decisões do Roberto
- **Prazo de resposta:** o site promete "até 48h" (formulário, tela de sucesso, chamada final,
  dúvidas), mas o post do blog cita a HBR (contato na 1ª hora ≈ 7× mais chance). Trocar por
  "no mesmo dia útil" ou "em até 2h no horário comercial" — só se o time cumprir.
- **Google Analytics:** criar a propriedade GA4 (conta Google da Lone) e passar o ID `G-…` →
  vai na variável `NEXT_PUBLIC_GA_ID` da Vercel. Código pronto e testado (02/10).
- **Search Console:** confirmar o domínio pelo DNS (propriedade de domínio). Se preferir a tag
  HTML, o código vai em `GOOGLE_SITE_VERIFICATION`.
- **Pixel da Meta x política:** a política diz que cookie de marketing só liga depois do
  "Aceitar", mas o Pixel carrega antes (modelo "recusa para desligar", de propósito no código).
  Ou o Pixel passa a esperar o aceite (perde parte da medição dos anúncios), ou a política muda
  o texto. O GA já segue a política.
- **Anti-spam do formulário desligado na Vercel:** sem `TURNSTILE_SECRET_KEY`/site key e sem
  Upstash, o envio só tem o campo-armadilha. Um robô pode encher o WhatsApp do time de pedido
  falso. Precisa criar o Turnstile (Cloudflare, grátis) e, opcional, o Upstash.
- **Casos com número** (2–3 clientes autorizados, antes/depois) e **e-mail do domínio**
  (contato@lonemidia.com no lugar do Gmail do rodapé).

## Redesign v2 (30/09/2026) — bloqueia a produção
0. **Aprovar os 5 posts do blog** (`src/lib/blog.ts`, rascunhos de 02/10) e dizer a empresa/cidade
   da Djana (o reel só diz "Igor da Djana").
1. ~~Cidades do mapa~~ → **resolvido em 02/10**: 10 cidades (as 7 da Região dos Lagos + Maricá,
   Rio das Ostras e Macaé); o número "10 cidades com cliente" voltou.
   **Novo:** falta o **logo do Mercadão da Construção** para a parede (não está no Mac; a
   proposta só tem o nome em texto). Com 19 logos, rever as colunas da grade (hoje 6×3 / 3×6).
2. **Push no GitHub** — o repositório é do Pedro (`phzus`); o token fine-grained da Lone só lê
   (push → 403). Opções: Pedro transfere o repo para `lonemidiamkt-collab`, ou Pedro dá o push, ou a
   publicação continua pela CLI da Vercel (e o GitHub fica atrás — o próximo push do Pedro na `main`
   sobrescreveria o site).
3. **Correção urgente ainda não publicada** — commit `fix(seo/contato)` na `main` local: canonical
   apontava para `lonemidia.com.br` e o WhatsApp para `wa.me/5500000000000`. Precisa de deploy de
   produção autorizado.
4. ~~**Clientes ativos: +70 ou +80?**~~ → **RESOLVIDO (02/10/2026):** +70, confirmado de novo pelo
   Roberto ao pedir os posts da ficha do Google ("3 anos de assessoria, mais de 70 clientes ativos").
5. **Aba "Conteúdo"** — entrou porque a Lone produz feed de cliente; a bio do Instagram só fala
   em tráfego + comercial. Se não for para vender social pelo site, tirar a aba em `SOLUCOES`.
6. **Área de clientes e mapa** — na pergunta de 30/09 o Roberto marcou só os vídeos como "o que
   fica do site antigo"; mantive logos e mapa porque foram pedidos dele a partir da V4 (não
   vieram do site antigo). Confirmar.

## Conteúdo (dependência de go-live)
- **Fonte Helvetica Now Display** — nunca chegou; o redesign v2 usa Barlow/Barlow Condensed (ADR 0007). Se a licença chegar, pode substituir a Barlow do corpo.
- ~~Depoimentos reais~~ → 5 vídeos reais no ar desde 16/06.
- **Logos de clientes** — os 21 já rodam no carrossel (silhueta branca); confirmar permissão de uso e quais manter.

## Integrações / produção (preencher `.env.local`)
- **Domínio** + acesso ao DNS (apontar Vercel) → setar `NEXT_PUBLIC_SITE_URL`.
- ~~**WhatsApp: Cloud API vs Evolution** + número de origem~~ → **RESOLVIDO (2026-06-08, ADR 0004):** Evolution API (`evo.lonemidia.com`, instância `agent-prospec` / 5522981816966), lead vai p/ 5522981530700. Falta cadastrar `EVOLUTION_*` + `LEAD_WHATSAPP_TO` na Vercel.
- ~~planilha Google (ID/aba)~~ → **RESOLVIDO (2026-06-08, ADR 0005):** registro via Apps Script Web App (`SHEETS_WEBAPP_URL`), aba "Leads". Falta cadastrar a env na Vercel.
- **n8n (opcional)** — `N8N_WEBHOOK_URL` + `N8N_WEBHOOK_SECRET`. Só se quiser Meta CAPI/fila durável além de WhatsApp + Sheets.
- **Meta Pixel** — `NEXT_PUBLIC_META_PIXEL_ID`; usar CAPI? valor do evento Lead?
- **Turnstile** — `NEXT_PUBLIC_TURNSTILE_SITE_KEY` + `TURNSTILE_SECRET_KEY` (anti-spam).
- **Upstash** — `UPSTASH_REDIS_REST_URL/TOKEN` (rate-limit em produção).

## Conteúdo do formulário (confirmar)
- **Opções de "Segmento"** — lista atual em `src/lib/content.ts` (E-commerce, Serviços, Saúde & Estética, Educação, Imobiliário, Financeiro, Indústria, Varejo físico, Infoproduto, Outro).
- ~~**Faixas de "Faturamento mensal"**~~ → **decidido (14/12/2026):** até 30 mil / 30–50 mil / 50–100 mil / 100–150 mil / 150–300 mil / 300–600 mil / 600 mil–1 milhão / acima de 1 milhão; qualificado a partir de 150 mil; **16/12/2026:** corte baixou para 100 mil. Antigas: <100k / 100–300k / 300–500k / 500k–1mi / >1mi.

## LGPD / jurídico (antes do go-live)
- ~~**Dados do controlador**~~ → **RESOLVIDO (03/10/2026):** LM Assessoria e Marketing Ltda, CNPJ 62.074.361/0001-30, na política e no rodapé; canal do titular = e-mail da Lone.
- **Prazo de retenção** de leads (sugerido 12–24 meses).

## Resolvidas (2026-06-05)
- ~~Preço da oferta~~ → escondido; "valor apresentado no diagnóstico" (âncora R$ 19.400 riscada).
- ~~Fotos dos fundadores / hero~~ → `lucas.png`, `roberto.png`, `bg-hero-desk.png` integrados.
- ~~CTA "Ver como funciona"~~ → leva à âncora do método (`#metodologia`).
- ~~Navbar "Soluções/Sobre"~~ → âncoras: Início/Metodologia/Soluções/Resultados.
- ~~MVP vs completo~~ → construído completo de uma vez.
- ~~Stack/toolchain~~ → Next 16 + Tailwind v4 + Bun (ADRs 0001/0003).
