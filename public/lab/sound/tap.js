/* ── tap.js, the small tap a phone gives back (31 Dec 2026) ──
   His "can a webpage trigger than haptic feeling on an iphone?" It can, in one way. Safari has no call for it, but its own switch
   (<input type=checkbox switch>) ticks the phone as it turns over, and only for a real finger: a script pressing one has done nothing
   since iOS 26.5. So an unseen switch lies over each round button, and the finger presses that; the press goes on up to the button, which
   never knows. A switch keeps hold of the finger that lands on it, so nothing that has to scroll can wear one: a whole card and the
   tab at the foot carry a label for one shared switch instead, which a finger can push past.
   Android has a call, and gets the same tick from it. A phone set to no haptics ticks for neither. It is not the sound's: off is off for
   what is heard. Never on a swipe, never on a card landing: only under a finger that means it.
   On phones only, and before sound.js, whose own listener must come second (crossref2.html). ?tap=0 for none, ?tap=ios to lay the switches anywhere */
(function () {
  const H = document.documentElement, Q = new URLSearchParams(location.search).get('tap'); if (!H.classList.contains('bento-m') || Q === '0') return;
  const IOS = Q === 'ios' || (CSS.supports('-webkit-touch-callout', 'none') && 'switch' in HTMLInputElement.prototype);
  /* what ticks: a card at rest, its + and x, the sound, a study's x, and the tab at the foot */
  const BTN = '#bx > .tile > .hd .tg, #bx > .tile > :is(.snd-sw, .dk-sw), .sbp-x > button', WIDE = '#bx > .tile, #tabs > button', REST = '#bx > .tile:not(.open)';
  if (!IOS) { if (navigator.vibrate) addEventListener('click', (e) => { if (e.isTrusted && e.target.closest && e.target.closest(`${BTN}, ${REST}, #tabs > button`)) navigator.vibrate(8); }, { capture: true, passive: true }); return; }

  const css = document.createElement('style'); css.textContent = `
.tp-i { all: unset; appearance: none; -webkit-appearance: none; position: absolute; inset: -9px; z-index: 2; opacity: 0; cursor: pointer; -webkit-tap-highlight-color: transparent; }
.tp-l { position: absolute; inset: 0; z-index: 1; -webkit-tap-highlight-color: transparent; -webkit-touch-callout: none; -webkit-user-select: none; user-select: none; }
#tabs > button { position: relative; }
#bx > .tile.open > .tp-l { display: none; }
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
  const lay = () => {
    document.querySelectorAll(BTN).forEach((b) => { if (b.querySelector('.tp-i')) return; const i = sw(); i.className = 'tp-i'; b.appendChild(i); });
    document.querySelectorAll(WIDE).forEach((b) => { if (b.matches('.ghost') || b.querySelector(':scope > .tp-l')) return; const l = document.createElement('label'); l.className = 'tp-l'; l.htmlFor = 'tp-sw'; l.setAttribute('aria-hidden', 'true'); b.appendChild(l); });
  };
  let f = 0; const soon = () => { if (!f) f = requestAnimationFrame(() => { f = 0; lay(); }); };
  /* the cards and the tab are there once; a study brings its own x each time it opens, and says so (sb-phone.js) */
  window.TAP = { lay: soon }; if (document.readyState === 'complete') lay(); else addEventListener('load', lay, { once: true }); addEventListener('DOMContentLoaded', lay, { once: true });
})();
