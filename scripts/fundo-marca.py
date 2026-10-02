"""Gera public/fundos/topo.{avif,webp} e topo-celular.{avif,webp} a partir da arte original
(assets/arte/fundo-marca-original.jpg, 2000x1125, JPEG enviado pelo Roberto em 02/10/2026).

Uso (precisa de numpy e Pillow com AVIF):  python3 scripts/fundo-marca.py

1. Tira os blocos da compressão JPEG com filtro guiado (alisa o degradê, preserva o arco).
2. Amansa o traço branco do arco: comprime os altos de R e G, o traço fica azul-claro.
3. Amplia com Lanczos para telas de alta densidade.
4. Salva CLARO. Quem escurece é o opacity do FundoMarca no navegador: escurecer no arquivo e
   comprimir depois deixava manchas no degradê escuro; comprimir claro e escurecer na tela
   divide o tamanho das manchas por ~3 e elas somem.
"""
from pathlib import Path

import numpy as np
from PIL import Image

RAIZ = Path(__file__).resolve().parent.parent
SAIDA = RAIZ / "public" / "fundos"

src = np.asarray(Image.open(RAIZ / "assets/arte/fundo-marca-original.jpg").convert("RGB")).astype(np.float32) / 255


def caixa(a, r):
    """Média numa janela (2r+1)^2 via imagem integral, bordas replicadas."""
    p = np.pad(a, ((r + 1, r), (r + 1, r)), mode="edge")
    s = p.cumsum(0).cumsum(1)
    k = 2 * r + 1
    return (s[k:, k:] - s[:-k, k:] - s[k:, :-k] + s[:-k, :-k]) / (k * k)


def guiado(guia, p, r, eps):
    mI, mp = caixa(guia, r), caixa(p, r)
    cov = caixa(guia * p, r) - mI * mp
    var = caixa(guia * guia, r) - mI * mI
    a = cov / (var + eps)
    b = mp - a * mI
    return caixa(a, r) * guia + caixa(b, r)


lum = src @ np.array([0.2126, 0.7152, 0.0722], np.float32)
limpa = np.stack([guiado(lum, src[..., c], 8, 0.018 ** 2) for c in range(3)], -1)

# Traço do arco: R e G altos = branco. Comprime acima de 0,22 para virar azul-claro.
t, k = 0.22, 0.45
for c in (0, 1):
    v = limpa[..., c]
    limpa[..., c] = np.where(v > t, t + (v - t) * k, v)
limpa = np.clip(limpa, 0, 1)


def amplia(a, tamanho):
    return np.stack(
        [np.asarray(Image.fromarray(np.ascontiguousarray(a[..., c])).resize(tamanho, Image.LANCZOS)) for c in range(3)],
        -1,
    )


def salva(a, nome):
    img = Image.fromarray(np.clip(np.round(a * 255), 0, 255).astype(np.uint8))
    img.save(SAIDA / f"{nome}.avif", "AVIF", quality=82, speed=2)
    img.save(SAIDA / f"{nome}.webp", "WEBP", quality=82, method=6)
    print(nome, img.size)


salva(amplia(limpa, (2880, 1620)), "topo")
h = limpa.shape[0]
cel = limpa[:, : int(h * 0.62)]
salva(amplia(cel, (1080, round(1080 / cel.shape[1] * h))), "topo-celular")
