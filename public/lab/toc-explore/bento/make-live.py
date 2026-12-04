# Makes bento/live.html from the live homepage (lab/density/crossref2.html): the bento's styles in the head, its host
# in the index, its scripts after the homepage's. Run again if crossref2.html changes. Usage: python3 make-live.py
import os, re
here = os.path.dirname(os.path.abspath(__file__))
src = open(os.path.join(here, '..', '..', 'density', 'crossref2.html')).read()
src = src.replace('<script defer src="/_vercel/insights/script.js"></script>', '')
B = '/lab/toc-explore/bento/'
css = ''.join(f'<link rel="stylesheet" href="{B}{p}">\n' for p in ['bento.css', 'looks/looks.css', 'looks/transit.css', 'looks/hifi.css', 'looks/dots.css', 'looks/sleeves.css', 'looks/mix.css', 'looks/td.css', 'looks/td-fit.css', 'live-bridge.css', 'live-skin.css'])
css += '<script>/* one step lighter (weights.css) unless ?weight=full */ if (new URLSearchParams(location.search).get(\'weight\') !== \'full\') document.write(\'<link rel="stylesheet" href="' + B + 'weights.css">\');</script>\n'
boot = '''<script>/* the bento on the homepage: Transit x Dots, Accents, unless the address says otherwise */
try { var q = new URLSearchParams(location.search); if (!q.has('look')) { q.set('v', 'grid'); q.set('look', 'td'); q.set('tone', 'accents');
  history.replaceState(null, '', location.pathname + '?' + q.toString() + location.hash); } } catch (e) {}
document.documentElement.dataset.look = new URLSearchParams(location.search).get('look') || 'td';
/* the right side in the bento's skin (live-skin.css) unless ?skin=0 */
if (new URLSearchParams(location.search).get('skin') !== '0') document.documentElement.classList.add('bskin');</script>
'''
src = src.replace('</head>', boot + css + '<title>Bento on the homepage</title>\n</head>', 1) if '<title>' not in src else src.replace('</head>', boot + css + '</head>', 1)
host = '''<script>/* the bento's host, in the homepage's index */
(function () { const i = document.getElementById('idx'); const t = document.createElement('div'); t.className = 'toc'; t.id = 'toc';
  t.innerHTML = '<div class="top"><div class="mark">Reckon*House</div></div><div class="bx" id="bx"></div>'; i.appendChild(t);
  const fx = document.createElement('div'); fx.className = 'bx-fx'; fx.id = 'fx'; document.body.appendChild(fx); })();</script>
'''
js = ''.join(f'<script src="{p}"></script>\n' for p in ['/lab/toc-explore/kit/toc-data.js', '/lab/toc-explore/kit/xref.js', B + 'live-stage-stub.js', B + 'motion.js', B + 'looks/looks.js', B + 'looks/transit.js', B + 'looks/hifi.js', B + 'looks/dots.js', B + 'looks/sleeves.js', B + 'looks/mix.js', B + 'looks/td.js', B + 'bento.js', B + 'moves.js', B + 'live-bridge.js'])
anchor = '<script src="/lab/density/burn.js"></script>'
assert anchor in src
src = src.replace(anchor, anchor + '\n<!-- the bento (live-bridge.js) -->\n' + host + js, 1)
open(os.path.join(here, 'live.html'), 'w').write(src)
print('live.html', len(src))
