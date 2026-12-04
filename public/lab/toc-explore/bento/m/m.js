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
