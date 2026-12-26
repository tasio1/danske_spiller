"""Produce a private single-file review preview of the already-built pilot."""
from pathlib import Path
import base64,re,sys
from html import escape
root=Path(sys.argv[1]).resolve(); dist=root/'dist'; game=dist/'faste-makkerpar'
html=(game/'index.html').read_text(encoding='utf-8')
css=(dist/'shared/sjovt.css').read_text(encoding='utf-8')
css=re.sub(r'url\("(fonts/[^"]+)"\)',lambda m:'url("data:font/woff2;base64,'+base64.b64encode((dist/'shared'/m[1]).read_bytes()).decode()+'")',css)
html=html.replace('<link rel="stylesheet" href="../shared/sjovt.css">','<style>'+css+'</style>')
html=html.replace('<link rel="stylesheet" href="game.css">','<style>'+(game/'game.css').read_text(encoding='utf-8')+'</style>')
html=re.sub(r'<link rel="icon"[^>]+>', '',html)
html=html.replace('data-sd-locale-pilot>','data-sd-locale-pilot data-sd-nobar>')
html=html.replace('<script src="../shared/sjovt.js"></script>','<script>'+(dist/'shared/sjovt.js').read_text(encoding='utf-8').replace('</script','<\\/script')+'</script>')
for name in ['data.js','locale.js','game.js']:
    html=html.replace(f'<script defer src="{name}"></script>','')
    html=html.replace('</body>','<script>'+(game/name).read_text(encoding='utf-8').replace('</script','<\\/script')+'</script></body>')
html=html.replace('href="../index.html"','href=""').replace('← MENU','↻ GENSTART')
html=html.replace('<nav class="sd-next"','<nav hidden class="sd-next"')
html=html.replace('</head>','<meta name="robots" content="noindex,nofollow"></head>')
license_text=(root/'docs/game-discovery/SD-NEW-011/FONT-LICENSES.txt').read_text(encoding='utf-8')
assert 'JetBrains Mono Project Authors' in license_text and 'Press Start 2P Project Authors' in license_text
html=html.replace('</body>','<details style="max-width:48rem;margin:auto;padding:1rem"><summary>Skrifttypelicenser / Font licenses</summary><pre style="white-space:pre-wrap;overflow-wrap:anywhere">'+escape(license_text)+'</pre></details></body>')
Path(sys.argv[2]).write_text(html,encoding='utf-8')
