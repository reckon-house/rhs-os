/* The bento's foot meets the right card's foot (29 Nov 2026), his "the bottom doesnt align on the left and right on my
   laptop. i know it's not realistic for that to be the case at all screen sizes but how does it work on a wide screen
   vs smaller? also, i'm able to scroll and get padding under the bento side when it really doesnt need it".

   The cards had fixed heights (226px rows), so the bento ended at the same place on every screen while the right card
   follows the window: they met only at one window height. Now, with every card closed, the rows stretch or shrink
   together to end on the right card's foot, by up to 30% taller or 10% shorter, and the last row (About) takes up the
   last few pixels. On a window too short for that (the bento would need to shrink more than 10%), the cards keep their
   own heights and the bento scrolls, ending 20px from the bottom like the right card. Opening a card leaves the sizes
   alone, so nothing jumps; the next resize with everything closed fits again. The 140px of empty scroll under the
   bento is gone (fit-bottom.css). */
(function () {
  const BX = window.BX; if (!BX || !BX.tiles) return;
  const tiles = BX.tiles, base = new Map(), MIN = 0.9, MAX = 1.3, G = 20;
  const idx = document.getElementById('idx'), bx = document.getElementById('bx');
  const shown = () => tiles.filter((t) => t.getClientRects().length && !t.classList.contains('ghost'));
  const target = () => { const L = document.querySelector('.layer.home'), r = L && L.getBoundingClientRect(); return r && r.height > 200 ? r.bottom : innerHeight - G; };
  const foot = (list) => Math.max(...list.map((t) => t.getBoundingClientRect().bottom));
  const set = (list, f, extra) => { list.forEach((t) => t.style.setProperty('--h', Math.round(base.get(t) * f + (extra && extra.t === t ? extra.d : 0)) + 'px')); BX.layout(); };
  const fit = () => {
    if (tiles.some(BX.isOpen) || !idx || !bx) return;
    const list = shown(); if (!list.length) return;
    list.forEach((t) => { if (!base.has(t)) { t.style.removeProperty('--h'); base.set(t, parseFloat(getComputedStyle(t).getPropertyValue('--h')) || 0); } });
    const st = idx.scrollTop; idx.scrollTop = 0;
    const top = bx.getBoundingClientRect().top + parseFloat(getComputedStyle(bx).paddingTop || 0), want = target();
    // two passes: scale the rows, measure, scale again (the gaps between rows don't scale)
    let f = 1; set(list, 1);
    for (let i = 0; i < 2; i++) { const have = foot(list) - top, need = want - top; f = f * (need / have); set(list, Math.min(MAX, Math.max(MIN, f))); }
    if (f < MIN) { set(list, 1); idx.scrollTop = st; self = true; dispatchEvent(new Event('resize')); self = false; return; }
    // the last row takes up what rounding left over, if it is one card across the row
    const last = list.reduce((a, t) => (t.getBoundingClientRect().bottom > a.getBoundingClientRect().bottom ? t : a));
    const d = Math.round(want - foot(list));
    if (Math.abs(d) <= 60 && last.getBoundingClientRect().width > bx.getBoundingClientRect().width * 0.9) set(list, Math.min(MAX, Math.max(MIN, f)), { t: last, d });
    idx.scrollTop = st;
    // let the cards redraw at their new size (the dot boards measure on resize); our own resize is ignored below
    self = true; dispatchEvent(new Event('resize')); self = false;
  };
  let tm = 0, self = false; const later = () => { if (self) return; clearTimeout(tm); tm = setTimeout(fit, 140); };
  addEventListener('resize', later);
  if (document.fonts) document.fonts.ready.then(() => setTimeout(fit, 300));
  setTimeout(fit, 600); setTimeout(fit, 1800);
  window.FIT = fit;
})();
