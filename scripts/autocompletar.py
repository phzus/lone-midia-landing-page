"""Minera o autocompletar do Google (buscas reais, sem volume) para as sementes da Lone."""
import json, time, urllib.parse, urllib.request, sys

def sugere(q):
    url = "https://suggestqueries.google.com/complete/search?client=firefox&hl=pt-BR&gl=br&q=" + urllib.parse.quote(q)
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
    for tentativa in range(3):
        try:
            with urllib.request.urlopen(req, timeout=10) as r:
                return json.loads(r.read().decode("utf-8", "replace"))[1]
        except Exception as e:
            time.sleep(1.5)
    return []

NACIONAL = [
    "assessoria de marketing", "assessoria de marketing digital", "agência de marketing", "agência de marketing digital",
    "marketing digital para empresas", "marketing para pequenas empresas", "gestor de tráfego", "agência de tráfego pago",
    "tráfego pago para", "consultoria de marketing", "consultoria comercial", "consultoria de vendas", "crm para whatsapp",
    "social media para empresas", "marketing para loja", "marketing para loja de material de construção",
    "marketing para loja de tintas", "marketing para farmácia de manipulação", "marketing para contabilidade",
    "marketing para energia solar", "marketing para pet shop", "marketing para clínica de estética",
    "anúncio no instagram para", "como vender mais", "como atrair clientes para", "como divulgar minha loja",
    "quanto custa assessoria de marketing", "quanto custa uma agência de marketing", "quanto cobra um gestor de tráfego",
    "vale a pena contratar agência de marketing", "como escolher agência de marketing", "o que faz uma assessoria de marketing",
    "diferença entre agência e assessoria de marketing", "melhor agência de marketing", "assessoria de marketing e vendas",
]
CIDADES = ["cabo frio", "macaé", "rio das ostras", "maricá", "araruama", "são pedro da aldeia", "saquarema",
           "búzios", "arraial do cabo", "iguaba grande", "região dos lagos"]
LOCAIS = ["agência de marketing", "marketing digital", "gestor de tráfego", "agência de publicidade", "social media", "tráfego pago"]

saida = {"nacional": {}, "expandido": {}, "regional": {}}
for s in NACIONAL:
    saida["nacional"][s] = sugere(s); time.sleep(0.25)
# expansão por letra nas 6 sementes principais
for s in ["assessoria de marketing", "agência de marketing", "gestor de tráfego", "marketing para", "tráfego pago", "marketing digital para"]:
    tudo = set()
    for l in "abcdefghijlmnopqrstuv":
        for x in sugere(f"{s} {l}"): tudo.add(x)
        time.sleep(0.2)
    saida["expandido"][s] = sorted(tudo)
for c in CIDADES:
    saida["regional"][c] = {}
    for s in LOCAIS:
        saida["regional"][c][s] = sugere(f"{s} {c}"); time.sleep(0.25)
    saida["regional"][c]["(cidade + marketing)"] = sugere(f"{c} marketing"); time.sleep(0.25)
json.dump(saida, open("autocompletar.json", "w"), ensure_ascii=False, indent=1)
print("ok", sum(len(v) for v in saida["nacional"].values()), sum(len(v) for v in saida["expandido"].values()))
