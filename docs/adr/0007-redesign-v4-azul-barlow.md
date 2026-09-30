# 0007 — Redesign v2: padrão V4 com o azul da Lone, Barlow e sem lib de animação

**Status:** Aceito (aguarda aprovação da prévia para ir à produção)
**Data:** 2026-09-30

## Contexto
O Roberto achou o site "feio e mal construído, com muitos erros visuais e de copy" e pediu para
espelhar o site da **V4 Company**: parede de clientes, números com mapa e o uso decidido da cor da
marca. No ar havia: título ilegível sobre o rosto dos sócios, telas inteiras vazias esperando
animação de entrada, preço embaralhado (`R$ !0,8@`) que parecia bug, botão de WhatsApp para
`wa.me/5500000000000` e canonical apontando para `lonemidia.com.br`.

## Decisão
1. **Direção visual nova** (DESIGN.md v2): preto + azul `#0040FF` como cor comprometida (barra
   do topo, faixa de setores, seção do Âncora, faixa final), títulos em grotesca condensada.
   A direção "noir cinematográfico" (vidro, grain, glow) sai inteira.
2. **Fontes Barlow + Barlow Condensed** via `next/font/google` (servidas do próprio domínio). A
   Helvetica Now Display nunca chegou em três meses.
3. **Sem Framer Motion e sem GSAP.** Todo conteúdo é visível sem JS; os dois movimentos que
   sobraram (pinos do mapa e contagem dos números) são CSS + IntersectionObserver e só armam
   quando o elemento está abaixo da dobra. Supera o [ADR 0006](0006-animacoes-framer-motion.md).
4. **Seções novas:** faixa de setores, parede de clientes (logos brancos gerados), números + mapa
   da Região dos Lagos (malha do IBGE), Âncora CRM como parte do método, entregáveis, FAQ.
   Saem: value-stack com preços riscados, preço embaralhado, momento "ESCALA PREVISÍVEL".
5. **Nada muda no envio de lead** (`/api/lead`, `LeadForm` — só o visual do formulário).

## Consequências
- Bundle menor (duas libs de animação a menos) e nenhuma seção vazia esperando animação.
- Todo número exibido tem fonte em `content.ts`; o que falta confirmar (cidades do mapa) está
  marcado e listado em OPEN-QUESTIONS.
- Quem mexer no visual segue DESIGN.md v2; a referência de acabamento é o site da V4.
