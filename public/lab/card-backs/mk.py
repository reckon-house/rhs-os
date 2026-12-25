#!/usr/bin/env python3
"""mk.py: makes the lab copies from what is live. fo-bk.js is fo.js plus hooks for bk.js, backs.html is crossref2.html loading them.
Run from public/lab/card-backs after any change to the homepage. It stops if a hook no longer fits."""
import os, re
H = os.path.dirname(os.path.abspath(__file__)); L = os.path.dirname(H)
s = open(f'{L}/card-object-fable/fo.js').read()
def r(a, b, n=1):
    global s
    assert s.count(a) == n, (s.count(a), a); s = s.replace(a, b)
r("body = body.slice(0, 3);", "body = body.slice(0, 3); { const b = window.BK && BK.body(t.dataset.g); if (b) body = b; }")
r("const backHTML = (t, c) => st.mat", "const backHTML = (t, c) => window.BK && BK.on() ? BK.html(c.g) : st.mat")
r("${(c.edges[s] || [])", "${(!window.BK || BK.edges() ? c.edges[s] || [] : [])")
r('<div class="fo-back ${st.mat}"', '<div class="fo-back ${window.BK && BK.on() ? \'bk\' : st.mat}"')
r("const tn = TUNE[c.back] || {}, ACT = tn.act || ACT0, HOLD = tn.hold != null ? tn.hold : HOLD0;",
  "const bk = window.BK && BK.time(), tn = bk || TUNE[c.back] || {}, ACT = tn.act || ACT0, HOLD = tn.hold != null ? tn.hold : HOLD0, FILL = bk && bk.fill != null ? bk.fill : FILL_, OUT = bk && bk.out || OUT_;")
r("FILL = 380, HOLD0 = 90, OUT = 260;", "FILL_ = 380, HOLD0 = 90, OUT_ = 260;")
i = s.index("const ACTS = {"); s = s[:i] + "const FILL = FILL_;\n    " + s[i:]
r("const res = ACTS[c.back]({ A, back,", "const res = (bk ? BK.act : ACTS[c.back])({ OUT, rig: o.rig, A, back,")
r("const fd = res.fill || FILL,", "const fd = Math.max(1, FILL ? res.fill || FILL : 1),")
r("                const cov = mk(A, 'fo-cov',", "                if (res.out !== 'none' && res.out !== 'iris') {\n                const cov = mk(A, 'fo-cov',")
r("                // the cut\n", """                }
                // the cut (none: the act shows the content itself; iris: a hole opens from where the act ended)
                if (res.out === 'iris') { const m = `radial-gradient(circle at ${f.x.toFixed(1)}px ${f.y.toFixed(1)}px, transparent var(--fo-w), #000 calc(var(--fo-w) + 1px))`; ms.webkitMaskImage = ms.maskImage = m;
                  const far2 = Math.ceil(Math.max(Math.hypot(f.x, f.y), Math.hypot(W - f.x, f.y), Math.hypot(f.x, VH - f.y), Math.hypot(W - f.x, VH - f.y))) + 60; o.obj.animate([{ '--fo-w': '-2px' }, { '--fo-w': far2 + 'px' }], { duration: OUT, delay: tOut, easing: 'cubic-bezier(.6,0,.4,1)', fill: 'both' }); }
                else if (res.out === 'none') { /* the act does it */ }
                else
""")
r("backObjs.push({ t, o, b, k, sg });", "backObjs.push({ t, o, b, k, sg }); if (window.BK) BK.live(o);")
# a click on a back opens that card, once it has come round
r("e.stopPropagation(); e.preventDefault(); backs(false); }", "e.stopPropagation(); e.preventDefault(); if (e.target.closest('.bk-bar')) return; const hit = backObjs.find(({ b }) => e.clientX >= b.left && e.clientX <= b.left + b.width && e.clientY >= b.top && e.clientY <= b.top + b.height); backs(false); if (hit && !hit.t.classList.contains('hi-tile')) { const go = (n) => backsOn ? n && setTimeout(go, 60, n - 1) : BX.toggle(hit.t, true); setTimeout(go, 300, 60); } }")
r("!e.target.closest('.fo-bench, .fo-notes, .mo')", "!e.target.closest('.fo-bench, .fo-notes, .mo, .bk-bar')")
r("const FO = (window.FO = { st, backs,", """const FO = (window.FO = { isBacks: () => backsOn, busy: () => !!running,
      // change what is on the backs: the ones that are up are replaced where they stand, then turn again
      swap: (show) => { parts.forEach((p, t) => rest(t)); parts.clear(); live.clear(); if (backsOn) { backObjs.forEach(({ t, o }) => { o.remove(); t.style.visibility = ''; }); backObjs = []; backsOn = false; } if (show) backs(true); },
      st, backs,""")
open(f'{H}/fo-bk.js', 'w').write("/* made by mk.py from ../card-object-fable/fo.js; do not edit */\n" + s)
h = open(f'{L}/density/crossref2.html').read()
def q(a, b):
    global h
    assert a in h, a; h = h.replace(a, b)
q('"/lab/card-object-fable/fx.css")', '"/lab/card-object-fable/fx.css", "/lab/card-backs/bk.css")')
q('/lab/card-object-fable/fo.js"', '/lab/card-backs/bk-data.js", "/lab/card-backs/bk.js", "/lab/card-backs/fo-bk.js"')
open(f'{L}/density/crossref2-backs.html', 'w').write(h)
