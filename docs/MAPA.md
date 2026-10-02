# Mapa da Região dos Lagos

O mapa da seção `#regiao` é um SVG desenhado com dados oficiais, não uma imagem.

- **Municípios:** malha do IBGE (API v3, qualidade máxima). Destaque (cidades com cliente, 02/10/2026):
  Maricá, Saquarema, Araruama, Iguaba Grande, São Pedro da Aldeia, Cabo Frio, Arraial do Cabo,
  Armação dos Búzios, Rio das Ostras e Macaé. Contexto: os vizinhos (Niterói a Quissamã). O norte
  é cortado logo acima da sede de Macaé — o interior do município sobe a serra e achataria o litoral.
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

Bairros e distritos com cliente longe da sede do município (hoje só **Unamar**, em Tamoios, 2º
distrito de Cabo Frio — Roberto, 02/10/2026) ganham pino próprio sem contar como cidade: o ponto vem
de `LOCAIS` em `scripts/gera-mapa.py` (lat/lon do OpenStreetMap) e sai em `LOCAIS_LAGOS`; a ordem e o
nome da lista ("Unamar (Cabo Frio)") ficam em `LOCAIS_COM_CLIENTE` de `content.ts`. No mapa,
Armação dos Búzios aparece como "Búzios" (`noMapa`): o nome inteiro não cabe ao lado do pino.
