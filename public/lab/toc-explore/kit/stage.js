/* The right side, wired (7 Nov 2026, the editorial-spreads round).

   On the homepage, resting on an entry turns the cover into a focus: the
   entry's name and sentence, how much work it touches, and that work's
   pictures; curved hairlines run from every lit entry in the index across
   the gutter to one node beside the focus. This file gives every concept
   the same right side so the comparison stays fair.

     XR.init({ root: toc, wires: false });   // the index's own hover
     STAGE.init({ toc, cover });              // the right side + the wires

   Load after toc-data.js, frame.js and xref.js. It listens for the
   'xr:show' / 'xr:clear' events xref.js fires on the root.

   Options: { wires: true, pics: 4, node: 'pic' | 'head', delay: 0 }.
   Styling hooks (restyle freely in a concept's own css, the defaults are
   the live page's): .cover.stg-on, .stg, .stg-k (group label), .stg-n
   (name), .stg-s (sentence), .stg-c (count), .stg-pics, .stg-pic, .stg-cap,
   svg.stg-wires (stroke from --stg-wire on :root), .stg-node.

   STAGE.pin(key) shows an entry without a pointer (for shots). */
(function () {
  const T = window.TOC;
  const GROUP = { lines: 'What I Make', work: 'Work', years: 'Years', about: 'About', figures: 'Figures',
    capabilities: 'Capabilities', tools: 'Tools', credits: 'Worked With' };
  const css = `
  .cover .stg { position: absolute; inset: 0; background: #fff; color: #000; opacity: 0; pointer-events: none;
    transition: opacity .22s ease; padding: 26px 0 0 20px; overflow: hidden; }
  .cover.stg-on .stg { opacity: 1; }
  .stg-k { font-size: 11px; font-weight: 600; margin-bottom: 26px; }
  .stg-hd { display: flex; align-items: flex-start; gap: 24px; margin-bottom: 28px; padding-right: 2px; }
  .stg-t { flex: 1; margin: 0; font-size: clamp(24px, 2.5vw, 40px); font-weight: 500; letter-spacing: -0.02em; line-height: 1.08; max-width: 17em; }
  .stg-s { color: rgba(0,0,0,.42); }
  .stg-c { font-size: 11px; font-weight: 500; white-space: nowrap; padding-top: .9em; }
  .stg-c b { font-weight: 700; margin-left: 4px; }
  .stg-pics { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px 14px; }
  .stg-pic { margin: 0; }
  .stg-pic:first-child { grid-column: 1 / -1; }
  .stg-pic .im { display: block; width: 100%; aspect-ratio: 3 / 2; object-fit: cover; background: #eee; }
  .stg-pic:first-child .im { aspect-ratio: 16 / 10; }
  .stg-cap { display: flex; gap: 10px; font-size: 12px; font-weight: 500; margin-top: 9px; }
  .stg-cap span { color: rgba(0,0,0,.42); }
  .stg-q { font-size: clamp(22px, 2.2vw, 34px); font-weight: 500; letter-spacing: -0.015em; line-height: 1.15; max-width: 18em; }
  svg.stg-wires { position: fixed; left: 0; top: 0; width: 100vw; height: 100vh; pointer-events: none; z-index: 40; overflow: visible; }
  `;

  const S = (window.STAGE = {});
  S.init = function (opt) {
    const o = Object.assign({ toc: document.querySelector('.toc'), cover: document.querySelector('.cover'),
      wires: true, pics: 4, node: 'pic', delay: 0 }, opt || {});
    const toc = o.toc, cover = o.cover; if (!toc || !cover || !window.XR) return;
    const st = document.createElement('style'); st.textContent = css; document.head.prepend(st);
    const stg = document.createElement('div'); stg.className = 'stg'; cover.appendChild(stg);
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'stg-wires'); document.body.appendChild(svg);
    let curKey = null, curEl = null, raf = 0;

    const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
    const sentenceOf = (e, key) => {
      if (!e) { const s = key.startsWith('study/') && T.studies[key.slice(6)]; return s ? s.fact : ''; }
      if (e.sentence) return e.sentence;
      if (e.lede) return e.lede;
      const lead = [].concat(T.figureLeads || [], (T.capabilityLeads || {}).cards || [], (T.toolLeads || {}).cards || [])
        .find((x) => x.key === key);
      return lead ? lead.text : '';
    };
    const build = (key) => {
      const e = XR.entry(key), isStudy = key.startsWith('study/');
      const ks = XR.studiesOf(key).filter((k) => T.studies[k]);
      const name = e ? e.label : isStudy && T.studies[key.slice(6)] ? T.studies[key.slice(6)].title : key;
      const say = sentenceOf(e, key);
      const grp = e ? GROUP[e.group] : 'Work';
      const pics = ks.slice(0, o.pics).map((k) => {
        const s = T.studies[k];
        return `<figure class="stg-pic" data-study="${k}"><img class="im" alt="" src="${esc(s.pic)}"><figcaption class="stg-cap">${esc((XR.entry('study/' + k) || s).label || s.title)} <span>${s.year || ''}</span></figcaption></figure>`;
      }).join('');
      stg.innerHTML = `<div class="stg-k">${esc(grp)}</div>
        <div class="stg-hd"><p class="stg-t"><span class="stg-n">${esc(name)}.</span> <span class="stg-s">${esc(say)}</span></p>
        ${isStudy ? '' : `<div class="stg-c">Work<b>${ks.length}</b></div>`}</div>
        ${pics ? `<div class="stg-pics">${pics}</div>` : ''}`;
    };
    const draw = () => {
      raf = 0; svg.innerHTML = '';
      if (!curEl || !o.wires) return;
      const col = getComputedStyle(document.documentElement).getPropertyValue('--stg-wire').trim() || 'rgba(0,0,0,.38)';
      const tr = toc.getBoundingClientRect(), cr = cover.getBoundingClientRect();
      // the node: in the gutter, level with the lead picture (or the head)
      const anchor = (o.node === 'pic' && stg.querySelector('.stg-pic .im')) || stg.querySelector('.stg-hd') || stg;
      const ar = anchor.getBoundingClientRect();
      // flipped (?flip=1), the cover sits left of the index and the wires run leftwards
      const flip = cr.left < tr.left;
      const nx = flip ? cr.right + 9 : cr.left - 9, ny = Math.min(Math.max(ar.top + Math.min(ar.height / 2, 160), cr.top + 40), cr.bottom - 40);
      const lit = [...toc.querySelectorAll('.xr-self, .xr-hit')];
      let d = '', dSelf = '';
      const rng = document.createRange();
      lit.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (!r.width || r.bottom < tr.top || r.top > tr.bottom) return;
        // leave from the end of the entry's first line of ink (a block row
        // is as wide as its column; the words are not)
        rng.selectNodeContents(el);
        const lines = [...rng.getClientRects()].filter((q) => q.width > 1 && q.height > 1);
        const f = lines.length ? lines.reduce((a, q) => (q.top < a.top - 2 ? q : a)) : r;
        const first = lines.filter((q) => Math.abs(q.top - f.top) < 4);
        const lineR = first.reduce((m, q) => Math.max(m, q.right), f.right);
        const lineL = first.reduce((m, q) => Math.min(m, q.left), f.left);
        const x1 = flip ? Math.max(lineL - 5, tr.left + 2) : Math.min(lineR + 5, tr.right - 2), y1 = f.top + f.height / 2;
        if (y1 < tr.top || y1 > tr.bottom) return;
        const dx = Math.max(60, Math.abs(nx - x1) * 0.55), sg = flip ? -1 : 1;
        const p = `M${x1.toFixed(1)},${y1.toFixed(1)} C${(x1 + sg * dx).toFixed(1)},${y1.toFixed(1)} ${(nx - sg * dx * 0.6).toFixed(1)},${ny.toFixed(1)} ${nx.toFixed(1)},${ny.toFixed(1)} `;
        if (el.classList.contains('xr-self')) dSelf += p; else d += p;
      });
      svg.innerHTML = (d ? `<path d="${d}" fill="none" stroke="${col}" stroke-width="0.75"/>` : '') +
        (dSelf ? `<path d="${dSelf}" fill="none" stroke="${col}" stroke-width="1.4"/>` : '') +
        `<circle class="stg-node" cx="${nx}" cy="${ny}" r="2.6" fill="#000"/>`;
    };
    const redraw = () => { if (!raf) raf = requestAnimationFrame(draw); };
    // rAF can stall in a hidden tab; draw at once as well when asked to
    const now = () => { cancelAnimationFrame(raf); draw(); };

    toc.addEventListener('xr:show', (ev) => {
      const { key, el } = ev.detail;
      curEl = el;
      if (key !== curKey) { curKey = key; build(key); cover.classList.add('stg-on');
        stg.querySelectorAll('img').forEach((im) => im.addEventListener('load', redraw, { once: true })); }
      now();
    });
    toc.addEventListener('xr:clear', () => { curKey = null; curEl = null; cover.classList.remove('stg-on'); svg.innerHTML = ''; });
    toc.addEventListener('scroll', redraw, { passive: true });
    addEventListener('resize', redraw);
    S.pin = (key) => XR.show && XR.show(key);
    S.redraw = now;
  };
})();
