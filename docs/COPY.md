# Copy — por seção

> ⚠️ **30/09/2026:** o redesign v2 reescreveu a página. A copy em uso vive em `src/lib/content.ts`
> e nos componentes de `src/components/sections/`; o que está abaixo é o histórico de junho (voz da
> marca e decisões de LGPD continuam valendo). Números só com fonte — ver PRODUCT.md.

> Copy revisada com a skill **mse-copy** (@claudinho, protocolo Anti-AI). `[ATUAL]` = verbatim do Figma;
> `[NOVA]` = recomendada. ICP = empresas faturando **>R$100k/mês** (Solution → Product Aware).
> ⚠️ **PLACEHOLDER** = não inventar (depoimentos, preço). Aprovar/ajustar com o Pedro antes de implementar.

## Voz da marca
Consultor sênior de crescimento que fala **de igual pra igual** com o dono que já fatura — direto, com número
na mesa, sem hype. Ponto final transmite mais autoridade que exclamação. Linguagem de negócio (receita, conversão,
previsibilidade, ROI), zero jargão vazio. Frase-âncora: **"Cada anúncio tem um propósito. Cada palavra, uma função."**

## Correções de erros do Figma
- "Metologia" → **"Metodologia"** (2×) · "Lone Gowth" → **"Lone Growth"**
- Trocar família dos títulos Inter → **Helvetica Now Display**
- Select "Receita Mensal (MRR)" → **"Faturamento mensal"** (MRR é termo de SaaS/recorrência; o ICP é venda pontual)

---

## 1. Faixa-topo ICP
- `[ATUAL]` EXCLUSIVO PARA EMPRESAS QUE FATURAM ACIMA DE R$ 100 MIL AO MÊS
- `[NOVA]` **EXCLUSIVO PARA EMPRESAS QUE JÁ FATURAM ACIMA DE R$ 100 MIL POR MÊS**
- *Por quê:* "que JÁ faturam" vira reconhecimento de status (não requisito de entrada). Única seção onde caixa-alta é permitida.

## 2. Navbar
- `[ATUAL]` Início / Metodologia / Soluções / Depoimentos / Sobre · botão "Entrar em contato"
- `[NOVA]` Início / Metodologia / Soluções / **Resultados** / Sobre · botão **"Fazer diagnóstico"**
- *Por quê:* consistência de CTA (tudo aponta pro diagnóstico); "Resultados" > "Depoimentos" p/ quem compara fornecedor.

## 3. Hero
**Headline**
- `[ATUAL]` Escale suas Vendas com Previsibilidade Através de Campanhas Focadas em Performance
- `[NOVA]` **Receita previsível todo mês, sem depender de indicação nem de sorte no anúncio**
- *Alt (A/B):* "Transformamos seu investimento em anúncio em receita previsível — com tráfego e comercial trabalhando juntos"
- *Por quê:* vende RESULTADO (caixa previsível), não feature ("performance"). "sem [objeção]" nomeia a dor real. "Escale" sai (blacklist IA).

**Subtítulo**
- `[ATUAL]` +40 negócios aumentam a conversão de clientes com o método Lone Growth
- `[NOVA]` **Mais de 40 empresas já usam o método Lone Growth para parar de gastar com anúncio que não vende e passar a prever quanto vão faturar. Tráfego pago segmentado + comercial organizado, operando como uma engrenagem só.**
- *Por quê:* prova social + mecanismo único (tráfego E comercial juntos = diferencial vs agência só de tráfego).

**Badges de números** (manter 3 cards, número massivo + label):
- **+R$10 mi** em receita gerada para nossos clientes
- **+100%** de crescimento médio nos cases que acompanhamos
- **+40** negócios escalados com o método Lone Growth
- *Por quê:* "+R$10 mi" deixa claro que é dinheiro; "médio" é mais crível; tríade de prova na 1ª dobra.

**CTAs**
- `[ATUAL]` "Fazer Diagnóstico Gratuito" / "Saiba mais"
- `[NOVA]` primário **"Quero meu diagnóstico gratuito"** · secundário **"Ver como funciona"**
- *Por quê:* 1ª pessoa converte mais; "Saiba mais" é o CTA mais fraco que existe → curiosity gap leva ao método.

## 4. Método Lone Growth
**Headline / intro**
- `[NOVA]` Kicker: **O método Lone Growth** · H2: **A metodologia que transforma seu marketing de centro de custo em máquina de vendas previsível.**
  - P1: *Seu concorrente impulsiona post e reza pra dar venda. A Lone faz o contrário: cada anúncio entra com objetivo de receita, e cada lead que clica cai num comercial organizado que sabe exatamente o que falar. Tráfego pago e vendas deixam de ser duas áreas que se culpam e viram um sistema só.*
  - P2: *Funis que dão lucro, copy escrita com intenção e automação que responde o lead antes do concorrente. É assim que o digital para de queimar verba e começa a entregar caixa todo mês.*
  - Mote (destaque): **Cada anúncio tem um propósito. Cada palavra, uma função.**
- *Por quê:* tira "transformar" (3× no original, blacklist) → linguagem de negócio ("centro de custo → máquina de vendas"). Ataca a objeção "agência é gasto".

**4 pilares (numerar 01–04):**
- **01. Captação Segmentada** — Anúncios mirados em quem tem perfil e bolso pra comprar de você, não em curioso que infla métrica.
- **02. Qualificação Estratégica** — Filtramos o lead antes de chegar no seu vendedor, pra ele só falar com quem tem real intenção de fechar.
- **03. Conversão Otimizada** — Script, copy e automação no WhatsApp pra encurtar o caminho entre o clique e o caixa.
- **04. Escala Previsível** — Com os três girando, a gente aumenta o investimento sabendo quanto retorna — crescer deixa de ser aposta.
- *Por quê:* cada pilar = passo do sistema (cara de método proprietário). **Restaurar o 4º pilar** (some no Figma). Numeração puxa a estética Otus.

**CTA da seção**
- `[ATUAL]` "Fazer Diagnóstico Gratuito" → `[NOVA]` **"Quero aplicar o Lone Growth na minha empresa"** (amarra ação ao mecanismo).

## 5. Depoimentos — ⚠️ PLACEHOLDER (hoje lorem ipsum)
- Kicker: **Resultados, não promessas** · H2: **O que muda quando tráfego e comercial param de brigar**
- **Estrutura de cada card** (não inventar — preencher com clientes reais):
  1. Resultado em número no topo (ex.: "De R$0 a R$180 mil/mês em 5 meses")
  2. Depoimento 2–4 linhas no formato **antes → depois → como** (voz do cliente, não corporativa)
  3. Foto real (rosto) · 4. Nome completo · 5. Cargo + empresa + @ (ex.: "CEO, Império dos Pisos · @imperiodospisos")
- *Regra anti-IA:* cada card com número e detalhe **diferentes**; variar tamanho dos cards (evitar "parede de cards idênticos" = cara de fake). **Nunca fabricar depoimento.**

## 6. Value-stack / Oferta
**Lista** — Kicker: **Suas primeiras 4 semanas com a Lone** · H2: **Tudo o que entregamos antes mesmo de você ver o primeiro resultado de venda** (preços mantidos como vieram, em bullets):
- Auditoria completa dos seus anúncios atuais — R$ 3.000
- Estratégia de tráfego pago montada pro seu segmento — R$ 3.000
- Consultoria comercial + diagnóstico do seu funil de vendas — R$ 1.800
- Script de vendas e atendimento pelo WhatsApp — R$ 1.000
- Análise de concorrência e posicionamento — R$ 1.600
- Plano de ação dos próximos 90 dias — R$ 2.000
- Criativos iniciais prontos pra rodar — R$ 3.000
- Funil de conteúdo para o Instagram — R$ 1.000
- Reformulação visual do perfil do Instagram — R$ 1.500
- Suporte consultivo direto com o time — R$ 1.500
- **Âncora (soma real):** "Valor real da entrega: **R$ 19.400**" *(não é inventado — é a soma dos itens)*

**Preço final + CTA** — ✅ DECISÃO: **número escondido** ("valor apresentado no diagnóstico"):
- Âncora riscada (vermelho): ~~Valor real da entrega: R$ 19.400~~
- Destaque (no lugar do "R$??"): **preço "secreto" embaralhando p/ sempre** — `Por apenas` + `R$ ??,??` (números +
  caracteres especiais girando sem nunca parar) + `ou R$ ?? à vista`. Componente [ScramblePrice](../src/components/ui/ScramblePrice.tsx).
  - Subtexto: *Cada empresa recebe um plano sob medida — o valor depende do seu cenário, e a gente mostra na conversa.*
- CTA: **"Quero meu diagnóstico gratuito"** (mesmo destino do form — consistência de conversão)
- *Por quê:* value stacking (Hormozi) com âncora real (R$ 19.400) cria percepção de valor; esconder o número
  remove a objeção de preço da página e empurra pro diagnóstico (onde o comercial qualifica e ancora ao vivo).
  Elimina o constrangimento do "R$??" placeholder.

## 7. Formulário
**Headline / subtítulo**
- `[NOVA]` H2: **Receba um diagnóstico gratuito do seu marketing e descubra onde sua receita está vazando**
- Sub: *Em até 48h, um especialista analisa seus anúncios, seu funil e seu comercial, e te mostra exatamente o que mudar pra vender mais — sem compromisso e sem discurso pronto. Se você fatura acima de R$ 100 mil/mês, agendamos uma conversa.*
- *Por quê:* benefício concreto + prazo (48h) + mata objeção TIMING/CONFIANÇA + reforça filtro ICP. "insights/acelere" saem (blacklist).

**Campos (labels + placeholders):**
- Nome completo* — "Como podemos te chamar?"
- WhatsApp* — "(99) 9 9999-9999" (máscara)
- Email corporativo* — "voce@suaempresa.com.br"
- Empresa* — "Nome da sua empresa"
- Qual o seu segmento?* — "Seu mercado de atuação"
- **Faturamento mensal*** — "Selecione a faixa" *(trocar rótulo "Receita Mensal (MRR)")*
- Qual o seu maior desafio hoje?* — "Ex.: leads chegam mas não fecham pelo WhatsApp"
- *Faixas sugeridas:* Abaixo de R$ 100 mil/mês · R$ 100 mil a R$ 300 mil · R$ 300 mil a R$ 500 mil · R$ 500 mil a R$ 1 mi · Acima de R$ 1 mi *(a 1ª faixa = filtro de desqualificação no n8n)*

**Botão + privacidade**
- Botão: **"Agendar meu diagnóstico gratuito"** · microcopy abaixo: *"Resposta em até 48h. Sem custo e sem compromisso."*
- Aviso LGPD (reescrito — o "100% seguros" atual é juridicamente arriscado): *"Seus dados ficam só com a gente — não vendemos nem compartilhamos com terceiros. Tratamos tudo conforme a LGPD; nossa Política de Privacidade está disponível [aqui]."* (ver INTEGRACOES.md p/ checkbox de consentimento)

## 8. Footer
- Linha de marca (mote): **Cada anúncio tem um propósito. Cada palavra, uma função.**
- Copyright: **"Lone Mídia © 2026. Todos os direitos reservados."** *(atualizar 2025→2026)*
- CTA de saída ao lado do social: **"Falar no WhatsApp"** (captura quem rolou até o fim sem preencher) · "Voltar ao topo".
