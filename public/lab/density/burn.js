/* BURN (31 Oct 2026): the filter and the heat for the band across the top
   of the glass; what it is and why is in burn.css. Lab copy:
   public/lab/toc-explore/live/burn. Starts once the index is built. */
(() => {
  const H = document.documentElement; if (window.__burn) return; window.__burn = 1;
  const ready = () => H.classList.contains("ready") && document.getElementById("idx");
  const start = () => {
  const NS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(NS, "svg"); svg.setAttribute("width", "0"); svg.setAttribute("height", "0"); svg.setAttribute("aria-hidden", "true");
  svg.style.position = "absolute";
  /* five copies of the board's melt at rising strength (displacement 4 to
     18); the heat picks one. Changing one filter's scale in place does not
     redraw a backdrop filter in Chromium, a different filter does */
  const STEPS = [4, 8, 12, 15, 18];
  svg.innerHTML = STEPS.map((sc, i) => '<filter id="burnMelt' + i + '" x="-20%" y="-20%" width="140%" height="140%" color-interpolation-filters="sRGB">' +
    '<feTurbulence type="fractalNoise" baseFrequency="0.015 0.025" numOctaves="3" seed="8" result="noise"/>' +
    '<feGaussianBlur in="noise" stdDeviation="2" result="smoothNoise"/>' +
    '<feDisplacementMap in="SourceGraphic" in2="smoothNoise" scale="' + sc + '" xChannelSelector="R" yChannelSelector="G"/></filter>').join("");
  document.body.appendChild(svg);
  /* the melt's strength follows the heat (the board ran it at 18 even at
     rest; across the whole top that bent the cover's edge and every word
     resting under the bar, so here the band is still until something moves) */
  /* the band over the cover, from the index's edge to the glass's, when no
     shelf or room is open (mod.css hides it while body.staged) */
  const top = document.createElement("div"); top.id = "burnTop"; top.setAttribute("aria-hidden", "true"); document.body.appendChild(top);
  const IDX = document.getElementById("idx");
  const place = () => { const r = IDX.getBoundingClientRect(); top.style.left = Math.round(r.right) + "px"; };
  place(); addEventListener("resize", place);
  if (window.ResizeObserver) new ResizeObserver(place).observe(IDX);
  /* the index's band takes a hairline once the index has moved under it */
  const moved = () => IDX.classList.toggle("burn-moved", IDX.scrollTop > 4);
  IDX.addEventListener("scroll", moved, { passive: true }); moved();
  const wash = new URLSearchParams(location.search).get("burn") === "wash";
  /* the heat: one band, so a scroll on either side (the index, a shelf, a
     room) heats all of it */
  let heat = 0, last = 0;
  const onRight = (t) => t && t.nodeType === 1 && t.closest && t.closest("#idx, .shelf, .roomc");
  document.addEventListener("scroll", (e) => { if (onRight(e.target)) last = Date.now(); }, { capture: true, passive: true });
  addEventListener("wheel", (e) => { if (onRight(e.target)) last = Date.now(); }, { passive: true });
  addEventListener("touchmove", (e) => { if (onRight(e.target)) last = Date.now(); }, { passive: true });
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  /* THE VALUES GO ON THE BARS THAT READ THEM, NOT ON THE PAGE'S ROOT (24 Dec 2026). A custom property inherits, so
     every write on <html> had the browser work out the style of every element on the page again, on each frame the
     heat moved: 4 s of scrolling a room and the cool after it cost 1.70 s of style work, against 0.46 s with the
     heat pinned and 0.51 s now (measured, 4,199 elements). Four things read them (burn.css): the index's top row
     (its mark reads the halo through it), a shelf's bar, a room's bar (its band is the ::before) and the strip over
     the cover. Each now carries what it reads, and nothing else is restyled.
     A bar made later (a shelf opening, a room, the index built again) is dressed as it enters the page, before it
     is painted: the observer below. The root keeps the values AT REST, written once, as the floor under that, so
     a bar this file never met still frosts.
     ?burn=root writes them on the root as before, to set the two side by side. */
  const onRoot = new URLSearchParams(location.search).get("burn") === "root" || !window.MutationObserver;
  const ALL = ["--burn-f", "--burn-fw", "--burn-top-f", "--burn-top-fw", "--burn-wash", "--burn-halo", "--burn-halo2"];
  const BAR = ["--burn-wash", "--burn-f", "--burn-fw"], IXTOP = BAR.concat("--burn-halo", "--burn-halo2"), TOP = ["--burn-top-f", "--burn-top-fw"];
  /* the bars now in the page, kept as a list: looking them up on every frame the heat moves would walk the whole page each time */
  const SEL = ".ixtop, .sh-bar, .sp-bar-in", BARS = new Set([top]);
  const take = (n) => {
    if (n.nodeType !== 1) return false; let got = false;
    if (n.matches(SEL)) { BARS.add(n); got = true; }
    if (n.firstElementChild) { const l = n.querySelectorAll(SEL); for (let i = 0; i < l.length; i++) { BARS.add(l[i]); got = true; } }
    return got;
  };
  let V = null, vq = -1;
  const put = (el) => {
    if (el.__burn === vq) return; el.__burn = vq;
    const keys = el === top ? TOP : el.classList.contains("ixtop") ? IXTOP : BAR;
    for (let i = 0; i < keys.length; i++) el.style.setProperty(keys[i], V[keys[i]]);
  };
  /* a bar that has left the page drops off the list; put back, the observer takes it again */
  const dress = () => { if (V) BARS.forEach((el) => { if (el.isConnected) put(el); else BARS.delete(el); }); };
  const MO = onRoot ? null : new MutationObserver((rs) => {
    let got = false;
    for (let i = 0; i < rs.length; i++) { const a = rs[i].addedNodes; for (let j = 0; j < a.length; j++) if (take(a[j])) got = true; }
    if (got) dress();
  });
  /* the page is watched only while the band is drawn: a phone or a tablet draws none, so nothing of this runs there.
     turned on (at start, or a window widened past a tablet's), it takes whatever was made while nothing watched */
  let watching = false;
  const watch = (on) => {
    if (!MO || on === watching) return; watching = on;
    if (!on) { MO.disconnect(); return; }
    MO.observe(document.body, { childList: true, subtree: true });
    take(document.body); dress();
  };
  const vals = (q) => {
    const step = q < 0.02 ? -1 : Math.min(STEPS.length - 1, Math.floor(q * 1.6 * STEPS.length));
    // at rest the bars keep a soft frost (blur 6) so work passing under the logo
    // and the running heads doesn't collide with the words; the strip over the
    // cover stays clear at rest and only shows while the page is moving
    const css = "blur(" + (6 - q * 2).toFixed(2) + "px) saturate(" + (1 + q * 7).toFixed(2) + ") contrast(" + (1 + q * 2).toFixed(2) + ")";
    const f = reduced.matches || step < 0 ? css : "url(#burnMelt" + step + ") " + css;
    return {
      "--burn-f": f,
      "--burn-fw": css,
      "--burn-top-f": q < 0.02 ? "none" : f,
      "--burn-top-fw": q < 0.02 ? "none" : css,
      "--burn-wash": wash ? "rgba(255, 255, 255, " + (0.6 - q * 0.25).toFixed(3) + ")" : "transparent",
      /* the words' paper halo: there at rest, since work under the bar now
         shows through it, and fuller as the heat comes up */
      "--burn-halo": "rgba(255, 255, 255, " + (0.85 + q * 0.15).toFixed(3) + ")",
      "--burn-halo2": "rgba(255, 255, 255, " + (0.55 + q * 0.3).toFixed(3) + ")",
    };
  };
  const tick = () => {
    requestAnimationFrame(tick);
    if (document.hidden) return;
    /* a phone or a tablet draws no band (every rule in burn.css is for html:not(.stack, .tab)), so it writes no heat:
       each write restyles the whole page, and an opening card's scroll on a phone heated it every frame (5 Dec 2026) */
    if (H.classList.contains("tab") || H.classList.contains("stack")) { watch(false); return; }
    watch(true);
    if (reduced.matches) heat = 0;
    else {
      const since = Date.now() - last;
      if (since < 500) heat += (1 - heat) * 0.06;
      else if (since < 2500) heat += (0 - heat) * 0.015;
      else heat += (0 - heat) * 0.03;
      if (heat < 0.005) heat = 0;
    }
    /* window.__burnQ pins the heat (0 to 1) for checking a frame by hand */
    const q = window.__burnQ != null ? +window.__burnQ : Math.round(heat * 200) / 200;
    if (q === vq) return;
    /* the root's copy is the band at rest, and is written this once */
    if (vq < 0 && !onRoot) { const R = vals(0); ALL.forEach((k) => H.style.setProperty(k, R[k])); }
    vq = q; V = vals(q);
    if (onRoot) { ALL.forEach((k) => H.style.setProperty(k, V[k])); return; }
    dress();
  };
  requestAnimationFrame(tick);
  };
  if (ready()) start(); else { const t = setInterval(() => { if (ready()) { clearInterval(t); start(); } }, 40); }
})();
