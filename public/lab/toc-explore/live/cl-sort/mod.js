/* cl-sort · Keys (29 Oct 2026)

   The idea: the section heads are the index's sort keys. Click YEARS and
   Work re-orders itself in time, 2008 first; click WHAT I MAKE and Work
   regroups by discipline under small subheads; click CAPABILITIES, TOOLS,
   FIGURES or CREDITS and Work re-sorts by how many of them each study
   carries (the number appears at the end of its row) while that section's
   own run re-sorts so the most-shared come first; click WORK and it goes
   A to Z. Every move is a FLIP: each row and each word slides to its new
   place. Click the head again and everything slides back to today's order.

   Try it: click the small caps head YEARS (column 4), then CAPABILITIES
   (column 1), then TOOLS, then WORK, then the same head again. Rest on an
   entry afterwards: the web and the wires are the site's own and still work.

   What it adds and where: a dot on the active head's rule, a cursor on the
   seven heads that are keys, a small numeral at the foot of each Work row
   (on its kind line, at the right; and beside each credit) while a
   counting key is on, a discipline's name as a small-caps subhead inside
   the Work list while What I Make is the key. Nothing is removed, no
   anchor changes; crossref2.js keeps the same nodes, and the index's
   height is the same after every key as before it.

   Accent: none. Only ink, grey and the hairline.

   Next: shift-click to reverse a key; the Years' pips re-sorting by count;
   a key that holds across a reload; the six lead cards following the
   discipline order. */
(() => {
  const X = window.XREF, D = window.DENSITY; if (!X || !D) return;
  const IDX = document.getElementById("idx"); if (!IDX) return;
  const HTML = document.documentElement;
  const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  const EASE = "cubic-bezier(0.2, 0.7, 0.2, 1)";
  const E = X.ENTRIES;
  const byG = (g) => E.filter((o) => o.g && o.g.id === g && o.a);
  const LINES = byG("lines"), CAPS = byG("capabilities"), TOOLS = byG("tools"), FIGS = byG("figures"), CREDS = byG("credits");
  const COUNTING = { capabilities: CAPS, tools: TOOLS, figures: FIGS, credits: CREDS };
  const yearOf = (k) => { const s = D.studies.find((x) => x.k === k); return s ? +s.y : 0; };
  const lineOf = (k) => LINES.find((l) => l.rel.has(k)) || null;
  const countIn = (list, k) => { let n = 0; for (const o of list) if (o.rel.has(k)) n++; return n; };
  const oOf = (a) => E[+a.dataset.i];

  /* ── what the page holds ── */
  const secs = [...IDX.querySelectorAll("section.grp.ec")];
  const secOf = (g) => secs.find((s) => s.dataset.g === g && !s.classList.contains("c-feat"));
  const S = { work: secOf("work"), lines: secOf("lines"), years: secOf("years"), capabilities: secOf("capabilities"), tools: secOf("tools"), figures: secOf("figures"), credits: secOf("credits") };
  const list = S.work && S.work.querySelector(".elist"); if (!list) return;
  const rows = [...list.querySelectorAll(":scope > a.e.ew")];
  /* the key's value sits at the row's foot, on the kind line, so the
     name keeps its width and the wire still ends at the year */
  rows.forEach((a) => { if (!a.querySelector(":scope > .cl-k")) { const k = document.createElement("span"); k.className = "cl-k"; a.appendChild(k); } });
  /* a container to re-order: its direct children in today's order */
  const containers = [];
  const addC = (sec, sel, kind) => { if (!sec) return; sec.querySelectorAll(sel).forEach((box) => containers.push({ sec, box, kind, base: [...box.children].filter((n) => n.nodeType === 1) })); };
  ["capabilities", "tools", "figures", "credits"].forEach((g) => { addC(S[g], ".erun", "run"); addC(S[g], ".ecaps, .etools, .ecred", "rows"); });
  containers.forEach((c) => { if (c.kind !== "run") return; c.base.forEach((it) => { if (!it.querySelector(".sep")) { const s = document.createElement("span"); s.className = "sep"; s.textContent = "·"; it.appendChild(s); } }); });
  const markLast = (c) => { if (c.kind !== "run") return; const kids = [...c.box.children]; kids.forEach((it, i) => it.classList.toggle("cl-last", i === kids.length - 1)); };
  containers.forEach(markLast);
  const credRows = S.credits ? [...S.credits.querySelectorAll("a.e.ecrd")] : [];
  credRows.forEach((a) => { if (!a.querySelector(".cl-k")) { const k = document.createElement("span"); k.className = "cl-k"; k.textContent = oOf(a).rel.size; a.insertBefore(k, a.firstChild); } });

  /* ── the heads that are keys ── */
  const heads = {};
  Object.keys(S).forEach((g) => { const h = S[g] && S[g].querySelector(":scope > h2.eh"); if (!h) return; h.dataset.clKey = g; h.tabIndex = 0; h.setAttribute("role", "button"); heads[g] = h; });

  /* ── orders ── */
  const entryOf = (node) => { const a = node.matches && node.matches("a.e") ? node : node.querySelector && node.querySelector("a.e"); return a ? oOf(a) : null; };
  const stable = (arr, val) => arr.map((n, i) => ({ n, i, v: val(n, i) })).sort((p, q) => (p.v - q.v) || (p.i - q.i)).map((x) => x.n);
  /* Work's rows under a key */
  const workOrder = (key) => {
    const base = rows.slice();
    if (!key) return { order: base, subs: null, num: null };
    if (key === "years") return { order: stable(base, (a) => yearOf(oOf(a).k)), subs: null, num: null };
    if (key === "work") return { order: base.slice().sort((a, b) => oOf(a).label.localeCompare(oOf(b).label, "en", { sensitivity: "base" })), subs: null, num: null };
    if (key === "lines") {
      const order = stable(base, (a) => { const l = lineOf(oOf(a).k); return l ? LINES.indexOf(l) : LINES.length; });
      const subs = new Map(); let last = null;
      order.forEach((a) => { const l = lineOf(oOf(a).k); const name = l ? l.label : null; if (name !== last) { subs.set(a, { name, n: 0 }); last = name; } });
      /* how many rows each group holds */
      let cur = null; order.forEach((a) => { if (subs.has(a)) cur = subs.get(a); if (cur) cur.n++; });
      return { order, subs, num: null };
    }
    const L = COUNTING[key]; if (!L) return { order: base, subs: null, num: null };
    return { order: stable(base, (a) => -countIn(L, oOf(a).k)), subs: null, num: (a) => countIn(L, oOf(a).k) };
  };
  /* a section's own run and rows, by how many studies share each, most first */
  const ownOrder = (c, on) => (on ? stable(c.base, (n) => { const o = entryOf(n); return o ? -o.rel.size : 0; }) : c.base.slice());

  /* ── FLIP ── */
  let moving = 0;
  const flip = (nodes, mutate, after) => {
    const first = new Map(); nodes.forEach((n) => { if (n.isConnected) first.set(n, n.getBoundingClientRect()); });
    mutate();
    const done = () => { moving--; if (moving <= 0) { moving = 0; HTML.classList.remove("cl-moving"); } if (after) after(); };
    if (still()) { done(); return; }
    moving++; HTML.classList.add("cl-moving");
    let longest = 0, i = 0;
    nodes.forEach((n) => {
      const a = first.get(n); if (!a || !n.isConnected) { if (n.isConnected) { n.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 360, easing: "ease", delay: 160 }); } return; }
      const b = n.getBoundingClientRect(); const dx = a.left - b.left, dy = a.top - b.top;
      if (Math.abs(dx) < 0.5 && Math.abs(dy) < 0.5) return;
      const delay = Math.min(i++ * 4, 120), dur = 560;
      n.animate([{ transform: "translate(" + dx.toFixed(1) + "px," + dy.toFixed(1) + "px)" }, { transform: "none" }], { duration: dur, easing: EASE, delay, fill: "backwards" });
      longest = Math.max(longest, delay + dur);
    });
    setTimeout(done, longest + 20);
  };
  /* the cell grid is drawn by the site when a section's size moves; a
     re-order within one height nudges it so the rules fall between the
     rows again */
  const regrid = (sec) => { if (!sec) return; sec.style.paddingBottom = "1px"; requestAnimationFrame(() => { sec.style.paddingBottom = ""; }); };

  /* ── apply a key ── */
  let KEY = null;
  const apply = (key) => {
    const w = workOrder(key);
    const changed = []; /* containers whose order moves */
    containers.forEach((c) => { const want = ownOrder(c, c.sec === S[key]); const now = [...c.box.children]; if (want.some((n, i) => n !== now[i])) changed.push({ c, want }); });
    const inWork = [...list.children];
    const wantWork = []; if (w.subs) w.order.forEach((a) => { if (w.subs.has(a)) wantWork.push(w.subs.get(a)); wantWork.push(a); }); else wantWork.push(...w.order);
    const workMoves = inWork.length !== wantWork.length || w.order.some((a, i) => a !== inWork.filter((n) => n.matches("a.e"))[i]) || !!w.subs !== !!list.querySelector(".cl-sub");
    const touched = new Set(changed.map((x) => x.c.sec)); if (workMoves || w.subs || list.querySelector(".cl-sub")) touched.add(S.work);
    const nodes = [];
    if (touched.has(S.work)) nodes.push(...rows, ...[...list.querySelectorAll(".cl-sub")]);
    changed.forEach(({ c }) => nodes.push(...c.base));
    secs.forEach((s) => { if (!touched.has(s)) nodes.push(s); });
    const subEls = [];
    flip(nodes, () => {
      /* Work */
      list.querySelectorAll(".cl-sub").forEach((n) => n.remove());
      const frag = document.createDocumentFragment();
      w.order.forEach((a) => {
        if (w.subs && w.subs.has(a)) { const s = w.subs.get(a); const d = document.createElement("div"); d.className = "cl-sub"; d.textContent = s.name || ""; frag.appendChild(d); subEls.push(d); }
        frag.appendChild(a);
      });
      list.appendChild(frag);
      rows.forEach((a) => { const k = a.querySelector(":scope > .cl-k"); if (!k) return; const n = w.num ? w.num(a) : null; k.textContent = n == null ? "" : n; k.classList.toggle("cl-zero", n === 0); });
      HTML.classList.toggle("cl-count", !!w.num);
      HTML.classList.toggle("cl-credits", key === "credits");
      /* the key's own section */
      /* a run is rebuilt with its spaces, so the words keep their air */
      changed.forEach(({ c, want }) => { c.box.replaceChildren(); want.forEach((n) => { c.box.appendChild(n); if (c.kind === "run") c.box.appendChild(document.createTextNode(" ")); }); markLast(c); });
      Object.keys(heads).forEach((g) => heads[g].classList.toggle("cl-on", g === key));
      subEls.forEach((d) => nodes.push(d));
      touched.forEach(regrid);
    }, () => { if (X.rewire) X.rewire(); });
    KEY = key;
  };
  const toggle = (g) => apply(KEY === g ? null : g);

  IDX.addEventListener("click", (ev) => {
    const h = ev.target.closest("h2.eh[data-cl-key]"); if (!h || !IDX.contains(h)) return;
    if (ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.button) return;
    ev.preventDefault(); toggle(h.dataset.clKey);
  });
  IDX.addEventListener("keydown", (ev) => {
    const h = ev.target.closest && ev.target.closest("h2.eh[data-cl-key]"); if (!h) return;
    if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); toggle(h.dataset.clKey); }
  });
  window.CL_SORT = { apply, toggle, get key() { return KEY; } };
})();
