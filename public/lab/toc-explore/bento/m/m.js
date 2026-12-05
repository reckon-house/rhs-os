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

  /* Off-screen cards hold still (5 Dec 2026, his "the homepage transitions are a little jumpy ... I'm on a way older
     phone (iPhone 13) so I don't want to over correct"). The cards' loops kept running below the fold: Worked With's
     114 twinkling dots alone restyled every frame, and a card opening paid for it (at 6x slowdown the open ran near
     30fps; with them held it runs near 60). A card more than 200px off screen takes .m-off: m.css holds its CSS loops
     where they are and looks.js skips its timed steps, so it picks up where it stopped when it comes back. Nothing
     on screen changes. ?mv=awake keeps every loop running, to compare. */
  const IDX = document.getElementById('idx');
  if (!/(^| )awake( |$)/.test(H.dataset.mv || '') && IDX && window.IntersectionObserver) {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle('m-off', !e.isIntersecting)), { root: IDX, rootMargin: '200px 0px' });
    document.querySelectorAll('#bx > .tile').forEach((t) => io.observe(t));
    /* while a card opens or closes, html.m-moving: figs.js holds the boards' glow for those 0.7s */
    let raf = 0, t0 = 0;
    const settle = () => { raf = 0; if (window.MO && MO.busy() && performance.now() - t0 < 2500) { raf = requestAnimationFrame(settle); return; } H.classList.remove('m-moving'); };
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
