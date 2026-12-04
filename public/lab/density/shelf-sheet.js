/* ── A SHELF AS A CONTACT SHEET (27 Sept 2026) ────────────────────────
   One of the layouts crossref2.html can set a shelf in, "Sheet" in the
   switch (?shelf=sheet). The contract it keeps is at the top of
   crossref2.js; the page owns the running head, Close, Escape, the
   addresses, the flights and the next entry at the foot. This file owns
   only how the pictures sit.

   Why a contact sheet. He looked at the grid's Systems shelf ("Systems"
   set huge over a busy Sally OS screenshot) and said it "needs some
   finesse work so it doesnt feel so chaotic", and of the categories,
   "it's closer but not quite there yet...do we do some options?". The
   grid is chaotic because every picture is a different size and the big
   ones fight. A photographer's contact sheet is the opposite: every
   frame the same height, printed in order, so a hundred pictures read as
   one even texture and the eye picks out what it wants. Calm because it
   is uniform, dense because nothing is left out.

   So a category is every picture of every study it holds, not only the
   board's leads, in the order each study tells them:
   - A quiet head on paper: the entry's name at the foot's size, its
     sentence in grey under it (a tool's name or a figure inside it in
     ink), and two counts in the label voice, Work and Pictures.
   - Then one group per study, in the shelf's order. A hairline across
     the measure, the study's name and year small in grey on it (his
     attachment of an earlier item: "the study name in grey semibold
     with its year lighter"), and its pictures in tight rows at one
     height, each uncropped, the right edge left ragged as a sheet is.
     On a desk the names keep a column of their own to the left, so the
     frames all start on one line and the whole shelf sits on two
     columns and one margin; on a phone the name sits over its rows.
   - The rows are as tall as the measure makes them (about eight or
     nine frames of a common shape to a row); a shelf with few pictures
     sets them a step or two larger so it does not read as scraps.
     Transparent pictures stand on the board's cream, as they do there.

   Hover a frame and a loupe lifts it: the same picture larger, on a
   paper card with a hairline (no shadow), its alt text small under it
   with its place in the study ("4/11"). It sits over the neighbours and
   moves nothing. It follows the pointer frame by frame, gliding, and
   goes when the pointer leaves the frames. The larger picture is the
   thumbnail at once and the sharp rung as soon as it has loaded, and
   is never drawn wider than half its pixels. On a phone a tap is the
   loupe and a second tap, on the loupe or the frame, opens the room, as
   a tap in the index is the hover and a second opens. Click a frame (or
   the loupe) and the room opens, the picture flying from the loupe into
   the room's cover; Close flies it home into its frame. The study's name
   opens it too, from its first frame.

   Highlighting, from his "everything going dim is difficult - how do we
   highlight in a different way? text goes a little more bold or the
   black highlight behind it??". Nothing on the sheet ever dims. A frame
   under the pointer sets its study's name in ink; an entry under the
   pointer in the index sets the names of the studies it touches in
   paper on an ink ground, and the page draws its hairlines to them.

   Sizes on the whole sheet: the name (64px, 40px on a phone), the
   sentence (17px, 15px), the group names and the loupe's words (12px),
   the label voice (10px). Pictures load as they come within 300px of
   the glass, each at the smallest rung sharp at its size (a frame is
   a 384 thumbnail); the loupe loads its own rung only when it opens. */
(() => {
  const REG = (window.XREF_SHELVES = window.XREF_SHELVES || {});
  const EASE = "cubic-bezier(0.2, 0.7, 0.2, 1)";
  const DROP = "cubic-bezier(0.5, 0, 0.75, 0)";
  const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  const el = (t, c, h) => { const e = document.createElement(t); if (c) e.className = c; if (h != null) e.innerHTML = h; return e; };
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const ratio = (f) => f.w / f.h;
  const dpr = () => Math.min(2, window.devicePixelRatio || 1);
  /* the smallest rung that is sharp at a width */
  const rungFor = (f, cssW) => {
    const need = cssW * dpr();
    return f.t384 && need <= 384 ? f.t384 : f.t768 && need <= 768 ? f.t768 : f.src;
  };
  const abs = (u) => { try { return new URL(encodeURI(u), location.href).href; } catch (e) { return u; } };

  /* ── the measure: margins, the names' column, the height of a row ── */
  const measure = (S) => {
    const W = S.ctx.width || 600, ph = !!S.ctx.phone;
    const m = ph ? 16 : 20, inner = Math.max(200, W - 2 * m);
    /* the names keep a column of their own when there is room for it and
       for eight frames or so beside it */
    const side = !ph && inner >= 540;
    const lc = side ? Math.round(clamp(inner * 0.23, 128, 184)) : 0;
    const cg = side ? 20 : 0;
    const fw = inner - lc - cg;
    const gap = ph ? 3 : 4;
    let h = ph ? clamp(fw / 6.6, 48, 60) : clamp(fw / 8.6, 50, 78);
    /* a shelf with few pictures sets them larger, so it is not scraps */
    if (S.total <= 24) h *= 1.5; else if (S.total <= 60) h *= 1.25;
    /* honest: a frame is its picture uncropped, h * its shape wide, and at
       most half its pixels means h is at most half the shortest height */
    h = Math.floor(Math.min(h, S.minH / 2));
    return { W, m, side, lc, cg, fw, h, gap, ph };
  };
  const applyGeom = (S) => {
    const g = S.g, st = S.root.style;
    st.setProperty("--m", g.m + "px"); st.setProperty("--lc", g.lc + "px"); st.setProperty("--cg", g.cg + "px");
    st.setProperty("--h", g.h + "px"); st.setProperty("--gap", g.gap + "px");
    S.root.classList.toggle("side", g.side);
    S.root.classList.toggle("ph", g.ph);
  };

  /* ── the head, on paper ── */
  const markIn = (S, text, mark) => {
    const t = S.esc(text); if (!mark) return t;
    const m = S.esc(mark), i = t.toLowerCase().indexOf(m.toLowerCase());
    return i < 0 ? t : t.slice(0, i) + '<span class="ss-mk">' + t.slice(i, i + m.length) + "</span>" + t.slice(i + m.length);
  };
  const headEl = (S) => {
    const e = S.ctx.entry || {};
    const h = el("header", "ss-head"); h.setAttribute("data-head", "");
    const meta = el("div", "ss-meta caps");
    if (S.ks.length) meta.innerHTML = "<span>Work<b>" + S.ks.length + "</b></span><span>Pictures<b>" + S.total + "</b></span>";
    const main = el("div", "ss-hm");
    const nm = el("h2", "ss-name" + (e.kind === "year" || e.kind === "fig" ? " num" : ""), S.esc(e.name || ""));
    main.appendChild(nm);
    /* a figure from a table: its label in the label voice, its note under */
    if (e.label) main.appendChild(el("p", "ss-lbl caps", S.esc(e.label)));
    if (e.sentence) main.appendChild(el("p", "ss-sent", markIn(S, e.sentence, e.mark)));
    h.appendChild(meta); h.appendChild(main);
    S.nm = nm;
    return h;
  };
  /* the name keeps its size unless it cannot: a long one steps down until
     it sits in two lines with nothing past the edge */
  const fitName = (S) => {
    const nm = S.nm; if (!nm) return;
    nm.style.fontSize = "";
    let fs = parseFloat(getComputedStyle(nm).fontSize) || 64;
    const over = () => nm.scrollWidth > nm.clientWidth + 1 || nm.offsetHeight > fs * 2.05;
    for (let i = 0; i < 24 && fs > 22 && over(); i++) { fs -= 2; nm.style.fontSize = fs + "px"; }
  };

  /* ── the sheet: one group per study, every picture, in its order ── */
  const build = (S) => {
    const D = S.D, esc = S.esc;
    S.groups = []; S.frames = []; S.byK = {};
    const head = headEl(S);
    const list = el("div", "ss-list");
    S.ks.forEach((k) => {
      const fs = S.pics[k]; if (!fs || !fs.length) return;
      const g = el("section", "ss-g"); g.dataset.k = k;
      g.appendChild(el("i", "ss-rule"));
      /* a year's shelf is all one year: its groups leave the year off */
      const y = S.kind !== "year" && D.year(k) ? ' <span class="y">' + D.year(k) + "</span>" : "";
      const gh = el("h3", "ss-gh");
      const a = el("a", "ss-gn", '<span class="t">' + esc(D.title(k)) + "</span>" + y);
      a.href = "#study/" + k; a.dataset.k = k; a.draggable = false;
      gh.appendChild(a); g.appendChild(gh);
      const row = el("div", "ss-fs");
      fs.forEach((f, i) => {
        const fr = el("a", "ss-f" + (f.alpha ? " al" : ""));
        fr.href = "#study/" + k; fr.dataset.k = k; if (f.id) fr.dataset.f = f.id; fr.draggable = false;
        fr.setAttribute("aria-label", S.clean(f.alt || D.title(k)));
        fr.style.setProperty("--r", ratio(f).toFixed(4));
        fr._f = f; fr._i = i; fr._n = fs.length;
        row.appendChild(fr); S.frames.push(fr);
        (S.byK[k] = S.byK[k] || []).push(fr);
      });
      g.appendChild(row);
      list.appendChild(g); S.groups.push(g);
    });
    S.root.replaceChildren(head, list);
    S.head = head; S.units = [head].concat(S.groups);
  };

  /* pictures as they come near: a frame is a thumbnail */
  const load = (S, fr) => {
    if (fr._ld) return; fr._ld = true;
    const f = fr._f, w = fr.offsetWidth || S.g.h * ratio(f);
    const im = el("img"); im.alt = ""; im.decoding = "async"; im.draggable = false;
    im.addEventListener("load", () => fr.classList.add("in"), { once: true });
    im.src = encodeURI(rungFor(f, w));
    fr.appendChild(im);
  };
  const watch = (S) => {
    if (S.io) S.io.disconnect();
    S.io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { S.io.unobserve(e.target); load(S, e.target); } }),
      { root: S.ctx.scroller || null, rootMargin: "0px 0px 300px 0px" });
    S.frames.forEach((fr) => { if (!fr._ld) S.io.observe(fr); });
  };

  /* ── what is on the glass, under the running head ── */
  const view = (S) => {
    const r = S.ctx.scroller.getBoundingClientRect();
    return { top: r.top + (S.ctx.head || 0), bottom: r.bottom, left: r.left, right: r.right };
  };
  const onGlass = (n, v) => { const b = n.getBoundingClientRect(); return b.bottom > v.top + 4 && b.top < v.bottom - 4 && b.width > 0; };
  const firstOnGlass = (S, k) => { const v = view(S); return (S.byK[k] || []).find((fr) => onGlass(fr, v)) || null; };

  /* ── the loupe ── */
  const loupeMake = () => {
    const card = el("div", "ss-lp"); card.setAttribute("aria-hidden", "true");
    const pic = el("div", "ss-lp-pic"); card.appendChild(pic);
    const cap = el("p", "ss-lp-cap"); card.appendChild(cap);
    return { card, pic, cap, fr: null, on: false, l: 0, t: 0, hideT: 0, an: null };
  };
  /* as large as reads as a loupe (about four frames tall), inside the
     glass, and never wider than half its pixels */
  const loupeSize = (S, f) => {
    const r = ratio(f), g = S.g;
    const maxW = g.ph ? Math.min(g.W - 2 * g.m - 12, 340) : Math.min(380, g.fw * 0.72);
    const maxH = Math.min(g.ph ? 280 : 300, (S.ctx.height || 600) * 0.52);
    let w = Math.min(maxW, maxH * r, f.w / 2);
    w = Math.max(w, Math.min(f.w / 2, g.h * r * 1.6));
    return { w: Math.floor(w), h: Math.floor(w / r) };
  };
  const PAD = (S) => (S.g.ph ? 5 : 6);
  const showLoupe = (S, fr) => {
    const L = S.L; clearTimeout(L.hideT);
    if (L.on && L.fr === fr && L.card.isConnected) return;
    const f = fr._f, sz = loupeSize(S, f), pad = PAD(S);
    const was = L.on && L.card.isConnected ? { l: L.l, t: L.t } : null;
    if (!L.card.isConnected) S.root.appendChild(L.card);
    if (L.an) { L.an.cancel(); L.an = null; }
    L.fr = fr; L.on = true;
    L.card.classList.toggle("tap", S.pt === "touch" || S.pt === "pen");
    L.card.style.width = sz.w + 2 * pad + 2 + "px";
    /* the picture: the frame's thumbnail at once, the sharp rung over it
       once it has loaded (at once when it already has) */
    const P = L.pic;
    P.style.visibility = ""; P.style.width = sz.w + "px"; P.style.height = sz.h + "px";
    P._f = f; P.dataset.k = fr.dataset.k; if (f.id) P.dataset.f = f.id; else delete P.dataset.f;
    const kids = [];
    const th = fr.querySelector("img"), want = abs(rungFor(f, sz.w));
    const thSrc = th && th.complete && th.naturalWidth ? th.currentSrc || th.src : null;
    if (thSrc && thSrc !== want) { const a = el("img"); a.alt = ""; a.draggable = false; a.src = thSrc; kids.push(a); }
    const hi = el("img", "hi"); hi.alt = ""; hi.decoding = "async"; hi.draggable = false;
    hi.addEventListener("load", () => { if (L.fr === fr) hi.classList.add("in"); }, { once: true });
    hi.src = want; kids.push(hi);
    if (hi.complete && hi.naturalWidth) hi.classList.add("in");
    P.replaceChildren(...kids);
    const alt = S.clean(f.alt || "");
    L.cap.innerHTML = "<b>" + (fr._i + 1) + "/" + fr._n + "</b>" + S.D.esc(alt);
    /* where: centred on its frame, kept inside the margins and under the
       running head */
    const rb = S.root.getBoundingClientRect(), fb = fr.getBoundingClientRect(), v = view(S);
    const cw = L.card.offsetWidth, ch = L.card.offsetHeight;
    const fx = fb.left - rb.left, fy = fb.top - rb.top;
    let l = fx + fb.width / 2 - cw / 2, t = fy + fb.height / 2 - (pad + 1 + sz.h / 2);
    l = clamp(l, S.g.m - pad - 1, rb.width - S.g.m + pad + 1 - cw);
    t = Math.max(Math.min(t, v.bottom - 10 - rb.top - ch), v.top + 10 - rb.top);
    L.l = l; L.t = t;
    L.card.style.left = l + "px"; L.card.style.top = t + "px";
    L.card.classList.add("on");
    if (still()) return;
    if (was) {
      /* from its last frame to this one, gliding */
      L.an = L.card.animate([{ transform: "translate(" + (was.l - l).toFixed(1) + "px," + (was.t - t).toFixed(1) + "px)" }, { transform: "none" }], { duration: 150, easing: EASE });
    } else {
      /* lifted out of its frame: from the frame's own rect to the loupe */
      const s0 = fb.width / sz.w, tx = fx - l - s0 * (pad + 1), ty = fy - t - s0 * (pad + 1);
      L.an = L.card.animate([{ transform: "translate(" + tx.toFixed(1) + "px," + ty.toFixed(1) + "px) scale(" + s0.toFixed(4) + ")" }, { transform: "none" }], { duration: 200, easing: EASE });
      L.cap.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, delay: 110, easing: "ease", fill: "backwards" });
    }
  };
  const hideLoupe = (S, now) => {
    const L = S.L; clearTimeout(L.hideT);
    const go = () => { L.on = false; L.fr = null; L.card.classList.remove("on"); };
    if (now) go(); else L.hideT = setTimeout(go, 90);
  };

  /* ── the study under the pointer: its name in ink, the index lit ── */
  const setHov = (S, k, at) => {
    clearTimeout(S.hovT);
    if (S.hovK === k && S.hovAt === at) return;
    if (S.hovK !== k) S.groups.forEach((g) => g.classList.toggle("on", !!k && g.dataset.k === k));
    S.hovK = k; S.hovAt = at;
    S.ctx.hover(k || null, at || null);
  };
  /* crossing the few pixels between two frames is not leaving */
  const unHov = (S) => { clearTimeout(S.hovT); S.hovT = setTimeout(() => setHov(S, null, null), 120); };

  /* ── open a study from a frame: from the loupe when it shows that frame ── */
  const openFrom = (S, fr) => {
    const L = S.L, k = fr.dataset.k;
    S.last = { k, fr };
    const box = L.on && L.fr === fr && L.card.isConnected ? L.pic : fr;
    S.ctx.open(k, box);
  };

  /* ── in and out ── */
  const cancelAll = (S) => {
    S.units.forEach((u) => { (u._an || []).forEach((a) => a.cancel()); u._an = []; });
  };
  const enter = (S, o) => {
    o = o || {};
    cancelAll(S); hideLoupe(S, true);
    if (still()) return;
    const v = view(S);
    const us = S.units.filter((u) => onGlass(u, { top: v.top - 40, bottom: v.bottom }) && !(o.keep && u.contains(o.keep)));
    us.forEach((u, i) => {
      const d = (o.delay || 0) + (o.back ? 40 : 0) + i * 55;
      u._an.push(u.animate([{ opacity: 0, transform: "translateY(12px)" }, { opacity: 1, transform: "none" }], { duration: 520, delay: d, easing: EASE, fill: "backwards" }));
      const rule = u.firstElementChild && u.firstElementChild.classList.contains("ss-rule") ? u.firstElementChild : null;
      if (rule) u._an.push(rule.animate([{ transform: "scaleX(0)" }, { transform: "none" }], { duration: 700, delay: d, easing: EASE, fill: "backwards" }));
    });
  };
  const leave = (S, keep) => {
    const L = S.L;
    clearTimeout(S.hovT); clearTimeout(L.hideT);
    /* the loupe: its picture is flying (the page hides it); its paper and
       words go, and it leaves the page, so Close flies home to the frame */
    if (L.card.isConnected) {
      const card = L.card;
      const done = () => { if (!L.on) card.remove(); };
      L.on = false; L.fr = null;
      if (still()) { card.classList.remove("on"); card.remove(); }
      else card.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 160, easing: "ease", fill: "forwards" }).finished.then(() => { card.getAnimations().forEach((a) => a.cancel()); card.classList.remove("on"); done(); }, () => {});
    }
    const v = view(S);
    cancelAll(S);
    S.units.filter((u) => onGlass(u, v)).forEach((u, i) => {
      u._an.push(u.animate([{ opacity: 1 }, { opacity: 0 }], { duration: still() ? 0 : 280, delay: still() ? 0 : i * 18, easing: DROP, fill: "forwards" }));
    });
  };

  const render = (container, ctx) => {
    const D = ctx.D || window.D;
    const S = {
      ctx, D, esc: ctx.esc || D.esc, clean: ctx.clean || ((s) => String(s == null ? "" : s)),
      kind: ctx.entry && ctx.entry.kind, ks: (ctx.studies || []).slice(), pics: {},
      root: el("div", "ss"), io: null, units: [], groups: [], frames: [], byK: {},
      hovK: null, hovAt: null, hovT: 0, pt: "mouse", last: null,
    };
    /* every picture of every study, transparent ones too */
    S.ks.forEach((k) => { S.pics[k] = (ctx.pics(k) || []).filter((f) => f && f.src && f.w && f.h); });
    S.ks = S.ks.filter((k) => S.pics[k].length);
    S.total = S.ks.reduce((n, k) => n + S.pics[k].length, 0);
    S.minH = S.ks.reduce((m, k) => Math.min(m, ...S.pics[k].map((f) => f.h)), Infinity);
    S.L = loupeMake();
    container.appendChild(S.root);
    S.g = measure(S); applyGeom(S);
    build(S); fitName(S); watch(S);

    const root = S.root;
    root.addEventListener("pointerdown", (ev) => { S.pt = ev.pointerType || "mouse"; }, true);
    root.addEventListener("pointerover", (ev) => {
      if (ev.pointerType !== "mouse") return;
      S.pt = "mouse";
      const fr = ev.target.closest(".ss-f");
      if (fr && root.contains(fr)) { showLoupe(S, fr); setHov(S, fr.dataset.k, fr); return; }
      hideLoupe(S);
      const gn = ev.target.closest(".ss-gn");
      if (gn) { const k = gn.dataset.k; setHov(S, k, firstOnGlass(S, k) || (S.byK[k] || [])[0]); } else unHov(S);
    });
    root.addEventListener("pointerleave", (ev) => {
      if (ev.pointerType !== "mouse") return;
      hideLoupe(S, true); setHov(S, null, null);
    });
    /* Tab reaches a frame and the loupe lifts it; Enter opens it */
    root.addEventListener("focusin", (ev) => {
      const fr = ev.target.closest && ev.target.closest(".ss-f");
      if (fr && fr.matches(":focus-visible")) { showLoupe(S, fr); setHov(S, fr.dataset.k, fr); }
    });
    root.addEventListener("focusout", (ev) => { if (!root.contains(ev.relatedTarget)) { hideLoupe(S, true); setHov(S, null, null); } });
    root.addEventListener("click", (ev) => {
      if (ev.defaultPrevented || ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.button) return; /* a new tab is still a new tab */
      const touch = (ev.pointerType || S.pt) !== "mouse" && ev.detail > 0;
      if (ev.target.closest(".ss-lp")) { ev.preventDefault(); if (S.L.fr) openFrom(S, S.L.fr); return; }
      const fr = ev.target.closest(".ss-f");
      if (fr) {
        ev.preventDefault();
        /* on glass a tap is the loupe; a second tap opens */
        if (touch && !(S.L.on && S.L.fr === fr)) { showLoupe(S, fr); return; }
        openFrom(S, fr);
        return;
      }
      const gn = ev.target.closest(".ss-gn");
      if (gn) {
        ev.preventDefault();
        const k = gn.dataset.k, fr0 = firstOnGlass(S, k) || (S.byK[k] || [])[0];
        hideLoupe(S, true);
        if (fr0) openFrom(S, fr0); else ctx.open(k, null);
        return;
      }
      if (touch) hideLoupe(S, true);
    });
    /* a scroll moves the frames from under the loupe: it goes */
    const onScroll = () => { if (S.L.on) hideLoupe(S, true); };
    ctx.scroller.addEventListener("scroll", onScroll, { passive: true });

    return {
      destroy() {
        if (S.io) S.io.disconnect();
        clearTimeout(S.hovT); clearTimeout(S.L.hideT);
        ctx.scroller.removeEventListener("scroll", onScroll);
        cancelAll(S);
        S.root.remove();
      },
      /* the frame clicked when it is this study's and on the glass, else
         its first frame on the glass, else the one clicked, else its first */
      tileFor(k) {
        const v = view(S), last = S.last && S.last.k === k && S.last.fr.isConnected ? S.last.fr : null;
        if (last && onGlass(last, v)) return last;
        return firstOnGlass(S, k) || last || (S.byK[k] || [])[0] || null;
      },
      /* nothing is rebuilt: the measure is a few properties on the root */
      onResize() {
        const g = measure(S);
        if (g.W === S.g.W && g.h === S.g.h && g.ph === S.g.ph) return;
        S.g = g; applyGeom(S); fitName(S); hideLoupe(S, true);
      },
      enter: (o) => enter(S, o),
      leave: (keep) => leave(S, keep),
      /* an entry under the pointer in the index: the names of the studies
         it touches in paper on ink. Nothing dims */
      light(ks) {
        S.groups.forEach((g) => g.classList.toggle("lit", !!ks && ks.has(g.dataset.k)));
      },
    };
  };

  REG.sheet = { label: "Sheet", render };
})();
