# Mapa da Região dos Lagos

O mapa da seção `#regiao` é um SVG desenhado com dados oficiais, não uma imagem.

- **Municípios:** malha do IBGE (API v3, qualidade máxima). Destaque: Saquarema, Araruama, Iguaba
  Grande, São Pedro da Aldeia, Cabo Frio, Arraial do Cabo e Armação dos Búzios. Contexto (cinza):
  Maricá, Rio Bonito, Silva Jardim, Casimiro de Abreu e Rio das Ostras.
- **Lagoa de Araruama:** contorno do OpenStreetMap (© contribuidores do OSM, licença ODbL).
- **Projeção:** equirretangular corrigida por `cos(-22,85°)`, simplificada por Douglas-Peucker.

## Regenerar

```bash
python3 scripts/gera-mapa.py
```

Baixa o que faltar para `scripts/.geo/` (fora do git) e reescreve `src/lib/mapa-lagos.ts`.

## Pinos

Os pinos saem de `CIDADES_LAGOS` em `src/lib/content.ts` (id do IBGE + nome). Tirar uma cidade da
lista tira o pino, o rótulo e ajusta o número "N cidades". A posição do rótulo de cada cidade fica em
`ROTULO` dentro de `src/components/sections/MapaLagos.tsx`.
