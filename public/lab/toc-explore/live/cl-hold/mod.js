/* cl-hold · Hold (29 Oct 2026)

   The idea: press and hold on any entry and the index folds to what that
   entry touches. Everything unrelated fades and leaves the flow; the
   related entries slide together, column by column, under their own
   heads, so the cross-reference becomes a short index of its own, the
   entry's spec sheet, in the same four columns. P. and N. (the keys, or
   the marks beside the mark) step through what gathered, one entry at a
   time, each lighting its own web, its wires and its preview on the right,
   so the index reads itself to you. Escape, or ×, unfolds it: everything
   slides back to where it was.

   Try it: press and hold (half a second) on Creative Direction, then
   press N a few times, then Escape. Hold on 2023 in Years. Hold on A.R.C.
   While folded, rest on any gathered entry: the site's own hover still
   lights and wires what that one touches, within the gathered.

   What it adds and where: a hairline that draws under the name while you
   hold; a readout beside the mark while folded (the held entry's name,
   where you are in the gathered count, P. N. ×), the mark's row holding
   the top of the index; each head's count as what is left of it over what
   it holds. Nothing is removed: folded entries are display:none for the
   duration and come back; every anchor keeps its href, classes and words.

   Accent: none.

   Next: a hold on a second entry while folded narrowing to what both
   touch; the gathered studies' pictures at the lead cards' size; the
   readout's P. and N. stepping the preview's pictures too. */
(() => {
  const X = window.XREF; if (!X) return;
  const IDX = document.getElementById("idx"); if (!IDX) return;
  const HTML = document.documentElement, BODY = document.body;
  const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  const EASE = "cubic-bezier(0.2, 0.7, 0.2, 1)";
  const E = X.ENTRIES.filter((o) => o.a);
  const oOf = (a) => X.ENTRIES[+a.dataset.i];
  const meets = (a, b) => { for (const k of a) if (b.has(k)) return true; return false; };
  const HOLD = 480;

  /* ── the page ── */
  const secs = [...IDX.querySelectorAll("section.grp.ec")];
  const heads = secs.map((s) => s.querySelector(":scope > h2.eh")).filter(Boolean);
  heads.forEach((h) => { if (!h.querySelector(".cl-n")) { const n = document.createElement("span"); n.className = "cl-n"; h.appendChild(n); } });
  const runs = [...IDX.querySelectorAll(".erun")];
  runs.forEach((r) => [...r.children].forEach((it) => { if (it.classList.contains("it") && !it.querySelector(".sep")) { const s = document.createElement("span"); s.className = "sep"; s.textContent = "·"; it.appendChild(s); } }));
  const markLast = () => runs.forEach((r) => { const vis = [...r.querySelectorAll(":scope > .it")].filter((it) => !it.querySelector(":scope > a.e.cl-fold")); r.querySelectorAll(":scope > .it.cl-last").forEach((it) => it.classList.remove("cl-last")); if (vis.length) vis[vis.length - 1].classList.add("cl-last"); });
  markLast();
  const nodeOf = (o) => o.a.closest(".it") || o.a;
  /* the readout, in the mark's row */
  const top = IDX.querySelector(".ixtop") || IDX;
  const bar = document.createElement("div"); bar.className = "cl-bar";
  bar.innerHTML = '<span class="cl-name"></span><span class="cl-at"><b></b>/<i></i></span><span class="cl-pn"><button type="button" class="cl-p">P.</button> <button type="button" class="cl-nx">N.</button></span><button type="button" class="cl-x">×</button>';
  top.appendChild(bar);
  const NAME = bar.querySelector(".cl-name"), AT = bar.querySelector(".cl-at b"), OF = bar.querySelector(".cl-at i");

  /* ── state ── */
  let H = null; /* { me, keep: Set, list: [entries in page order], at } */
  let moving = 0;
  const related = (me) => { const lineMe = me.g.id === "lines"; const s = new Set([me]); E.forEach((x) => { if (x !== me && meets(x.rel, me.rel) && !(lineMe && x.g.id === "lines")) s.add(x); }); return s; };
  const inOrder = (set) => [...IDX.querySelectorAll("a.e")].map(oOf).filter((o) => o && set.has(o));

  const flip = (nodes, mutate, after) => {
    const first = new Map(); nodes.forEach((n) => { const r = n.getBoundingClientRect(); if (r.width || r.height) first.set(n, r); });
    mutate();
    const done = () => { moving--; if (moving <= 0) { moving = 0; HTML.classList.remove("cl-moving"); } if (after) after(); };
    if (still()) { done(); return; }
    moving++; HTML.classList.add("cl-moving");
    let longest = 0, i = 0;
    nodes.forEach((n) => {
      const b = n.getBoundingClientRect(); if (!(b.width || b.height)) return;
      const a = first.get(n);
      if (!a) { n.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300, easing: "ease", delay: 260 }); return; }
      const dx = a.left - b.left, dy = a.top - b.top;
      if (Math.abs(dx) < 0.5 && Math.abs(dy) < 0.5) return;
      const delay = Math.min(i++ * 3, 100), dur = 560;
      n.animate([{ transform: "translate(" + dx.toFixed(1) + "px," + dy.toFixed(1) + "px)" }, { transform: "none" }], { duration: dur, easing: EASE, delay, fill: "backwards" });
      longest = Math.max(longest, delay + dur);
    });
    setTimeout(done, longest + 20);
  };

  /* fold to a set (null: unfold) */
  let t1 = 0;
  const apply = (me) => {
    clearTimeout(t1);
    const keep = me ? related(me) : null;
    const wasKeep = H ? H.keep : null;
    /* phase one: what goes fades; phase two: it leaves and the rest slides */
    E.forEach((o) => o.a.classList.toggle("cl-fold", !!keep && !keep.has(o)));
    const fade = still() ? 0 : 180;
    t1 = setTimeout(() => {
      const nodes = [];
      E.forEach((o) => { if ((keep && keep.has(o)) || (wasKeep && wasKeep.has(o)) || (!keep && !wasKeep)) nodes.push(nodeOf(o)); });
      heads.forEach((h) => nodes.push(h));
      flip(nodes, () => {
        HTML.classList.toggle("cl-folded", !!keep);
        secs.forEach((s) => { const left = keep ? [...s.querySelectorAll("a.e")].some((a) => keep.has(oOf(a))) : true; s.classList.toggle("cl-empty", !left); });
        markLast();
        heads.forEach((h) => { const g = h.closest("section").dataset.g; const n = h.querySelector(".cl-n"); const gr = X.GROUPS.find((x) => x.id === g); if (!gr || !n) return; const k = keep ? gr.items.filter((o) => keep.has(o)).length : gr.items.length; n.innerHTML = '<span class="k">' + k + "</span>/" + gr.items.length; });
        /* the cell grid is drawn again by the site as sections resize; a
           section whose height did not move is nudged */
        secs.forEach((s) => { if (!s.classList.contains("cl-empty")) { s.style.paddingBottom = "1px"; requestAnimationFrame(() => { s.style.paddingBottom = ""; }); } });
      }, () => { if (X.rewire) X.rewire(); });
      if (keep) {
        const list = inOrder(keep);
        H = { me, keep, list, at: Math.max(0, list.indexOf(me)) };
        NAME.textContent = me.label; OF.textContent = list.length; AT.textContent = H.at + 1;
      } else H = null;
    }, fade);
  };
  const step = (d) => {
    if (!H || !H.list.length || BODY.classList.contains("staged")) return;
    H.at = (H.at + d + H.list.length) % H.list.length;
    const o = H.list[H.at]; AT.textContent = H.at + 1;
    const r = o.a.getBoundingClientRect(), box = IDX.getBoundingClientRect();
    if (r.top < box.top + 60 || r.bottom > box.bottom - 20) o.a.scrollIntoView({ block: "center", behavior: still() ? "auto" : "smooth" });
    X.show(o, 0);
  };
  const unfold = () => { if (H) apply(null); };

  /* ── press and hold ── */
  let press = null; /* { a, t, x, y, timer } */
  let swallow = false;
  const cancel = () => { if (!press) return; clearTimeout(press.timer); press.a.classList.remove("cl-pressing"); if (press.t) { press.t.style.transition = ""; press.t.style.setProperty("--cl-w", "0%"); } press = null; };
  IDX.addEventListener("pointerdown", (ev) => {
    if (ev.button !== 0 || ev.pointerType === "touch") return;
    const a = ev.target.closest("a.e"); if (!a || !IDX.contains(a)) return;
    cancel(); swallow = false;
    const t = a.querySelector(".t");
    press = { a, t, x: ev.clientX, y: ev.clientY, timer: 0 };
    a.classList.add("cl-pressing");
    if (t) { t.style.transition = "none"; t.style.setProperty("--cl-w", "0%"); void t.offsetWidth; t.style.transition = still() ? "none" : "background-size " + HOLD + "ms linear"; t.style.setProperty("--cl-w", "100%"); }
    press.timer = setTimeout(() => {
      const o = oOf(a); cancel();
      if (!o) return;
      /* the link took focus on the press; the keys that follow should not ring it */
      if (document.activeElement === a) a.blur();
      swallow = true;
      apply(H && H.me === o ? null : o);
    }, HOLD);
  });
  IDX.addEventListener("pointermove", (ev) => { if (press && Math.hypot(ev.clientX - press.x, ev.clientY - press.y) > 6) cancel(); });
  ["pointerup", "pointercancel"].forEach((k) => document.addEventListener(k, cancel, true));
  IDX.addEventListener("dragstart", () => { if (press) cancel(); });
  /* the click that ends a hold is not a click */
  document.addEventListener("click", (ev) => { if (swallow) { swallow = false; ev.preventDefault(); ev.stopPropagation(); } }, true);

  bar.addEventListener("click", (ev) => {
    const b = ev.target.closest("button"); if (!b) return;
    ev.preventDefault();
    if (b.classList.contains("cl-p")) step(-1); else if (b.classList.contains("cl-nx")) step(1); else unfold();
  });
  document.addEventListener("keydown", (ev) => {
    if (!H || ev.metaKey || ev.ctrlKey || ev.altKey) return;
    if (ev.key === "n" || ev.key === "N") { ev.preventDefault(); step(1); }
    else if (ev.key === "p" || ev.key === "P") { ev.preventDefault(); step(-1); }
    else if (ev.key === "Escape" && !BODY.classList.contains("staged")) { unfold(); }
  });
  window.CL_HOLD = { apply, step, unfold, get state() { return H; } };
})();
