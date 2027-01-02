/* See m.css. What a phone needs of the bento that a desk does not. */
(function () {
  const H = document.documentElement, Q = new URLSearchParams(location.search);
  if (!H.classList.contains('bento-m') || !window.BX) return;

  /* the levers, ?mv=a,b: each name is a word on html[data-mv] (match it with [data-mv~="name"]). v1 is the first pass
     (the head loads m-v1.css in place of m.css, and open.js stays out); pairs, with v1, is that pass's Worked With
     beside About. A future lever with its own sheet goes in SHEETS, as m/mv-<name>.css. */
  const SHEETS = /^$/;
  const MV = (Q.get('mv') || '').split(',').map((s) => s.trim()).filter((s) => /^[a-z0-9-]+$/.test(s));
  if (MV.length) {
    H.dataset.mv = MV.join(' ');
    const base = '/lab/toc-explore/bento/m/mv-';
    let wait = 0;
    const done = () => { if (--wait <= 0) { BX.layout(); window.BX_MV_READY = true; dispatchEvent(new Event('bento-mv')); } };
    MV.forEach((n) => {
      if (SHEETS.test(n)) { wait++; const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = base + n + '.css'; l.onload = l.onerror = done; document.head.appendChild(l); }
    });
    if (!wait) { wait = 1; done(); }
  } else window.BX_MV_READY = true;

  /* What I Make beside About while both are closed (m.css): marked on the cards themselves, not worked out from the grid
     in the sheet, so the still copy a card leaves as it opens or closes keeps the face it had */
  const bx = document.getElementById('bx'), of = (g) => bx.querySelector(`:scope > .tile[data-g="${g}"]`), two = [of('lines'), of('about')].filter(Boolean);
  const pair = () => { const on = !two.some((t) => t.classList.contains('open')); two.forEach((t) => t.classList.toggle('m-pair', on)); };
  const lay = BX.layout; BX.layout = function () { pair(); return lay.apply(this, arguments); }; BX.layout();
  /* and those copies stood outside the index, where the sheets that dress a card (#idx, #toc, #bx) don't reach, so for
     the first moments of an opening the card showed a desk's face. Here they stand in the same three again, which draw
     nothing themselves. The page finds its own first: this is at the foot of the body */
  const fx = document.getElementById('fx');
  if (fx && !fx.closest('#bx')) {
    let top = null, at = null;
    ['idx', 'toc', 'bx'].forEach((id) => { const o = document.getElementById(id), d = document.createElement('div'); d.id = id; if (o) d.className = o.className; d.style.setProperty('display', 'contents', 'important'); d.setAttribute('aria-hidden', 'true'); if (at) at.appendChild(d); else top = d; at = d; });
    fx.parentNode.insertBefore(top, fx); at.appendChild(fx);
  }

  /* the phone's Back button closes an opened card (crossref2.js keeps the steps) */
  const tg = BX.toggle; BX.toggle = function () { const r = tg.apply(this, arguments); if (window.BX_CARDS) window.BX_CARDS(); return r; };

  setTimeout(() => { if (window.BX_CARDS_BACK) window.BX_CARDS_BACK(); }, 0);

  /* a copy of a card carries what its drawing holds and not only its markup: the dot boards are canvases, which a copy
     leaves blank, and the caption a stack is letting go of is faded by an animation, which it leaves standing */
  const cl = BX.clone;
  BX.clone = (t) => {
    const c = cl(t), a = t.querySelectorAll('canvas');
    if (a.length) c.querySelectorAll('canvas').forEach((k, i) => { const o = a[i]; if (o && o.width && o.height) try { k.width = o.width; k.height = o.height; k.getContext('2d').drawImage(o, 0, 0); } catch (e) {} });
    c.querySelectorAll('.stk-i.was').forEach((n) => { n.style.display = 'none'; });
    return c;
  };

  /* a tap that means one project, not the card: the arrow on the closed Work card opens the project shown (live-bridge.js
     asks before it opens the card), and each round picture in What I Make opens its own */
  const X = window.XREF, KI = new Map(X ? X.ENTRIES.map((o, i) => [o.key, i]) : []);
  window.BX_TAP = (ev, t) => {
    if (t.dataset.g !== 'work' || BX.isOpen(t) || ev.target.closest('.tg')) return null;
    const v = t.querySelector('.td-wtx .stk-i.on .td-bs .td-arw'), a = v && v.closest('.bu'), p = t.querySelector('.td-wpp .pic.on[data-key]'); if (!a || !p) return null;
    const r = a.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
    return Math.abs(ev.clientX - x) < 26 && Math.abs(ev.clientY - y) < 26 ? p.dataset.key : null;
  };
  /* Worked With: thirteen partners stood on six pictures, four of them on the same kitchen. The ones that repeated take
     another view of the same project; and a line under a name that only says the name again goes */
  const T = '/lab/density/thumbs/', KIT = T + 'hill-country-kitchen/hill-country-kitchen-', VIEW = {
    'Rejuvenation': KIT + 'pantry-wall-herringbone-pendant@384.webp', 'Vivir Homes': KIT + 'full-view-beams-runner-island@384.webp', 'Haven': KIT + 'glass-cabinet-clock-marble@384.webp',
    'Lostine Home': T + 'hill-country-living/hill-country-living-limestone-eisenhower-record-player-gray-sofa-pendant-chandelier-vertical@384.webp', 'Visual Comfort': T + 'fairview-entry/7@384.webp' };
  const dress = () => {
    /* Faux Reel's still was one frame of its reel caught halfway through a cut; on a phone it is a grid of the cuts themselves */
    bx.querySelectorAll('img[src*="board-thumbs/sizzle/sizzle"]').forEach((im) => { im.src = '/lab/board-thumbs/sizzle/cuts@384.webp'; });
    bx.querySelectorAll('.td-bl .td-av[data-study]:not([data-key])').forEach((el) => { const k = 'study/' + el.dataset.study, i = KI.get(k); if (i == null) return; el.dataset.key = k; el.dataset.i = i; el.classList.add('e', 'bxe'); });
    bx.querySelectorAll('.td-k').forEach((el) => {
      const w = el.querySelector('.w'), im = el.querySelector('.td-ka'), meta = el.querySelector('.meta'), n = w ? [...w.childNodes].filter((x) => x.nodeType === 3).map((x) => x.nodeValue).join('').trim() : '';
      if (!el.dataset.m) { el.dataset.m = 1; if (im && VIEW[n]) im.src = VIEW[n]; }
      if (meta) meta.style.visibility = meta.textContent.trim() === n ? 'hidden' : '';
    });
    bx.querySelectorAll('.ol-fp0:empty').forEach((el) => { const n = el.parentNode.querySelector('.ol-fn'); if (n) el.textContent = n.textContent.trim()[0]; });
  };
  dress(); new MutationObserver((rs) => { if (rs.some((r) => r.addedNodes.length)) dress(); }).observe(bx, { childList: true, subtree: true });

  /* Off-screen cards hold still (5 Dec 2026, his "the homepage transitions are a little jumpy ... I'm on a way older
     phone (iPhone 13) so I don't want to over correct"). The cards' loops kept running below the fold: Worked With's
     114 twinkling dots alone restyled every frame, and a card opening paid for it (at 6x slowdown the open ran near
     30fps; with them held it runs near 60). A card more than 200px off screen takes .m-off: m.css holds its CSS loops
     where they are and looks.js skips its timed steps, so it picks up where it stopped when it comes back. Nothing
     on screen changes. ?mv=awake keeps every loop running, to compare. */
  const IDX = document.getElementById('idx');
  if (!/(^| )awake( |$)/.test(H.dataset.mv || '') && IDX && window.IntersectionObserver) {
    const cards = [...document.querySelectorAll('#bx > .tile')], far = new Set();
    /* and while the cover (or a study) has the phone, the whole index is off the side of the screen: every card holds.
       They wake as the tab is tapped or a finger starts the swipe, before the strip has moved, and hold again once
       the strip has finished sliding away */
    const near = () => H.classList.contains('at-index') || H.classList.contains('drag');
    let away = !near(), tm = 0;
    const mark = (t) => t.classList.toggle('m-off', away || far.has(t));
    const io = new IntersectionObserver((es) => es.forEach((e) => { far[e.isIntersecting ? 'delete' : 'add'](e.target); mark(e.target); }), { root: IDX, rootMargin: '200px 0px' });
    cards.forEach((t) => { io.observe(t); mark(t); });
    const turn = (v) => { if (v !== away) { away = v; cards.forEach(mark); } };
    new MutationObserver(() => {
      if (near()) { clearTimeout(tm); tm = 0; turn(false); }
      else if (!away && !tm) tm = setTimeout(() => { tm = 0; turn(!near()); }, 900);
    }).observe(H, { attributes: true, attributeFilter: ['class'] });
    /* while a card opens or closes, html.m-moving: figs.js holds the boards' glow for those 0.7s */
    let raf = 0, t0 = 0;
    const settle = () => { raf = 0; if (window.MO && MO.busy() && performance.now() - t0 < 4500) { raf = requestAnimationFrame(settle); return; } H.classList.remove('m-moving'); };
    const moving = () => { H.classList.add('m-moving'); t0 = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(() => { raf = requestAnimationFrame(settle); }); };
    ['toggle', 'go'].forEach((k) => { const f = BX[k]; if (typeof f === 'function') BX[k] = function () { moving(); return f.apply(this, arguments); }; });
  }

  /* A phone opens on the cover, so the opened cards' thumbnails (bento.js marks them data-ml, lazy) wait. The first
     time the cards are shown they are fetched in the background, so a card opens on pictures already there. */
  let warm = false;
  const fetchAll = () => {
    if (warm) return; warm = true;
    const go = () => document.querySelectorAll('#bx img[data-ml]').forEach((im) => { im.loading = 'eager'; });
    (window.requestIdleCallback || ((f) => setTimeout(f, 300)))(go, { timeout: 1500 });
  };
  if (H.classList.contains('at-index')) fetchAll();
  else {
    const mo = new MutationObserver(() => { if (H.classList.contains('at-index')) { mo.disconnect(); fetchAll(); } });
    mo.observe(H, { attributes: true, attributeFilter: ['class'] });
    /* a card opened some other way (a link straight to it) */
    document.getElementById('bx')?.addEventListener('click', fetchAll, { once: true, capture: true });
  }
})();
