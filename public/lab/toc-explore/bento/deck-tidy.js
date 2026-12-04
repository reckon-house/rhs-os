/* The deck, trimmed (29 Nov 2026), his "i think our list of options is getting long! we can make the ones selected
   standard". What he had picked is now the default (Hint, Accents, Lighter, Ripple, Skin, Figures as Names, Say hi,
   Depth, Work open with no cards, Numbers off), so their buttons come off the deck and it keeps only the motion
   controls (speed, Replay, Loop, Scrub, Still). Every option still answers its address flag, and ?deck=full puts all
   the buttons back. */
(function () {
  if (new URLSearchParams(location.search).get('deck') === 'full') return;
  // the palette button stays on the page, hidden: motion.js writes its label on every open, and a missing button
  // stopped the cards opening (29 Nov 2026)
  const OPTS = '.td-hint, .td-tone';
  const tidy = () => {
    const row = document.querySelector('.mo .mo-row'); if (!row) return false;
    row.querySelectorAll(OPTS).forEach((b) => b.remove());
    const pal = row.querySelector('[data-a=pal]'); if (pal) pal.style.display = 'none';
    // no two separators in a row, and none at the end
    let prev = null;
    [...row.children].forEach((el) => { if (el.style.display === 'none') return; const sep = el.classList.contains('sep'); if (sep && (!prev || prev.classList.contains('sep'))) el.remove(); else prev = el; });
    const vis = [...row.children].filter((e) => e.style.display !== 'none'), last = vis[vis.length - 1]; if (last && last.classList.contains('sep')) last.remove();
    return true;
  };
  // the option buttons arrive over the first few seconds from several scripts; tidy as they come, then stop
  const go = () => { let n = 0; const t = setInterval(() => { tidy(); if (++n > 80) clearInterval(t); }, 100); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();
