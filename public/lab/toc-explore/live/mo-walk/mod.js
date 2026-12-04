/* mo-walk · "Walk" (Motion lane, idle)
   THE IDEA. Leave the page alone for ten seconds and the index shows itself
   round: a soft cursor (a ring with a dot, a knob's pointer) rises at the
   mark, glides on a curve to one of the six disciplines and rests there,
   so the site's own hover lights the web, draws the wires and puts the
   preview up on the right. Then it picks one of the entries that just lit
   and walks on to it, so every step follows a wire: Digital to Ivy Park to
   Creative Direction to Robert Rodriguez to 2017 to a tool. Every third
   step it goes somewhere below the fold and scrolls the index there on
   the way. The first real pointer move, wheel, key or touch ends it at
   once and hands the hover back; after forty stops it rests on its own.
   TRY IT. Load the page, take your hands off for ten seconds, watch; then
   move the mouse and see it stop and the hover come back to you.
   WHAT IT ADDS. One fixed element, #mo-walk, over everything; nothing
   inside #idx. It drives crossref2's own pointerover, so the hits, wires,
   preview and dimming are the site's, not a copy. No accent.
   NEXT. Let it read the entry it rests on aloud in a small readout at the
   mark (label, count); let the reels play while it rests on a card; let a
   second walk start from where the last one ended. */
(() => {
  const IDX = document.getElementById("idx"), X = window.XREF; if (!IDX || !X) return;
  const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  const IDLE = 10000, GLIDE = 880, SCROLL = 820, REST = 2900, MAX = 40;
  const ents = X.ENTRIES.filter((o) => o.a && o.a.isConnected);
  const cur = document.createElement("div"); cur.id = "mo-walk"; cur.setAttribute("aria-hidden", "true"); cur.innerHTML = "<i></i>"; document.body.appendChild(cur);
  let timer = 0, run = false, raf = 0, restT = 0, nextT = 0, at = null, prev = null, steps = 0, side = 1, quiet = 0;
  let pos = { x: 0, y: 0 }, lx = -1, ly = -1; const visited = new Set();
  /* it never starts over his hover, a shelf, a room, a hidden tab, or where
     there is no mouse to hand the hover back to */
  const busy = () => document.hidden || !matchMedia("(hover: hover) and (pointer: fine)").matches || document.body.classList.contains("x") || document.body.classList.contains("staged") || (X.view && X.view.v !== "rest") || !!IDX.querySelector(".e.lock");
  const arm = () => { clearTimeout(timer); if (document.hidden) return; timer = setTimeout(() => { if (busy()) { arm(); return; } start(); }, IDLE); };
  /* where it rests on an entry: the margin just left of the title's first
     line, where the site puts its own dot */
  const spot = (o) => { const t = o.a.querySelector(".t") || o.a; const rs = [...t.getClientRects()].filter((r) => r.width > 2); const r = rs[0] || o.a.getBoundingClientRect(); return { x: r.left - 9, y: r.top + r.height / 2 }; };
  const glass = () => IDX.getBoundingClientRect();
  const inGlass = (o, pad) => { const r = o.a.getBoundingClientRect(), g = glass(); return r.height > 0 && r.top >= g.top + pad && r.bottom <= g.bottom - pad; };
  const topIn = (o) => o.a.getBoundingClientRect().top - glass().top + IDX.scrollTop;
  const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  /* the site's own hover, by its own event: only a moving mouse hovers,
     so the coordinates differ each time */
  let jit = 0;
  const hoverOn = (o, x, y) => {
    const el = document.elementFromPoint(x, y); const t = el && o.a.contains(el) ? el : o.a.querySelector(".t") || o.a;
    jit = (jit + 0.25) % 1;
    t.dispatchEvent(new PointerEvent("pointerover", { bubbles: true, cancelable: true, pointerType: "mouse", isPrimary: true, clientX: x + jit, clientY: y }));
  };
  /* off: a pointer on the air between entries is off the project (crossref2's offEntry) */
  const hoverOff = () => { jit = (jit + 0.25) % 1; IDX.dispatchEvent(new PointerEvent("pointerover", { bubbles: true, cancelable: true, pointerType: "mouse", isPrimary: true, clientX: 2 + jit, clientY: 2 })); };
  /* the next stop: one of the entries the current one lit, unvisited, of
     another kind, on the glass twice and off it the third time; the six
     cards and the wide-reaching entries weigh more */
  const pick = () => {
    const lit = ents.filter((o) => o !== at && o.a.classList.contains("on"));
    let pool = lit.length ? lit : ents.filter((o) => o !== at);
    const fresh = pool.filter((o) => !visited.has(o)); if (fresh.length) pool = fresh;
    const other = pool.filter((o) => o.g !== at.g && (!prev || o.g !== prev.g)); if (other.length) pool = other;
    const far = steps % 3 === 2; const on = pool.filter((o) => inGlass(o, 48)), off = pool.filter((o) => !inGlass(o, 48));
    const set = far ? (off.length ? off : on) : (on.length ? on : off);
    const here = IDX.scrollTop + IDX.clientHeight / 2;
    const w = set.map((o) => (1 + Math.min(8, o.rel ? o.rel.size : 1) + (o.a.classList.contains("ef") ? 6 : 0) + (o.a.classList.contains("nw") ? -1 : 0)) / (far ? 1 + Math.abs(topIn(o) - here) / 600 : 1));
    let r = Math.random() * w.reduce((a, b) => a + b, 0);
    for (let i = 0; i < set.length; i++) { r -= w[i]; if (r <= 0) return set[i]; }
    return set[set.length - 1];
  };
  const go = (o) => {
    prev = at; at = o; steps++; visited.add(o);
    const s0 = IDX.scrollTop; let s1 = s0;
    if (!inGlass(o, 60)) s1 = Math.max(0, Math.min(IDX.scrollHeight - IDX.clientHeight, Math.round(topIn(o) - IDX.clientHeight * 0.38)));
    const p0 = { x: pos.x, y: pos.y }, t0 = performance.now(), dur = still() ? 0 : GLIDE, sdur = still() ? 0 : SCROLL; side = -side;
    cancelAnimationFrame(raf);
    const frame = (now) => {
      if (!run) return;
      const ps = sdur ? Math.min(1, (now - t0) / sdur) : 1;
      if (s1 !== s0) { IDX.scrollTop = s0 + (s1 - s0) * ease(ps); quiet = now + 260; }
      const p = dur ? Math.min(1, (now - t0) / dur) : 1, sp = spot(o);
      /* a curve, never a straight line: a quadratic with a bulge to one side */
      const dx = sp.x - p0.x, dy = sp.y - p0.y, d = Math.hypot(dx, dy) || 1, bulge = Math.min(90, d * 0.22) * side;
      const cx = (p0.x + sp.x) / 2 - (dy / d) * bulge, cy = (p0.y + sp.y) / 2 + (dx / d) * bulge, u = ease(p), v = 1 - u;
      pos = { x: v * v * p0.x + 2 * v * u * cx + u * u * sp.x, y: v * v * p0.y + 2 * v * u * cy + u * u * sp.y };
      cur.style.transform = "translate(" + pos.x.toFixed(1) + "px, " + pos.y.toFixed(1) + "px)";
      if (p < 1 || ps < 1) { raf = requestAnimationFrame(frame); return; }
      land(o, sp);
    };
    raf = requestAnimationFrame(frame);
  };
  const land = (o, sp) => {
    cur.classList.add("rest"); hoverOn(o, sp.x, sp.y);
    /* the hover can fall away under it (a fake mouse move after a scroll,
       the preview re-laid under a parked pointer): while it rests, rest again */
    clearInterval(restT); restT = setInterval(() => { if (run && at === o && !o.a.classList.contains("me")) hoverOn(o, sp.x, sp.y); }, 480);
    nextT = setTimeout(() => { if (!run) return; clearInterval(restT); cur.classList.remove("rest"); if (steps >= MAX) { finish(); return; } go(pick()); }, REST);
  };
  const start = () => {
    if (run) return; run = true; steps = 0; prev = null; at = null; visited.clear();
    const m = document.getElementById("mark"), r = (m || IDX).getBoundingClientRect();
    pos = { x: r.left + Math.min(58, r.width / 2), y: r.top + r.height / 2 };
    cur.style.transform = "translate(" + pos.x + "px, " + pos.y + "px)"; cur.classList.add("on");
    document.documentElement.dataset.moWalk = "on";
    const lines = ents.filter((o) => o.g && o.g.id === "lines");
    nextT = setTimeout(() => { if (run) go(lines[Math.floor(Math.random() * lines.length)] || ents[0]); }, 420);
  };
  const stop = (ev) => {
    arm(); if (!run) return;
    run = false; cancelAnimationFrame(raf); clearInterval(restT); clearTimeout(nextT); quiet = 0;
    cur.classList.remove("on", "rest"); delete document.documentElement.dataset.moWalk;
    /* his pointer on an entry already has the hover (the browser's own
       pointerover came first); anywhere else, let the project go */
    const onEntry = ev && ev.target && ev.target.closest && ev.target.closest("#idx .e");
    if (!onEntry) hoverOff();
    at = null;
  };
  const finish = () => stop(null);
  const act = (ev) => {
    if (!ev.isTrusted) return;
    if (ev.type === "pointermove") { if (ev.clientX === lx && ev.clientY === ly) return; lx = ev.clientX; ly = ev.clientY; }
    stop(ev);
  };
  for (const t of ["pointermove", "pointerdown", "wheel", "keydown", "touchstart"]) document.addEventListener(t, act, { capture: true, passive: true });
  /* a scroll it did not make is his: it stops. Its own scroll events land
     a frame late, so a short quiet follows each */
  IDX.addEventListener("scroll", () => { if (run) { if (performance.now() > quiet) stop(null); } else arm(); }, { passive: true });
  document.addEventListener("visibilitychange", () => { if (document.hidden) { stop(null); clearTimeout(timer); } else arm(); });
  arm();
  window.MO_WALK = { start: () => { clearTimeout(timer); if (!busy()) start(); }, stop: () => stop(null) };
})();
