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
# Método por arquivo. Padrão: luminância (claro vira branco, escuro vira vazado).
#   solido       — tudo que é opaco vira branco (logo de um tom, ou colorido sobre transparente)
#   fundo-branco — logo sobre fundo branco: o que não é branco vira branco, o branco some
#   vaza-cor     — o branco fica, a cor vira vazado (Engetec: raio vazado no círculo branco)
METODO = {
    '06': 'solido', '21': 'solido',  # Auto Repare e Vila Agropet perdiam o texto cinza
    '22': 'fundo-branco',            # ACM Distribuidora (recorte do print do WhatsApp)
    '23': 'solido',                  # Max Contabilidade
    '25': 'fundo-branco',            # Arte em Manipulação: o contorno branco separa pilão e pote
    '26': 'vaza-cor',                # Engetec
}

def branco(im, nome):
    px = list(im.getdata())
    metodo = METODO.get(nome, 'luminancia')
    if metodo == 'fundo-branco':
        out = [(255, 255, 255, int(a * max(0, min(1, (max(255-r, 255-g, 255-b) - 40) / 70)))) for r, g, b, a in px]
        n = Image.new('RGBA', im.size); n.putdata(out); return n.crop(n.getbbox())
    if metodo == 'vaza-cor':
        out = [(255, 255, 255, a if (max(r, g, b) - min(r, g, b)) < 60 and min(r, g, b) > 170 else 0) for r, g, b, a in px]
        n = Image.new('RGBA', im.size); n.putdata(out); return n.crop(n.getbbox())
    lums = sorted(int(0.299*r + 0.587*g + 0.114*b) for r, g, b, a in px if a > 128)
    p5, p95 = lums[len(lums)*5//100], lums[len(lums)*95//100]
    solido = metodo == 'solido' or (p95 - p5) < 60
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
