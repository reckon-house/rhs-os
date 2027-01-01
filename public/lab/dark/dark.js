/* dark.js: light or dark (31 Dec 2026; the look is dark.css, the switch /lab/switches.css).
   1. The switch on the first card, beside the sounds'. Off until it is pressed, then kept for the next visit (localStorage): a dark
      room can't surprise anyone in a meeting the way a noise can, so it lasts longer than Sound's. The dark sheet is only fetched
      when a hand comes near the switch; the head writes it with the page when the last visit ended dark. ?dark opens it dark, and
      then D flips it too, to compare.
   2. A case study's cards each set their own colour. The ones on the board's plain paper turn to graphite and need pale ink; the
      ones with a colour of their own (a brand's red, a white mock) keep theirs. The sheet can't tell them apart, so they are marked here. */
(() => {
  const H = document.documentElement, SEL = '.sb-c, .sx-c', CSS = '/lab/dark/dark.css', GROUND = '#0E0D0C';
  const isOn = () => H.classList.contains('dark');
  const meta = document.querySelector('meta[name="theme-color"]') || document.head.appendChild(Object.assign(document.createElement('meta'), { name: 'theme-color' })), day = meta.content;

  /* ── the cards on plain paper ── watched only while it is dark */
  const probe = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
  const rgb = (c) => { probe.clearRect(0, 0, 1, 1); probe.fillStyle = '#000'; probe.fillStyle = c; probe.fillRect(0, 0, 1, 1); return probe.getImageData(0, 0, 1, 1).data; };
  const GR = 42 + 40 + 38;
  const mark = (e) => { if (e.matches('.sb-k, .sb-r, .sb-p, .sx-c.k')) return; const c = rgb(getComputedStyle(e).backgroundColor); e.classList.toggle('dk', isOn() && Math.abs(c[0] + c[1] + c[2] - GR) < 8); };
  const all = () => document.querySelectorAll(SEL).forEach(mark);
  const watch = new MutationObserver((l) => { for (const m of l) for (const n of m.addedNodes) if (n.nodeType === 1) { if (n.matches(SEL)) mark(n); n.querySelectorAll(SEL).forEach(mark); } });
  const look = () => { watch.disconnect(); all(); if (isOn()) watch.observe(document.getElementById('stage') || document.body, { childList: true, subtree: true }); };

  /* ── the theme ── */
  let sheet = isOn() ? Promise.resolve() : null; // on from the start: the head wrote it with the page
  const fetchCss = () => sheet || (sheet = new Promise((ok, no) => { const l = Object.assign(document.createElement('link'), { rel: 'stylesheet', href: CSS }); l.onload = ok; l.onerror = () => { l.remove(); sheet = null; no(); }; document.head.appendChild(l); }));
  // dk-cut (switches.css): nothing fades by itself while the colours change hands, or a card would be read halfway between the two
  const paint = (on) => { H.classList.add('dk-cut'); H.classList.toggle('dark', on); meta.content = on ? GROUND : day; look(); show(); document.body.offsetWidth; getComputedStyle(document.body).color; H.classList.remove('dk-cut'); };
  let want = isOn();
  const set = (on) => { want = on; try { localStorage.setItem('rh-dark', on ? '1' : '0'); } catch (e) {} show();
    return fetchCss().then(() => { if (want !== on || isOn() === on) return; const done = () => { if (window.FOB && FOB.relight) FOB.relight(); };
      if (!document.startViewTransition || document.hidden || matchMedia('(prefers-reduced-motion: reduce)').matches) { paint(on); done(); return; }
      H.classList.add('dk-fade'); const v = document.startViewTransition(() => paint(on)); v.ready.catch(() => {}); return v.finished.catch(() => {}).then(() => { H.classList.remove('dk-fade'); done(); });
    }, () => { want = isOn(); show(); }); };

  /* ── the switch ── (its look and its motion: /lab/switches.css) */
  const ICON = '<svg viewBox="0 0 16 16" aria-hidden="true"><mask id="dk-bite"><path fill="#fff" stroke="none" d="M-4-4h24v24H-4z"/><circle class="sw-bite" cx="11.1" cy="5.1" r="4.7" fill="#000" stroke="none"/></mask><g mask="url(#dk-bite)"><circle class="sw-disc" cx="8" cy="8" r="5.9"/></g><path class="sw-ray" d="M8 1.1v1.3M8 13.6v1.3M1.1 8h1.3M13.6 8h1.3M3.12 3.12l.92.92M11.96 11.96l.92.92M3.12 12.88l.92-.92M11.96 4.04l.92-.92"/></svg>';
  let sw = null; const show = () => { if (sw) { sw.classList.toggle('on', want); sw.setAttribute('aria-checked', want); } };
  const place = () => { const t = window.BX && BX.tiles && BX.tiles.find && BX.tiles.find((e) => e.dataset.g === 'lines'); if (!t) return false; if (sw && sw.parentNode === t) return true;
    sw = document.createElement('button'); sw.type = 'button'; sw.className = 'dk-sw'; sw.title = 'Light or dark'; sw.setAttribute('role', 'switch'); sw.setAttribute('aria-label', 'Dark theme'); sw.innerHTML = ICON; t.insertBefore(sw, t.querySelector(':scope > .snd-sw')); show();
    for (const n of ['pointerenter', 'focus']) sw.addEventListener(n, () => fetchCss().catch(() => {}), { once: true }); return true; };
  if (!window.BENTO_M) { let tries = 0; const boot = () => { if (!place() && ++tries < 200) setTimeout(boot, 100); }; boot(); addEventListener('resize', () => setTimeout(place, 500)); }
  // before the card's own click (live-bridge.js), or the card would open. With Sound on, it is heard: the same click
  addEventListener('click', (e) => { const s = e.target.closest && e.target.closest('.dk-sw'); if (!s) return; e.preventDefault(); e.stopImmediatePropagation(); if (s !== sw) return;
    if (window.SND && SND.on) { const r = s.getBoundingClientRect(); SND.lab.play(want ? 'off' : 'on', { dead: 1, pan: ((r.left + r.width / 2) / innerWidth * 2 - 1) * 0.45 }); } set(!want); }, true);
  if (/[?&]dark\b/.test(location.search)) addEventListener('keydown', (e) => { if (e.key.toLowerCase() !== 'd' || e.metaKey || e.ctrlKey || e.altKey || /^(input|textarea|select)$/i.test(e.target.tagName) || e.target.isContentEditable) return; set(!want); });

  if (isOn()) { meta.content = GROUND; look(); }
  window.DARK = { set, get on() { return isOn(); } };
})();
