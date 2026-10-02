# Design — Lone Mídia (v3.1, 02/10/2026)

> v1 (junho) era "noir cinematográfico"; v2 (manhã de 30/09) era preto + azul elétrico
> com as fotos dos sócios. O Roberto reprovou a v2: **"repaginar total, sem foto nenhuma,
> nada do site antigo"** e mandou as artes do Instagram @lonemidia como referência do azul
> ("essa cor das artes"). A v3 é isso. Referência de estrutura continua sendo a V4 Company.
> **v3.1 (02/10):** ele não gostou da condensada e mandou a LP da V4 "Faça de 2026 o ano mais
> lucrativo" como referência de fonte e de formulário → IBM Plex Sans em caixa baixa com
> ênfase em itálico bold, e o formulário subiu para a primeira dobra num cartão branco.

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
  vídeos) → dúvidas → "Quero meu diagnóstico".
- **PRIMEIRA DOBRA (LP da V4):** barra royal com logo, menu e "Quero meu diagnóstico" ("Diagnóstico grátis" no celular). À esquerda:
  selo branco "Para empresas que faturam acima de R$ 100 mil/mês", título "Marketing que
  *vira venda* na sua empresa", texto de prova, lista com fios e 4 logos de clientes. À
  direita: cartão branco "Fale com um *especialista*" com o formulário. No celular a ordem é
  título → formulário → lista.
- **FORMA:** o cânone da categoria (V4) vestido com o material das artes da própria Lone.

## Cor (medida nas artes do Instagram)

Medição com PIL em duas artes de 01/2026: títulos e caixas `#1E46FA`–`#2853FF`; faixa
inferior `#02134A`/`#031248`.

| Token | Hex | Papel | Contraste |
|---|---|---|---|
| `--color-night` | `#020A26` | fundo global (marinho quase preto) | — |
| `--color-coal` | `#04113A` | seção alternada | — |
| `--color-panel` | `#071A52` | topo do degradê dos painéis | — |
| `--color-navy` | `#031248` | base das artes; água do mapa | — |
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

**IBM Plex Sans** (400/500/600/700, normal e itálico) para tudo, via `next/font/google` —
a fonte da LP da V4 que o Roberto mandou. Títulos em caixa baixa, peso 500–600, tracking
`-0.025em`; **o trecho que importa vai em itálico bold** (`.enfase`, azul claro `#9DB3FF`
no marinho, royal no branco). Hero `clamp(2.6rem, 5.4vw, 4.25rem)`, H2
`clamp(2.1rem, 4.4vw, 3.25rem)`. Botões em frase normal, semibold, sem quebrar linha.
Caixa alta só no `.kicker` e no `.selo`. (A Barlow Condensed da v3 foi reprovada.)

## Componentes

- **`.selo`** — branco com texto marinho em caixa alta (o selo amarelo da V4, nas cores da
  Lone); usado para o corte de faturamento no topo.
- **`.enfase`** — itálico bold; é o único destaque de título.
- **`.moldura`** — degradê panel → coal com borda royal 1px, raio 20px (soluções, formulário).
- **Botão** — retangular (raio 6px), frase normal semibold; primário royal, contorno
  branco 35%, inverso branco com texto royal.
- **Formulário** — cartão branco, campos de 56px com borda `#D3D9E6` e a pergunta dentro,
  botão royal largo; erro em `#C8261D`, Turnstile claro. Um só formulário, no topo; todo CTA
  da página leva a `#formulario`.
- **Abas de soluções** — 4 cartões preenchidos (ícone, nome, uma linha do que é); a ativa
  fica royal. O painel embaixo traz "01 / 04", título com ênfase, lista com fios e o cartão
  de exemplo. Setas do teclado navegam; no celular as abas viram 2×2 sem ícone.
- **Cartão de exemplo** — branco, título condensado, selo "Exemplo"; é o que ocupa o lugar
  de foto em cada solução (relatório, calendário, conversa, jornada no Âncora).
- **Parede de clientes** — 18 logos brancos em 6×3 / 3×6, grade com fios royal (a quantidade
  tem que fechar as linhas; ver comentário em `CLIENTES`).
- **Mapa** — de Maricá a Macaé: terra branca com espessura, Lagoa de Araruama em `navy`, pinos
  royal numerados (legenda numerada no celular).

## Imagem

**Fundo do site:** arte da marca enviada pelo Roberto em 02/10/2026 (arcos de luz royal sobre
marinho, com o "M" da Lone em contorno). Original guardada em `assets/arte/fundo-marca-original.jpg`
(2000×1125); os arquivos do site saem de `scripts/fundo-marca.py`: `public/fundos/topo.avif`
(2880×1620, 29 KB, com `topo.webp` de reserva) e `topo-celular.avif` (1080×1743, 9 KB, recorte em
pé do lado esquerdo, enquadrado em 60%). Uma camada só, fixa na tela
(`components/ui/FundoMarca.tsx`, no layout): o conteúdo rola por cima e toda dobra mostra um
pedaço dela, inclusive o blog.

- **Apagada, mas nítida:** opacidade 0,36 sobre o night. O traço do arco é nítido e azul-claro (o
  script comprime o branco dele), não desfocado. Histórico: a 1ª versão (arco branco nítido a
  100%) ficou "suja" atrás do título; a 2ª (desfoque de 3,2 px + WebP q80 de 2000 px) ficou com
  cara de baixa resolução e manchas no degradê — o Roberto pediu "melhorar qualidade".
- **Por que o arquivo é claro e o escuro vem do CSS:** compressão com perda (AVIF/WebP) deixa
  manchas de 1–2 tons no degradê escuro. Comprimindo a arte clara e escurecendo no navegador, a
  mancha é multiplicada por 0,36 e some. Escurecer no arquivo e comprimir depois mancha.
- **Resolução:** 2880 px de largura cobre tela retina de 1440 px. A arte original tem 2000 px;
  a ampliação é feita no script (Lanczos, depois de limpar os blocos do JPEG com filtro guiado).
- **Seções sem fundo próprio:** as de fundo night ficaram transparentes. As que eram `coal`
  viraram `coal/75`, para manter o ritmo de faixas sem esconder o fundo. Faixa de setores e
  chamada final continuam royal sólido.
- **Véu nas páginas de leitura:** índice do blog `night/40`, post `night/60`, política
  `night/70`, rodapé `night/60`. No topo, um degradê escuro do lado do texto segura o título.
- `h-lvh` na camada evita o pulo da imagem no celular quando a barra do navegador some.

**Nenhuma foto de pessoa no site** (decisão do Roberto, 30/09/2026). Única exceção: os
vídeos de depoimento dos clientes, que ele mandou manter. `og.jpg` é só tipografia.

## Movimento

Faixa de setores em marquee; pinos do mapa entram em sequência; números contam uma vez.
Tudo visível sem JS; `prefers-reduced-motion` desliga.

## Proibido aqui

Foto de pessoa, vidro/blur, grain, preto puro como fundo (o fundo é marinho), texto em
degradê, botão em pílula, número sem fonte, frase do site antigo.
