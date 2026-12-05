/* xk-skin.css: which bento card an entry page on the right came from, read from the address (#fig/, #tool/ ...), so
   its head takes that card's colours. ?xk=0 turns the skin off. */
(function () {
  const H = document.documentElement;
  if (new URLSearchParams(location.search).get('xk') === '0') { H.dataset.xk = 'off'; return; }
  // every head is the light grey card (28 Nov 2026, his "can we do them all the light grey - even the ones associated
  // with the black cards? it's cleaner looking"); the dark one stays in xk-skin.css for ?xk=dark
  const DARK = new URLSearchParams(location.search).get('xk') === 'dark' ? /^/ : /(?!)/; // (?!) never matches; /$^/ matched an empty hash
  const set = () => { H.dataset.xk = DARK.test(location.hash) ? 'dark' : 'paper'; };
  set(); addEventListener('hashchange', set); addEventListener('popstate', set);
  // the homepage can change the address without a hashchange (history.replaceState); check after each click too
  addEventListener('click', () => setTimeout(set, 60), true);

  /* the Next preview carries its See Also chips too (3 Dec 2026, his "it kinda jumps still and adds the 'see more'"):
     the same chips the head will show once the page moves on, worked out the way the homepage works them out
     (crossref2.js seeAlso: the entry's own list, then for a capability, tool or figure the capabilities and tools that
     share most of its projects), so nothing appears at the hand-off */
  const X = () => window.XREF;
  const nameOf = (o) => (o.g.id === 'lines' && o.line ? o.line.name : o.g.id === 'about' && o.about ? o.about.name : o.g.id === 'figures' && o.fig ? o.fig.s
    : o.g.id === 'credits' && o.credit ? o.credit.name : o.g.id === 'years' ? String(o.y) : o.v || o.label || o.key);
  const seeOf = (o) => {
    const x = X(); if (!x) return [];
    const SEE = window.ENTRY_SEE || {}, out = [];
    (SEE[o.key] || []).forEach((k) => { const e = x.KEYMAP.get(k); if (e && e !== o && !out.includes(e)) out.push(e); });
    if (['capabilities', 'tools', 'figures'].includes(o.g.id) && o.rel && o.rel.size && out.length < 4) {
      const G = Object.fromEntries(x.GROUPS.map((g) => [g.id, g]));
      const J = (e) => { let i = 0; o.rel.forEach((k) => { if (e.rel.has(k)) i++; }); return i ? i / (o.rel.size + e.rel.size - i) : 0; };
      G.capabilities.items.concat(G.tools.items).filter((e) => e !== o && !out.includes(e)).map((e) => [e, J(e)])
        .filter(([, j]) => j >= 0.34).sort((a, b) => b[1] - a[1] || b[0].rel.size - a[0].rel.size || a[0].label.localeCompare(b[0].label))
        .slice(0, 4 - out.length).forEach(([e]) => out.push(e));
    }
    return out.slice(0, 4);
  };
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const dress = (a) => {
    if (a.dataset.see || !X()) return; a.dataset.see = '1';
    const o = X().KEYMAP.get(a.dataset.key); if (!o) return;
    const list = seeOf(o); if (!list.length) return;
    const box = a.querySelector('.sh-foot-s') || a.querySelector('.sh-foot-hl'); if (!box) return;
    box.insertAdjacentHTML('beforeend', `<span class="sh-foot-see"><span class="caps">See Also</span>${list.map((e) => `<i>${esc(nameOf(e))}</i>`).join('')}</span>`);
  };
  const scan = () => document.querySelectorAll(':is(.shelf > a.sh-foot, a.hm-foot)[data-key]:not([data-see])').forEach(dress);
  /* only an element arriving outside the bento can be a foot; a card's counters and stacks change text inside #bx
     every frame while one opens, and each change ran both of these over the whole page (5 Dec 2026) */
  const foot = (rs) => rs.some((r) => !(r.target.closest && r.target.closest('#bx, #fx')) && [...r.addedNodes].some((n) => n.nodeType === 1));
  new MutationObserver((rs) => { if (foot(rs)) scan(); }).observe(document.documentElement, { childList: true, subtree: true });
  scan();

  /* the Next panel lands where the head will be (3 Dec 2026, his "some of it still looks off and jumpy"): the stack
     places the preview's pictures at the spot the next page's pictures will take once the page carries on (its
     .xk-peek top), so the head will sit right above that spot. The panel is lifted or lowered to sit exactly there,
     the "Next" line above it slides under the bar as you reach the end, and the pictures keep the head's 18px gap
     below it. Nothing moves when the page swaps. */
  const align = (a) => {
    const pk = a.querySelector(':scope > .xk-peek'), hl = a.querySelector('.sh-foot-hl'); if (!pk || !hl || !pk.style.top) return;
    if (pk.style.top !== pk.dataset.mine) pk.dataset.raw = parseFloat(pk.style.top);
    const raw = +pk.dataset.raw, last = a.querySelector('.sh-foot-s') || hl;
    hl.style.marginTop = '0px';
    const nat = hl.offsetTop, panel = last.offsetTop + last.offsetHeight - hl.offsetTop;
    const mt = Math.max(0, raw - panel - nat);
    hl.style.marginTop = mt + 'px';
    const top = hl.offsetTop + panel + 18 + 'px';
    if (pk.style.top !== top) { pk.dataset.mine = top; pk.style.top = top; }
  };
  const watched = new WeakSet();
  const watch = (a) => {
    if (watched.has(a)) return; watched.add(a);
    let q = 0; const go = () => { if (!q) q = requestAnimationFrame(() => { q = 0; align(a); hook(); }); };
    // only the pictures' own placing and the panel's size are watched, never the margin this sets, so it can't loop
    const seen = new WeakSet(), ro = window.ResizeObserver ? new ResizeObserver(go) : null;
    const hook = () => {
      const pk = a.querySelector(':scope > .xk-peek'); if (pk && !seen.has(pk)) { seen.add(pk); new MutationObserver(go).observe(pk, { attributes: true, attributeFilter: ['style'] }); }
      if (ro) a.querySelectorAll('.sh-foot-hl, .sh-foot-s').forEach((e) => { if (!seen.has(e)) { seen.add(e); ro.observe(e); } });
    };
    new MutationObserver(go).observe(a, { childList: true });
    go();
  };
  const scanAlign = () => document.querySelectorAll(':is(.shelf > a.sh-foot, a.hm-foot)').forEach(watch);
  new MutationObserver((rs) => { if (foot(rs)) scanAlign(); }).observe(document.documentElement, { childList: true, subtree: true });
  scanAlign();
})();

/* the page curtain stays inside the right card (3 Dec 2026, his "the page transition somehow broke out of the
   container"): the homepage's curtain (density/curtain.js) is fixed from the column's left edge to the window's
   right and bottom, which suited the old full-height column; in the bento skin the right side is a rounded card
   (#stage) inset from the window. The card's box goes on <html> as variables (xk-skin.css places the curtain with
   them), so the curtain already has the card's size when it lays out its words and pictures */
(function () {
  const H = document.documentElement;
  if (!H.classList.contains('bskin')) return;
  const set = () => {
    const st = document.getElementById('stage'); if (!st) return;
    const r = st.getBoundingClientRect(); if (!r.width) return;
    H.style.setProperty('--sg-t', r.top + 'px'); H.style.setProperty('--sg-l', r.left + 'px');
    H.style.setProperty('--sg-w', r.width + 'px'); H.style.setProperty('--sg-h', r.height + 'px');
    H.style.setProperty('--sg-r', getComputedStyle(st).borderRadius || '18px');
  };
  set(); addEventListener('resize', set); addEventListener('load', set);
  let n = 0; const t = setInterval(() => { set(); if (++n > 20) clearInterval(t); }, 250);
  document.addEventListener('click', set, true);
})();
