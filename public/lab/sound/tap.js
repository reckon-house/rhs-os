/* ── tap.js, the small tap a phone gives back (31 Dec 2026) ──
   His "can a webpage trigger than haptic feeling on an iphone?" It can, in one way. Safari has no call for it, but its own switch
   (<input type=checkbox switch>) ticks the phone as it turns over, and only for a real finger: a script pressing one has done nothing
   since iOS 26.5. So an unseen switch lies over each round button, and the finger presses that; the press goes on up to the button, which
   never knows. A switch keeps hold of the finger that lands on it, so nothing that has to scroll can wear one: a whole card, the tab at
   the foot and everything else carry a label for one shared switch instead, which a finger can push past.
   "yep - all of those work! so i think we do it for ALL taps. is there something global?" (1 Jan 2027): PRESS below is the one rule. Every
   link, button and entry on the page, and every one added later, gets a label of its own (.tp-k). What is pressed is looked up under it as
   the finger lifts, so the page's own code hears the press it always did; if nothing there can be pressed, there is no tick.
   Android has a call, and gets the same tick from it. A phone set to no haptics ticks for neither. It is not the sound's: off is off for
   what is heard. A swipe between a study's slides is swipe.js.
   On phones only, and before sound.js, whose own listener must come second (crossref2.html). ?tap=0 for none, ?tap=ios to lay the switches anywhere */
(function () {
  const H = document.documentElement, Q = new URLSearchParams(location.search).get('tap'); if (!H.classList.contains('bento-m') || Q === '0') return;
  const IOS = Q === 'ios' || (CSS.supports('-webkit-touch-callout', 'none') && 'switch' in HTMLInputElement.prototype);
  /* what ticks: a card at rest, its + and x, the sound, a study's x, and the tab at the foot */
  const BTN = '#bx > .tile > .hd .tg, #bx > .tile > :is(.snd-sw, .dk-sw), .sbp-x > button', WIDE = '#bx > .tile, #tabs > button', REST = '#bx > .tile:not(.open)';
  const PRESS = 'a[href], button, [role=button], summary, #bx .e, #bx .bxe, #stage .xk-it, .sb-say', ROW = '.ol-fr' /* a row with a picture in it that is pressed itself: a picture can't hold a label */;
  if (!IOS) { if (navigator.vibrate) addEventListener('click', (e) => { if (e.isTrusted && e.target.closest && e.target.closest(`${PRESS}, ${REST}`)) navigator.vibrate(8); }, { capture: true, passive: true }); return; }

  const css = document.createElement('style'); css.textContent = `
.tp-i { all: unset; appearance: none; -webkit-appearance: none; position: absolute; inset: -9px; z-index: 2; opacity: 0; cursor: pointer; -webkit-tap-highlight-color: transparent; }
:is(.tp-l, .tp-k) { position: absolute; inset: 0; z-index: 1; -webkit-tap-highlight-color: transparent; -webkit-touch-callout: none; -webkit-user-select: none; user-select: none; }
#tabs > button { position: relative; }
#bx > .tile.open > .tp-l { display: none; } :where(.tp-r) { position: relative; }
/* the label lies under the card's face, which lets a finger through, all but what has a place of its own to go */
${REST} { isolation: isolate; } ${REST} > .tp-l { z-index: -1; } ${REST} > :not(.tp-l) { pointer-events: none; } ${REST} :is(a, button, .e, .bxe, .tp-i) { pointer-events: auto; }
#tp-sw { position: fixed; left: 0; top: 0; width: 1px; height: 1px; opacity: 0; pointer-events: none; }`; document.head.appendChild(css);
  const sw = () => { const i = document.createElement('input'); i.type = 'checkbox'; i.setAttribute('switch', ''); i.tabIndex = -1; i.setAttribute('aria-hidden', 'true'); return i; };
  const one = sw(); one.id = 'tp-sw'; document.body.appendChild(one);
  /* a finger that lands on a button and then pulls the page along is not pressing it, whatever the switch thinks */
  let x = 0, y = 0, far = false;
  addEventListener('touchstart', (e) => { const t = e.touches[0]; x = t.clientX; y = t.clientY; far = false; }, { capture: true, passive: true });
  addEventListener('touchmove', (e) => { const t = e.touches[0]; if (Math.hypot(t.clientX - x, t.clientY - y) > 12) far = true; }, { capture: true, passive: true });
  addEventListener('click', (e) => { const t = e.target; if (t === one) e.stopImmediatePropagation(); else if (far && t.classList && t.classList.contains('tp-i')) { e.stopImmediatePropagation(); e.preventDefault(); } }, true);
  /* what is laid in a host is held to its shape: a host with no place of its own is given one, by hand where its own rules say otherwise */
  const pos = (b) => getComputedStyle(b).position === 'static', hold = (b) => { if (!pos(b)) return; b.classList.add('tp-r'); if (pos(b)) b.style.position = 'relative'; };
  const lay = () => {
    document.querySelectorAll(BTN).forEach((b) => { if (b.querySelector('.tp-i')) return; hold(b); const i = sw(); i.className = 'tp-i'; b.appendChild(i); });
    document.querySelectorAll(WIDE).forEach((b) => { if (b.matches('.ghost') || b.querySelector(':scope > .tp-l')) return; const l = document.createElement('label'); l.className = 'tp-l'; l.htmlFor = 'tp-sw'; l.setAttribute('aria-hidden', 'true'); b.appendChild(l); });
  };
  /* everything else. A label goes inside the outermost thing that can be pressed, and takes its shape; one that would lie anywhere but over
     its own host is taken away again. What is being built up or animated away has none until it is at rest */
  const tag = (b) => {
    if (b.matches('.sbp-sr, .ghost *, .tp-k, .tp-l') || b.matches(BTN) || b.matches(WIDE) || b.querySelector(':scope > :is(.tp-k, .tp-i, .tp-l)')) return;
    const up = b.parentElement && b.parentElement.closest(`${PRESS}, ${ROW}`); if (up && !up.matches(WIDE)) return;
    const l = document.createElement('label'); l.className = 'tp-k'; l.htmlFor = 'tp-sw'; l.setAttribute('aria-hidden', 'true');
    hold(b); b.appendChild(l); if (l.offsetParent && l.offsetParent !== b) { l.remove(); b.classList.remove('tp-r'); }
  };
  const ALL = `${PRESS}, ${ROW}`, tags = (n) => { if (!n.isConnected) return; if (n.matches(ALL)) tag(n); n.querySelectorAll(ALL).forEach(tag); };
  /* what lies under the finger once the labels are out of the way */
  const under = (x, y) => document.elementsFromPoint(x, y).find((n) => !n.matches('.tp-k, .tp-s, .tp-sv')) || null, can = (n) => !!(n && n.closest(PRESS));
  const send = (n, e) => { const c = new MouseEvent('click', { bubbles: true, cancelable: true, composed: true, view: window, detail: 1, clientX: e.clientX, clientY: e.clientY, screenX: e.screenX, screenY: e.screenY }); c.finger = true; n.dispatchEvent(c); };
  addEventListener('click', (e) => { const l = e.target; if (!l.classList || !l.classList.contains('tp-k')) return; e.stopImmediatePropagation(); const n = under(e.clientX, e.clientY) || l.parentElement; if (!can(n)) e.preventDefault(); send(n, e); }, true);
  const more = new Set(); let w = 0; const sweep = () => { w = 0; const L = [...more]; more.clear(); L.forEach(tags); };
  const watch = () => { tags(document.body); new MutationObserver((R) => { R.forEach((r) => { r.addedNodes.forEach((n) => { if (n.nodeType === 1 && !n.matches('.tp-k, .tp-l, .tp-i, .tp-s')) more.add(n); }); r.removedNodes.forEach((n) => { if (n.nodeType === 1 && n.matches('.tp-k')) more.add(r.target); }); }); if (more.size && !w) w = setTimeout(sweep, 200); }).observe(document.body, { childList: true, subtree: true }); };
  let f = 0; const soon = () => { if (!f) f = requestAnimationFrame(() => { f = 0; lay(); }); };
  /* the cards and the tab are there once; a study brings its own x each time it opens, and says so (sb-phone.js) */
  window.TAP = { lay: soon, sw, under, can, send }; const all = () => { lay(); watch(); }; if (document.readyState === 'complete') all(); else addEventListener('load', all, { once: true }); addEventListener('DOMContentLoaded', lay, { once: true });
})();
