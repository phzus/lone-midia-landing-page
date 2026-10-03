# Melhorias do site: mercado × Lone (03/10/2026)

> Pedido do Roberto: "faz uma análise no site em cima dessas pesquisas, uma nova pesquisa de
> melhoria". Duas pesquisas no mesmo dia:
> 1. **A aba de tráfego** de 13 agências (V4, Agência Mestre, Nagase, Case, Monks, Construmarketing,
>    Criativando, Mix7, Upster, KlientBoost, Disruptive, WebFX, Directive).
> 2. **A página inteira** de 9 delas (10 páginas: home da V4 e a landing de anúncio
>    lp.v4company.com/agencia-de-marketing-digital/go).
>
> Também foi feita uma auditoria do lonemidia.com: Lighthouse, mapa da página, textos, código e
> medição. Os números das outras agências foram lidos nas páginas delas em 03/10/2026.

## O que o mercado faz e onde a Lone está

| Padrão (9 agências) | Quantas fazem | Lone hoje |
|---|---|---|
| Números agregados (anos, clientes, mídia) | 9/9 | ✅ R$ 70 mi, +200 atendidos, +70 ativos, 10 cidades |
| Parede de logos | 8/9 | ✅ 18 logos |
| Endereço/cidade visível | 8/9 | ⚠️ mapa e cidades sim; **endereço e CNPJ não** (a ficha do Google já tem o endereço) |
| Preço citado de algum jeito | 8/9 | ⚠️ a FAQ "Quanto custa?" não dá referência nenhuma |
| Cases com número | 7/9 | ❌ nenhum |
| Método/processo em etapas | 7/9 | ❌ não tem "como funciona" |
| Fundador/time com rosto | 6/9 | ✅ arte dos sócios (Subido PRO, G4 Traction) |
| Contrato flexível/sem multa dito na página | 5/9 | ❌ não diz (falta a regra do Roberto) |
| Comparativo "nós × outros" | 5/9 | ❌ |
| Depoimentos | 5/9 (vídeo: 2) | ✅ 6 em vídeo (melhor que a maioria) |
| Avaliações de terceiros (Google, Clutch) | 5/9 | ❌ a nota **4,8 com 18 avaliações** no Google não aparece |
| WhatsApp flutuante | 4/9 (3 com mini-formulário antes) | ❌ tirado do topo a pedido do Roberto |
| Qualificação por faturamento/verba | 4/9 | ✅ faturamento em faixas |
| Formulário na própria home | 3/9 | ✅ no topo |
| Prazo claro do que acontece depois | 3/9 (V4: **ligação em até 12 h**) | ⚠️ "até 48h" (o blog da Lone fala em responder na 1ª hora) |
| Valor em R$ publicado | 3/9 (Criativando R$ 1.590–2.590; Nagase fee e mídia a partir de R$ 3.000; Mix7 "a partir de um salário mínimo") | ❌ |
| Selo Google/Meta Partner | 2/9 | ❌ (a Lone tem?) |
| Resultado inventado como prova | **0/13** | ⚠️ ainda há painéis "Exemplo" (Conteúdo, Vendas, CRM e o painel da seção de dados) |

Ordem média das melhores páginas (V4 landing, WebFX, Case, Nagase, Criativando): hero com promessa e
1 CTA → prova rápida (logos, números) → o que fazemos → **como funciona** → **cases com número** →
depoimentos/avaliações → **comparativo** → fundador/time → selos → **formulário com o que acontece
depois** → FAQ (preço, fidelidade, de quem é a conta de anúncio) → CTA final → rodapé com endereço/CNPJ.

## Auditoria do lonemidia.com (03/10/2026)

- **Lighthouse (celular, home):** desempenho 83 · acessibilidade 100 · boas práticas 75 · SEO 92.
  Desktop 92/100/74/100. Cabo Frio 90/97/79/100. Blog 92/100/79/100.
- **Página inicial:** 8.855 px no desktop (~10 telas) e 12.500 px no celular (~15 telas). As partes mais
  compridas no celular: soluções 2.177 px, blog 1.461, painel de dados 1.356, regiao 1.209.
- **Já corrigido nesta rodada:**
  - CSP bloqueava o gateway da API de Conversões da Meta configurado no Pixel. Liberado, e o envio
    agora responde 200.
  - robots.txt inválido.
  - Capas dos vídeos em WebP e artes com versão de 960 px para o celular.
  - Notas de fonte acessíveis nas páginas de cidade.
- **Ainda pesa:**
  - Pixel da Meta: 260 ms de bloqueio no celular. Mantido assim, porque atrasar o Pixel faria a Meta
    perder visitas de anúncio.
  - Aviso de cookies cobrindo o formulário no celular.
  - Tela pós-envio sem "falar agora no WhatsApp".
  - Google Analytics sem ID, Turnstile sem chaves, e-mail em Gmail.

## Plano por prioridade

### 1. Faço já (não depende de decisão)
1. **Nota do Google perto do formulário e dos depoimentos:** "4,8 ★ · 18 avaliações no Google",
   com link para a ficha. É dado real; atualizar quando mudar.
2. **"Como funciona" em 4 passos:** diagnóstico gratuito → plano com meta de venda → anúncio,
   Instagram e atendimento no ar → relatório toda semana e reunião todo mês. Só entregáveis que já
   existem; sem prazo inventado.
3. **Tela pós-envio com "Falar agora no WhatsApp":** mensagem pronta com nome e empresa, para o lead
   quente não esperar.
4. **Formulário com o próximo passo visível:** "1. Preencha · 2. Um especialista te chama no
   WhatsApp". O prazo entra quando o Roberto decidir (item a).
5. **Aviso de cookies em faixa fina,** sem cobrir o formulário.
6. **Endereço no rodapé** (o mesmo da ficha do Google: consistência de nome, endereço e telefone
   ajuda a busca local).
7. **Página inicial mais curta no celular:**
   - blog com 3 posts em vez de 5;
   - painel "Exemplo" da seção de dados menor ou trocado (item c).

### 2. Depende de decisão do Roberto
- **a. Prazo de resposta.** O mercado vai de "12 horas" (V4) a nenhum. Sugestão: "no mesmo dia útil",
  se o time cumprir. Muda o formulário, a FAQ, a tela pós-envio e a arte (o designer refaz o "até 48h").
- **b. Preço.** Seguir a Nagase ("fee a partir de R$ X + mídia a partir de R$ Y") ou a Mix7 ("a partir
  de…"). Filtra quem não tem verba e responde a pergunta nº 1 das buscas.
- **c. Caso real com número** (o que mais falta). Ficha no estilo Criativando/Nagase: "Loja de
  acabamentos · Rio das Ostras · cliente desde 2024 · R$ X/mês · X conversas no WhatsApp". Os números
  saem do lone-os (`metric_snapshots`); o nome do cliente só com autorização. Entra na aba Anúncio, na
  seção de depoimentos e no lugar do painel fictício.
- **d. Contrato.** Tem fidelidade? Qual o aviso prévio? A conta de anúncio fica no nome do cliente? Se
  as respostas forem boas, viram FAQ e uma linha "sem fidelidade/sem multa" perto do formulário (5 de 9
  agências dizem isso).
- **e. Selo Meta Business Partner / Google Partner.** Só se a Lone tiver.
- **f. CNPJ no rodapé.**
- **g. Botão flutuante de WhatsApp com mini-formulário antes** (Mix7, Case, Criativando). Respeita
  o "formulário primeiro" e pega quem não rola até o topo.

### 3. Depois
- **Landing de anúncio `/diagnostico`:**
  - sem menu nem rodapé de links, com versões por ramo pelo link;
  - a V4 faz isso numa página separada (lp.v4company.com), com carta do fundador e comparativo.
- **Comparativo em 3 colunas:** "freela barato × agência só de post × Lone", com contrato, foco em
  venda, atendimento no WhatsApp, relatório e CRM. Modelo: Upster.
- **Navegação por dor (Agência Mestre):**
  - "Preciso de mais clientes na loja" → /marketing-para/loja-fisica;
  - "Meu WhatsApp recebe contato e não fecha" → /consultoria-comercial;
  - "Quero aparecer no Google" → /trafego-pago.
- **Calculadora "time interno × assessoria" (Criativando).** Precisa do preço da Lone e de salários
  com fonte.
- **Número vivo (WebFX):** "R$ X em vendas registradas no CRM dos clientes este mês". Só se o Âncora
  der esse total.
- **Campanha de avaliações no Google:** kit em PERFIL-GOOGLE.md. Mix7 mostra 5,0 com 195 avaliações.
- **Pendências técnicas:** ID do Google Analytics, chaves do Turnstile e contato@lonemidia.com.

## Fontes principais
- https://v4company.com/
- https://lp.v4company.com/agencia-de-marketing-digital/go
- https://upster.com.br/
- https://www.nagase.com.br/
- https://criativandopublicidade.com/
- https://mix7.com.br/
- https://somoscase.com/
- https://www.agenciamestre.com/
- https://www.klientboost.com/
- https://www.webfx.com/
- https://www.webfx.com/free-quote/
