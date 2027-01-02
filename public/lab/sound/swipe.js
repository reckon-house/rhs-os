/* ── swipe.js, a tick as a study goes from one slide to the next (1 Jan 2027) ── ON TRIAL, only with ?swipe=1
   "the case study pages swipe vertically - would be super cool if that worked". An iPhone ticks for a finger that turns one of Safari's own
   switches over, and that can be done by sliding as well as by pressing (WebKit, CheckboxInputType.cpp):
   - 200 ms after it lands, a finger still down takes the switch's thumb with it, and the switch ticks as the finger passes its middle;
   - a finger that leaves before that has pressed it, wherever it went. WebKit may not count that as a press if the finger moved: to be felt.
   So an unseen switch lies over the slides. It stands still under the finger until it is being followed, and then moves so that its middle
   is passed exactly when the slide has gone far enough to go on if let go. A finger that is not going on lets go without a tick.
   A switch holds on to the finger, so the page can't scroll itself from there: the slides are moved from here, one for a swipe, as the
   browser's snap does. A slide a little taller than the screen is read to its end before the next; a much taller one has no switch over it and
   scrolls as ever, without a tick. A tap, and a drag across
   a picture, are handed to what lies beneath. Android scrolls as ever and is told to tick as a slide passes halfway */
(function () {
  const TAP = window.TAP, FAR = 0.18, TALL = 0.3, FLICK = 0.35, HELD = 240, LONG = 600;
  if (!TAP || !TAP.sw) { if (!navigator.vibrate) return; window.SWIPE = (o) => { let was = o.at(); const on = () => { const n = o.at(); if (n !== was) { was = n; navigator.vibrate(8); } }; o.container.addEventListener('scroll', on, { passive: true }); return { off() { o.container.removeEventListener('scroll', on); } }; }; return; }
  const css = document.createElement('style'); css.textContent = `
.tp-sv { position: absolute; inset: 0; z-index: 20; overflow: hidden; } .tp-sv.no { display: none; }
.tp-s { all: unset; appearance: none; -webkit-appearance: none; writing-mode: vertical-lr; position: absolute; inset: 0; opacity: 0; touch-action: none; -webkit-tap-highlight-color: transparent; -webkit-touch-callout: none; }
.roomc.sbp-snap.tp-go { scroll-snap-type: none; }`; document.head.appendChild(css);
  window.SWIPE = ({ container: C, stage, S, V, at, foot, still }) => {
    const box = document.createElement('div'); box.className = 'tp-sv'; stage.appendChild(box); let T = null, raf = 0, to = -1, dead = false;
    const fresh = () => { const i = TAP.sw(); i.className = 'tp-s'; box.replaceChildren(i); return i; }; fresh();
    const look = () => { const s = S[at()]; if (!T) box.classList.toggle('no', !!(s && s.extra > V() * TALL)); }; C.addEventListener('scroll', look, { passive: true });
    /* where slide n is come to rest on: its top, or its foot if it is read upwards into */
    const rest = (n, dir) => S[n].y + (dir < 0 ? S[n].extra : 0);
    const stop = () => { cancelAnimationFrame(raf); raf = 0; }, done = () => { raf = 0; to = -1; C.classList.remove('tp-go'); look(); };
    /* on to y from where the finger left it, at the speed it had: a spring that never goes past */
    const glide = (n, y, v) => { stop(); to = n; if (still()) { C.scrollTop = y; done(); return; } const a = C.scrollTop - y, W = 15, b = v * 1000 + W * a; let t0 = 0; const go = (now) => { if (dead) return; if (!t0) t0 = now - 16; const t = (now - t0) / 1000, d = (a + b * t) * Math.exp(-W * t), past = a * d < 0; if (past || Math.abs(d) < 0.5 || t > 1) { C.scrollTop = y; done(); return; } C.scrollTop = y + d; raf = requestAnimationFrame(go); }; raf = requestAnimationFrame(go); };
    const pt = (e) => [...e.changedTouches].find((t) => T && t.identifier === T.id);
    /* the switch is moved under the finger: near its top, or past its middle */
    const lay = (y, over) => { T.sw.style.top = y - T.top - (over ? LONG - 10 : 10) + 'px'; T.sw.getBoundingClientRect(); };
    const down = (e) => { if (e.touches.length !== 1) { if (T && !T.ax) T.ax = 'x'; return; } const t = e.changedTouches[0], n = to >= 0 ? to : at(); stop();
      T = { id: t.identifier, x: t.clientX, y: t.clientY, t: e.timeStamp, n, y0: C.scrollTop, ax: '', L: [[e.timeStamp, t.clientY]], sw: e.target, top: box.getBoundingClientRect().top, over: false, foot: foot(), up: to < 0 && C.scrollTop > S[n].y + 2, dn: to < 0 && C.scrollTop < S[n].y + S[n].extra - 2 /* more of this one to read, above and below */, lo: S[n].y, hi: S[n].y + S[n].extra, b: TAP.under(t.clientX, t.clientY) };
      T.sw.style.cssText = `inset:auto;left:0;width:100%;height:${LONG}px`; T.sw.style.left = t.clientX - 1 + 'px'; T.sw.style.width = '2px'; lay(t.clientY, false); if (to >= 0) T.ax = 'y'; };
    const goes = () => { const d = T.y - T.ly, dir = d > 0 ? 1 : -1, L = T.L, a = L[0], z = L[L.length - 1], v = z[0] > a[0] ? (a[1] - z[1]) / (z[0] - a[0]) : 0, last = dir > 0 && T.n === S.length - 1;
      if (T.ax !== 'y' || (dir < 0 && T.n === 0) || (last && !T.foot) || (dir > 0 ? T.dn : T.up)) return { dir: 0, v, far: false }; const far = Math.abs(d) > (last ? 70 : V() * FAR), quick = Math.abs(d) > 28 && v * dir > FLICK; return { dir: far || quick ? dir : 0, v, far, last }; };
    const move = (e) => { const t = pt(e); if (!t) return; const dx = t.clientX - T.x, dy = t.clientY - T.y; T.ly = t.clientY; T.L.push([e.timeStamp, t.clientY]); while (T.L.length > 2 && T.L[T.L.length - 1][0] - T.L[0][0] > 80) T.L.shift();
      if (!T.ax) { if (Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy) * 1.2) T.ax = 'x'; else if (Math.abs(dy) > 8) { T.ax = 'y'; C.classList.add('tp-go'); } }
      if (T.ax !== 'y') return; C.classList.add('tp-go'); const lo = T.up ? T.lo : T.n ? rest(T.n - 1, -1) : 0, hi = T.dn || T.n === S.length - 1 ? T.hi : rest(T.n + 1, 1); C.scrollTop = Math.max(lo, Math.min(hi, T.y0 - dy));
      if (e.timeStamp - T.t > HELD) { if (goes().far) T.over = true; lay(t.clientY, T.over); } };
    const up = (e) => { const t = pt(e); if (!t) return; T.ly = t.clientY; const g = goes(), D = T, tap = !D.ax && e.type === 'touchend'; T = null;
      /* the finger lifts: pressed, unless it was going nowhere */
      if (!(tap ? TAP.can(D.b) : g.dir) || D.over) { e.preventDefault(); fresh(); }
      if (tap && D.b) TAP.send(D.b, t); setTimeout(() => { if (!dead && !T) fresh(); }, 0);
      if (D.ax === 'y') { if (g.dir && !g.last) glide(D.n + g.dir, rest(D.n + g.dir, g.dir), g.v); else glide(D.n, Math.max(D.lo, Math.min(D.hi, C.scrollTop + g.v * 300)), g.v); } else if (to >= 0) glide(to, Math.max(D.lo, Math.min(D.hi, C.scrollTop)), 0); else look(); };
    /* a picture that slides under a finger is moved by pointers (sb-phone.js): it is given this one's, until it turns out to be a swipe */
    let P = null; const clone = (k, e) => P.dispatchEvent(new PointerEvent(k, { bubbles: true, cancelable: true, pointerId: e.pointerId, pointerType: e.pointerType, isPrimary: e.isPrimary, clientX: e.clientX, clientY: e.clientY, button: e.button, buttons: e.buttons }));
    const ptr = (e) => { if (e.target !== box.firstChild && !(T && e.target === T.sw)) return; if (e.type === 'pointerdown') { const n = TAP.under(e.clientX, e.clientY); P = n && n.closest('.sbp-dr.can'); if (P) clone(e.type, e); return; } if (!P) return; if (T && T.ax === 'y') { clone('pointercancel', e); P = null; return; } clone(e.type, e); if (e.type !== 'pointermove') P = null; };
    const eat = (e) => { if (e.target.classList.contains('tp-s')) { e.stopImmediatePropagation(); } };
    box.addEventListener('touchstart', down, { passive: true }); box.addEventListener('touchmove', move, { passive: true }); box.addEventListener('touchend', up, { passive: false }); box.addEventListener('touchcancel', up, { passive: false }); ['pointerdown', 'pointermove', 'pointerup', 'pointercancel'].forEach((k) => box.addEventListener(k, ptr)); addEventListener('click', eat, true); look();
    return { off() { dead = true; stop(); C.classList.remove('tp-go'); C.removeEventListener('scroll', look); removeEventListener('click', eat, true); box.remove(); } };
  };
})();
