"""Gera src/lib/mapa-lagos.ts (Região dos Lagos) a partir de dados oficiais.

Uso, na raiz do projeto:  python3 scripts/gera-mapa.py
Baixa sozinho o que faltar em scripts/.geo/ (malha do IBGE e Lagoa de Araruama do OSM).
"""
import gzip, json, math, os, urllib.request

AQUI = os.path.dirname(os.path.abspath(__file__))
CACHE = os.path.join(AQUI, '.geo')
os.makedirs(CACHE, exist_ok=True)

def baixa(nome, url):
    caminho = os.path.join(CACHE, nome)
    if not os.path.exists(caminho):
        req = urllib.request.Request(url, headers={'User-Agent': 'lone-midia-site-mapa/1.0 (lonemidiamkt@gmail.com)'})
        with urllib.request.urlopen(req) as r:
            dados = r.read()
        if dados[:2] == b'\x1f\x8b':  # o IBGE responde gzip mesmo sem pedir
            dados = gzip.decompress(dados)
        with open(caminho, 'wb') as f:
            f.write(dados)
    return json.load(open(caminho))
CORE = [(3302700,'Maricá',-22.9194,-42.8186),(3305505,'Saquarema',-22.9203,-42.5103),(3300209,'Araruama',-22.8729,-42.3432),(3301876,'Iguaba Grande',-22.8392,-42.2289),(3305208,'São Pedro da Aldeia',-22.8392,-42.1028),(3300704,'Cabo Frio',-22.8894,-42.0286),(3300258,'Arraial do Cabo',-22.9661,-42.0278),(3300233,'Armação dos Búzios',-22.7469,-41.8817),(3304524,'Rio das Ostras',-22.5269,-41.9450),(3302403,'Macaé',-22.3708,-41.7869)]
# Bairros e distritos com pino próprio (id, nome, município, lat, lon do OpenStreetMap/Nominatim).
LOCAIS = [('unamar','Unamar',3300704,-22.6210466,-42.0035516)]
CTX = [3304300,3305604,3301306,3305752,3301900,3303302,3304904,3300936,3301405,3305901,3303401,3300803,3304151]
lat0 = math.radians(-22.85)
def proj(lon, lat): return (lon*math.cos(lat0), -lat)
def rings_of(g):
    parts = g['coordinates'] if g['type']=='MultiPolygon' else [g['coordinates']]
    return [[[proj(*p) for p in ring] for ring in poly] for poly in parts]
IBGE = 'https://servicodados.ibge.gov.br/api/v3/malhas/municipios/{}?formato=application/vnd.geo%2Bjson&qualidade=maxima'
polys = {m: rings_of(baixa(f'{m}.json', IBGE.format(m))['features'][0]['geometry']) for m in [c[0] for c in CORE]+CTX}
lagoa = rings_of(baixa('lagoa.json', 'https://nominatim.openstreetmap.org/search?q=Lagoa+de+Araruama&format=geojson&polygon_geojson=1&polygon_threshold=0.0005&limit=1')['features'][0]['geometry'])
pts=[p for m,*_ in CORE for poly in polys[m] for ring in poly for p in ring]
minx,maxx=min(p[0] for p in pts),max(p[0] for p in pts); miny,maxy=min(p[1] for p in pts),max(p[1] for p in pts)
padx=(maxx-minx)*0.04; minx-=padx; maxx+=padx; miny-=(maxy-miny)*0.1; maxy+=(maxy-miny)*0.06
# O interior de Macaé sobe até a serra; o mapa é do litoral, então o norte para logo acima da sede.
miny = max(miny, 22.20)
W=1000; H=round(W*(maxy-miny)/(maxx-minx))
def tx(p): return ((p[0]-minx)/(maxx-minx)*W, (p[1]-miny)/(maxy-miny)*H)
def dp(points, eps):
    if len(points)<3: return points
    (x1,y1),(x2,y2)=points[0],points[-1]
    dx,dy=x2-x1,y2-y1; L=math.hypot(dx,dy) or 1e-9
    dmax,idx=0,0
    for i,(x,y) in enumerate(points[1:-1],1):
        d=abs(dy*x-dx*y+x2*y1-y2*x1)/L
        if d>dmax: dmax,idx=d,i
    if dmax>eps: return dp(points[:idx+1],eps)[:-1]+dp(points[idx:],eps)
    return [points[0],points[-1]]
def path(rings_list, eps=0.6):
    out=[]
    for poly in rings_list:
        for ring in poly:
            t=[tx(p) for p in ring]
            h=len(t)//2
            r=dp(t[:h+1], eps)[:-1]+dp(t[h:], eps)
            if len(r)<4: continue
            out.append('M'+'L'.join(f'{x:.1f},{y:.1f}' for x,y in r)+'Z')
    return ''.join(out)
core=[{'id':m,'nome':n,'d':path(polys[m]),'sede':[round(v,1) for v in tx(proj(lon,lat))]} for m,n,lat,lon in CORE]
locais=[{'id':i,'nome':n,'municipio':m,'ponto':[round(v,1) for v in tx(proj(lon,lat))]} for i,n,m,lat,lon in LOCAIS]
ctx=path([poly for m in CTX for poly in polys[m]], eps=1.2)
lag=path(lagoa, eps=0.5)
lag_pts=[tx(p) for poly in lagoa for ring in poly for p in ring]
lag_centro=[round(sum(p[0] for p in lag_pts)/len(lag_pts),1), round(sum(p[1] for p in lag_pts)/len(lag_pts)+14,1)]
ts = f'''// Gerado de dados oficiais: malha municipal do IBGE (API v3, qualidade máxima) e
// contorno da Lagoa de Araruama do OpenStreetMap (© contribuidores do OSM, ODbL).
// Projeção equirretangular corrigida pela latitude (-22,85°), simplificada por
// Douglas-Peucker. Para regenerar: docs/MAPA.md.

export const MAPA_VIEWBOX = "0 0 {W} {H}" as const;

export type Municipio = {{
  id: number;
  nome: string;
  d: string;
  /** Sede do município no mesmo sistema de coordenadas do viewBox. */
  sede: readonly [number, number];
}};

export const MUNICIPIOS_LAGOS: readonly Municipio[] = {json.dumps(core, ensure_ascii=False, indent=2)};

export type Local = {{
  id: string;
  nome: string;
  municipio: number;
  /** Posição no mesmo sistema de coordenadas do viewBox (ponto do OpenStreetMap). */
  ponto: readonly [number, number];
}};

/** Bairros e distritos que ganham pino próprio, longe da sede do município. */
export const LOCAIS_LAGOS: readonly Local[] = {json.dumps(locais, ensure_ascii=False, indent=2)};

/** Municípios vizinhos, só como contexto (fora da Região dos Lagos). */
export const VIZINHOS_D = {json.dumps(ctx)};

export const LAGOA_ARARUAMA_D = {json.dumps(lag)};

/** Onde escrever "Lagoa de Araruama" (centro da lagoa). */
export const LAGOA_ROTULO = {json.dumps(lag_centro)} as const;
'''
open(os.path.join(AQUI, '..', 'src', 'lib', 'mapa-lagos.ts'), 'w').write(ts)
print(W,H,len(ts))
