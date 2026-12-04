/* A copy of kit/xref.js for the dr-* concepts (29 Oct 2026). Same job, same
   classes (.xr on the root, .xr-self, .xr-hit), same curved hairlines. What
   the copy adds, all optional:

     wireTo(selfEl, hitEl) -> bool   draw a wire to this hit or not (the kit
                                     wires every hit; with 100+ hits on a
                                     dense page that is a thicket)
     onShow(key, studies, hits, el)  called after a hover is applied
     onClear()                       called when it is cleared
     anchor(el, rect, rootRect, sy, sx) -> [x, y]   where a wire meets an
                                     entry, in root coordinates
     bow: 'h' | 'left'               'h' is the kit's horizontal S-curve;
                                     'left' bows both ends out to the left
                                     margin, like a timetable's connection
                                     bracket (bowMax caps the bulge)

   Everything else is the kit's. */
(function () {
  const T = window.TOC, MAP = new Map();
  ['lines', 'work', 'years', 'about', 'figures', 'capabilities', 'tools', 'credits'].forEach((g) =>
    (T[g] || []).forEach((e) => MAP.set(e.key, Object.assign({ group: g }, e))));
  const studiesOf = (key) => { const e = MAP.get(key); return e ? e.studies : key && key.startsWith('study/') ? [key.slice(6)] : []; };
  const XR = (window.XR = { studiesOf, entry: (k) => MAP.get(k), study: (k) => T.studies[k], map: MAP });

  XR.init = function (opt) {
    const o = Object.assign({ root: document.querySelector('.toc'), wires: false, delay: 60, dimDefault: true,
      wireTo: null, onShow: null, onClear: null, anchor: null, bow: 'h', bowMax: 40 }, opt || {});
    const root = o.root; if (!root) return;
    if (o.dimDefault) {
      const st = document.createElement('style');
      st.textContent = '.xr [data-key]{transition:opacity .18s ease} .xr [data-key]:not(.xr-hit):not(.xr-self){opacity:.22}';
      document.head.appendChild(st);
    }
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
      if (o.onClear) o.onClear();
    };
    const show = (el) => {
      cur = el; const key = el.dataset.key, mine = new Set(studiesOf(key));
      root.classList.add('xr');
      const hits = [];
      els().forEach((e) => {
        const self = e === el || e.dataset.key === key;
        const hit = !self && studiesOf(e.dataset.key).some((k) => mine.has(k));
        e.classList.toggle('xr-self', self); e.classList.toggle('xr-hit', hit);
        if (hit) hits.push(e);
      });
      if (svg) wire(el, hits);
      if (o.onShow) o.onShow(key, [...mine], hits, el);
    };
    const wire = (el, hits) => {
      const rb = root.getBoundingClientRect(), sy = root.scrollTop, sx = root.scrollLeft;
      svg.style.height = root.scrollHeight + 'px';
      const a = el.getBoundingClientRect();
      const col = getComputedStyle(root).getPropertyValue('--xr-wire').trim() || 'rgba(0,0,0,.35)';
      const pt = (r, side) => [(side ? r.right : r.left) - rb.left + sx, r.top + Math.min(r.height / 2, 12) - rb.top + sy];
      let d = '';
      hits.forEach((h) => {
        if (o.wireTo && !o.wireTo(el, h)) return;
        const b = h.getBoundingClientRect();
        if (b.bottom < rb.top - 200 || b.top > rb.bottom + 200 || !b.width) return;
        let x1, y1, x2, y2;
        if (o.anchor) { [x1, y1] = o.anchor(el, a, rb, sy, sx); [x2, y2] = o.anchor(h, b, rb, sy, sx); }
        else {
          const right = b.left > a.left + a.width / 2;
          [x1, y1] = pt(a, right); [x2, y2] = pt(b, !right && b.left < a.left ? 1 : 0);
        }
        if (o.bow === 'left') {
          const bw = Math.min(o.bowMax, 8 + Math.abs(y2 - y1) / 24);
          d += `M${x1},${y1} C${x1 - bw},${y1} ${x2 - bw},${y2} ${x2},${y2} `;
        } else {
          const dx = Math.max(40, Math.abs(x2 - x1) * 0.5);
          d += `M${x1},${y1} C${x1 + (x2 >= x1 ? dx : -dx)},${y1} ${x2 + (x2 >= x1 ? -dx : dx)},${y2} ${x2},${y2} `;
        }
      });
      svg.innerHTML = d ? `<path d="${d}" fill="none" stroke="${col}" stroke-width="0.75" vector-effect="non-scaling-stroke"/>` : '';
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
    root.addEventListener('scroll', () => { if (cur && svg) show(cur); }, { passive: true });
    XR.show = (key) => { const el = root.querySelector(`[data-key="${key}"]`); if (el) show(el); return !!el; };
    XR.clear = clear;
  };
})();
