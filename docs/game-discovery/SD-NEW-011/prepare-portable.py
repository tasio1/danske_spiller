"""Generate review-only self-contained HTML from already-verified dist, no deployment."""
from pathlib import Path
import base64, re, sys
from html import escape
root=Path(__file__).resolve().parents[3]
dist=root/'dist'
game=dist/'falske-venner'
html=(game/'index.html').read_text()
css=(dist/'shared/sjovt.css').read_text()
css=re.sub(r'url\("(fonts/[^"]+)"\)',lambda m:'url("data:font/woff2;base64,'+base64.b64encode((dist/'shared'/m[1]).read_bytes()).decode()+'")',css)
html=html.replace('<link rel="stylesheet" href="../shared/sjovt.css">','<style>'+css+'</style>')
html=html.replace('<link rel="stylesheet" href="game.css">','<style>'+(game/'game.css').read_text()+'</style>')
html=re.sub(r'<link rel="icon"[^>]+>', '', html)
html=html.replace('<script src="../shared/sjovt.js"></script>','')
for name in ['data.js','game.js']:
    html=html.replace(f'<script defer src="{name}"></script>','')
    html=html.replace('</body>','<script>'+(game/name).read_text().replace('</script','<\\/script')+'</script></body>')
html=html.replace('<a class="sd-bar-home" href="../index.html">← MENU</a>','<a class="sd-bar-home" href="">↻ GENSTART</a>')
html=re.sub(r'<nav class="sd-next".*?</nav>','',html)
# Standalone uses existing palette and OS theme; no external links or shared navigation dependency.
html=html.replace('</head>', '<meta name="robots" content="noindex,nofollow"><script>'+'''try { const dark=matchMedia('(prefers-color-scheme: dark)'); const paint=()=>document.documentElement.dataset.theme=dark.matches?'dark':'light'; paint(); dark.addEventListener('change',paint) } catch {}'''+ '</script></head>')
license_text=Path(__file__).with_name('FONT-LICENSES.txt').read_text()
assert 'JetBrains Mono Project Authors' in license_text and 'Press Start 2P Project Authors' in license_text
html=html.replace('</body>', '<details style="max-width:48rem;margin:auto;padding:1rem"><summary>Skrifttypelicenser</summary><pre style="white-space:pre-wrap;overflow-wrap:anywhere">'+escape(license_text)+'</pre></details></body>')
Path(sys.argv[1]).write_text(html,encoding='utf-8')
