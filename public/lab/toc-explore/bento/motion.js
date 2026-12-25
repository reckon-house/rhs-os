/* The motion deck (14 Nov 2026, round fourteen).

   He finds fast motion hard to judge live (the review room was built for
   the same reason), so every open and close in this round is made of Web
   Animations that this file collects and can slow, scrub and replay.

   How it works: a concept calls MO.begin(), changes the page, starts its
   animations with el.animate(...), then calls MO.end(). Everything started
   in between is one group. The deck sets the group's speed (1x, 1/2, 1/4,
   1/10), and in Scrub mode the group is paused at its first frame and a
   slider moves every animation in it together, frame by frame (, and .
   step one frame of 60). MO.then(fn) runs fn when the group is done (or
   is cut short by the next click), which is where ghosts are removed.

   Keys: M hides the deck, R replays, L loops, S toggles Scrub, , and .
   step while scrubbing. ?speed=0.25 opens at that speed, ?deck=0 hides it. */
(function () {
  const Q = new URLSearchParams(location.search);
  const MO = (window.MO = { rate: +(Q.get('speed') || 1) || 1, scrub: false, loop: false, T: 0, p: 0 });
  let group = [], cleanups = [], rec = false, raf = 0, gen = 0;

  const orig = Element.prototype.animate;
  Element.prototype.animate = function (k, o) {
    const a = orig.call(this, k, o);
    if (rec) group.push(a);
    if (MO.rate !== 1) a.playbackRate = MO.rate;
    return a;
  };

  const redraw = () => window.STAGE && STAGE.redraw && STAGE.redraw();
  function done() {
    const cs = cleanups; cleanups = [];
    cs.forEach((f) => { try { f(); } catch (e) { console.error(e); } });
    redraw();
    ui && ui.sync();
  }
  // finish whatever is still moving and tidy up, at once
  MO.flush = function () {
    gen++;
    const g = group; group = [];
    g.forEach((a) => { try { if (a.playState !== 'finished') a.finish(); } catch (e) { try { a.cancel(); } catch (_) {} } });
    done();
  };
  MO.begin = function () { MO.flush(); rec = true; group = []; };
  MO.then = function (fn) { cleanups.push(fn); };
  MO.end = function () {
    rec = false;
    const g = group, my = ++gen;
    MO.T = g.reduce((m, a) => { const t = a.effect && a.effect.getComputedTiming(); return Math.max(m, t ? t.endTime : 0); }, 0);
    MO.p = 0;
    Promise.all(g.map((a) => a.finished.catch(() => {}))).then(() => { if (my === gen) { group = []; done(); } });
    if (matchMedia('(prefers-reduced-motion: reduce)').matches && !MO.scrub) { MO.flush(); return; }
    if (MO.scrub) { g.forEach((a) => { a.pause(); a.currentTime = 0; }); }
    tick();
    ui && ui.sync();
  };
  // the wires follow anything that moves
  function tick() {
    cancelAnimationFrame(raf);
    const step = () => {
      redraw();
      if (MO.scrub) { ui && ui.time(); return; }
      if (group.some((a) => a.playState === 'running')) { ui && ui.time(); raf = requestAnimationFrame(step); }
    };
    raf = requestAnimationFrame(step);
  }
  MO.seek = function (p) {
    MO.p = Math.max(0, Math.min(1, p));
    group.forEach((a) => { a.pause(); a.currentTime = MO.p * MO.T; });
    redraw(); ui && ui.time();
  };
  MO.setRate = function (r) {
    MO.rate = r;
    group.forEach((a) => { try { a.updatePlaybackRate(r); } catch (_) { a.playbackRate = r; } });
    ui && ui.sync();
  };
  MO.setScrub = function (on) {
    MO.scrub = !!on;
    if (on) { MO.setLoop(false); group.forEach((a) => a.pause()); MO.p = MO.T ? (group[0] ? (group[0].currentTime || 0) / MO.T : 1) : 1; }
    else {
      // play() on an animation at its end starts it again, so those finish instead
      group.forEach((a) => { if (a.playState !== 'paused') return; const end = a.effect.getComputedTiming().endTime; if ((a.currentTime || 0) >= end - 0.5) a.finish(); else a.play(); });
      tick();
    }
    ui && ui.sync();
  };
  MO.busy = () => group.some((a) => a.playState === 'running');

  // Replay and Loop need the page's own toggle (bento.js sets MO.replay / MO.cycle)
  let loopT = 0;
  MO.setLoop = function (on) {
    MO.loop = !!on; clearTimeout(loopT);
    if (MO.loop) { if (MO.scrub) MO.setScrub(false); const run = () => { if (!MO.loop || !MO.cycle) return; const ms = MO.cycle(); loopT = setTimeout(run, ms); }; run(); }
    ui && ui.sync();
  };

  /* ── the deck ───────────────────────────────────────────── */
  /* .mo[role=toolbar], not .mo: on the live homepage a study's article is .sp.mo too (15 Nov 2026) */
  const css = `
  .mo[role=toolbar] { position: fixed; top: 12px; right: calc(100vw - var(--toc-w) + 12px); z-index: 60; display: flex; flex-direction: column;
    align-items: flex-end; gap: 6px; font: 500 11px/1 "Avenir Next", Helvetica, sans-serif; color: #000; }
  html[data-flip] .mo[role=toolbar] { right: 12px; }
  .mo[role=toolbar].off { display: none; }
  .mo-row { display: flex; align-items: center; gap: 1px; padding: 3px; border-radius: 999px; background: rgba(255,255,255,.9);
    -webkit-backdrop-filter: blur(12px); backdrop-filter: blur(12px); box-shadow: 0 0 0 .5px rgba(0,0,0,.2), 0 4px 18px rgba(0,0,0,.12); }
  .mo[role=toolbar] button { all: unset; cursor: pointer; padding: 6px 9px; border-radius: 999px; color: rgba(0,0,0,.55); white-space: nowrap; }
  .mo[role=toolbar] button:hover { color: #000; }
  .mo[role=toolbar] button.on { background: #000; color: #fff; }
  .mo[role=toolbar] button:focus-visible { outline: 2px solid #000; outline-offset: 1px; }
  .mo[role=toolbar] .k { padding: 0 8px 0 9px; color: rgba(0,0,0,.4); }
  .mo[role=toolbar] .sep { width: 1px; height: 14px; background: rgba(0,0,0,.14); margin: 0 3px; }
  .mo-sc { display: none; }
  .mo[role=toolbar].sc .mo-sc { display: flex; }
  .mo[role=toolbar] input[type=range] { width: 230px; margin: 0 6px; accent-color: #000; }
  .mo[role=toolbar] .t { font-variant-numeric: tabular-nums; padding: 0 9px 0 4px; color: rgba(0,0,0,.6); min-width: 86px; text-align: right; }`;
  let ui = null;
  function build() {
    const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    const d = document.createElement('div'); d.className = 'mo'; d.setAttribute('role', 'toolbar'); d.setAttribute('aria-label', 'Motion');
    d.innerHTML = `<div class="mo-row"><span class="k">Motion</span>
      <button data-r="1">1×</button><button data-r="0.5">½</button><button data-r="0.25">¼</button><button data-r="0.1">⅒</button>
      <i class="sep"></i><button data-a="replay">Replay</button><button data-a="loop">Loop</button><button data-a="scrub">Scrub</button>
      <i class="sep"></i><button data-a="pal" title="Palette (P)"></button></div>
      <div class="mo-row mo-sc"><button data-a="prev" aria-label="Back one frame">‹</button><input type="range" min="0" max="1000" value="0" aria-label="Scrub"><button data-a="next" aria-label="On one frame">›</button><span class="t"></span></div>`;
    document.body.appendChild(d);
    if (Q.get('deck') === '0') d.classList.add('off');
    const range = d.querySelector('input'), tEl = d.querySelector('.t');
    const stepF = (n) => { if (!MO.scrub) MO.setScrub(true); const f = 1000 / 60; MO.seek(MO.T ? ((MO.p * MO.T) + n * f) / MO.T : 1); };
    d.addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.r) MO.setRate(+b.dataset.r);
      else if (b.dataset.a === 'replay') MO.replay && MO.replay();
      else if (b.dataset.a === 'loop') MO.setLoop(!MO.loop);
      else if (b.dataset.a === 'scrub') MO.setScrub(!MO.scrub);
      else if (b.dataset.a === 'prev') stepF(-1);
      else if (b.dataset.a === 'next') stepF(1);
      else if (b.dataset.a === 'pal') MO.palette && MO.palette();
    });
    range.addEventListener('input', () => MO.seek(range.value / 1000));
    /* THE KEYS ARE THE LAB'S (24 Dec 2026). On the live homepage they answered every visitor: S then a click opened a
       card invisible and frozen, P reloaded into another look, L looped a card open and shut. There (BENTO_HOME) they
       now answer only with ?lab or ?deck in the address, or on his Mac. The lab's own pages keep them as they were.
       The same test stands in looks.js (H) and depth.js (D). */
    const KEYS = !window.BENTO_HOME || /[?&](lab|deck)\b/.test(location.search) || /^(localhost|127\.|\[::1\])/.test(location.hostname);
    if (KEYS) addEventListener('keydown', (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey || /input|textarea/i.test(e.target.tagName)) return;
      const k = e.key.toLowerCase();
      if (k === 'm') d.classList.toggle('off');
      else if (k === 'r') MO.replay && MO.replay();
      else if (k === 'l') MO.setLoop(!MO.loop);
      else if (k === 's') MO.setScrub(!MO.scrub);
      else if (k === 'p') MO.palette && MO.palette();
      else if (e.key === ',') stepF(e.shiftKey ? -10 : -1);
      else if (e.key === '.') stepF(e.shiftKey ? 10 : 1);
    });
    ui = {
      sync() {
        d.querySelectorAll('[data-r]').forEach((b) => b.classList.toggle('on', +b.dataset.r === MO.rate));
        d.querySelector('[data-a=loop]').classList.toggle('on', MO.loop);
        d.querySelector('[data-a=scrub]').classList.toggle('on', MO.scrub);
        d.querySelector('[data-a=pal]').textContent = MO.palName ? MO.palName() : '';
        d.classList.toggle('sc', MO.scrub);
        this.time();
      },
      time() {
        if (!MO.scrub) { const a = group.find((x) => x.currentTime != null); MO.p = MO.T && a ? Math.min(1, a.currentTime / MO.T) : 1; }
        range.value = Math.round(MO.p * 1000);
        tEl.textContent = `${((MO.p * MO.T) / 1000).toFixed(2)} / ${(MO.T / 1000).toFixed(2)} s`;
      },
    };
    ui.sync();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build); else build();
})();
