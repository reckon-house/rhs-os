/* The opened Tools card's spotlight eases between heights (17 Dec 2026, his "when these cycle through the longer/shorter
   text makes the card jump up and down...can we add a little bit of a smooth scroll to that with an ease to it feel
   intentional?"). open-life.js swaps the tool's name and line every six seconds while they are faded out; a longer or
   shorter line changed the row's height in one frame and everything under it jumped. Now, when the words change, the
   row (.td-tl) animates from its old height to its new one and the rest of the card glides with it. LAB ONLY: loaded
   by /lab/density/crossref2-word.html. */
(function () {
  const DUR = 560, EASE = 'cubic-bezier(.65,0,.35,1)';
  const H = new WeakMap(); // each row's last settled height
  const ease = (row) => {
    const h1 = row.getBoundingClientRect().height, h0 = H.get(row);
    H.set(row, h1);
    if (h0 == null || Math.abs(h1 - h0) < 1 || !row.closest('.tile.open')) return;
    row.getAnimations().forEach((a) => { if (a.id === 'tl-ease') a.cancel(); });
    row.style.overflow = 'clip';
    const a = row.animate([{ height: h0 + 'px' }, { height: h1 + 'px' }], { duration: DUR, easing: EASE });
    a.id = 'tl-ease';
    a.onfinish = a.oncancel = () => { if (!row.getAnimations().some((x) => x.id === 'tl-ease' && x !== a)) row.style.overflow = ''; };
  };
  const go = () => {
    const bx = document.getElementById('bx'); if (!bx) return;
    const seen = new WeakSet();
    const hook = () => bx.querySelectorAll('.tile.open .td-tl').forEach((row) => {
      if (seen.has(row)) return; seen.add(row);
      requestAnimationFrame(() => H.set(row, row.getBoundingClientRect().height));
      const tt = row.querySelector('.td-tt'); if (!tt) return;
      new MutationObserver(() => ease(row)).observe(tt, { childList: true, characterData: true, subtree: true });
    });
    hook();
    new MutationObserver((ms) => { if (ms.some((m) => m.target.classList && m.target.classList.contains('tile'))) hook(); })
      .observe(bx, { attributes: true, attributeFilter: ['class'], subtree: true });
  };
  if (document.readyState === 'loading') addEventListener('DOMContentLoaded', go); else go();
})();
