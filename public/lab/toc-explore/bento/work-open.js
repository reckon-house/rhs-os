/* The opened Work card's layout (work-open.css): ?wkc=none (the default), tint or old. The deck's "Work open"
   button steps through them without a reload. */
(function () {
  const MODES = [['none', 'No cards'], ['tint', 'Tint'], ['old', 'Old']], H = document.documentElement;
  const q = new URLSearchParams(location.search).get('wkc');
  let m = MODES.some(([k]) => k === q) ? q : 'none';
  H.dataset.wkc = m;
  const add = () => {
    const row = document.querySelector('.mo .mo-row'), pal = row && row.querySelector('[data-a=pal]');
    if (!pal) return false; if (row.querySelector('.wk-b')) return true;
    const b = document.createElement('button'); b.className = 'td-tone wk-b';
    const sync = () => { b.textContent = 'Work open · ' + MODES.find(([k]) => k === m)[1]; b.classList.toggle('on', m !== 'old'); };
    b.title = 'The opened Work card: no inner cards, a faint tint, or the black cards and small rows as before';
    b.addEventListener('click', () => {
      m = MODES[(MODES.findIndex(([k]) => k === m) + 1) % MODES.length][0]; H.dataset.wkc = m; sync();
      const u = new URL(location.href); if (m === 'none') u.searchParams.delete('wkc'); else u.searchParams.set('wkc', m); history.replaceState(history.state, '', u);
      dispatchEvent(new Event('resize'));
    });
    row.insertBefore(b, pal); row.insertBefore(Object.assign(document.createElement('i'), { className: 'sep' }), pal); sync();
    return true;
  };
  const go = () => { let n = 0; const t = setInterval(() => { if (add() || ++n > 60) clearInterval(t); }, 100); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
  // each small dot's arrow: dark on a light dot, light on a dark one
  const tone = () => document.querySelectorAll('#bx .td-wr .td-wn:not([data-ac])').forEach((n) => {
    const m = /#([0-9a-f]{6})/i.exec(n.style.getPropertyValue('--c') || ''); n.dataset.ac = '1'; if (!m) return;
    const v = parseInt(m[1], 16), l = ((v >> 16) * 0.299 + ((v >> 8) & 255) * 0.587 + (v & 255) * 0.114) / 255;
    n.style.setProperty('--ac', l < 0.55 ? '#F4F2EE' : '#0A0A0A');
  });
  new MutationObserver(tone).observe(document.documentElement, { childList: true, subtree: true }); tone();
})();
