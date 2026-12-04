/* The newest opened card on top (28 Nov 2026), his "when i open multiple cards the newcard i open shoots down and loads
   below the open one...can we somehow have the most recent open and animate/push everything below down? something not
   too jarring though!".

   The grid places an opened card across the full width wherever it falls in the cards' order, so a card after an open
   one opened below it. Now a card opened while others are open takes the place of the highest open card, and that one
   and everything under it move down. The first card you open still opens where it is. A card you close goes back to
   its own place. The order changes inside the grid's own move (BX.go), so the cards glide there with the same easing
   as any other open, and the page scrolls to the new card's head as before. */
(function () {
  const BX = window.BX; if (!BX || !BX.tiles || !BX.go) return;
  const tiles = BX.tiles, home = new Map(tiles.map((t, i) => [t, i]));
  let seq = tiles.slice(), pend = null;
  const apply = () => { const any = seq.some(BX.isOpen); seq.forEach((t, i) => { t.style.order = any || seq.some((x, j) => home.get(x) !== j) ? String(i) : ''; }); };
  const go = BX.go;
  BX.go = (change, o) => go(() => { if (pend) { const p = pend; pend = null; p(); } change(); }, o);

  const tog = BX.toggle;
  BX.toggle = (t, how) => {
    const open = how != null ? how : !BX.isOpen(t);
    if (open && !BX.isOpen(t)) {
      const first = seq.find((x) => x !== t && BX.isOpen(x));
      if (first) pend = () => { seq = seq.filter((x) => x !== t); seq.splice(seq.indexOf(first), 0, t); apply(); };
    } else if (!open && BX.isOpen(t)) {
      pend = () => {
        seq = seq.filter((x) => x !== t);
        if (!seq.some(BX.isOpen)) seq = tiles.slice();
        else { const at = seq.findIndex((x) => !BX.isOpen(x) && home.get(x) > home.get(t)); seq.splice(at < 0 ? seq.length : at, 0, t); }
        apply();
      };
    }
    const opening = open && !BX.isOpen(t);
    try { return tog(t, how); } finally { pend = null; if (opening) reveal(t); }
  };
  /* an opened card is brought into view (3 Dec 2026, his "when i open 'about' at the bottom it opens but the user has
     to scroll down to it and might miss it"): on the homepage the index scrolls, not the bento, so the bento's own
     scroll-into-view never moved it. Once the card has opened, the index glides until the card's head sits 20px from
     its top, through the index's smooth scroller when it has one. Only when the head is off screen or low down. */
  const idx = document.getElementById('idx');
  const reveal = (t) => setTimeout(() => {
    if (!idx || !t.isConnected || !BX.isOpen(t) || idx.scrollHeight <= idx.clientHeight) return;
    // where the card ends up: its box now, less the opening motion's own slide (a transform it is still running)
    const ty = new DOMMatrix(getComputedStyle(t).transform === 'none' ? undefined : getComputedStyle(t).transform).m42;
    const y = t.getBoundingClientRect().top - ty - idx.getBoundingClientRect().top, at = idx.scrollTop + y;
    if (y >= 0 && y < idx.clientHeight * 0.45) return;
    const to = Math.max(0, at - 20);
    if (idx._lenis && idx._lenis.scrollTo) idx._lenis.scrollTo(to, { duration: 0.9 }); else idx.scrollTo({ top: to, behavior: 'smooth' });
  }, 120);
  const all = BX.closeAll;
  BX.closeAll = () => { pend = () => { seq = tiles.slice(); seq.forEach((t) => { t.style.order = ''; }); }; try { return all(); } finally { pend = null; } };
})();
