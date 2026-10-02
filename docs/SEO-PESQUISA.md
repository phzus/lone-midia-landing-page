# SEO — o que o empresário pesquisa e o que o site responde

> Pesquisa de 02/10/2026, feita a pedido do Roberto ("quero um SEO muito bom de pesquisa,
> entendendo o que o empresário pesquisa quando busca uma assessoria de marketing, da região e do
> Brasil"). Dados brutos em [pesquisa/](pesquisa/): autocompletar do Google, concorrência por cidade
> (buscas reais no Google, feitas de Búzios) e dados das 10 cidades com fonte ([SEO-CIDADES.md](SEO-CIDADES.md)).
> Volume de busca **não** foi medido (sem Keyword Planner/Semrush); depois de publicado, validar no
> Search Console e reordenar.

## O que a pesquisa mostrou

1. **Ninguém digita "assessoria de marketing".** O autocompletar do Google não sugere nada para
   nenhuma frase com "assessoria". O empresário escreve **"agência de marketing" + cidade** (há
   sugestão para 8 das 10 cidades; Arraial do Cabo e Iguaba Grande não têm nenhuma). Decisão:
   títulos e H1 com "agência de marketing"; "assessoria de marketing e vendas" fica no texto e na marca.
2. **Na busca local, o topo é da ficha do Google**, não do site: o pacote de 3 empresas do mapa
   aparece acima dos resultados em todas as cidades, e ganha quem tem mais avaliações (B&L em Cabo
   Frio com 139; a Lone tem 18). A Lone não aparece em nenhum pacote local nem no orgânico das 11
   buscas por cidade. → [PERFIL-GOOGLE.md](PERFIL-GOOGLE.md).
3. **O orgânico local é fraco**: páginas-modelo de agências de fora com o nome da cidade trocado,
   perfis de Instagram e diretórios (oHub). Página de cidade com dado real, cliente da cidade e
   preço ganha disso.
4. **Preço é a pergunta nº 1**: "quanto custa contratar uma agência de marketing?" em 9 das 11 buscas
   locais; "quanto custa 1 mês de tráfego pago?" em 8. Nenhuma agência local mostra preço. "O
   marketing digital é uma furada?" aparece em 9 das 11.
5. **Nas buscas nacionais, a resposta de IA do Google vem primeiro**; abaixo dela ganham guias longos
   com subtítulos em forma de pergunta e resposta direta. Daí o `llms.txt` e os FAQs com resposta
   na primeira frase.
6. **Ramos com procura** (autocompletar): material de construção, energia solar, loja física/comércio
   local, contabilidade, clínica de estética, pet shop, farmácia de manipulação, distribuidora.

## O que foi construído (no ar em 02/10/2026)

| Página | Busca que quer ganhar |
|---|---|
| `/agencia-de-marketing` | agência de marketing Região dos Lagos (hub: mapa, tabela das 10 cidades) |
| `/agencia-de-marketing/<cidade>` ×8 | agência de marketing + Cabo Frio, Macaé, Rio das Ostras, Maricá, Araruama, São Pedro da Aldeia, Saquarema, Búzios |
| `/trafego-pago` | agência de tráfego pago |
| `/social-media` | social media para empresas |
| `/consultoria-comercial` | consultoria comercial (o que faz, como funciona, para empresas) |
| `/crm-para-whatsapp` | CRM para WhatsApp |
| `/marketing-para/lojas-de-material-de-construcao` | marketing para material de construção |
| `/marketing-para/energia-solar` | agência de marketing para energia solar |
| `/marketing-para/loja-fisica` | marketing para loja física, como atrair clientes para loja física |
| `/calculadora-de-trafego-pago` | quanto investir em tráfego pago (por dia, por mês, para ter retorno) |
| `/quanto-custa-agencia-de-marketing` | quanto custa uma agência de marketing (RD Station + SINAPRO) |
| Post renomeado `/blog/ideias-de-marketing-para-loja-de-material-de-construcao` | ideias de marketing para loja de material de construção (o endereço antigo redireciona) |

Regras das páginas (código em `src/lib/seo/`): cada cidade tem números do IBGE, economia local com
fonte, o que muda no marketing ali e só cita cliente com cidade confirmada — página trocando só o
nome da cidade é "doorway" para o Google. PIB fica de fora (em 6 das 10 cidades é inflado pelo
petróleo no mar). Formulário em todas as páginas (o `landingPath` do envio diz na planilha de onde
veio o pedido). Rodapé com links para todas; mapa do site, imagem de compartilhamento por página,
JSON-LD Service + BreadcrumbList + FAQPage, `llms.txt`.

Ficaram de fora por enquanto: contabilidade e estética (dominadas por agências nichadas e com regra
de publicidade dos conselhos), pet shop, farmácia de manipulação (a RDC 67/2007 da Anvisa restringe
publicidade de manipulados — conferir na norma antes), páginas de Arraial e Iguaba.

## O que depende do Roberto (por ordem de impacto)

1. **Ficha do Google** — campanha de avaliações, descrição, área de atendimento, serviços, fotos e
   posts. Kit pronto em [PERFIL-GOOGLE.md](PERFIL-GOOGLE.md). É o que decide a busca "perto de mim".
2. ~~**Search Console**~~ — feito em 02/10 na conta da Lone (verificação por arquivo HTML, sitemap
   enviado, indexação da home pedida). Falta pedir indexação das páginas novas principais.
3. **Preço "a partir de"** — nenhuma agência da região mostra preço; um "a partir de R$ X" na página
   de preço e nas cidades seria diferencial. Só com o número dele.
4. **Clientes por cidade** — hoje só Cabo Frio (Max), Araruama (Armazém do Ferro, Araruama Tintas,
   Bruno Tintas), Rio das Ostras (Hentzy) e Saquarema/Maricá (Bazar Ribeiro) têm cliente nomeado.
   Com a lista de quem é de Macaé, São Pedro e Búzios, as páginas ficam mais fortes.
5. **Diretórios gratuitos** — oHub (aparece em 8 das 12 buscas locais), Solutudo, Encontra Cabo
   Frio, Telelistas, Negócios Rio. Cadastro é dele (criação de conta).
6. **Instagram** — nome do perfil/bio com "Agência de marketing · Região dos Lagos": perfis de
   Instagram aparecem no orgânico do Google em 10 das 11 buscas por cidade.

## Rotina sugerida

- Mensal: olhar no Search Console as consultas e páginas que mais aparecem; ajustar título e FAQ.
- Duas novas peças por mês, nesta ordem: contabilidade (depois de checar o código de ética do CFC),
  "o marketing digital é uma furada?", clínica de estética (regras do CFM), pet shop.
- Trimestral: atualizar os números (IBGE solta CEMPRE e estimativas uma vez por ano) e a pesquisa
  de concorrência com `scripts/autocompletar.py`.
