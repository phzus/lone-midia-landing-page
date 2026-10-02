# 0009 — IBM Plex Sans e formulário na primeira dobra

**Status:** Aceito (aguarda aprovação da prévia)
**Data:** 2026-10-02

## Contexto
Na prévia da v3 o Roberto disse que não gostou da fonte (Barlow Condensed em caixa alta) e
mandou como referência a LP da V4 "Faça de 2026 o ano mais lucrativo da sua empresa": título
em grotesca normal com o trecho principal em itálico bold, e o formulário num cartão branco
ao lado do título. Pediu também para melhorar a seção "Tudo que sua empresa precisa…" e o
formulário.

## Decisão
1. **IBM Plex Sans** em todo o site (é a fonte da LP de referência), títulos em caixa baixa
   com ênfase em itálico bold.
2. **Formulário na primeira dobra**, cartão branco à direita do título (no celular, logo
   depois do título). A seção de formulário separada saiu — dois formulários na mesma página
   duplicariam os ids dos campos.
3. **Soluções:** abas viraram cartões grandes preenchidos com ícone e resumo; o painel
   ganhou contador, lista com fios e botão que não quebra linha.
4. Selo "Para empresas que faturam acima de R$ 100 mil/mês" volta, porque está na referência.

## Consequências
- Todo CTA leva a `#formulario` no topo.
- `Diagnostico.tsx` foi removido; `LeadForm` foi restilizado para fundo branco (a lógica de
  envio não mudou).
