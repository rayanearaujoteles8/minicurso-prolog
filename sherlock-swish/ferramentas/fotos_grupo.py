"""Põe as fotos do grupo no slide "Os detetives deste caso".
uso: python3 -I ferramentas/fotos_grupo.py "Nome" caminho/da/foto [ "Nome" foto ... ]
Se o recorte automático errar o rosto, ponha depois do caminho "#x,y,a": o centro do rosto e a
altura dele, em frações da foto (0 a 1). Ex.: foto.jpg#0.5,0.48,0.34
Recorta a foto em 4:5 em volta do rosto (se achar um), grava img/grupo/<nome>.jpg e liga a foto
em js/grupo.js. Aceita JPG, PNG, WebP e HEIC (o HEIC passa pelo sips do Mac)."""
import sys, os, re, json, subprocess, tempfile, unicodedata
from PIL import Image, ImageOps

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

def slug(t):
    t = unicodedata.normalize('NFKD', t).encode('ascii', 'ignore').decode().lower()
    return re.sub(r'[^a-z0-9]+', '-', t).strip('-')

def abrir(caminho):
    if caminho.lower().endswith(('.heic', '.heif')):
        tmp = tempfile.mkdtemp()
        saida = os.path.join(tmp, 'foto.jpg')
        subprocess.run(['sips', '-s', 'format', 'jpeg', caminho, '--out', saida], check=True, capture_output=True)
        caminho = saida
    return ImageOps.exif_transpose(Image.open(caminho)).convert('RGB')

def rosto(im):
    try:
        import cv2, numpy as np
    except Exception:
        return None
    cinza = cv2.cvtColor(np.array(im), cv2.COLOR_RGB2GRAY)
    k = 900 / max(cinza.shape)
    if k < 1: cinza = cv2.resize(cinza, None, fx=k, fy=k)
    else: k = 1
    try:                                          # o OpenCV 5 tirou o classificador antigo do pacote principal
        cl = cv2.CascadeClassifier(cv2.data.haarcascades + 'haarcascade_frontalface_default.xml')
        achados = cl.detectMultiScale(cinza, 1.1, 6, minSize=(40, 40))
    except Exception:
        return None
    if not len(achados): return None
    x, y, w, h = max(achados, key=lambda r: r[2] * r[3])
    return [v / k for v in (x, y, w, h)]

def recortar(im, mao=None):
    W, H = im.size
    r = None
    if mao:                                       # rosto marcado à mão: centro e altura em frações
        fx, fy, fa = mao
        h = fa * H; w = h * .8
        r = [fx * W - w / 2, fy * H - h / 2, w, h]
    else:
        r = rosto(im)
    if r:
        x, y, w, h = r
        ch = min(H, h * 2.3); cw = ch * 4 / 5
        if cw > W: cw = W; ch = cw * 5 / 4
        cx = x + w / 2; cy = y + h * .62           # o rosto um pouco acima do centro do oval
    else:
        cw = min(W, H * 4 / 5); ch = cw * 5 / 4
        cx = W / 2; cy = ch / 2 + (H - ch) * .25
    x0 = min(max(0, cx - cw / 2), W - cw); y0 = min(max(0, cy - ch / 2), H - ch)
    return im.crop((round(x0), round(y0), round(x0 + cw), round(y0 + ch))).resize((640, 800), Image.LANCZOS), bool(r)

pares = sys.argv[1:]
assert pares and len(pares) % 2 == 0, __doc__
js = os.path.join(RAIZ, 'js', 'grupo.js')
texto = open(js, encoding='utf-8').read()
for nome, caminho in zip(pares[::2], pares[1::2]):
    arq = slug(nome) + '.jpg'
    mao = None
    if '#' in caminho:
        caminho, marca = caminho.rsplit('#', 1)
        mao = [float(v) for v in marca.split(',')]
    foto, achou = recortar(abrir(caminho), mao)
    foto.save(os.path.join(RAIZ, 'img', 'grupo', arq), 'JPEG', quality=84, optimize=True, progressive=True)
    padrao = re.compile(r"(\{ nome: '" + re.escape(nome) + r"', foto: ')[^']*(' \})")
    if padrao.search(texto): texto = padrao.sub(lambda m: m.group(1) + arq + m.group(2), texto)
    else: texto = texto.replace('\n];', ",\n  { nome: '" + nome + "', foto: '" + arq + "' }\n];")
    print(nome, '->', arq, '(rosto achado)' if achou else '(sem rosto: recorte no centro)')
open(js, 'w', encoding='utf-8').write(texto)
