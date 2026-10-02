# Pauta do blog (SEO)

> O blog existe para trazer busca orgânica para o site. A regra é ganhar buscas **locais e de
> nicho**, onde a Lone tem experiência real, em vez de disputar termos genéricos com agência
> nacional. Volume de busca **não foi medido** (sem Keyword Planner/Semrush nesta máquina): a
> prioridade abaixo é por intenção e encaixe com os clientes da Lone. Depois de publicar, validar
> no Google Search Console (consultas e impressões reais) e reordenar.

## Regras de cada post

- Uma palavra-chave principal por post, no título, no primeiro parágrafo, num subtítulo e no
  `palavraChave` de `src/lib/blog.ts`.
- 900–1.500 palavras quando a busca pede explicação; resposta direta no primeiro parágrafo.
- **Todo número de mercado com fonte** no campo `fontes` (aparece no fim do post e no JSON-LD).
  Nada de número sem link. Dado de cliente só com autorização.
- Experiência real da Lone (como a gente faz), nunca promessa de resultado.
- Link para outro post e para o formulário (o post já fecha com a chamada).
- Nada gerado em massa: o Google pune "conteúdo em escala" sem valor (política de spam de 2024).

## Pauta (ordem sugerida)

| # | Post | Palavra-chave | Intenção | Status |
|---|------|---------------|----------|--------|
| 1 | Marketing na Região dos Lagos: o mercado de Maricá a Macaé em números | marketing digital Região dos Lagos | local / comercial | rascunho com fontes (02/10) |
| 2 | Ideias de marketing para loja de material de construção | ideias de marketing para loja de material de construção | nicho / informacional | no ar (02/10); a busca comercial ficou com /marketing-para/lojas-de-material-de-construcao |
| 2b | O marketing digital é uma furada? | marketing digital é furada | confiança (aparece em 9 das 11 buscas locais) | no ar (02/10) |
| 3 | Como a Lone usa IA no marketing (e onde ela não entra) | IA no marketing para pequenas empresas | informacional | rascunho com fontes |
| 4 | Painel de anúncios: os 4 números que importam | métricas de anúncios no Instagram e Facebook | informacional | rascunho com fontes |
| 5 | Dashboard de crescimento das redes | métricas do Instagram para empresas | informacional | rascunho com fontes |
| 6 | Planejamento e reunião de alinhamento | planejamento de marketing mensal | informacional | rascunho com fontes |
| 7 | Benchmarking de concorrência sem copiar | como analisar concorrentes no Instagram | informacional | rascunho com fontes |
| 8 | Agência de marketing em Cabo Frio: como escolher | agência de marketing em Cabo Frio | local / comercial | pauta |
| 9 | Tráfego pago para empresas de Macaé e Rio das Ostras | tráfego pago Macaé | local / comercial | pauta |
| 10 | Atendimento no WhatsApp: script e tempo de resposta | script de vendas no WhatsApp | informacional | pauta |
| 11 | CRM para WhatsApp: por que a planilha não dá conta | CRM para WhatsApp | comercial | pauta (Âncora) |
| 12 | Perfil da empresa no Google: o guia para negócio local | Google Meu Negócio para loja | informacional / local | pauta |
| 13 | Marketing para loja de tintas | marketing para loja de tintas | nicho | pauta |
| 14 | Marketing para farmácia de manipulação | marketing para farmácia de manipulação | nicho | pauta — exige checar regras da Anvisa e do CFF antes |
| 15 | Marketing para escritório de contabilidade | marketing para contabilidade | nicho | pauta — exige checar o código de ética do CFC antes |

## Dados de mercado já levantados

- **Região (10 cidades com cliente):** 1.244.491 moradores (IBGE, Censo 2022, tabela 4709);
  55.681 empresas e outras organizações atuantes, 58.067 unidades locais e 438.162 pessoas
  ocupadas (IBGE, Cadastro Central de Empresas 2024, tabela 9509). "Empresas e outras
  organizações" inclui órgãos públicos e entidades sem fins lucrativos — citar assim.
- Os demais dados (WhatsApp, Instagram, comportamento de compra, IA, varejo de construção) estão em
  [BLOG-FONTES.md](BLOG-FONTES.md), com link, e na lista `fontes` de cada post.

## Rotina sugerida (quando o site estiver no ar)

Dois posts por mês. A IA escreve o rascunho a partir desta pauta e dos dados com fonte; o
Roberto aprova; só então o post entra em `src/lib/blog.ts` e o site é publicado.
