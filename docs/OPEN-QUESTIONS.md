# Open Questions

> Pendências sem resposta, por prioridade. Resolver → mover a info pro doc correto e remover daqui.

## Redesign v2 (30/09/2026) — bloqueia a produção
1. **Cidades do mapa** — o Roberto confirmou "só Região dos Lagos", mas não a lista de cidades com
   cliente ativo. `CIDADES_LAGOS` em `src/lib/content.ts` está com as 7 cidades (Saquarema, Araruama,
   Iguaba Grande, São Pedro da Aldeia, Cabo Frio, Arraial do Cabo, Búzios) marcadas `CONFIRMAR`. Depois da
   revisão, a página não afirma mais "7 cidades com cliente" nem "De Saquarema a Búzios"; os pinos seguem
   no mapa. Confirmada a lista, dá para voltar o 4º número (comentário em `RegiaoLagos.tsx`).
2. **Push no GitHub** — o repositório é do Pedro (`phzus`); o token fine-grained da Lone só lê
   (push → 403). Opções: Pedro transfere o repo para `lonemidiamkt-collab`, ou Pedro dá o push, ou a
   publicação continua pela CLI da Vercel (e o GitHub fica atrás — o próximo push do Pedro na `main`
   sobrescreveria o site).
3. **Correção urgente ainda não publicada** — commit `fix(seo/contato)` na `main` local: canonical
   apontava para `lonemidia.com.br` e o WhatsApp para `wa.me/5500000000000`. Precisa de deploy de
   produção autorizado.
4. **Clientes ativos: +70 ou +80?** O Roberto disse +70 (30/09); a bio do Instagram diz
   "+80 empresas ativas". O site usa +70 (`NUMEROS` em `content.ts`, marcado CONFIRMAR).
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
- **Faixas de "Faturamento mensal"** — atuais: <100k / 100–300k / 300–500k / 500k–1mi / >1mi.

## LGPD / jurídico (antes do go-live)
- **Dados do controlador** — razão social/CNPJ da Lone Mídia, contato do encarregado (DPO) → completar `/politica-de-privacidade`.
- **Prazo de retenção** de leads (sugerido 12–24 meses).

## Resolvidas (2026-06-05)
- ~~Preço da oferta~~ → escondido; "valor apresentado no diagnóstico" (âncora R$ 19.400 riscada).
- ~~Fotos dos fundadores / hero~~ → `lucas.png`, `roberto.png`, `bg-hero-desk.png` integrados.
- ~~CTA "Ver como funciona"~~ → leva à âncora do método (`#metodologia`).
- ~~Navbar "Soluções/Sobre"~~ → âncoras: Início/Metodologia/Soluções/Resultados.
- ~~MVP vs completo~~ → construído completo de uma vez.
- ~~Stack/toolchain~~ → Next 16 + Tailwind v4 + Bun (ADRs 0001/0003).
