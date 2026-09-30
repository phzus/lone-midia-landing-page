# Design — Lone Mídia (v2, set/2026)

> Substitui a direção "noir cinematográfico" (junho/2026). Motivo: o Roberto achou o
> site "feio e mal construído" e pediu para espelhar o **site da V4 Company**
> (30/09/2026): parede de clientes, números com mapa e a cor da marca usada com força.
> A direção antiga (vidro, grain, glow, preço embaralhado) fica como anti-referência.

## Contrato da direção

- **TESE:** a Lone é venda, não "presença digital". A página prova isso com número,
  logo e vídeo de cliente antes de pedir qualquer coisa, e recusa o padrão de agência
  (fundo escuro com brilho azul, cartão de vidro, frase motivacional).
- **MUNDO:** preto quase puro, **azul Lone #0040FF como cor comprometida** (barra do
  topo, faixa de setores, seção inteira do Âncora, botões, palavra de destaque,
  pinos do mapa). Títulos em grotesca condensada, caixa alta, pesada (Barlow
  Condensed 800); corpo em Barlow. Molduras retas de 1px azul, cantos de 20px.
- **HISTÓRIA:** o visitante entende "tráfego que vira caixa", vê os sócios, vê 21
  marcas locais, vê R$ 70 mi e a Região dos Lagos coberta de pinos, entende que
  anúncio + comercial + CRM é uma engrenagem só, ouve cliente real e pede o
  diagnóstico.
- **PRIMEIRA DOBRA:** barra azul fixa com logo, menu e botão branco; à esquerda
  título gigante condensado com "CAIXA" em azul, subtítulo, dois botões e a linha
  de corte (R$ 100 mil/mês); à direita os dois sócios recortados saindo de cima de
  um bloco azul (que em ≥ 1024px sangra até a borda direita e forma uma região única com a faixa
  de setores), com duas provas brancas (+R$ 70 mi, +70 clientes) presas ao bloco.
- **FORMA:** o cânone da categoria, escolhido pelo cliente (V4 como régua de
  acabamento), executado com a identidade da Lone. Momento próprio: o mapa da
  Região dos Lagos desenhado com a malha do IBGE e a Lagoa de Araruama.

## Cor

Estratégia **comprometida**: o azul ocupa regiões inteiras (barra do topo, faixa de
setores, seção do Âncora, faixa final), não só acentos.

| Token | Hex | Papel | Contraste |
|---|---|---|---|
| `--color-night` | `#09090B` | fundo global | — |
| `--color-coal` | `#101116` | seção alternada, painel | — |
| `--color-panel` | `#0B0F24` | painel com tinta azul (cartões do método, formulário) | — |
| `--color-brand` | `#0040FF` | azul da marca: superfícies, botões, pinos, display ≥ 24px | branco sobre ele 6,6:1 · ele sobre o preto 3,0:1 (só display) |
| `--color-brand-hi` | `#2E62FF` | hover do botão azul; palavra de destaque sobre `coal` | 3,9:1 sobre coal |
| `--color-brand-ink` | `#7A98FF` | azul para **texto pequeno** sobre preto | 7,4:1 |
| `--color-brand-deep` | `#001A80` | sombra/borda inferior do botão azul, fundo de chip no azul | — |
| `--color-ink` | `#FFFFFF` | texto principal | 19,9:1 |
| `--color-ink-soft` | `#B4B8C2` | parágrafo | 10:1 |
| `--color-ink-mute` | `#7C808B` | legenda, rótulo | 5,0:1 |
| `--color-on-brand-soft` | `#DCE4FF` | texto secundário sobre o azul (tinta do próprio azul, nunca cinza) | 5,2:1 |
| `--color-strike` | `#FF5A5A` | erro de formulário | — |
| `--color-success` | `#3DD68C` | sucesso do formulário | — |

Regras: azul puro nunca em texto menor que 24px sobre preto (use `brand-ink`). Sobre `coal`
(#101116) o azul puro cai para 2,85:1 — palavra de destaque em título usa `brand-hi` (#2E62FF,
3,9:1). Link pequeno sobre painel usa `brand-ink`. Foco de campo: `brand-ink`.
Fios e divisores: `white/10` (utilitário do Tailwind, sem token próprio).
Verde só no ícone de WhatsApp e no sucesso do formulário.

## Tipografia

- **Display:** Barlow Condensed 700/800, caixa alta, `line-height .9–1`,
  tracking `-0.01em` (condensada não aceita tracking muito negativo). Escala:
  hero `clamp(3.4rem, 9.5vw, 6rem)`; H2 `clamp(2.4rem, 5vw, 3.75rem)`; número
  principal `clamp(3.5rem, 9vw, 6rem)`, demais `clamp(2.4rem, 6vw, 4.25rem)`,
  sempre `whitespace-nowrap`.
- **Corpo:** Barlow 400/500/600, 16–19px, `line-height 1.6`, medida ≤ 65ch.
- As duas via `next/font/google` (baixadas no build, servidas pelo próprio site,
  sem requisição ao Google em runtime). A Helvetica Now Display do briefing antigo
  nunca chegou (licença); se chegar, entra no lugar da Barlow do corpo.
- Um único rótulo recorrente: o **kicker azul** em caixa alta pequena só nas seções
  que abrem um capítulo (hero, método, diagnóstico). Clientes abre com o ícone de
  pessoas + título + fio, como na V4; o Âncora abre com o próprio logo.

## Componentes

- **Botão primário:** pílula azul `#0040FF`, texto branco 600, borda inferior
  `brand-deep`, sombra com deslocamento; hover `brand-hi`. Sobre o azul, o botão
  inverte (branco com texto azul).
- **Botão secundário:** contorno branco 1px, texto branco.
- **Moldura:** 1px `rgba(0,64,255,.45)` sobre `panel`, raio 20px (ecoa os cartões
  de borda vermelha da V4). Nada de vidro/blur decorativo.
- **Seta de prova:** ícone ↗ azul diante de cada número (assinatura da V4 traduzida).
- **Divisor de seção:** fio de 1px com degradê transparente → azul → transparente
  sob o título da parede de clientes.
- **Grade emoldurada:** `.moldura` + `gap-px` + `bg-white/10` com células no fundo da
  seção — usada no método (4 passos) e na parede de clientes (21 logos em 3×7 / 7×3,
  sem linha pela metade).
- **Pino do mapa:** gota azul com borda branca e número da cidade; no celular cresce
  1,5× e a legenda numerada fica embaixo do mapa.
- **CTA único:** os botões de ação dizem "Quero meu diagnóstico gratuito" (no topo,
  a versão curta "Diagnóstico gratuito") e levam a `#formulario` — o próprio
  formulário, não o topo da seção, que no celular fica 760px acima do 1º campo.

## Movimento

Um gesto: elementos já visíveis por padrão; o mapa acende os pinos em sequência
quando entra na tela, e os números contam uma vez. Marquee lento na faixa de
setores. Nada some ao carregar sem JS. `prefers-reduced-motion` desliga tudo.

## Imagem

- Sócios: PNG recortado (`public/team/`), sempre inteiro, sem filtro.
- Logos de clientes: versão branca gerada de `public/logos/` para
  `public/clientes/` (alfa a partir da luminância; ver `docs/PROGRESSO.md`).
- Mapa: SVG gerado da malha do IBGE + Lagoa de Araruama (OSM) —
  `scripts/gera-mapa.py` → `src/lib/mapa-lagos.ts`.

## Proibido aqui

Vidro/blur decorativo, grain, glow sem deslocamento, texto em degradê, preço
embaralhado, cartões iguais de ícone+título+texto como estrutura da página,
número sem fonte.
