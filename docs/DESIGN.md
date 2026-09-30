# Design — Lone Mídia (v3, 30/09/2026)

> v1 (junho) era "noir cinematográfico"; v2 (manhã de 30/09) era preto + azul elétrico
> com as fotos dos sócios. O Roberto reprovou a v2: **"repaginar total, sem foto nenhuma,
> nada do site antigo"** e mandou as artes do Instagram @lonemidia como referência do azul
> ("essa cor das artes"). A v3 é isso. Referência de estrutura continua sendo a V4 Company.

## Contrato da direção

- **TESE:** a Lone é venda. A página fala em tipografia e prova (logos, números, mapa,
  vídeo de cliente), nunca em foto de gente posando.
- **MUNDO:** o das artes da Lone — azul-marinho com luz royal acendendo do topo, títulos
  em condensada caixa alta, **tarja branca com a palavra em azul** e **caixa azul com texto
  branco** embaixo do título. Estrutura da V4: barra de cor no topo, soluções em abas,
  "dar o próximo passo leva menos de um minuto", parede de clientes, setores, números com
  seta + mapa, FAQ.
- **HISTÓRIA:** "Marketing que vira venda" → as quatro frentes funcionando (exemplos
  rotulados) → pedido de diagnóstico → quem já vende (logos, segmentos, R$ 70 mi, mapa,
  vídeos) → dúvidas → "Contrate a Lone".
- **PRIMEIRA DOBRA:** barra royal com logo, menu e "Contrate a Lone" (branco). Centro:
  kicker, "MARKETING QUE" em branco e "VIRA VENDA" em azul numa tarja branca, caixa azul
  com a frase de prova, dois botões. Ao fundo, palavras do serviço em azul sobre azul.
- **FORMA:** o cânone da categoria (V4) vestido com o material das artes da própria Lone.

## Cor (medida nas artes do Instagram)

Medição com PIL em duas artes de 01/2026: títulos e caixas `#1E46FA`–`#2853FF`; faixa
inferior `#02134A`/`#031248`.

| Token | Hex | Papel | Contraste |
|---|---|---|---|
| `--color-night` | `#020A26` | fundo global (marinho quase preto) | — |
| `--color-coal` | `#04113A` | seção alternada | — |
| `--color-panel` | `#071A52` | topo do degradê dos painéis | — |
| `--color-navy` | `#031248` | base das artes; água do mapa; fundo da `.luz` | — |
| `--color-brand` | `#1F4BFA` | royal das artes: barra, botões, caixas, tarja, pinos | branco sobre ele 6,1:1 · ele sobre branco 6,1:1 · sobre o marinho 3,2:1 (só display) |
| `--color-brand-hi` | `#3A63FF` | hover; palavra de destaque em título sobre `coal`/painel | 3,9:1 sobre coal |
| `--color-brand-ink` | `#7F9CFF` | azul para texto pequeno sobre o marinho | 7,5:1 |
| `--color-brand-deep` | `#0A2BC2` | reserva (sombra do royal) | — |
| `--color-on-brand-soft` | `#E6ECFF` | texto secundário sobre o royal | 5,2:1 |
| `--color-ink` | `#FFFFFF` | texto principal | 19,6:1 |
| `--color-ink-soft` | `#B8C3E6` | parágrafo (cinza tingido de azul) | 11:1 |
| `--color-ink-mute` | `#8391BD` | legenda | 6,3:1 |

Regras: royal em texto só em título ≥ 24px sobre o marinho, ou em qualquer tamanho sobre
branco (tarja, cartões de exemplo). Verde só no ícone de WhatsApp e no sucesso do formulário.

## Tipografia

Barlow Condensed 800 (títulos, botões, abas, números) + Barlow 400–700 (corpo), via
`next/font/google`. Hero `clamp(3.6rem, 11vw, 8.5rem)`, H2 `clamp(2.4rem, 5vw, 3.75rem)`,
número principal `clamp(3.5rem, 9vw, 6rem)`. Botões em caixa alta com tracking `0.06em`.

## Componentes

- **`.tarja`** — fundo branco, texto royal, em título (hero e "menos de um minuto").
- **`.caixa`** — fundo royal, texto branco, raio 6px, logo abaixo do título do hero.
- **`.luz`** — radial royal no topo sobre degradê marinho → night (hero e formulário).
- **`.moldura`** — degradê panel → coal com borda royal 1px, raio 20px (soluções, formulário).
- **Botão** — retangular (raio 6px), caixa alta condensada; primário royal, contorno
  branco 35%, inverso branco com texto royal.
- **Abas de soluções** — 4 abas com ícone (Mídia, Conteúdo, Vendas, CRM), sublinhado royal
  na ativa, setas do teclado navegam.
- **Cartão de exemplo** — branco, título condensado, selo "Exemplo"; é o que ocupa o lugar
  de foto em cada solução (relatório, calendário, conversa, jornada no Âncora).
- **Parede de clientes** — 21 logos brancos em 3×7 / 7×3, grade com fios royal.
- **Mapa** — terra branca com espessura, Lagoa de Araruama em `navy`, pinos royal numerados.

## Imagem

**Nenhuma foto de pessoa no site** (decisão do Roberto, 30/09/2026). Única exceção: os
vídeos de depoimento dos clientes, que ele mandou manter. `og.jpg` é só tipografia.

## Movimento

Faixa de setores em marquee; pinos do mapa entram em sequência; números contam uma vez.
Tudo visível sem JS; `prefers-reduced-motion` desliga.

## Proibido aqui

Foto de pessoa, vidro/blur, grain, preto puro como fundo (o fundo é marinho), texto em
degradê, botão em pílula, número sem fonte, frase do site antigo.
