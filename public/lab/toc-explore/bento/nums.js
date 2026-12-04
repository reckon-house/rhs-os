/* nums.css: ?nums=on brings the counts back; the deck's "Numbers" button flips it without a reload. */
(function () {
  const H = document.documentElement;
  H.dataset.nums = new URLSearchParams(location.search).get('nums') === 'on' ? 'on' : 'off';
  const add = () => {
    const row = document.querySelector('.mo .mo-row'), pal = row && row.querySelector('[data-a=pal]');
    if (!pal) return false; if (row.querySelector('.nm-b')) return true;
    const b = document.createElement('button'); b.className = 'td-tone nm-b'; b.title = 'Every count and index in the cards, on or off';
    const sync = () => { b.textContent = 'Numbers · ' + (H.dataset.nums === 'on' ? 'On' : 'Off'); b.classList.toggle('on', H.dataset.nums === 'off'); };
    b.addEventListener('click', () => {
      H.dataset.nums = H.dataset.nums === 'on' ? 'off' : 'on'; sync();
      const u = new URL(location.href); if (H.dataset.nums === 'on') u.searchParams.set('nums', 'on'); else u.searchParams.delete('nums'); history.replaceState(history.state, '', u);
      dispatchEvent(new Event('resize'));
    });
    row.insertBefore(b, pal); row.insertBefore(Object.assign(document.createElement('i'), { className: 'sep' }), pal); sync();
    return true;
  };
  const go = () => { let n = 0; const t = setInterval(() => { if (add() || ++n > 60) clearInterval(t); }, 100); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();
