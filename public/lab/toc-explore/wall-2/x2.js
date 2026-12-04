/* wall-2's cross-reference (29 Oct 2026): kit/xref.js's semantics (data-key, root.xr, .xr-self, .xr-hit,
   XR.studiesOf / entry / study / map / show / clear) with its own wires: one curved hairline per related entry
   on screen, anchored at the entry's caption (.w or .t) rather than its picture, each its own <path> with
   pathLength="1" so CSS draws it in from the rested entry; the wires redraw on scroll without re-animating.
   Nothing dims: the page styles .xr-hit and .xr-self itself. */
(function () {
  const T = window.TOC, MAP = new Map();
  ['lines', 'work', 'years', 'about', 'figures', 'capabilities', 'tools', 'credits'].forEach((g) =>
    (T[g] || []).forEach((e) => MAP.set(e.key, Object.assign({ group: g }, e))));
  const studiesOf = (key) => { const e = MAP.get(key); return e ? e.studies : key && key.startsWith('study/') ? [key.slice(6)] : []; };
  const XR = (window.XR = { studiesOf, entry: (k) => MAP.get(k), study: (k) => T.studies[k], map: MAP });

  XR.init = function (opt) {
    const o = Object.assign({ root: document.querySelector('.toc'), wires: true, delay: 60, anchor: '.w, .t, .stat small, .ab b', reach: 200 }, opt || {});
    const root = o.root; if (!root) return;
    let svg = null;
    if (o.wires) {
      if (getComputedStyle(root).position === 'static') root.style.position = 'relative';
      svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('class', 'xr-wires');
      Object.assign(svg.style, { position: 'absolute', left: 0, top: 0, width: '100%', pointerEvents: 'none', overflow: 'visible', zIndex: 5 });
      root.appendChild(svg);
    }
    const els = () => [...root.querySelectorAll('[data-key]')];
    let cur = null, t = 0;
    const clear = () => {
      cur = null; root.classList.remove('xr');
      els().forEach((e) => e.classList.remove('xr-hit', 'xr-self'));
      if (svg) svg.innerHTML = '';
    };
    const show = (el, still) => {
      cur = el; const key = el.dataset.key, mine = new Set(studiesOf(key));
      root.classList.add('xr');
      const hits = [];
      els().forEach((e) => {
        const self = e === el || e.dataset.key === key;
        const hit = !self && !e.hasAttribute('data-src') && studiesOf(e.dataset.key).some((k) => mine.has(k));
        e.classList.toggle('xr-self', self); e.classList.toggle('xr-hit', hit);
        if (hit) hits.push(e);
      });
      if (svg) wire(el, hits, still);
    };
    const box = (e) => { const a = e.querySelector(o.anchor); return (a || e).getBoundingClientRect(); };
    const wire = (el, hits, still) => {
      const rb = root.getBoundingClientRect(), sy = root.scrollTop, sx = root.scrollLeft;
      svg.style.height = root.scrollHeight + 'px';
      const a = box(el);
      // anchors sit 5px outside the caption's edge, so a run down a column keeps to the gutter beside the words
      const pt = (r, side) => [(side ? r.right + 5 : r.left - 5) - rb.left + sx, r.top + Math.min(r.height / 2, 9) - rb.top + sy];
      const blk = el.closest('.blk');
      let h = '';
      hits.forEach((hh) => {
        const b = box(hh);
        if (b.bottom < rb.top - o.reach || b.top > rb.bottom + o.reach || !b.width) return;
        const right = b.left > a.left + a.width / 2;
        const [x1, y1] = pt(a, right), [x2, y2] = pt(b, !right && b.left < a.left ? 1 : 0);
        let d;
        if (Math.abs(y2 - y1) < 12) {
          // along one row: horizontal handles lifted into the gap above the words, so the line arcs over a neighbour instead of striking through it
          const dx = Math.max(40, Math.abs(x2 - x1) * 0.5), lift = Math.min(20, Math.abs(x2 - x1) * 0.12);
          d = `M${x1},${y1} C${x1 + (x2 >= x1 ? dx : -dx)},${y1 - lift} ${x2 + (x2 >= x1 ? -dx : dx)},${y2 - lift} ${x2},${y2}`;
        } else {
          // any other row: vertical handles, so the line leaves and arrives square to the rows and crosses pictures rather than words
          const dy = Math.max(24, Math.abs(y2 - y1) * 0.5);
          d = `M${x1},${y1} C${x1},${y1 + (y2 >= y1 ? dy : -dy)} ${x2},${y2 + (y2 >= y1 ? -dy : dy)} ${x2},${y2}`;
        }
        const cls = [still ? 'still' : '', blk && hh.closest('.blk') ? 'dense' : ''].filter(Boolean).join(' ');
        h += `<path d="${d}" pathLength="1"${cls ? ` class="${cls}"` : ''}/>`;
      });
      svg.innerHTML = h;
    };
    root.addEventListener('pointerover', (ev) => {
      const el = ev.target.closest && ev.target.closest('[data-key]');
      if (!el || !root.contains(el) || el === cur) return;
      clearTimeout(t); t = setTimeout(() => show(el), o.delay);
    });
    root.addEventListener('pointerleave', () => { clearTimeout(t); clear(); });
    root.addEventListener('pointerout', (ev) => {
      const to = ev.relatedTarget && ev.relatedTarget.closest && ev.relatedTarget.closest('[data-key]');
      if (!to || !root.contains(to)) { clearTimeout(t); t = setTimeout(clear, 120); }
    });
    root.addEventListener('scroll', () => { if (cur && svg) show(cur, true); }, { passive: true });
    XR.show = (key) => { const el = root.querySelector(`[data-key="${key}"]`); if (el) show(el); return !!el; };
    XR.clear = clear;
  };
})();
