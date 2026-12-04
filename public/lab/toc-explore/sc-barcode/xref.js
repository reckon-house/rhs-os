/* sc-barcode's copy of kit/xref.js (unchanged except: init takes onShow(key, el)
   and onClear() callbacks for the readout, and any element with data-nowire
   is lit as a hit but gets no wire drawn to it, so the barcode bars light
   while the wires go to the words). The original follows. */
/* The cross-reference every concept keeps (29 Oct 2026). The homepage's
   intent is that the index is wired: rest on any entry and everything that
   shares a study with it stays lit while the rest steps back, with curved
   hairlines from the entry to what it touches.

   Mark any element with data-key="<entry key>" (a key from toc-data.js:
   "line/digital", "study/arc", "cap/ai-strategy", "tool/figma", "year/2023",
   "fig/3m", "about/design", "credit/nordstrom"). Then:

     XR.init({ root: document.querySelector('.toc'), wires: true });

   While an entry is rested on, the root gets class "xr", the entry
   "xr-self", every related entry "xr-hit". The concept decides what those
   look like (a sensible default dims everything not lit). With wires on,
   an SVG of curved hairlines is drawn inside the root from the entry to
   each related entry on screen; set --xr-wire on the root to colour them.

   Helpers: XR.studiesOf(key) -> [study keys], XR.entry(key) -> the entry,
   XR.study(k) -> the study. */
(function () {
  const T = window.TOC, MAP = new Map();
  ['lines', 'work', 'years', 'about', 'figures', 'capabilities', 'tools', 'credits'].forEach((g) =>
    (T[g] || []).forEach((e) => MAP.set(e.key, Object.assign({ group: g }, e))));
  const studiesOf = (key) => { const e = MAP.get(key); return e ? e.studies : key && key.startsWith('study/') ? [key.slice(6)] : []; };
  const XR = (window.XR = { studiesOf, entry: (k) => MAP.get(k), study: (k) => T.studies[k], map: MAP });

  XR.init = function (opt) {
    const o = Object.assign({ root: document.querySelector('.toc'), wires: false, delay: 60, dimDefault: true }, opt || {});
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
      if (o.onShow) o.onShow(key, el);
    };
    const wire = (el, hits) => {
      const rb = root.getBoundingClientRect(), sy = root.scrollTop, sx = root.scrollLeft;
      svg.style.height = root.scrollHeight + 'px';
      const a = el.getBoundingClientRect();
      const col = getComputedStyle(root).getPropertyValue('--xr-wire').trim() || 'rgba(0,0,0,.35)';
      const pt = (r, side) => [(side ? r.right : r.left) - rb.left + sx, r.top + Math.min(r.height / 2, 12) - rb.top + sy];
      let d = '';
      hits.forEach((h) => {
        if (h.hasAttribute('data-nowire')) return;
        const b = h.getBoundingClientRect();
        if (b.bottom < rb.top - 200 || b.top > rb.bottom + 200 || !b.width) return;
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
