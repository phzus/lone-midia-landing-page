# 0008 — v3: sem foto, nada do site antigo, azul das artes do Instagram

**Status:** Aceito (aguarda aprovação da prévia)
**Data:** 2026-09-30

## Contexto
O Roberto viu a prévia da v2 ([ADR 0007](0007-redesign-v4-azul-barlow.md)) e pediu para
"repaginar total": tirar as fotos dos sócios, tirar tudo o que ainda vinha do site antigo
(textos, "Lone Growth", mote, chamada final) e usar o azul das artes do Instagram
("essa cor das artes"). Do site antigo, só os vídeos de depoimento ficam.

## Decisão
1. **Paleta medida nas artes** (royal `#1F4BFA`, marinho `#031248`), fundo marinho em vez de
   preto, e os dois recursos gráficos das artes: tarja branca com palavra azul e caixa azul
   com texto branco.
2. **Topo só com tipografia**, no molde da V4 ("MARKETING QUE / VIRA VENDA").
3. **Soluções em abas** (Mídia, Conteúdo, Vendas, CRM), cada uma com um cartão de exemplo
   rotulado no lugar de foto. O Âncora vira a aba CRM.
4. **Ordem da V4:** soluções → formulário → clientes → setores → números + mapa → vídeos →
   dúvidas.
5. **Texto novo do zero**; números: R$ 70 mi, +200 atendidos (arte do Instagram), +70 ativos.
6. Botões retangulares em caixa alta; formulário com campos brancos e a pergunta dentro.

## Consequências
- Saem `Metodo`, `Ancora`, `Entregaveis` e os arquivos `public/team`, `public/hero`,
  `public/icons`, `public/misc`.
- Trocar a cor de novo é mexer só nos tokens de `globals.css`.
