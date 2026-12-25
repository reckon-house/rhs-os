/* the lab switch for d3.css: Today, Raised, and the seven cards. Keys 0 to 2, B turns the cards over, [ and ] step the cards. */
(function () {
  const Q = new URLSearchParams(location.search), root = document.documentElement;
  const LV = [['Today', 'What’s on the site now.'], ['Raised, flat backs', 'The last round.'], ['Raised, more detail', 'Backs with softer edges, a shallow dip in each button and a gap around it.']];
  const CARDS = [['lines', 'What I Make'], ['figures', 'Figures'], ['work', 'Work'], ['capabilities', 'Range'], ['tools', 'Tools'], ['credits', 'Worked With'], ['about', 'About']];
  const start = () => {
    const BX = window.BX, T = (g) => BX.tiles.find((t) => t.dataset.g === g), bar = document.createElement('div'); let cur = 0;
    const up = () => !!document.querySelector('.fo-layer .bkp'), flip = (on) => { if (!window.FO || !FO.backs) return; const open = on && BX.tiles.some(BX.isOpen); if (open) { const was = FO.st.move; FO.st.move = 'off'; BX.closeAll(); MO.flush(); FO.st.move = was; } const go = () => { const hi = T('years'); hi && hi.classList.add('ghost'); FO.backs(on); hi && hi.classList.remove('ghost'); /* Say hi never turns on the site */ setTimeout(sync, 60); setTimeout(sync, 1800); }; if (on && window.FOB) FOB.swap().then(() => setTimeout(go, open ? 500 : 0)); else go(); };
    const set = (n) => { cur = n; if (n) root.dataset.d3 = n; else delete root.dataset.d3; BX.layout(); setTimeout(() => BX.layout(), 60); if (window.FOB && FOB.swap) FOB.swap(); sync(); };
    const open = (g) => { if (up()) { flip(false); return setTimeout(() => open(g), 1900); } const t = T(g), was = window.FO && FO.st.move, idx = document.getElementById('idx'); if (window.FO) FO.st.move = 'off';
      BX.tiles.filter((x) => BX.isOpen(x) && x !== t).forEach((x) => { BX.toggle(x, false); MO.flush(); }); if (!BX.isOpen(t)) { BX.toggle(t, true); MO.flush(); } if (window.FO) FO.st.move = was;
      const go = () => { const y = Math.max(0, t.getBoundingClientRect().top - idx.getBoundingClientRect().top + idx.scrollTop - 20); if (idx._lenis) idx._lenis.scrollTo(y, { immediate: true, force: true }); else idx.scrollTop = y; }; go(); setTimeout(go, 160); sync(); };
    bar.className = 'op-bar'; bar.setAttribute('role', 'group'); bar.setAttribute('aria-label', 'Depth on the opened cards');
    bar.innerHTML = `<div class="op-ps">${LV.map(([n, d], i) => `<button data-p="${i}"><i>${i || ''}</i><span>${n}<em>${d}</em></span></button>`).join('')}</div><div class="op-cs"><button data-c="all">All closed</button><button data-c="backs">Show backs</button>${CARDS.map(([g, n]) => `<button data-c="${g}">${n}</button>`).join('')}</div>`;
    document.body.appendChild(bar);
    const sync = () => { bar.querySelectorAll('[data-p]').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.p === cur))); bar.querySelectorAll('[data-c]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.c === 'backs' ? up() : b.dataset.c === 'all' ? !up() && !BX.tiles.some(BX.isOpen) : BX.isOpen(T(b.dataset.c))))); };
    const press = (b) => { if (b.dataset.p) set(+b.dataset.p); else if (b.dataset.c === 'backs') flip(!up()); else if (b.dataset.c === 'all') { if (up()) flip(false); else BX.closeAll(); } else open(b.dataset.c); };
    addEventListener('keydown', (e) => { if (e.metaKey || e.ctrlKey || e.altKey || (e.target.closest && e.target.closest('textarea, input'))) return; if (/^[012]$/.test(e.key)) set(+e.key); else if (e.key === 'b' || e.key === 'B') flip(!up());
      else if (e.key === ']' || e.key === '[') { const i = CARDS.findIndex(([g]) => BX.isOpen(T(g))); open(CARDS[(i + (e.key === ']' ? 1 : -1) + 7) % 7][0]); } });
    CARDS.forEach(([g]) => new MutationObserver(sync).observe(T(g), { attributes: true, attributeFilter: ['class'] }));
    set(Q.has('d3') ? +Q.get('d3') : 2); if (Q.get('card') !== 'none') open(Q.get('card') || 'lines'); window.D3L = { set, open, press, flip, up, ready: true }; if (Q.get('backs') === '1') setTimeout(() => flip(true), 1400);
  };
  let n = 0; const wait = setInterval(() => { if ((window.BX && BX.tiles && root.classList.contains('ready')) || ++n > 200) { clearInterval(wait); start(); } }, 60);
})();
