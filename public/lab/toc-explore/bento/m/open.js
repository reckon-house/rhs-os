/* The phone bento's open and close (4 Dec 2026, second pass; m.css's "opened cards" holds its sheet). Loaded after
   m.js on a phone with ?m=bento, not with ?mv=v1 (the first pass).

   How a card opens and closes on a phone. On a phone the index (#idx) is what scrolls, so the grid's own "bring the
   opened card into view" (BX.into, which scrolls the bento's host) never moved anything, and a card closed from inside
   its body left the index where it was: two thousand pixels shorter, it clamped to its foot, and you landed on About
   with the card you had closed out of sight. Both scrolls now happen inside the grid's own move (BX.go), after the
   cards are laid and before they glide, so the motion covers the jump, as it does on a desk.

   Opening: if the card's head would sit off screen or low down, the index moves so it sits 12px from the top, where
   the first card sits at rest (open-order.js then finds it in view and leaves it). The index used to glide there
   120ms later, on its own clock, while the old face stayed put in the overlay; now it is one move, and the cards
   above go up with the card instead of a beat behind it.
   Closing with the head in view: the head stays where it is, the body folds up under it (if the closed card goes
   back to a place above the window, the index follows it).
   Closing from inside the body (the head is the sticky one at the top of the window): the closed card is set at the
   top of the index, its head where the sticky head was. The open card does not sweep two thousand pixels of rows down
   the screen (the grid's morph, from a box that starts far above the window): its foot rises like a blind, up to
   the closed card's foot, the cards below riding just under it, and then the open card gives way to the closed face
   in a short fade. One edge moving, nothing laid over anything until the last few frames. */
(function () {
  const H = document.documentElement;
  if (!H.classList.contains("bento-m") || window.BENTO_M_V1) return;
  const BX = window.BX, idx = document.getElementById("idx");
  if (!BX || !BX.go || !BX.toggle || !idx) return;

  const TOP = 12, OUT = "cubic-bezier(.16,1,.3,1)";
  const R = (el) => el.getBoundingClientRect();
  // a card's top in the index's window, from the layout and not the box drawn: a finger still on the card gives it a
  // small press (scale .985, m.css), which moved a measured box 2px
  const yOf = (t) => {
    let y = 0, n = t;
    while (n && n !== idx && idx.contains(n)) { y += n.offsetTop; n = n.offsetParent; }
    return n === idx ? y - idx.scrollTop - idx.clientTop : R(t).top - R(idx).top;
  };
  // through the index's smooth scroller when it has one (a desk-sized window), or it is undone
  const setY = (y) => {
    y = Math.max(0, Math.min(idx.scrollHeight - idx.clientHeight, Math.round(y)));
    if (idx._lenis && idx._lenis.scrollTo) idx._lenis.scrollTo(y, { immediate: true, force: true }); else idx.scrollTop = y;
  };

  /* what the next move does with the index's scroll, and with the card that closes */
  let want = null;
  const go = BX.go;
  BX.go = (change, o = {}) => {
    const w = want; want = null;
    if (!w) return go(change, o);
    return go(change, Object.assign({}, o, {
      scroll: () => { if (o.scroll) o.scroll(); w.scroll(); },
      spec: (el, f, l, ctx, i) => (w.spec && w.spec(el, f, l, ctx, i)) || (o.spec ? o.spec(el, f, l, ctx, i) : null),
      after: (ctx) => { if (o.after) o.after(ctx); if (w.after) w.after(ctx); },
    }));
  };

  const opening = (t) => {
    let moved = false;
    return {
      scroll() {
        const y = yOf(t);
        if (y >= 0 && y < idx.clientHeight * 0.45) return;
        setY(idx.scrollTop + y - TOP); moved = true;
      },
      // when the index moved, the cards above go up with the opening card and not a beat after it (the grid's stagger
      // by distance let the card ride up over Figures and What I Make for a moment)
      spec: (el, f, l, ctx) => {
        const Lt = moved && ctx.L.get(t);
        return Lt && el !== t && l.top < Lt.top - 1 ? { dur: 780, delay: 0 } : null;
      },
    };
  };

  const closing = (t) => {
    const y0 = yOf(t);
    // the head in view: the head stays, as the grid has it (a shorter index clamps, and the move covers that too).
    // Unless the closed card goes back to a place above the window: Tools, opened, sits under Range, and closed it
    // goes back beside Say hi, a row up and out of sight; then the index follows it there
    if (y0 >= 0) return { scroll() { const y = yOf(t); if (y < 0) setY(idx.scrollTop + y - TOP); } };
    // the cards as devices (31 Dec 2026, card-object-fable/fo.js): what is on screen turns over in one piece, so there is no blind to draw
    if (window.FO) return { scroll() { setY(idx.scrollTop + yOf(t) - TOP); } };
    // from inside the body: where the sticky head is now
    const hd = t.querySelector(".hd"), pad = parseFloat(getComputedStyle(t).paddingTop) || 0;
    const hy = hd ? R(hd).top - R(idx).top : pad, off = hd ? R(hd).top - (R(t).top + pad) : 0;
    const D = 680, ride = new Set();
    let dy = 0;
    return {
      scroll() { setY(idx.scrollTop + yOf(t) - TOP); dy = yOf(t) + pad - hy; },
      spec: (el, f, l, ctx) => {
        if (el === t) return { skip: true };
        // the cards in the rows under it ride the blind's edge (below); the rest move as the grid moves them
        const Lt = ctx.L.get(t);
        if (Lt && l.top > Lt.top + 1) { ride.add(el); return { skip: true }; }
        return { dur: D, delay: 0 };
      },
      after(ctx) {
        const F = ctx.F.get(t), L = ctx.L.get(t), c = ctx.old.get(t), fx = BX.fx;
        if (!F || !L || !c || !fx) return;
        const ir = R(idx), fr = R(fx), V0 = Math.min(F.bottom, ir.bottom), S0 = ir.top, lift = Math.max(0, V0 - L.bottom);
        const rad = BX.rad(t), o = { duration: D, easing: OUT };
        /* the blind: a frame over the window's part of the open card, whose foot rises by moving the frame up while the
           card inside it moves down by as much (so it stays put). All transforms, like the cards riding under it, so
           the edge and the cards keep together frame by frame (a clip-path runs on another clock and fell behind).
           An outer frame carries the top edge down with the head, so when the index cannot bring the closed card to
           the top (Range, near the foot) the rows scrolled past do not come down into view above the head */
        const box = (r) => { const d = document.createElement("div"); d.setAttribute("aria-hidden", "true");
          Object.assign(d.style, { position: "absolute", overflow: "hidden", pointerEvents: "none" }, r); return d; };
        const out = box({ left: (F.left - fr.left) + "px", top: (S0 - fr.top) + "px", width: F.width + "px", height: (V0 - S0) + "px" });
        const blind = box({ left: "0px", top: "0px", width: "100%", height: "100%", borderRadius: `0 0 ${rad}px ${rad}px` });
        Object.assign(c.style, { position: "absolute", left: "0px", top: (F.top - S0) + "px", width: F.width + "px", height: F.height + "px",
          margin: "0", transform: "none", gridColumn: "", gridRow: "" });
        // the open card as it was, its head held where it was stuck
        const gh = c.querySelector(".hd");
        if (gh) Object.assign(gh.style, { position: "relative", top: off + "px" });
        blind.appendChild(c); out.appendChild(blind); fx.appendChild(out); MO.then(() => out.remove());
        const tr = (a, b) => ({ transform: [`translateY(${a}px)`, `translateY(${b}px)`] }), both = Object.assign({ fill: "both" }, o);
        out.animate(tr(0, dy), both);
        out.animate({ borderTopLeftRadius: ["0px", rad + "px"], borderTopRightRadius: ["0px", rad + "px"] }, both);
        blind.animate(tr(0, -(lift + dy)), both);
        c.animate(tr(0, lift + dy), both);
        // then it gives way to the closed face, once the edge has all but arrived
        out.animate([{ opacity: 1 }, { opacity: 1, offset: 0.36 }, { opacity: 0, offset: 0.8 }, { opacity: 0 }], { duration: D, easing: "linear", fill: "both" });
        if (Math.abs(dy) > 0.5) t.animate({ transform: [`translateY(${-dy}px)`, "translateY(0px)"] }, Object.assign({ fill: "backwards" }, o));
        // the cards below start just under the edge and keep to it
        if (lift > 0.5) ride.forEach((el) => el.animate({ transform: [`translateY(${lift}px)`, "translateY(0px)"] }, Object.assign({ fill: "backwards" }, o)));
      },
    };
  };

  const tog = BX.toggle;
  BX.toggle = (t, how) => {
    const open = how != null ? how : !BX.isOpen(t);
    want = open && !BX.isOpen(t) ? opening(t) : !open && BX.isOpen(t) ? closing(t) : null;
    try { return tog(t, how); } finally { want = null; }
  };
})();
