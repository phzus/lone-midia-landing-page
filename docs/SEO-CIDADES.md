# Dados das 10 cidades — páginas locais da Lone Mídia

Levantamento de 02/10/2026. Números do IBGE puxados da API oficial (servicodados.ibge.gov.br) e conferidos; fatos econômicos com link para a fonte. Os dados completos, com URL de cada número, estão em `cidades.json`.

## Tabela comparativa

| Cidade | Pop. Censo 2022 | Cresc. 2010–22 | Estimativa 2026 | Empresas e org. 2024 | Unid. locais 2024 | Pessoal ocupado 2024 | Salário médio 2024 | PIB 2023 | PIB per capita 2023 | Maior atividade (VA 2021) |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| Maricá | 197.277 | 54,9% | 212.703 | 6.108 | 6.324 | 43.759 | 2,5 SM (R$ 3.590) | R$ 134,1 bi | R$ 679.714 | Ind. extrativas |
| Saquarema | 89.559 | 20,5% | 95.355 | 5.469 | 5.578 | 28.327 | 2,0 SM (R$ 2.800) | R$ 64,7 bi | R$ 722.442 | Ind. extrativas |
| Araruama | 129.671 | 15,5% | 137.922 | 5.100 | 5.259 | 35.588 | 1,7 SM (R$ 2.348) | R$ 13,2 bi | R$ 101.458 | Demais serviços |
| Iguaba Grande | 27.920 | 22,2% | 29.681 | 775 | 782 | 5.947 | 1,9 SM (R$ 2.613) | R$ 0,8 bi | R$ 29.178 | Adm. pública |
| São Pedro da Aldeia | 104.029 | 18,5% | 110.735 | 3.480 | 3.622 | 22.083 | 2,1 SM (R$ 2.896) | R$ 3,4 bi | R$ 32.289 | Adm. pública |
| Cabo Frio | 222.161 | 19,3% | 236.772 | 11.831 | 12.387 | 66.260 | 1,8 SM (R$ 2.474) | R$ 17,0 bi | R$ 76.361 | Ind. extrativas |
| Arraial do Cabo | 30.986 | 12,7% | 32.835 | 1.484 | 1.538 | 10.491 | 1,7 SM (R$ 2.349) | R$ 9,3 bi | R$ 301.277 | Ind. extrativas |
| Armação dos Búzios | 40.006 | 45,2% | 44.365 | 3.344 | 3.499 | 21.674 | 1,7 SM (R$ 2.432) | R$ 5,0 bi | R$ 125.472 | Ind. extrativas |
| Rio das Ostras | 156.491 | 48,1% | 168.626 | 6.753 | 6.995 | 43.587 | 3,5 SM (R$ 5.011) | R$ 10,6 bi | R$ 67.735 | Ind. extrativas |
| Macaé | 246.391 | 19,2% | 264.583 | 11.337 | 12.083 | 160.446 | 5,6 SM (R$ 7.939) | R$ 22,4 bi | R$ 90.892 | Demais serviços |

Fontes: Censo 2022 (SIDRA 4709), Censo 2010 compatibilizado (4709, var. 5936), Estimativas de População (6579), CEMPRE 2024 (9509), PIB dos Municípios (5938 e base de dados 2010–2023 do IBGE). Média Brasil do salário médio em 2024: 2,8 SM (R$ 3.932,45).

## Como ler cada número (definições exatas)

- **populacao2022** — Censo 2022, população residente (tabela 4709, var. 93). Data de referência: 1º/8/2022.
- **populacao2010** — Censo 2010, população residente como publicada (tabela 1378, var. 93).
- **populacao2010Compatibilizada** — População de 2010 ajustada aos limites municipais de 2022 = população 2022 − variação absoluta (tabela 4709, var. 5936). É a base oficial do IBGE para comparar 2010 e 2022.
- **crescimentoPct** — Cálculo nosso: (pop. 2022 ÷ pop. 2010 compatibilizada − 1) × 100. O campo crescimentoPctSemCompatibilizar usa a tabela 1378; a diferença é de no máximo 0,9 ponto (Arraial do Cabo: 12,7% x 11,8%).
- **taxaCrescimentoAnualPct** — Taxa de crescimento geométrico anual 2010–2022 publicada pelo IBGE (tabela 4709, var. 10605).
- **populacaoEstimada** — Estimativa do IBGE para 1º de julho de cada ano (tabela 6579). Desde 2024 parte do Censo 2022 ajustado pela Pesquisa de Pós-Enumeração, por isso fica acima da contagem do Censo. 2025 e 2026 atualizados em 28/08/2026.
- **empresas2024** — CEMPRE 2024, "número de empresas e outras organizações atuantes" (tabela 9509, var. 367). INCLUI órgãos da administração pública, entidades empresariais e entidades sem fins lucrativos com CNPJ ativo; EXCLUI MEI. Série nova desde 2022, não comparável com 2007–2021.
- **unidadesLocais2024** — Endereços de atuação (filiais incluídas) localizados no município (var. 706).
- **pessoalOcupado2024** — Pessoal ocupado total em 31/12/2024 nas unidades do município: assalariados + sócios e proprietários (var. 707). Conta onde a pessoa trabalha, não onde mora.
- **salarioMedioSM** — Salário médio mensal em salários mínimos (var. 1606) pago pelas unidades locais do município; média Brasil 2024 = 2,8 SM (R$ 3.932,45).
- **pib** — PIB a preços correntes de 2023, em reais (tabela 5938 vem em mil reais).
- **pibPerCapita** — PIB 2023 ÷ população; para 2023 o IBGE usou a população do Censo 2022 (ex.: Saquarema 89.559).
- **atividadesMaiorValorAdicionado2021** — As três atividades de maior valor adicionado bruto em 2021, na ordem. A divulgação 2022–2023 do IBGE só trouxe PIB total e per capita por município, sem quebra por atividade.

> **Cuidado com o PIB.** Em Maricá, Saquarema, Arraial do Cabo, Búzios, Cabo Frio e Rio das Ostras a extração de petróleo no mar atribuída ao município era a maior atividade do PIB em 2021; em Araruama e Macaé aparecia em 3º lugar. PIB e PIB per capita altos ali NÃO significam comércio local grande nem renda alta da população. Para falar do mercado local, prefira empresas, pessoal ocupado e salário médio (CEMPRE).

## O que dá para usar em cada página

Rankings dentro da lista (cálculo nosso sobre dados do IBGE):

- Maior crescimento 2010–2022: Maricá (54,9%), Rio das Ostras (48,1%), Armação dos Búzios (45,2%)
- Maior salário médio: Macaé (5,6 SM), Rio das Ostras (3,5 SM), Maricá (2,5 SM)
- Mais empresas por mil habitantes (empresas 2024 ÷ estimativa 2024): Armação dos Búzios (78,8), Saquarema (57,4), Cabo Frio (49,7)
- Maior alta no nº de empresas 2022→2024: Maricá (17,9%), Rio das Ostras (16,0%), Iguaba Grande (15,8%)

### Maricá (`marica`, IBGE 3302700)

Censo 2022: 197.277 hab. · Estimativas: 2024 211.986, 2025 212.470, 2026 212.703 · CEMPRE 2024: 6.108 empresas e organizações, 43.759 pessoas ocupadas (36.122 assalariadas) · Atividades de maior VA em 2021: Ind. extrativas > Demais serviços > Adm. pública

Distritos (Censo 2022, tabela 9923): Maricá 79.176; Itaipuaçu 59.470; Inoã 35.709; Ponta Negra 22.922

**Fatos**

- A população cresceu 54,9% entre os Censos de 2010 e 2022 (3,71% ao ano), o maior crescimento entre as dez cidades; o número de empresas e organizações atuantes subiu 17,9% de 2022 a 2024, também o maior da lista. — [IBGE, Censo 2022 (tabela 4709) e CEMPRE (tabela 9509); comparação entre as cidades e variação: cálculo nosso](https://sidra.ibge.gov.br/tabela/4709)
- Maricá teve o 4º maior PIB do Brasil em 2023 (R$ 134,1 bilhões, 1,2% do PIB nacional), à frente de Belo Horizonte e Curitiba. Em 2002 era o 354º. — [IBGE, PIB dos Municípios 2023 (apresentação de divulgação, p. 5)](https://agenciadenoticias.ibge.gov.br/media/com_mediaibge/arquivos/1e2c78c479a33a0071c218abef9afb8b.pdf)
- O PIB é puxado pela extração de petróleo atribuída ao município: em 2021 (último ano com detalhe por atividade), a indústria respondeu por 77,1% do valor adicionado e a atividade de maior peso foi "Indústrias extrativas". O número não mede o comércio local. — [IBGE, PIB dos Municípios (tabela 5938, variável 520; base de dados 2010-2023)](https://sidra.ibge.gov.br/tabela/5938)
- Recebeu R$ 4,24 bilhões em royalties e participações especiais do petróleo em 2024, o equivalente a 63% da receita municipal. — [Estudo do Programa Macrorregional de Caracterização de Rendas Petrolíferas (PMCRP), com dados abertos da ANP, divulgado pela Economia & Negócios em 18/12/2025](https://economianegocios.com.br/2025/12/18/estudo-revela-proporcao-de-royalties-na-receita-municipal-dos-dez-maiores-recebedores-de-rendas-petroliferas-do-brasil/)
- Foi o município que mais recebeu royalties no país entre janeiro e julho de 2026 (R$ 1,907 bilhão), liderando o ranking pelo quarto ano seguido, segundo dados da ANP. — [BandNews FM, 13/08/2026, com dados da ANP](https://www.band.com.br/bandnews-fm/rio-de-janeiro/noticias/marica-lidera-recebimento-de-royalties-de-petroleo-no-pais-202608131806)
- A moeda social Mumbuca, que só circula no comércio da cidade, tinha 80 mil contas e 13 mil estabelecimentos cadastrados em 2023, e já tinha injetado mais de R$ 1 bilhão na economia local em 10 anos. — [Agência Brasil, 29/06/2023 (dados da Secretaria de Economia Solidária de Maricá)](https://agenciabrasil.ebc.com.br/geral/noticia/2023-06/moeda-social-de-marica-completa-dez-anos-com-80-mil-contas-correntes)

**Sazonalidade e datas**

- 31/12: Réveillon 2025/2026 com 10 palcos em vários bairros e queima de fogos simultânea em 7 pontos (Araçatiba, Parque Nanci, Itaipuaçu, Ponta Negra, Barra de Maricá, São José do Imbassaí e Jacaroá). — [Prefeitura de Maricá, 29/12/2025](https://www.marica.rj.gov.br/noticia/reveillon-em-marica-tera-exibicao-especial-do-espetaculo-das-aguas-dancantes-em-aracatiba)
- 26/05: Aniversário do município em 26 de maio (alvará de 26/5/1814). — [INEPAC](http://www.inepac.rj.gov.br/application/assets/img/site/Marica.pdf)

### Saquarema (`saquarema`, IBGE 3305505)

Censo 2022: 89.559 hab. · Estimativas: 2024 95.201, 2025 95.315, 2026 95.355 · CEMPRE 2024: 5.469 empresas e organizações, 28.327 pessoas ocupadas (20.726 assalariadas) · Atividades de maior VA em 2021: Ind. extrativas > Demais serviços > Adm. pública

Distritos (Censo 2022, tabela 9923): Bacaxá 41.913; Saquarema 31.964; Sampaio Correia 15.682

**Fatos**

- Saquarema teve o maior PIB per capita do Brasil em 2023: R$ 722.441,52 por habitante. — [IBGE, PIB dos Municípios 2023, tabela 4 (100 maiores PIB per capita)](https://ftp.ibge.gov.br/Pib_Municipios/2022_2023/xlsx/tabelas_completas_2023.xlsx)
- PIB de R$ 64,7 bilhões em 2023, o 22º maior do país. Em 2021, a indústria (extração de petróleo) respondeu por 76,3% do valor adicionado, então o número não reflete o tamanho do comércio local. — [IBGE, PIB dos Municípios 2023 (tabela 1) e tabela 5938 (2021)](https://ftp.ibge.gov.br/Pib_Municipios/2022_2023/xlsx/tabelas_completas_2023.xlsx)
- Recebeu R$ 2,01 bilhões em royalties e participações especiais em 2024, 66% da receita municipal. — [Estudo PMCRP com dados da ANP, via Economia & Negócios, 18/12/2025](https://economianegocios.com.br/2025/12/18/estudo-revela-proporcao-de-royalties-na-receita-municipal-dos-dez-maiores-recebedores-de-rendas-petroliferas-do-brasil/)
- A etapa brasileira do Circuito Mundial de Surfe (Vivo Rio Pro, WSL) na Praia de Itaúna tem contrato renovado até 2028; a edição de 2025 teve público recorde de 410 mil pessoas, segundo a prefeitura. — [Prefeitura de Saquarema, 11/09/2025](https://www.saquarema.rj.gov.br/saquarema-garante-etapa-do-mundial-de-surfe-ate-2028/)
- O distrito de Bacaxá (41.913 moradores) é mais populoso que o distrito-sede (31.964) — 47% da população do município. — [IBGE, Censo 2022, tabela 9923 (população por distrito)](https://sidra.ibge.gov.br/tabela/9923)

**Sazonalidade e datas**

- junho: Etapa brasileira do Mundial de Surfe (WSL) na Praia de Itaúna em junho; em 2026 a janela prevista no calendário da WSL era 12 a 20 de junho, com contrato até 2028. — [Prefeitura de Saquarema, 11/09/2025](https://www.saquarema.rj.gov.br/saquarema-garante-etapa-do-mundial-de-surfe-ate-2028/)
- 30/08 a 08/09: Círio de Nazareth, celebrado desde 1630: em 2026, de 30 de agosto a 8 de setembro, com movimento em hotéis, restaurantes e comércio. — [ErreJota Notícias, 23/08/2026 (programação da prefeitura e Arquidiocese)](https://errejotanoticias.com.br/saquarema-prepara-396o-cirio-de-nazareth-com-dez-dias-de-fe-tradicao-e-atracoes-culturais/)
- 08/05: Aniversário do município em 8 de maio. — [INEPAC](http://www.inepac.rj.gov.br/application/assets/img/site/Saquarema.pdf)

**Bairros / centros comerciais**

- Bacaxá (2º distrito): Centro comercial do município; 41.913 moradores no Censo 2022. — [Wikipédia (centro comercial) + IBGE tabela 9923 (população)](https://pt.wikipedia.org/wiki/Bacax%C3%A1) *(fonte não oficial)*

### Araruama (`araruama`, IBGE 3300209)

Censo 2022: 129.671 hab. · Estimativas: 2024 137.773, 2025 137.906, 2026 137.922 · CEMPRE 2024: 5.100 empresas e organizações, 35.588 pessoas ocupadas (29.174 assalariadas) · Atividades de maior VA em 2021: Demais serviços > Adm. pública > Ind. extrativas

Distritos (Censo 2022, tabela 9923): Araruama 87.838; Iguabinha 15.143; São Vicente de Paula 13.036; Morro Grande 8.767; Praia Seca 4.887

**Fatos**

- A Lagoa de Araruama, que dá nome à cidade, é o maior sistema lagunar hipersalino em estado permanente da Terra, com cerca de 220 km². — [Geoparque Costões e Lagunas (projeto de geoparque do RJ)](https://www.geoparquecostoeselagunas.com/araruama/)
- Foi o 11º município do Brasil que mais ganhou participação no PIB nacional de 2022 para 2023 (+0,03 ponto percentual); o PIB passou de R$ 9,4 bilhões para R$ 13,2 bilhões. — [IBGE, PIB dos Municípios 2023 (apresentação, p. 12) e tabela 5938](https://agenciadenoticias.ibge.gov.br/media/com_mediaibge/arquivos/1e2c78c479a33a0071c218abef9afb8b.pdf)
- Em 2021, as três atividades de maior valor adicionado foram, em ordem: demais serviços, administração pública e indústrias extrativas. — [IBGE, base de dados do PIB dos Municípios 2010-2023](https://ftp.ibge.gov.br/Pib_Municipios/2022_2023/base/base_de_dados_2010_2023_txt.zip)
- O número de empresas e outras organizações atuantes subiu de 4.494 (2022) para 5.100 (2024), alta de 13,5%. — [IBGE, CEMPRE, tabela 9509 (cálculo da variação: nosso)](https://sidra.ibge.gov.br/tabela/9509)

**Sazonalidade e datas**

- 06/02: Aniversário da cidade (6 de fevereiro) com o Record Sunset Rio: 4 noites de shows gratuitos na orla do Centro, de 5 a 8/02/2026. — [Prefeitura de Araruama, 26/01/2026](https://www.araruama.rj.gov.br/noticia/record-sunset-rio-comemora-os-167-anos-de-araruama-com-quatro-dias-de-grandes-shows-nacionais)

### Iguaba Grande (`iguaba-grande`, IBGE 3301876)

Censo 2022: 27.920 hab. · Estimativas: 2024 29.577, 2025 29.616, 2026 29.681 · CEMPRE 2024: 775 empresas e organizações, 5.947 pessoas ocupadas (5.104 assalariadas) · Atividades de maior VA em 2021: Adm. pública > Demais serviços > Comércio

**Fatos**

- Desmembrado de São Pedro da Aldeia pela Lei Estadual nº 2.407, de 7/6/1995, e instalado em 1/1/1997 — com Búzios, é um dos dois municípios mais novos da lista. — [INEPAC (Instituto Estadual do Patrimônio Cultural), ficha do município](http://www.inepac.rj.gov.br/application/assets/img/site/IguabaGrande.pdf)
- A administração pública é a maior atividade da economia: 51,0% do valor adicionado em 2021, seguida por demais serviços e comércio. — [IBGE, tabela 5938 (variável 528) e base do PIB dos Municípios](https://sidra.ibge.gov.br/tabela/5938)
- O pessoal ocupado em empresas e organizações cresceu de 4.956 (2022) para 5.947 (2024), alta de 20%. — [IBGE, CEMPRE, tabela 9509 (cálculo da variação: nosso)](https://sidra.ibge.gov.br/tabela/9509)
- A população cresceu 22,2% entre os Censos de 2010 e 2022 (taxa de 1,68% ao ano). — [IBGE, Censo 2022, tabela 4709](https://sidra.ibge.gov.br/tabela/4709)

**Sazonalidade e datas**

- 01 a 08/06: Aniversário de emancipação em 8 de junho; em 2026 (31 anos) a programação foi de 1 a 8 de junho com shows gratuitos. — [Prefeitura de Iguaba Grande, 26/05/2026](https://iguaba.rj.gov.br/iguaba-grande-celebra-31-anos-com-programacao-especial-entre-os-dias-1o-e-8-de-junho/)

### São Pedro da Aldeia (`sao-pedro-da-aldeia`, IBGE 3305208)

Censo 2022: 104.029 hab. · Estimativas: 2024 110.556, 2025 110.677, 2026 110.735 · CEMPRE 2024: 3.480 empresas e organizações, 22.083 pessoas ocupadas (17.980 assalariadas) · Atividades de maior VA em 2021: Adm. pública > Demais serviços > Comércio

**Fatos**

- Sede da Base Aérea Naval de São Pedro da Aldeia, criada pelo Decreto nº 58.378, de 10/5/1966, e subordinada ao Comando da Força Aeronaval da Marinha. — [Acervo Arquivístico da Marinha do Brasil](https://arquivodamarinha.marinha.mil.br/index.php/base-aerea-naval-de-sao-pedro-da-aldeia)
- A cidade se apresenta como "Morada da Aviação Naval" (nome de exposição da Força Aeronaval com a prefeitura). — [Prefeitura de São Pedro da Aldeia, 08/08/2022](https://pmspa.rj.gov.br/exposicao-aberta-em-sao-pedro-da-aldeia-celebra-historia-da-aviacao-naval/)
- A administração pública é a atividade de maior valor adicionado (34,5% em 2021), seguida por demais serviços e comércio. — [IBGE, tabela 5938 (variável 528) e base do PIB dos Municípios](https://sidra.ibge.gov.br/tabela/5938)
- Município criado pelo Decreto Estadual nº 35, de 17/12/1892, desmembrado de Cabo Frio. — [INEPAC, ficha do município](http://www.inepac.rj.gov.br/application/assets/img/site/SaoPedrodaAldeia.pdf)

**Sazonalidade e datas**

- 29/06: Dia do padroeiro São Pedro em 29 de junho, com procissão marítima e terrestre do Porto da Aldeia até o Centro. — [Prefeitura de São Pedro da Aldeia, 26/06/2026](https://pmspa.rj.gov.br/sao-pedro-da-aldeia-celebra-o-dia-do-padroeiro-nesta-segunda-feira-29/)
- 16/05: Aniversário do município em 16 de maio. — [INEPAC](http://www.inepac.rj.gov.br/application/assets/img/site/SaoPedrodaAldeia.pdf)

### Cabo Frio (`cabo-frio`, IBGE 3300704)

Censo 2022: 222.161 hab. · Estimativas: 2024 238.166, 2025 238.438, 2026 236.772 · CEMPRE 2024: 11.831 empresas e organizações, 66.260 pessoas ocupadas (52.743 assalariadas) · Atividades de maior VA em 2021: Ind. extrativas > Demais serviços > Adm. pública

Distritos (Censo 2022, tabela 9923): Cabo Frio 150.140; Tamoios 72.021

**Fatos**

- A Rua dos Biquínis, no bairro da Gamboa, reúne mais de 100 lojas de moda praia e é citada pela prefeitura como o maior shopping de moda praia a céu aberto do mundo, segundo o Guinness. — [Secretaria de Turismo de Cabo Frio (página da Rua dos Biquínis, publicada em 23/03/2022)](https://turismo.cabofrio.rj.gov.br/rua-dos-biquinis-2/)
- Em 2018, a associação da Rua dos Biquínis contava 120 lojas e estimava de 12.500 a 15 mil empregos ligados ao polo. — [Prefeitura de Cabo Frio, 20/04/2018 (dado da Associação da Rua dos Biquínis)](https://cabofrio.rj.gov.br/polo-moda-praia-fortalece-economia-de-cabo-frio/)
- Recebeu por lei estadual, em 2017, o título de Capital da Moda Praia do Estado do Rio de Janeiro. — [Folha dos Lagos, 08/04/2017](https://www.folhadoslagos.com/economia/cabo-frio-e-nomeada-capital-da-moda-praia-do-estado-do-rio-de-janeiro/6685/)
- O distrito de Tamoios tem 72.021 moradores, 32% da população da cidade. — [IBGE, Censo 2022, tabela 9923](https://sidra.ibge.gov.br/tabela/9923)
- Criada por alvará de 13/11/1615, é a cidade mais antiga das dez da lista. — [INEPAC, ficha do município](http://www.inepac.rj.gov.br/application/assets/img/site/CaboFrio.pdf)

**Sazonalidade e datas**

- 29 a 31/12: Réveillon 2025/2026 com três dias de festa (29 a 31/12) e público estimado pela prefeitura em 1,5 milhão de pessoas na Praia do Forte e em Tamoios. — [Prefeitura de Cabo Frio, 01/01/2026](https://noticias.cabofrio.rj.gov.br/cabo-frio-celebra-a-chegada-de-2026-com-maior-reveillon-da-historia/)
- 13/11: Aniversário da cidade em 13 de novembro (fundação em 1615). — [INEPAC](http://www.inepac.rj.gov.br/application/assets/img/site/CaboFrio.pdf)

**Bairros / centros comerciais**

- Gamboa (Rua dos Biquínis): Polo de moda praia com mais de 100 lojas. — [Secretaria de Turismo de Cabo Frio](https://turismo.cabofrio.rj.gov.br/rua-dos-biquinis-2/)

### Arraial do Cabo (`arraial-do-cabo`, IBGE 3300258)

Censo 2022: 30.986 hab. · Estimativas: 2024 32.794, 2025 32.822, 2026 32.835 · CEMPRE 2024: 1.484 empresas e organizações, 10.491 pessoas ocupadas (8.877 assalariadas) · Atividades de maior VA em 2021: Ind. extrativas > Demais serviços > Adm. pública

**Fatos**

- A Reserva Extrativista Marinha do Arraial do Cabo, criada em 1997 para proteger a pesca artesanal, tem 51.601,46 hectares, incluindo a faixa marinha de três milhas da costa. — [ICMBio](https://www.gov.br/icmbio/pt-br/assuntos/biodiversidade/unidade-de-conservacao/unidades-de-biomas/marinho/lista-de-ucs/resex-marinha-do-arraial-do-cabo)
- Os royalties e participações especiais (R$ 547,3 milhões em 2024) equivaleram a 72% da receita municipal — a maior dependência proporcional entre os dez maiores recebedores do país. — [Estudo PMCRP com dados da ANP, via Economia & Negócios, 18/12/2025](https://economianegocios.com.br/2025/12/18/estudo-revela-proporcao-de-royalties-na-receita-municipal-dos-dez-maiores-recebedores-de-rendas-petroliferas-do-brasil/)
- PIB per capita de R$ 301.277 em 2023, o 22º maior do Brasil — efeito da extração de petróleo atribuída ao município (em 2021, indústrias extrativas eram a maior atividade). — [IBGE, PIB dos Municípios 2023, tabela 4](https://ftp.ibge.gov.br/Pib_Municipios/2022_2023/xlsx/tabelas_completas_2023.xlsx)
- Emancipado de Cabo Frio pela Lei Estadual nº 839, de 13/5/1985. — [INEPAC, ficha do município](http://www.inepac.rj.gov.br/application/assets/img/site/ArraialdoCabo.pdf)

**Sazonalidade e datas**

- dezembro a março: No verão 2026 a Secretaria de Turismo projetou população 10 a 15 vezes maior (cerca de 450 mil pessoas), até 700 mil por dia perto do Réveillon e 95% de ocupação hoteleira. — [Lagos Informa, 23/12/2025, com dados da Secretaria de Turismo](https://lagosinforma.com.br/cidades/arraialdocabo/arraial-do-cabo-pode-receber-700-mil-pessoas-no-reveillon-e-projeta-hoteis-cheios-no-verao-de-2026/)
- 13/05: Aniversário do município em 13 de maio. — [INEPAC](http://www.inepac.rj.gov.br/application/assets/img/site/ArraialdoCabo.pdf)

### Armação dos Búzios (`buzios`, IBGE 3300233)

Censo 2022: 40.006 hab. · Estimativas: 2024 42.442, 2025 42.527, 2026 44.365 · CEMPRE 2024: 3.344 empresas e organizações, 21.674 pessoas ocupadas (17.692 assalariadas) · Atividades de maior VA em 2021: Ind. extrativas > Demais serviços > Adm. pública

**Fatos**

- Emancipado de Cabo Frio em 12/11/1995 (Lei Estadual nº 2.498, de 28/12/1995; instalado em 1/1/1997). — [Portal da Transparência de Búzios (história) e INEPAC](https://transparencia.buzios.rj.gov.br/omunicipio)
- A visita de Brigitte Bardot em 1964 intensificou a transformação da vila de pescadores em balneário internacional, frequentado sobretudo por franceses e argentinos, segundo o histórico oficial do município. — [Portal da Transparência de Búzios (história)](https://transparencia.buzios.rj.gov.br/omunicipio)
- A temporada de cruzeiros 2025/2026 (outubro a abril) trouxe cerca de 300 mil turistas, segundo a Secretaria de Turismo. — [ABIH-RJ, 08/04/2026, com dados da Secretaria de Turismo de Búzios](https://abihrj.com.br/noticias/temporada-de-cruzeiros-em-buzios-2025-2026-termina-com-recorde-de-300-mil-turistas)
- Tem a maior densidade de empresas da lista: 3.344 empresas e organizações atuantes em 2024, cerca de 79 por mil habitantes. — [IBGE, CEMPRE (tabela 9509) e Estimativas de População 2024 (tabela 6579); razão calculada por nós](https://sidra.ibge.gov.br/tabela/9509)
- A população cresceu 45,2% entre os Censos de 2010 e 2022 (3,15% ao ano). — [IBGE, Censo 2022, tabela 4709](https://sidra.ibge.gov.br/tabela/4709)

**Sazonalidade e datas**

- 20/12 até o Carnaval: No verão, a população chega a quadruplicar, segundo a prefeitura. O projeto da Taxa de Turismo Sustentável define a alta temporada de 20 de dezembro até cinco dias após o Carnaval (aprovado em 1º turno em out/2025; sanção não confirmada). — [Prefeitura de Búzios, 03/11/2025](https://buzios.rj.gov.br/buzios-se-alinha-as-principais-cidades-turisticas-do-brasil-com-criacao-da-taxa-de-turismo-sustentavel-para-turistas-e-visitantes/)
- outubro a abril: Temporada de cruzeiros de outubro a abril (2025/2026: cerca de 300 mil turistas). — [ABIH-RJ, 08/04/2026](https://abihrj.com.br/noticias/temporada-de-cruzeiros-em-buzios-2025-2026-termina-com-recorde-de-300-mil-turistas)
- 12/11: Aniversário de emancipação em 12 de novembro. — [INEPAC](http://www.inepac.rj.gov.br/application/assets/img/site/ArmacaodosBuzios.pdf)

**Bairros / centros comerciais**

- Centro (Rua das Pedras): Onde se concentra a maioria das lojas da cidade; rua só para pedestres, com lojas e restaurantes. — [Guia Melhores Destinos (não oficial, 2016)](https://guia.melhoresdestinos.com.br/compras-em-buzios-193-2360-p.html) *(fonte não oficial)*

### Rio das Ostras (`rio-das-ostras`, IBGE 3304524)

Censo 2022: 156.491 hab. · Estimativas: 2024 168.099, 2025 168.455, 2026 168.626 · CEMPRE 2024: 6.753 empresas e organizações, 43.587 pessoas ocupadas (35.619 assalariadas) · Atividades de maior VA em 2021: Ind. extrativas > Demais serviços > Adm. pública

**Fatos**

- A Zona Especial de Negócios (ZEN), implantada em 2004 com 1 milhão de m², abriga 52 empresas concessionárias e 17 autorizadas, com predominância de serviços de apoio a petróleo e gás. — [Prefeitura de Rio das Ostras (página da ZEN)](https://www.riodasostras.rj.gov.br/zen/)
- Salário médio mensal de 3,5 salários mínimos (R$ 5.010,98) nas empresas e organizações do município em 2024 — o 2º maior da lista, atrás de Macaé. — [IBGE, CEMPRE, tabela 9509](https://sidra.ibge.gov.br/tabela/9509)
- A população cresceu 48,1% entre os Censos de 2010 e 2022 (3,33% ao ano), o 2º maior crescimento da lista. — [IBGE, Censo 2022, tabela 4709](https://sidra.ibge.gov.br/tabela/4709)
- Emancipado de Casimiro de Abreu pela Lei Estadual nº 1.984, de 10/4/1992. — [INEPAC, ficha do município](http://www.inepac.rj.gov.br/application/assets/img/site/RiodasOstras.pdf)

**Sazonalidade e datas**

- Corpus Christi (junho): Rio das Ostras Jazz & Blues Festival no feriado de Corpus Christi (2026: 4 a 7 de junho), gratuito, apontado pela prefeitura como o maior evento da baixa temporada. — [Prefeitura de Rio das Ostras, 19/12/2025](https://www.riodasostras.rj.gov.br/rio-das-ostras-confirma-datas-do-jazz-blues-festival-2026/)
- 10/04: Aniversário do município em 10 de abril. — [INEPAC](http://www.inepac.rj.gov.br/application/assets/img/site/RiodasOstras.pdf)

**Bairros / centros comerciais**

- Zona Especial de Negócios (ZEN): Área empresarial de 1 milhão de m² com 69 empresas, maioria de apoio a petróleo e gás. — [Prefeitura de Rio das Ostras](https://www.riodasostras.rj.gov.br/zen/)

### Macaé (`macae`, IBGE 3302403)

Censo 2022: 246.391 hab. · Estimativas: 2024 264.138, 2025 264.439, 2026 264.583 · CEMPRE 2024: 11.337 empresas e organizações, 160.446 pessoas ocupadas (146.861 assalariadas) · Atividades de maior VA em 2021: Demais serviços > Adm. pública > Ind. extrativas

Distritos (Censo 2022, tabela 9923): Macaé 232.473; Córrego do Ouro 4.690; Glicério 3.455; Sana 2.190; Frade 1.833; Cachoeiros de Macaé 1.750

**Fatos**

- Lei estadual de 2011 (Lei nº 6.081, sancionada em 21/11/2011) declarou Macaé "Capital do Petróleo"; a prefeitura informava na época mais de 4.500 empresas do setor de petróleo e gás no município. — [Prefeitura de Macaé, 24/11/2011](https://macae.rj.gov.br/noticias/leitura/noticia/agora-e-lei-macae-e-oficialmente-a-capital-do-petroleo)
- A Lei estadual nº 10.178, de 9/11/2023, mudou o título para "Capital da Energia". — [Jusbrasil (texto da lei; título e ementa conferidos em busca, a página bloqueia leitura automática)](https://www.jusbrasil.com.br/legislacao/2051284632/lei-10178-23-rio-de-janeiro-rj)
- A Bacia de Campos, cuja base operacional fica em Macaé, respondeu por 20% da produção nacional de petróleo e gás em 2025. — [CNN Brasil, 04/06/2026, análise do Ineep com dados da ANP](https://www.cnnbrasil.com.br/infra/ineep-producao-de-petroleo-na-bacia-de-campos-cresce-mas-ainda-e-a-terceira-menor-em-25-anos/)
- Salário médio mensal de 5,6 salários mínimos (R$ 7.939,45) em 2024 — o dobro da média nacional (2,8) e o maior da lista; 160.446 pessoas ocupadas em empresas e organizações. — [IBGE, CEMPRE, tabela 9509; média Brasil na divulgação do CEMPRE 2024](https://sidra.ibge.gov.br/tabela/9509)
- Recebeu R$ 1,40 bilhão em royalties e participações especiais em 2024, 30% da receita municipal. — [Estudo PMCRP com dados da ANP, via Economia & Negócios, 18/12/2025](https://economianegocios.com.br/2025/12/18/estudo-revela-proporcao-de-royalties-na-receita-municipal-dos-dez-maiores-recebedores-de-rendas-petroliferas-do-brasil/)

**Sazonalidade e datas**

- março: Macaé Energy (Firjan), encontro do setor de energia, óleo e gás: 3ª edição de 17 a 19/03/2026, com cerca de 6 mil inscritos. — [TN Petróleo, 17/03/2026](https://tnpetroleo.com.br/noticia/macae-energy-2026-consolida-municipio-como-capital-nacional-da-energia/)
- junho (2019): Brasil Offshore, feira internacional de petróleo e gás: a 10ª edição foi de 25 a 28/06/2019, com 50 mil visitantes esperados. Não achamos fonte oficial de edição posterior. — [Prefeitura de Macaé, 25/06/2019](https://www.macae.rj.gov.br/noticias/leitura/noticia/comeca-a-10-edicao-da-brasil-offshore)
- 29/07: Aniversário do município em 29 de julho. — [INEPAC](http://www.inepac.rj.gov.br/application/assets/img/site/Macae.pdf)

## O que ficou sem fonte ou com ressalva

- **Valor adicionado por atividade em 2022 e 2023: não encontrado.** A divulgação do PIB dos Municípios 2022–2023 (19/12/2025) só trouxe PIB total e per capita por município; a quebra por atividade mais recente é de 2021.
- **Royalties por cidade direto da ANP: não conseguimos baixar.** O portal de dados abertos da ANP não respondeu à leitura automática. Os valores de 2024 (Maricá, Saquarema, Macaé, Arraial do Cabo) vêm do estudo PMCRP, com dados da ANP, publicado pela imprensa. Para Araruama, Iguaba Grande, São Pedro da Aldeia, Cabo Frio, Búzios e Rio das Ostras: **não encontrado** valor de 2024 com fonte.
- **Bairros/centros comerciais: não encontrado** com fonte para Maricá, Araruama, Iguaba Grande, São Pedro da Aldeia, Arraial do Cabo e Macaé. Para essas cidades só há a divisão em distritos do IBGE (campo `distritos2022`), que é oficial mas não diz onde fica o comércio. Bacaxá (Saquarema) e Rua das Pedras (Búzios) vêm de fontes não oficiais (Wikipédia e guia de viagem).
- **Brasil Offshore (Macaé):** a última edição com fonte oficial é a 10ª, de 2019. Não achamos confirmação de edição posterior; o evento recente confirmado é o Macaé Energy (março/2026).
- **Taxa de Turismo Sustentável de Búzios:** aprovada em 1º turno em outubro/2025; não confirmamos a votação final nem a sanção. Use só a parte "a população chega a quadruplicar no verão" (dado da prefeitura).
- **Lei 10.178/2023 (Macaé, "Capital da Energia"):** número e ementa conferidos no resultado de busca do Jusbrasil; a página em si bloqueou a leitura automática.
- **Aniversário de Araruama:** a ficha do INEPAC diz 22/1; a prefeitura comemora em 6/2 (167 anos em 2026). Usamos a data da prefeitura.
- **Estimativa 2026 de Cabo Frio caiu (238.438 → 236.772) e a de Búzios subiu (42.527 → 44.365)** de 2025 para 2026. Pode ser ajuste de limite entre os dois municípios, mas **não encontramos** a explicação do IBGE. Para as páginas, prefira o Censo 2022.
- **Números de eventos e público são estimativas das prefeituras** (Réveillon de Cabo Frio 1,5 milhão; Arraial 700 mil/dia; WSL 410 mil; cruzeiros de Búzios 300 mil). Na página, escreva "segundo a prefeitura".
- **Rua dos Biquínis:** "mais de 100 lojas" (prefeitura, 2022) e "120 lojas e 12.500 a 15 mil empregos" (associação, 2018) são números de anos diferentes; não há contagem recente.
- **Mumbuca (Maricá):** o dado de 13 mil estabelecimentos é de 2023; não achamos número mais recente.
- **Salário médio do CEMPRE** é o pago pelas empresas instaladas na cidade, não a renda de quem mora nela (em Macaé pesa muito o petróleo, com gente que mora em outras cidades).
