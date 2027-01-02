/* See live-bridge.css. Every bento element with a data-key becomes one of the homepage's entries (class "e" and
   the entry's data-i), so the homepage's own hover, click and wires find it; before each hover the entries point
   at the bento element of theirs that is on the page (an opened card's first), so the wires leave from what you
   see. A click on a card at rest opens the card; inside an opened card, an entry opens its page on the right. */
(function () {
  const X = window.XREF, IDX = document.getElementById('idx'), bx = document.getElementById('bx'), toc = document.getElementById('toc');
  if (!X || !IDX || !bx) return;
  const KI = new Map(X.ENTRIES.map((o, i) => [o.key, i]));
  // two entries the cards know by an older name: a tap on them did nothing (2 Jan 2027)
  const WAS = { 'fig/8-hours': 'fig/2-hours', 'tool/claude-chatgpt': 'tool/claude-chatgpt-gemini' }, now = (k) => (!KI.has(k) && WAS[k]) || k;
  X.ENTRIES.forEach((o) => { o._a0 = o.a; });
  const tag = () => bx.querySelectorAll('[data-key]:not(.bxe)').forEach((el) => {
    const i = KI.get(now(el.dataset.key)); if (i == null) return;
    el.classList.add('e', 'bxe'); el.dataset.i = i;
    // an opened card's entries are doors, so the keyboard reaches them too (one stop each, the outermost; a closed card's are hidden)
    if (el.closest('.body') && !el.matches('a, button') && !el.parentElement.closest('.bxe')) { el.tabIndex = 0; el.setAttribute('role', 'button'); }
  });
  const shown = (el) => el.getClientRects().length && !el.closest('.stk-i:not(.on)') && !el.closest('.ghost') && getComputedStyle(el).visibility !== 'hidden';
  const remap = () => {
    const by = new Map();
    bx.querySelectorAll('.bxe').forEach((el) => {
      if (!shown(el)) return;
      const k = now(el.dataset.key), p = by.get(k);
      if (!p || (el.closest('.tile.open') && !p.closest('.tile.open'))) by.set(k, el);
    });
    X.ENTRIES.forEach((o) => { const el = by.get(o.key); o.a = el ? ank(el) : o._a0; });
  };
  /* the homepage lights its entries by toggling "on" on them, and "on" is also what shows one item of a card's stack
     (the Work picture, a caption). Hovering an entry in another card turned the shown picture's "on" off, so the Work
     card went blank (28 Nov 2026, his "this section goes blank from time to time ... it's when i hovered over another
     card"). A stack item hands the homepage a stand-in instead: an empty layer over it, the same size, so the wires
     still leave from it and the homepage's classes land on the stand-in. */
  const ank = (el) => {
    if (!el.classList.contains('stk-i')) return el;
    let a = el.querySelector(':scope > .bx-ank');
    if (!a) {
      a = document.createElement('i'); a.className = 'bx-ank'; a.setAttribute('aria-hidden', 'true');
      Object.assign(a.style, { position: 'absolute', inset: '0', pointerEvents: 'none', display: 'block' });
      if (getComputedStyle(el).position === 'static') el.style.position = 'relative';
      el.appendChild(a);
    }
    return a;
  };
  tag(); remap();
  new MutationObserver((rs) => { if (rs.some((r) => [...r.addedNodes].some((n) => n.nodeType === 1))) tag(); }).observe(bx, { childList: true, subtree: true }); // text changes (a counter counting) add no entries
  // before the homepage's own listeners on #idx see the pointer
  IDX.addEventListener('pointerover', remap, true);
  IDX.addEventListener('pointermove', (ev) => { if (ev.target.closest && ev.target.closest('.bxe')) remap(); }, { capture: true, passive: true });
  // a card at rest opens; only an opened card's entries go to the right side
  addEventListener('click', (ev) => {
    const t = ev.target.closest && ev.target.closest('#bx .tile'); if (!t || t.classList.contains('ghost')) return;
    const one = window.BX_TAP && window.BX_TAP(ev, t); // a phone: a tap that means a project and not its card (m/m.js)
    if (one) { ev.stopPropagation(); ev.preventDefault(); X.go({ v: 'study', k: one.slice(6), from: null }, { push: true }); return; }
    if (ev.target.closest('.tg') || !BX.isOpen(t) || t.classList.contains('mini')) { ev.stopPropagation(); if (!ev.target.classList.contains('tp-l')) ev.preventDefault(); /* a label on a phone's card goes on to its switch, which ticks: sound/tap.js */ BX.toggle(t); setTimeout(remap, 50); }
  }, true);
  // Enter and Space on an entry press it. A card opened or closed by its button from the keyboard hides that button while it
  // turns, and the focus fell back to the top of the page: it goes back to the button once the card has settled
  bx.addEventListener('keydown', (ev) => {
    if (ev.key !== 'Enter' && ev.key !== ' ') return;
    if (ev.target.classList.contains('bxe')) { ev.preventDefault(); ev.target.click(); return; }
    const g = ev.target.closest('.tg'), t = g && g.closest('.tile'); if (!t) return;
    let n = 0; const back = () => { const b = t.querySelector('.tg'), a = document.activeElement;
      if (a && a !== document.body && a !== b) return; // the reader has moved on
      if (b && shown(b) && a !== b) b.focus({ preventScroll: true });
      if (++n < 16) setTimeout(back, 150); };
    setTimeout(back, 150);
  });
  // the plain list of studies is for a fetcher and a screen reader; off the glass, it was the first thirty stops of the Tab key
  document.querySelectorAll('#index a').forEach((a) => { a.tabIndex = -1; });
  // the wires follow the index's scroll and a card opening or closing
  IDX.addEventListener('scroll', () => { remap(); }, { passive: true });
  addEventListener('resize', () => setTimeout(() => { remap(); X.rewire && X.rewire(); }, 60));
  // Skin, on the deck: the right side in the bento's skin (live-skin.css) or the site's own; ?skin=0 starts on the site's
  const skin = () => {
    const deck = document.querySelector('.mo .mo-row'), pal = deck && deck.querySelector('[data-a=pal]');
    if (!pal || deck.querySelector('.lb-skin')) return !!pal;
    const s = document.createElement('button'); s.className = 'td-tone lb-skin'; s.textContent = 'Skin'; s.title = 'The right side in the bento\'s skin, or the site\'s own';
    const H = document.documentElement, sync = () => s.classList.toggle('on', H.classList.contains('bskin'));
    s.addEventListener('click', () => { H.classList.toggle('bskin'); sync();
      const u = new URL(location.href); if (H.classList.contains('bskin')) u.searchParams.delete('skin'); else u.searchParams.set('skin', '0'); history.replaceState(history.state, '', u);
      setTimeout(() => { remap(); X.rewire && X.rewire(); }, 60); });
    deck.insertBefore(s, pal); deck.insertBefore(Object.assign(document.createElement('i'), { className: 'sep' }), pal); sync(); return true;
  };
  let tries = 0; const t = setInterval(() => { if (skin() || ++tries > 40) clearInterval(t); }, 100);
  // the bento calls Capabilities Range (his pick, 15 Nov 2026); the right side's running head and Next foot follow it here
  const range = () => document.querySelectorAll('#stage :is(.sh-bar-k, .sh-foot-n, .xk-n), #focus :is(.sh-foot-n, .xk-n)').forEach((el) => {
    el.childNodes.forEach((n) => { if (n.nodeType === 3 && /\bCapabilities\b/.test(n.nodeValue)) n.nodeValue = n.nodeValue.replace(/\bCapabilities\b/g, 'Range'); }); });
  ['stage', 'focus'].forEach((id) => { const el = document.getElementById(id); if (el) new MutationObserver(range).observe(el, { childList: true, subtree: true }); });
  // the cover card's real height, for the skin's cover (live-skin.css): the film then fills the card to its foot. The
  // homepage builds its layers after this runs, so look for the card until it is there, then follow its size
  let seen = null;
  const ch = () => { const home = document.querySelector('.layer.home'); if (!home || !home.clientHeight) return false;
    document.documentElement.style.setProperty('--cardh', home.clientHeight + 'px');
    if (home !== seen && window.ResizeObserver) { seen = home; new ResizeObserver(ch).observe(home); } return true; };
  addEventListener('resize', ch); addEventListener('load', ch);
  if (!ch()) { let n = 0; const t = setInterval(() => { if (ch() || ++n > 100) clearInterval(t); }, 100); }
})();
