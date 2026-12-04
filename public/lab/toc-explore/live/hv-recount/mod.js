/* hv-recount (Hover lane, 29 Oct 2026)

   THE IDEA. Rest on anything and every count in the index re-tallies to
   its share of what you are on, on counter wheels: the section heads roll
   from their totals to share/total (rest on Creative Direction: Work 31
   becomes 16/31, Tools 41 becomes 23/41, Capabilities 63 becomes 48/63),
   each lit discipline, capability and tool rolls its own count to the
   overlap (Digital 16 becomes 12/16, Gemini 2 becomes 1/2),
   a tool's bar becomes a meter with the share in ink over a light total,
   and a year's pips light one per shared study instead of all at once.
   Move off and every number rolls back. The index counts itself for you.

   TRY IT. Rest on Creative Direction, then 2023, then a tool (Claude),
   then a figure. Watch the heads, the superscripts, the four meters and
   the pips. Click to lock and the tally holds.

   WHAT IT ADDS, WHERE. Into every h2.eh: a .hv-n counter after the site's
   .n (which crossref2.js keeps writing; it is hidden, not removed). Into
   every sup.cnt / .cnt on a line, a top capability and a top tool: the
   same counter, with the original digits kept in a hidden .hv-txt. Into
   every tool bar: an .hv-sh share segment. Onto every pip: .hv-hit when
   its study is shared. The shares come from the site's own .on classes
   and the entries' rel sets; the roll follows the site's top-down delay
   (--wd). Only transforms, widths of a few spans and opacity move; the
   layout and the anchors are untouched. No accent.

   NEXT. The counts in the runs (the 58 small capabilities, the 37 tools)
   could show their share as a tick after the word; the figures' numerals
   could roll on their own wheels; a small total at the mark could tally
   the whole web (159 of 233). */
(() => {
  const X = window.XREF, IDX = document.getElementById("idx");
  if (!X || !IDX) return;
  const STRIP = "0123456789".split("").map((d) => "<i>" + d + "</i>").join("") + "<i>&nbsp;</i>"; /* 10 = blank */

  /* ── the counter wheel ── */
  const cell = () => { const c = document.createElement("span"); c.className = "hv-d"; c.innerHTML = '<span class="hv-s">' + STRIP + "</span>"; return c; };
  const odo = (host, n) => { const el = document.createElement("span"); el.className = "hv-odo"; el.setAttribute("aria-hidden", "true"); host.appendChild(el); const o = { el, cells: [], v: null }; set(o, n, true); return o; };
  const set = (o, n, snap) => {
    if (o.v === n) return; o.v = n;
    const s = String(n);
    while (o.cells.length < s.length) {
      const c = cell(); o.el.insertBefore(c, o.el.firstChild); o.cells.unshift(c);
      if (!snap) { c.classList.add("blank"); c.firstChild.style.setProperty("--v", 10); void c.offsetWidth; }
    }
    const pad = o.cells.length - s.length;
    o.cells.forEach((c, i) => { const d = i < pad ? 10 : +s[i - pad]; c.classList.toggle("blank", i < pad); c.firstChild.style.setProperty("--v", d); });
  };
  const of = (host, total) => { const e = document.createElement("span"); e.className = "hv-of"; e.textContent = "/" + total; host.appendChild(e); return e; };

  /* ── the heads ── */
  const HEADS = [];
  X.GROUPS.forEach((g) => {
    if (!g.count || !g.count.parentNode) return;
    const wrap = document.createElement("span"); wrap.className = "hv-n";
    g.count.parentNode.insertBefore(wrap, g.count.nextSibling);
    HEADS.push({ g, wrap, odo: odo(wrap, g.items.length), of: of(wrap, g.items.length) });
  });

  /* ── the counts on entries: a line's, a top capability's, a top tool's ── */
  const CNT = [];
  X.ENTRIES.forEach((x) => {
    const a = x.a; if (!a) return;
    const c = a.querySelector(":scope > .nr > sup.cnt, :scope > sup.cnt, :scope > .er > .cnt"); if (!c) return;
    const total = x.rel.size; const txt = document.createElement("span"); txt.className = "hv-txt"; txt.textContent = c.textContent;
    c.textContent = ""; c.appendChild(txt);
    const it = { x, wrap: c, odo: odo(c, total), of: of(c, total), total, bar: null, barW: 100 };
    const bar = a.querySelector(".bar"); const bi = bar && bar.querySelector("i");
    if (bar && bi) { it.barW = parseFloat(bi.style.width) || 100; const sh = document.createElement("i"); sh.className = "hv-sh"; sh.style.width = it.barW + "%"; bar.appendChild(sh); it.bar = sh; }
    CNT.push(it);
  });

  /* ── the years' pips, one per study in the year's set, in its order ── */
  const YEARS = X.ENTRIES.filter((x) => x.a && x.g && x.g.id === "years").map((x) => ({ x, ks: [...x.rel], pips: [...x.a.querySelectorAll(".pips i")] }));

  /* the roll waits as the site's own marks do: by how far down the glass
     the thing sits, a quarter second from top to foot */
  const wd = (el) => { const top = Math.max(0, IDX.getBoundingClientRect().top), H = innerHeight || 800; return Math.round(Math.max(0, Math.min(1, (el.getBoundingClientRect().top - top) / H)) * 260) + "ms"; };

  const apply = (o) => {
    HEADS.forEach((h) => {
      if (!o) { h.wrap.style.setProperty("--wd", "0ms"); set(h.odo, h.g.items.length); h.wrap.classList.remove("x"); return; }
      h.wrap.style.setProperty("--wd", wd(h.wrap));
      set(h.odo, h.g.items.filter((x) => x.a && x.a.classList.contains("on")).length); h.wrap.classList.add("x");
    });
    CNT.forEach((c) => {
      const lit = !!o && c.x !== o && c.x.a.classList.contains("on");
      if (!lit) { set(c.odo, c.total); c.wrap.classList.remove("x"); if (c.bar) c.bar.style.width = c.barW + "%"; return; }
      let n = 0; c.x.rel.forEach((k) => { if (o.rel.has(k)) n++; });
      set(c.odo, n); c.wrap.classList.add("x"); if (c.bar) c.bar.style.width = (c.barW * n / c.total).toFixed(2) + "%";
    });
    YEARS.forEach((y) => y.pips.forEach((p, j) => p.classList.toggle("hv-hit", !!o && o.rel.has(y.ks[j]))));
  };

  /* follow the site's own hover: body.x says something is rested on, .me
     says what; a change in either is read once per frame */
  let last = null, raf = 0;
  const state = () => { if (!document.body.classList.contains("x")) return null; const a = IDX.querySelector(".e.me"); return a ? X.ENTRIES[+a.dataset.i] || null : null; };
  const tick = () => { raf = 0; const o = state(); const key = o ? o.key : null; if (key === last) return; last = key; apply(o); };
  const mo = new MutationObserver(() => { if (!raf) raf = requestAnimationFrame(tick); });
  mo.observe(IDX, { attributes: true, attributeFilter: ["class"], subtree: true });
  mo.observe(document.body, { attributes: true, attributeFilter: ["class"] });
  tick();
})();
