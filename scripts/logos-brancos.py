"""Gera public/clientes/NN.png (logo branco, fundo transparente) a partir de public/logos/NN.png.

Uso, na raiz do projeto:  python3 scripts/logos-brancos.py
O alfa sai da luminância (percentis 5–95 dos pixels opacos): a parte clara vira branco e
a escura vira vazado. Logo de um tom só (ou que perde detalhe assim) vai em SOLIDOS e vira
silhueta. Confira sempre a folha de contato que o script salva em scripts/.logos-folha.png.
Depois ajuste w/h em CLIENTES (src/lib/content.ts): h = min(64, sqrt(5600/ar)), w <= 190.
"""
import glob, math, os
from PIL import Image

RAIZ = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
SOLIDOS = {'06', '21'}  # Auto Repare e Vila Agropet perdiam o texto cinza

def branco(im, nome):
    px = list(im.getdata())
    lums = sorted(int(0.299*r + 0.587*g + 0.114*b) for r, g, b, a in px if a > 128)
    p5, p95 = lums[len(lums)*5//100], lums[len(lums)*95//100]
    solido = nome in SOLIDOS or (p95 - p5) < 60
    out = []
    for r, g, b, a in px:
        if solido:
            na = a
        else:
            t = max(0, min(1, (0.299*r + 0.587*g + 0.114*b - p5) / (p95 - p5)))
            na = int(a*(0.15 + 0.85*t)) if t > 0.35 else int(a*t*0.3)
        out.append((255, 255, 255, na))
    n = Image.new('RGBA', im.size)
    n.putdata(out)
    return n.crop(n.getbbox())

arquivos = sorted(glob.glob(os.path.join(RAIZ, 'public', 'logos', '*.png')))
folha = Image.new('RGB', (6*260, ((len(arquivos)+5)//6)*120), (9, 9, 11))
for i, f in enumerate(arquivos):
    nome = os.path.basename(f)[:-4]
    n = branco(Image.open(f).convert('RGBA'), nome)
    n.save(os.path.join(RAIZ, 'public', 'clientes', f'{nome}.png'), optimize=True)
    ar = n.width / n.height
    h = min(64, math.sqrt(5600/ar)); w = min(190, h*ar)
    print(f'{nome}: w {round(w)}, h {round(w/ar)}')
    t = n.copy(); t.thumbnail((220, 70))
    folha.paste(t, ((i % 6)*260 + (260 - t.width)//2, (i//6)*120 + (120 - t.height)//2), t)
folha.save(os.path.join(RAIZ, 'scripts', '.logos-folha.png'))
