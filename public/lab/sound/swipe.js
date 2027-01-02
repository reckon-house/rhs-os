/* ── swipe.js, a tick as a study goes from one slide to the next (1 Jan 2027) ── ON TRIAL, only with ?swipe=1
   "the case study pages swipe vertically - would be super cool if that worked". An iPhone ticks for a finger that turns one of Safari's own
   switches over, and that can be done by sliding as well as by pressing (WebKit, CheckboxInputType.cpp):
   - 200 ms after it lands, a finger still down takes the switch's thumb with it, and the switch ticks as the finger passes its middle;
   - a finger that lets go has pressed it, which ticks too, but not if the finger has moved.
   So an unseen switch lies over the slides, far longer than the screen, with the finger on one half of it. As the slide goes far enough, or
   fast enough, to go on if let go, the switch is moved so that the finger is on the other half, and that is the tick.
   Most swipes are over before those 200 ms (his "i dont feel the haptic on swipe yet"). But a switch that never hears the finger leave goes
   on following, and follows the next finger from its first move. So it is not told (preventDefault on touchend): the first quick swipe of a
   study only readies it, and every one after that can tick. W keeps in step with what WebKit thinks: following or not, and which half it is
   on, which it forgets each time its 200 ms are up. While it is ready it would also take the next press anywhere else, so a finger that lands
   off it sets it free first.
   A switch holds on to the finger, so the page can't scroll itself from there: the slides are moved from here, one for a swipe, as the
   browser's snap does. A slide a little taller than the screen is read to its end before the next; a much taller one has no switch over it and
   scrolls as ever, without a tick. A tap, and a drag across
   a picture, are handed to what lies beneath. Android scrolls as ever and is told to tick as a slide passes halfway */
(function () {
  const TAP = window.TAP, FAR = 0.18, TALL = 0.3, FLICK = 0.35, HELD = 200, SLACK = 30, LONG = 3000;
  if (!TAP || !TAP.sw) { if (!navigator.vibrate) return; window.SWIPE = (o) => { let was = o.at(); const on = () => { const n = o.at(); if (n !== was) { was = n; navigator.vibrate(8); } }; o.container.addEventListener('scroll', on, { passive: true }); return { off() { o.container.removeEventListener('scroll', on); } }; }; return; }
  const css = document.createElement('style'); css.textContent = `
.tp-sv { position: absolute; inset: 0; z-index: 20; overflow: hidden; } .tp-sv.no { display: none; }
.tp-s { all: unset; appearance: none; -webkit-appearance: none; writing-mode: vertical-lr; position: absolute; left: 0; top: 0; width: 100%; height: 3000px; opacity: 0; touch-action: none; -webkit-tap-highlight-color: transparent; -webkit-touch-callout: none; }
.tp-d { position: absolute; left: 8px; top: 8px; z-index: 21; width: 12px; height: 12px; border-radius: 50%; box-shadow: inset 0 0 0 2px #E5341D; pointer-events: none; }
.roomc.sbp-snap.tp-go { scroll-snap-type: none; }`; document.head.appendChild(css);
  window.SWIPE = ({ container: C, stage, S, V, at, foot, still }) => {
    const box = document.createElement('div'); box.className = 'tp-sv'; stage.appendChild(box); let T = null, raf = 0, to = -1, dead = false;
    const W = { on: false, far: false, t: -1e9, wait: false }; /* following; on its far half; when a finger last landed; its 200 ms not yet up when that one left */
    const lay = () => { const i = box.firstChild; i.style.top = (W.far ? box.clientHeight - LONG : 0) + 'px'; i.getBoundingClientRect(); };
    /* a script setting it is what makes it let go of the finger */
    const free = () => { const i = box.firstChild; if (i && (W.on || W.wait)) { i.checked = !i.checked; i.checked = !i.checked; } W.on = W.far = W.wait = false; };
    /* while it is on trial: a small ring at the top left says this version is loaded, and it fills each time the phone is asked for a tick */
    const dot = document.createElement('i'); dot.className = 'tp-d'; stage.appendChild(dot); const show = () => dot.animate([{ background: '#E5341D' }, { background: '#E5341D', offset: 0.6 }, { background: 'transparent' }], 450);
    const fresh = () => { free(); const i = TAP.sw(); i.className = 'tp-s'; box.replaceChildren(i); return i; }; fresh();
    const look = () => { const s = S[at()]; if (!T) box.classList.toggle('no', !!(s && s.extra > V() * TALL)); }; C.addEventListener('scroll', look, { passive: true });
    /* where slide n is come to rest on: its top, or its foot if it is read upwards into */
    const rest = (n, dir) => S[n].y + (dir < 0 ? S[n].extra : 0);
    const stop = () => { cancelAnimationFrame(raf); raf = 0; }, done = () => { raf = 0; to = -1; C.classList.remove('tp-go'); look(); };
    /* on to y from where the finger left it, at the speed it had: a spring that never goes past */
    const glide = (n, y, v) => { stop(); to = n; if (still()) { C.scrollTop = y; done(); return; } const a = C.scrollTop - y, W = 15, b = v * 1000 + W * a; let t0 = 0; const go = (now) => { if (dead) return; if (!t0) t0 = now - 16; const t = (now - t0) / 1000, d = (a + b * t) * Math.exp(-W * t), past = a * d < 0; if (past || Math.abs(d) < 0.5 || t > 1) { C.scrollTop = y; done(); return; } C.scrollTop = y + d; raf = requestAnimationFrame(go); }; raf = requestAnimationFrame(go); };
    const pt = (e) => [...e.changedTouches].find((t) => T && t.identifier === T.id);
    const down = (e) => { if (e.touches.length !== 1) { if (T && !T.ax) T.ax = 'x'; return; } const t = e.changedTouches[0], n = to >= 0 ? to : at(); stop();
      T = { id: t.identifier, at: performance.now(), x: t.clientX, y: t.clientY, t: e.timeStamp, n, y0: C.scrollTop, ax: '', L: [[e.timeStamp, t.clientY]], sw: e.target, hit: 0, foot: foot(), up: to < 0 && C.scrollTop > S[n].y + 2, dn: to < 0 && C.scrollTop < S[n].y + S[n].extra - 2 /* more of this one to read, above and below */, lo: S[n].y, hi: S[n].y + S[n].extra, b: TAP.under(t.clientX, t.clientY) };
      if (W.wait && T.at - W.t > HELD) { W.on = true; W.far = false; } W.wait = false; W.t = T.at; lay(); if (to >= 0) T.ax = 'y'; };
    const goes = () => { const d = T.y - T.ly, dir = d > 0 ? 1 : -1, L = T.L, a = L[0], z = L[L.length - 1], v = z[0] > a[0] ? (a[1] - z[1]) / (z[0] - a[0]) : 0, last = dir > 0 && T.n === S.length - 1;
      if (T.ax !== 'y' || (dir < 0 && T.n === 0) || (last && !T.foot) || (dir > 0 ? T.dn : T.up)) return { dir: 0, v, far: false }; const far = Math.abs(d) > (last ? 70 : V() * FAR), quick = Math.abs(d) > 28 && v * dir > FLICK; return { dir: far || quick ? dir : 0, v, far, last }; };
    const move = (e) => { const t = pt(e); if (!t) return; const dx = t.clientX - T.x, dy = t.clientY - T.y; T.ly = t.clientY; T.L.push([e.timeStamp, t.clientY]); while (T.L.length > 2 && T.L[T.L.length - 1][0] - T.L[0][0] > 80) T.L.shift();
      if (!T.ax) { if (Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy) * 1.2) T.ax = 'x'; else if (Math.abs(dy) > 8) { T.ax = 'y'; C.classList.add('tp-go'); } }
      if (T.ax !== 'y') { e.preventDefault(); return; } C.classList.add('tp-go'); const lo = T.up ? T.lo : T.n ? rest(T.n - 1, -1) : 0, hi = T.dn || T.n === S.length - 1 ? T.hi : rest(T.n + 1, 1); C.scrollTop = Math.max(lo, Math.min(hi, T.y0 - dy));
      tick(e); };
    /* the switch is shown only the two moves that turn it over; the rest are kept from it, which also keeps the browser from deciding the touch
       is a scroll of its own, after which nothing could be kept from it. Around the 200th ms WebKit starts over on the near half */
    const tick = (e) => { const age = performance.now() - T.at; if (T.hit) { if (++T.hit > 2 || (T.hitAt < HELD + SLACK && age > HELD - SLACK)) e.preventDefault(); return; }
      if (age >= HELD + SLACK && !T.late) { T.late = true; W.on = true; W.far = false; lay(); }
      if (!W.on || (age > HELD - SLACK && !T.late && W.far) || !goes().dir) { e.preventDefault(); return; } T.hit = 1; T.hitAt = age; W.far = !W.far; lay(); show(); };
    const up = (e) => { const t = pt(e); if (!t) return; T.ly = t.clientY; const g = goes(), D = T, tap = !D.ax && e.type === 'touchend'; T = null;
      /* a tap on something that can be pressed is a press; anything else is kept from the switch, which so stays ready */
      const age = performance.now() - D.at; if (tap && TAP.can(D.b)) { free(); setTimeout(() => { if (!dead && !T) fresh(); }, 0); } else if (e.cancelable) { e.preventDefault(); if (age < HELD + SLACK) W.wait = true; else if (!D.late) { W.on = true; W.far = false; } } else fresh();
      if (tap && D.b) TAP.send(D.b, t);
      if (D.ax === 'y') { if (g.dir && !g.last) glide(D.n + g.dir, rest(D.n + g.dir, g.dir), g.v); else glide(D.n, Math.max(D.lo, Math.min(D.hi, C.scrollTop + g.v * 300)), g.v); } else if (to >= 0) glide(to, Math.max(D.lo, Math.min(D.hi, C.scrollTop)), 0); else look(); };
    /* a picture that slides under a finger is moved by pointers (sb-phone.js): it is given this one's, until it turns out to be a swipe */
    let P = null; const clone = (k, e) => P.dispatchEvent(new PointerEvent(k, { bubbles: true, cancelable: true, pointerId: e.pointerId, pointerType: e.pointerType, isPrimary: e.isPrimary, clientX: e.clientX, clientY: e.clientY, button: e.button, buttons: e.buttons }));
    const ptr = (e) => { if (e.target !== box.firstChild && !(T && e.target === T.sw)) return; if (e.type === 'pointerdown') { const n = TAP.under(e.clientX, e.clientY); P = n && n.closest('.sbp-dr.can'); if (P) clone(e.type, e); return; } if (!P) return; if (T && T.ax === 'y') { clone('pointercancel', e); P = null; return; } clone(e.type, e); if (e.type !== 'pointermove') P = null; };
    const off1 = (e) => { if (!box.contains(e.target)) free(); }; addEventListener('touchstart', off1, { capture: true, passive: true });
    const eat = (e) => { if (e.target.classList.contains('tp-s')) { e.stopImmediatePropagation(); } };
    box.addEventListener('touchstart', down, { passive: true }); box.addEventListener('touchmove', move, { passive: false }); box.addEventListener('touchend', up, { passive: false }); box.addEventListener('touchcancel', up, { passive: false }); ['pointerdown', 'pointermove', 'pointerup', 'pointercancel'].forEach((k) => box.addEventListener(k, ptr)); addEventListener('click', eat, true); look();
    return { off() { dead = true; stop(); free(); removeEventListener('touchstart', off1, true); C.classList.remove('tp-go'); C.removeEventListener('scroll', look); removeEventListener('click', eat, true); box.remove(); dot.remove(); } };
  };
})();
