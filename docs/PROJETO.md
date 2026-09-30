# Projeto — Escopo & estrutura (vivo)

> Mapa do que existe no código. Atualizar a cada mudança de escopo/estrutura.
> **Status (30/09/2026):** redesign v2 no padrão V4 na branch `redesign-v4` (ver DESIGN.md e ADR 0007).

## Como rodar (Bun — ver ADR 0003)
```bash
bun install
bun run dev     # http://localhost:3000 (a sessão do Claude usa a porta 3010)
bun run build   # build de produção
bun run lint
```
Variáveis: copie `.env.example` → `.env.local`. Sem elas, integrações (n8n/Pixel/Turnstile) ficam inertes (degradam).

## Páginas
- `/` — landing single-page (âncoras: `#inicio`, `#clientes`, `#regiao`, `#metodo`, `#ancora`, `#resultados`, `#assessoria`, `#diagnostico`, `#duvidas`)
- `/politica-de-privacidade` — LGPD
- `/api/lead` — route handler (POST captura; GET diz quais destinos estão configurados)
- `/sitemap.xml`, `/robots.txt` — SEO; `/og.jpg` — imagem de compartilhamento

## Estrutura da landing (ordem) → componente
| # | Seção | Arquivo |
|---|-------|---------|
| 1 | Barra azul fixa (logo, menu, WhatsApp, CTA) | `src/components/sections/Header.tsx` |
| 2 | Hero: tese + sócios recortados no palco azul | `Hero.tsx` |
| 3 | Faixa azul de setores (marquee) | `SetoresFaixa.tsx` |
| 4 | Parede de clientes (21 logos brancos) | `Clientes.tsx` |
| 5 | Números + mapa da Região dos Lagos | `RegiaoLagos.tsx` + `MapaLagos.tsx` + `ui/Contador.tsx` |
| 6 | Método Lone Growth (4 passos) | `Metodo.tsx` |
| 7 | Âncora CRM (seção azul + jornada do lead ilustrada) | `Ancora.tsx` |
| 8 | Depoimentos em vídeo | `Resultados.tsx` + `TestimonialCarousel.tsx` |
| 9 | O que entra na assessoria | `Entregaveis.tsx` |
| 10 | Formulário de diagnóstico | `Diagnostico.tsx` + `src/components/LeadForm.tsx` |
| 11 | Perguntas frequentes (+ JSON-LD FAQPage) | `Duvidas.tsx` |
| 12 | Faixa final azul + rodapé | `Footer.tsx` |

Conteúdo (números com fonte, cidades, logos, passos, entregáveis, FAQ): `src/lib/content.ts`.
Mapa: `src/lib/mapa-lagos.ts`, gerado por `scripts/gera-mapa.py` (ver `docs/MAPA.md`).

## Mapa de arquivos
```
src/
├── app/
│   ├── layout.tsx              # metadata/SEO, fontes Barlow, JSON-LD ProfessionalService
│   ├── page.tsx                # monta as seções + MetaPixel + ConsentBanner
│   ├── globals.css             # tokens (@theme), .display/.kicker/.fio/.moldura, marquee, pinos
│   ├── sitemap.ts · robots.ts  # SEO (usam SITE.url)
│   ├── api/lead/route.ts       # captura (Zod, anti-spam, ICP, Evolution + Sheets)
│   └── politica-de-privacidade/page.tsx
├── components/
│   ├── sections/               # uma seção por arquivo (tabela acima)
│   ├── ui/                     # Button, Container, Contador, BrandIcons
│   ├── LeadForm.tsx · MetaPixel.tsx · ConsentBanner.tsx
└── lib/
    ├── content.ts              # conteúdo com fonte; CONFIRMAR onde falta
    ├── site.ts                 # URL, WhatsApp, Instagram, Âncora, menu
    ├── mapa-lagos.ts           # geometria gerada (IBGE + OSM)
    └── lead-schema.ts · icp.ts · evolution.ts · sheets.ts · pixel.ts · consent.ts
public/
├── clientes/                   # logos brancos (gerados de public/logos/)
├── parceiros/ancora.png · team/ · depoimentos/ · brand/ · og.jpg
scripts/gera-mapa.py
```

## Campos do formulário (qualificação)
Nome*, WhatsApp* (máscara), Email corporativo*, Empresa*, Segmento* (select), Faturamento mensal* (faixas),
Maior desafio* (textarea), Consentimento LGPD* (checkbox). Lógica de ICP em `src/lib/icp.ts`.

## Decisões de escopo
- Single-page com âncoras. Preço escondido ("valor apresentado no diagnóstico"). Logos e depoimentos são reais.
- Detalhe de design em [DESIGN.md](DESIGN.md), integrações em [INTEGRACOES.md](INTEGRACOES.md), pendências em [OPEN-QUESTIONS.md](OPEN-QUESTIONS.md).

## Próximas etapas
1. Roberto aprovar a prévia e confirmar as cidades do mapa (OPEN-QUESTIONS).
2. Resolver o acesso de escrita ao repositório (push dá 403 para a conta da Lone).
3. Publicar em produção com OK explícito.
