/* A copy of kit/xref.js (29 Oct 2026) with four hooks the grille needs:
   wireBox(el) picks the box a wire attaches to (the label, not the whole
   row); side:'right' hangs every wire off the right edge of the labels so
   they live in the gap before the holes; mid:true attaches at mid-height;
   onShow/onClear let the page light the columns of the touched studies.
   Everything else is the kit's. */
(function () {
  const T = window.TOC, MAP = new Map();
  ['lines', 'work', 'years', 'about', 'figures', 'capabilities', 'tools', 'credits'].forEach((g) =>
    (T[g] || []).forEach((e) => MAP.set(e.key, Object.assign({ group: g }, e))));
  const studiesOf = (key) => { const e = MAP.get(key); return e ? e.studies : key && key.startsWith('study/') ? [key.slice(6)] : []; };
  const XR = (window.XR = { studiesOf, entry: (k) => MAP.get(k), study: (k) => T.studies[k], map: MAP });

  XR.init = function (opt) {
    const o = Object.assign({ root: document.querySelector('.toc'), wires: false, delay: 60, dimDefault: true,
      wireBox: (el) => el.getBoundingClientRect(), wireSkip: () => false, side: null, mid: false, onShow: null, onClear: null }, opt || {});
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
      if (o.onShow) o.onShow(key, el, hits, [...mine]);
      if (svg) wire(el, hits);
    };
    const wire = (el, hits) => {
      const rb = root.getBoundingClientRect(), sy = root.scrollTop, sx = root.scrollLeft;
      svg.style.height = root.scrollHeight + 'px';
      const a = o.wireBox(el);
      const col = getComputedStyle(root).getPropertyValue('--xr-wire').trim() || 'rgba(0,0,0,.35)';
      const pt = (r, side) => [(side ? r.right : r.left) - rb.left + sx, r.top + (o.mid ? r.height / 2 : Math.min(r.height / 2, 12)) - rb.top + sy];
      let d = '';
      hits.forEach((h) => {
        if (o.wireSkip(h, el)) return;
        const b = o.wireBox(h);
        if (b.bottom < rb.top - 200 || b.top > rb.bottom + 200 || !b.width) return;
        if (o.side === 'right') {
          const [x1, y1] = pt(a, 1), [x2, y2] = pt(b, 1);
          const dx = Math.min(140, Math.max(22, Math.abs(y2 - y1) * 0.16));
          d += `M${x1},${y1} C${x1 + dx},${y1} ${x2 + dx},${y2} ${x2},${y2} `;
          return;
        }
        const right = b.left > a.left + a.width / 2;
        const [x1, y1] = pt(a, right), [x2, y2] = pt(b, !right && b.left < a.left ? 1 : 0);
        const dx = Math.max(40, Math.abs(x2 - x1) * 0.5);
        d += `M${x1},${y1} C${x1 + (x2 >= x1 ? dx : -dx)},${y1} ${x2 + (x2 >= x1 ? -dx : dx)},${y2} ${x2},${y2} `;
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
