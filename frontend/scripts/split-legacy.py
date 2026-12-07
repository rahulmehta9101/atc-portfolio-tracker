"""Split the single-file tracker page into the parts the Vite + React project uses.
   usage: python3 frontend/scripts/split-legacy.py path/to/portfolio-tracker.html
   writes: src/legacy/markup.html, src/legacy/legacy.css, public/legacy/app.js"""
import re, sys, pathlib
root = pathlib.Path(__file__).resolve().parent.parent  # frontend/
s = open(sys.argv[1], encoding='utf-8').read()
# drop the Claude-only version-history block and the document skeleton
s = re.sub(r'<!--VH-START-->[\s\S]*?<!--VH-END-->', '', s)
s = re.sub(r'^\s*<!DOCTYPE html>\s*<html[^>]*><head>[\s\S]*?</head><body>\s*', '', s, flags=re.I)
s = re.sub(r'</body></html>\s*$', '', s.rstrip())
# head-only bits (title, meta, font links) live in index.html
s = re.sub(r'<title>[\s\S]*?</title>', '', s)
s = re.sub(r'<meta [^>]*>', '', s)
s = re.sub(r'<link [^>]*>', '', s)
css = []
s = re.sub(r'<style[^>]*>([\s\S]*?)</style>', lambda m: (css.append(m.group(1)), '')[1], s)
s = re.sub(r'<script src="[^"]*"></script>', '', s)   # libraries come from /vendor
js = []
s = re.sub(r'<script>([\s\S]*?)</script>', lambda m: (js.append(m.group(1)), '')[1], s)
assert '<script' not in s, 'unexpected script left in markup'
code = '\n'.join(js)
VENDOR = {
  'https://cdn.jsdelivr.net/npm/lightweight-charts@4.2.3/dist/lightweight-charts.standalone.production.js': '/vendor/lightweight-charts.standalone.production.js',
  'https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js': '/vendor/xlsx.full.min.js',
  'https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/': '/vendor/pdfjs/',
  'https://cdn.jsdelivr.net/npm/xlsx-js-style@1.2.0/dist/xlsx.bundle.js': '/vendor/xlsx-js-style.bundle.js',
}
for a, b in VENDOR.items():
    assert a in code, a
    code = code.replace(a, b)
assert 'cdn.jsdelivr' not in code
# the Claude page's "Full backup" panel is replaced here by the Data button's backup
code = code.replace('${bkSection()}', '')
reset = ':root{color-scheme:light;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}body{margin:0;font:14px/1.5 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}img{max-width:100%}[hidden]{display:none!important}\n'
(root/'src/legacy/markup.html').write_text(s.strip()+'\n', encoding='utf-8')
(root/'src/legacy/legacy.css').write_text('/* Styles of the tracker page (unchanged from the Claude version) */\n' + reset + '\n'.join(css), encoding='utf-8')
(root/'public/legacy/app.js').write_text('/* The tracker\'s own code (unchanged from the Claude version; library links point to /vendor). It runs as a classic script after the markup is on the page. */\n' + code, encoding='utf-8')
print('markup', len(s), 'css', sum(map(len, css)), 'js', len(code), 'scripts', len(js))
