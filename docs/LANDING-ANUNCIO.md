# Página de anúncio (diagnostico.lonemidia.com)

> Pedido do Roberto (03/10/2026): "montar a nossa landing page em cima de outras agências… num
> subdomínio para colocar nos anúncios… cadastrar pixel, SEO…". A página fica em
> `src/app/diagnostico/page.tsx`. O conteúdo e as versões por ramo estão em `src/lib/lp.ts`, e as peças
> em `src/components/lp/`.

## Endereço
- **`diagnostico.lonemidia.com`**: a regra `rewrites` do `next.config.ts` leva o "/" desse host para
  `/diagnostico`. O domínio está no projeto da Vercel, e o DNS foi criado no Cloudflare em 03/10:
  `A diagnostico 76.76.21.21`, Somente DNS (nuvem cinza). Feito pelo Chrome do Roberto, depois de ele
  entrar na conta.
- A mesma página responde em **`www.lonemidia.com/diagnostico`**, que serve de endereço provisório.
- Versões por ramo pelo link do anúncio:
  - `?ramo=construcao`: abre na etapa 2 com "Material de construção" marcado; os depoimentos de
    Mercadão, Bazar Ribeiro e Hentzy aparecem primeiro.
  - `?ramo=solar`
  - `?ramo=varejo`
- UTMs no link do anúncio, por exemplo `?ramo=construcao&utm_source=meta&utm_campaign=…`. Elas caem
  na planilha junto com o `landingPath`.

## O que a pesquisa mostrou (Biblioteca de Anúncios da Meta, 03/10/2026)
- **6 anunciantes falando com "dono de loja de material de construção"**, nenhum da Região dos Lagos:
  Notável, Pillar, Petron, Acelera Obra, Open Matcon e Constr Up. Por isso os títulos levam a região
  e a frase "somos daqui".
- **Quase todos perguntam o faturamento.** O melhor modelo para a Lone é o quiz da Notável (ramo →
  desafio → faturamento → contato). No mercado, o prazo de resposta vai de "5 min" (DKF) a "12 h" (V4).
- **Página sem menu e com o botão repetido** é o padrão. Cerca de 500 a 800 palavras rendem melhor em
  serviços B2B (Unbounce 2024: mediana de 6,1% em serviços profissionais).
- **Formulário em etapas, com as perguntas fáceis que qualificam primeiro:** +20% de conversão e +10%
  de MQL num caso publicado pela CXL.
- Fontes, LP por LP, no relatório da pesquisa (resumo na conversa de 03/10).

## Como ficou
1. **Topo:** só o logo e o botão (sem menu).
2. **Primeira dobra:**
   - etiqueta "Diagnóstico gratuito · Região dos Lagos · acima de R$ 100 mil/mês";
   - título por ramo;
   - nota do Google;
   - **formulário em 3 etapas:** ramo e faturamento com um toque cada; depois nome, WhatsApp,
     empresa, e-mail e desafio (opcional);
   - logos.
3. **Números:** R$ 70 mi, +70 ativos, +200 atendidos, 3 anos.
4. **"O que um especialista olha na sua empresa"**, com a arte "Entenda o que a Lone faz".
5. **Como funciona** (4 passos).
6. **6 depoimentos em vídeo.**
7. **"Quem cuida da sua empresa de perto"**, com a arte "Por que nos contratar".
8. **FAQ** própria.
9. **Chamada final.**
10. **Rodapé com CNPJ.**

A arte dos sócios ("Estudamos com quem é referência") **saiu** a pedido do Roberto, e a "Pronto
para vender mais" não entrou porque ainda diz "48h".

## Medição
- **Pixel 1486183085339158**, com o gateway da API de Conversões funcionando (CSP liberada).
- **Eventos:**
  - `PageView`;
  - `FormEtapa` (etapa 2 e 3);
  - `Lead`, só quando o servidor confirma o envio, com `content_category` (ramo), `faturamento` e
    `qualificado` (sim/não) e o `eventID` do lead;
  - `LeadQualificado`, quando o faturamento é a partir de R$ 100 mil (de 14 a 16/12/2026 foi R$ 150 mil);
  - desde 16/12/2026 o próprio `Lead` só dispara a partir de R$ 100 mil; abaixo vira `CadastroAbaixoICP`;
  - `Contact`, no clique em "Falar agora no WhatsApp" depois do envio.
- **No Gerenciador de Eventos:** dá para criar a conversão "Lead qualificado" (Lead com qualificado =
  sim, ou o evento LeadQualificado) e otimizar a campanha por ela quando houver volume.
- **Google Ads (fase 2):** tag de conversão no envio e importação de lead qualificado e cliente. O
  `gclid` já vai junto com o lead.

## SEO
- `noindex, nofollow` de propósito. A página só recebe tráfego de anúncio; indexada, disputaria as
  buscas com a home. **Não** está bloqueada no robots.txt, porque o Google precisa ler o noindex e o
  AdsBot precisa avaliar a página.
- Título e descrição próprios, canonical em `https://diagnostico.lonemidia.com/` e imagem de prévia em
  `/og/diagnostico`.
- **No Google Ads, o que pesa é a "experiência da página de destino":** o texto bater com o anúncio
  (por isso as versões por ramo), a velocidade e o celular.

## Pendências
- ~~Formato do diagnóstico~~ → **decidido (03/10):** conversa de 30 minutos por vídeo, citada no topo,
  na seção do diagnóstico, no "Como funciona" e nas FAQs (página de anúncio e home).
- ~~Abaixo de R$ 100 mil~~ → **decidido (03/10):** recebe a mesma tela e o mesmo WhatsApp.
- ~~DNS~~ → **feito (03/10):** registro `A diagnostico 76.76.21.21` (Somente DNS) criado no Cloudflare.
- A arte "Pronto para vender mais" com "menos de 4 horas úteis", para poder entrar aqui.
