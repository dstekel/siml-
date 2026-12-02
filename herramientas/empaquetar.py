"""Arma un solo archivo HTML autocontenido a partir del prototipo.

Uso: python3 -I empaquetar.py <carpeta-del-sitio> <archivo-de-salida>
Incrusta CSS, JS, fotos y fuentes (Fontshare) dentro del HTML.
"""
import base64
import re
import sys
import urllib.request
from pathlib import Path

sitio = Path(sys.argv[1])
salida = Path(sys.argv[2])

AGENTE = ('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 '
          '(KHTML, like Gecko) Chrome/126.0 Safari/537.36')


def bajar(url):
    pedido = urllib.request.Request(url, headers={'User-Agent': AGENTE})
    with urllib.request.urlopen(pedido, timeout=30) as resp:
        return resp.read()


html = (sitio / 'index.html').read_text(encoding='utf-8')
css = (sitio / 'css' / 'estilos.css').read_text(encoding='utf-8')
js = (sitio / 'js' / 'app.js').read_text(encoding='utf-8')

# Fuentes: baja el CSS de Fontshare y deja solo los woff2, incrustados.
fuentes_css = ''
m = re.search(r'<link href="(https://api\.fontshare\.com/[^"]+)" rel="stylesheet">', html)
if m:
    try:
        hoja = bajar(m.group(1).replace('&amp;', '&')).decode('utf-8')
        bloques = re.findall(r'@font-face\s*{[^}]*}', hoja)
        listos = []
        for b in bloques:
            w = re.search(r"url\('?(//|https://)([^')]+\.woff2)'?\)", b)
            if not w:
                continue
            datos = bajar('https://' + w.group(2))
            uri = 'data:font/woff2;base64,' + base64.b64encode(datos).decode('ascii')
            b = re.sub(r'src:[^;]*;', "src: url('%s') format('woff2');" % uri, b, count=1, flags=re.S)
            listos.append(b)
        fuentes_css = '\n'.join(listos)
        print('fuentes incrustadas:', len(listos))
    except Exception as e:  # sin red: se queda el enlace original
        print('no se pudieron bajar las fuentes:', e)

if fuentes_css:
    html = re.sub(r'\s*<link rel="preconnect" href="https://(api|cdn)\.fontshare\.com"[^>]*>', '', html)
    html = html.replace(m.group(0), '')

# Fotos como data URI, en el HTML y en el JS.
fotos = {}
for f in sorted((sitio / 'fotos').glob('*.jpeg')):
    fotos['fotos/' + f.name] = 'data:image/jpeg;base64,' + base64.b64encode(f.read_bytes()).decode('ascii')

# En el JS las fotos se repiten: se guardan una vez y se referencian por nombre.
tabla = 'var FOTOS_INCRUSTADAS = {\n' + ',\n'.join(
    "  '%s': '%s'" % (k, v) for k, v in fotos.items()) + '\n};\n'
for ruta in fotos:
    js = js.replace("'%s'" % ruta, "FOTOS_INCRUSTADAS['%s']" % ruta)
    html = html.replace('src="%s"' % ruta, 'src="" data-foto="%s"' % ruta)
pintar = ("document.querySelectorAll('img[data-foto]').forEach(function (i) {"
          " i.src = FOTOS_INCRUSTADAS[i.getAttribute('data-foto')]; });\n")

quedan = re.findall(r'fotos/[A-Za-z_]+\.jpeg', js.replace("FOTOS_INCRUSTADAS['fotos/", ''))
print('rutas de foto sin reemplazar en JS:', quedan)

# Acepta los enlaces con o sin "?v=N" (la versión evita que el navegador use estilos viejos guardados).
html = re.sub(r'<link rel="stylesheet" href="css/estilos\.css(\?v=\d+)?">',
              lambda _m: '<style>\n' + fuentes_css + '\n' + css + '\n</style>', html)
html = re.sub(r'<script src="js/app\.js(\?v=\d+)?"></script>',
              lambda _m: '<script>\n' + tabla + pintar + js + '\n</script>', html)

salida.parent.mkdir(parents=True, exist_ok=True)
salida.write_text(html, encoding='utf-8')
print('listo:', salida, round(salida.stat().st_size / 1024 / 1024, 2), 'MB')
