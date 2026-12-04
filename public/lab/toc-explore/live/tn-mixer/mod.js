/* TN-MIXER (31 Oct 2026, the Mixer lane): the fine-tuning as a panel.
   See mod.css for the idea, the knobs, the mapping and the presets.

   What this does: builds #mx (a fixed panel over the cover, bottom right,
   never over #idx), two pages (Type: eleven sliders; Space: twenty-five,
   the sections' air and each kind of row's padding and inner gap, added
   31 Oct evening on his ask) and five presets. Every change sets
   --mx-* on <html> (mod.css maps the live selectors to them), stores the
   state in localStorage["tn-mixer"] and in ?tune= in the address as JSON,
   then calls XREF.fit() and XREF.rewire(), throttled. Copy CSS emits the
   knobs that differ from live as a plain stylesheet, copies it and shows
   it in a textarea. Copy link copies the address. H hides and shows the
   panel (not while typing in the textarea). Arrow keys on a slider stay
   in the panel, so crossref2's own key steps are never fired from here.
   Double-click a knob's name to put that one knob back to live. */
(() => {
  const H = document.documentElement; if (H.dataset.mod !== "tn-mixer" || document.getElementById("mx")) return;
  const X = window.XREF || {}; const IDX = document.getElementById("idx"); if (!IDX) return;
  const KEY = "tn-mixer", UI = "tn-mixer-ui";

  /* ── the knobs: id, name, property, range, the live value (a number, or
     a reader for the two crossref2.js fits), its unit, and how to emit it
     as plain CSS ── */
  const px = (v) => v + "px";
  /* the two values crossref2.js fits (fitE's --fl on html, fitFeat's inline
     size on the titles) are read while the page is still live, at load and
     on a resize with nothing set: once a tune is on, the fits run against
     the tune's weight and width and would not read as live any more */
  const measureWords = () => parseFloat(getComputedStyle(H).getPropertyValue("--fl")) || 26;
  const measureLead = () => { const t = IDX.querySelector(".e.ef .t"); return (t && parseFloat(t.style.fontSize)) || 22; };
  const LIVE = { words: measureWords(), lead: measureLead() };
  const liveWords = () => LIVE.words, liveLead = () => LIVE.lead;
  const KNOBS = [
    { id: "words", name: "Words", prop: "--mx-words", min: 20, max: 56, step: 0.5, live: liveWords, unit: px, gate: "mxWords", group: 0,
      css: (v) => `/* the six words: fitE in crossref2.js fits --fl to the first column, capped at 26px; this fixes it */\nhtml[data-ix="e"] #idx .e.el :is(.t, .nr) { font-size: ${v}px; }\nhtml[data-count="name"][data-ix="e"] #idx .e.el .nr .cnt { top: ${r2((v - 9) * -0.7)}px; }` },
    { id: "lead", name: "Lead titles", prop: "--mx-lead", min: 14, max: 30, step: 0.5, live: liveLead, unit: px, gate: "mxLead", group: 0,
      css: (v) => `/* the lead titles: fitFeat sets each card's size inline (cap 26px), so !important, or raise its cap */\nhtml[data-ix="e"] #idx .e.ef .t { font-size: ${v}px !important; }\n/* the reels' titles (Tools, Capabilities, Worked With) set like the lead titles */\nhtml[data-ix="e"] #idx .e.ereel .t { font-size: ${v}px; letter-spacing: -0.04em; line-height: 0.98; text-wrap: balance; }` },
    { id: "years", name: "Years", prop: "--mx-years", min: 14, max: 28, step: 0.5, live: 21, unit: px, group: 0,
      css: (v) => `html[data-ix="e"] #idx .e.ey .t { font-size: ${v}px; }` },
    { id: "figs", name: "Figures", prop: "--mx-figs", min: 20, max: 44, step: 0.5, live: 34, unit: px, group: 0,
      css: (v) => `html[data-ix="e"] #idx .e.efig .fn { font-size: ${v}px; }` },
    { id: "caps", name: "Lead caps", prop: "--mx-caps", min: 11, max: 18, step: 0.5, live: 15, unit: px, group: 0,
      css: (v) => `html[data-ix="e"] #idx .e.ecap:not(.ecrd) { font-size: ${v}px; }` },
    { id: "list", name: "Lists", prop: "--mx-list", min: 10, max: 13, step: 0.25, live: 11, unit: px, group: 0,
      css: (v) => `/* the index's base size (--fs, set inline by fitE): the work rows, the runs, the tools, the credits */\nhtml[data-ix="e"] #idx { font-size: ${v}px; }` },
    { id: "dk", name: "Sentences", prop: "--mx-dk", min: 10, max: 14, step: 0.25, live: 12, unit: px, group: 0,
      css: (v) => `html[data-ix="e"] #idx .e .dk { font-size: ${v}px; }` },
    { id: "labels", name: "Labels", prop: "--mx-labels", min: 8, max: 12, step: 0.25, live: 11, unit: px, group: 0,
      css: (v) => `html[data-ix="e"] #idx :is(.grp h2.eh, .e .kk.caps, .e .cr.caps) { font-size: ${v}px; }` },
    { id: "weight", name: "Big weight", prop: "--mx-weight", min: 500, max: 800, step: 100, live: 600, unit: String, group: 1,
      css: (v) => `html[data-ix="e"] #idx :is(.e.el .t, .e.ef .t, .e.ereel .t, .e.ey .t, .e.efig .fn) { font-weight: ${v}; }` },
    { id: "lh", name: "Leading", prop: "--mx-lh", min: 1.25, max: 1.7, step: 0.01, live: 1.45, unit: String, dp: 2, group: 1,
      css: (v) => `html[data-ix="e"] #idx .e .dk { line-height: ${v}; }` },
    { id: "ratio", name: "Picture", prop: "--mx-ratio", min: 1.2, max: 1.6, step: 0.01, live: null, rest: 1.4, unit: String, dp: 2, group: 2,
      css: (v) => `/* the lead pictures: live, each keeps its own ratio (--r on the card) */\nhtml[data-ix="e"] #idx .e.ef .th.fth { aspect-ratio: ${v}; }` },

    /* ── the Space page: the sections' air, then each kind of row (the air
       under it, the gap inside it); where a row's padding moves, the hover
       box's foot (--bb) goes with it so the lit box keeps live's paper ── */
    { id: "top", name: "Mark to index", prop: "--mx-top", min: 0, max: 60, step: 1, live: 26, unit: px, page: 1, group: 3,
      css: (v) => `html[data-ix="e"] .ixtop { margin-bottom: ${v}px; }` },
    { id: "eg", name: "Column gap", prop: "--mx-eg", min: 0, max: 48, step: 1, live: 20, unit: px, page: 1, group: 3,
      css: (v) => `/* the gutter is the site's own variable: the columns, their rules, the box highlight and the cell grid all read it */\nhtml[data-ix="e"] #idx { --eg: ${v}px; }` },
    { id: "gap", name: "Section gap", prop: "--mx-gap", min: 16, max: 96, step: 1, live: 50, unit: px, page: 1, group: 3,
      css: (v) => `html[data-ix="e"] #idx .ecol { gap: ${v}px; }` },
    { id: "cc", name: "Card to card", prop: "--mx-cc", min: -24, max: 32, step: 1, live: -8, unit: px, page: 1, group: 3,
      css: (v) => `/* the second lead card under a card */\nhtml[data-ix="e"] .ecol > .c-feat + .c-feat { margin-top: ${v}px; }` },
    { id: "hb", name: "Label below", prop: "--mx-hb", min: 0, max: 32, step: 1, live: 14, unit: px, page: 1, group: 3,
      css: (v) => `html[data-ix="e"] #idx .grp h2.eh { margin-bottom: ${v}px; }` },
    { id: "run", name: "Lead to run", prop: "--mx-run", min: 0, max: 40, step: 1, live: 16, unit: px, page: 1, group: 3,
      css: (v) => `/* the lead capabilities and tools to their runs */\nhtml[data-ix="e"] #idx :is(.ecaps, .etools) { margin-bottom: ${v}px; }` },
    { id: "figrun", name: "Figs to run", prop: "--mx-figrun", min: 0, max: 48, step: 1, live: 24, unit: px, page: 1, group: 3,
      css: (v) => `html[data-ix="e"] #idx .ebig { margin-bottom: ${v}px; }` },

    { id: "el", name: "Line below", prop: "--mx-el", min: 0, max: 40, step: 1, live: 19, unit: px, page: 1, group: 4,
      css: (v) => `/* the six words' rows; the hover box's foot keeps 5px of paper under the sentence */\nhtml[data-ix="e"] #idx .e.el { padding-bottom: ${v}px; --bb: ${v - 5}px; }` },
    { id: "elg", name: "Line gap", prop: "--mx-elg", min: 0, max: 24, step: 1, live: 10, unit: px, page: 1, group: 4,
      css: (v) => `html[data-ix="e"] #idx .e.el .dk { margin-top: ${v}px; }` },
    { id: "pic", name: "Picture below", prop: "--mx-pic", min: 0, max: 24, step: 1, live: 11, unit: px, page: 1, group: 4,
      css: (v) => `html[data-ix="e"] #idx .e.ef .th.fth { margin-bottom: ${v}px; }` },
    { id: "efg", name: "Card gap", prop: "--mx-efg", min: 0, max: 20, step: 1, live: 8, unit: px, page: 1, group: 4,
      css: (v) => `html[data-ix="e"] #idx :is(.e.ef .nr + .dk, .e.ereel .dk) { margin-top: ${v}px; }` },
    { id: "efk", name: "Card kind", prop: "--mx-efk", min: 0, max: 20, step: 1, live: 7, unit: px, page: 1, group: 4,
      css: (v) => `html[data-ix="e"] #idx .e.ef .cr { margin-top: ${v}px; }` },
    { id: "ew", name: "Work below", prop: "--mx-ew", min: 0, max: 20, step: 1, live: 7, unit: px, page: 1, group: 4,
      css: (v) => `html[data-ix="e"] #idx .e.ew { padding-bottom: ${v}px; --bb: ${v - 2}px; }` },
    { id: "ey", name: "Year below", prop: "--mx-ey", min: 0, max: 16, step: 1, live: 2, unit: px, page: 1, group: 4,
      css: (v) => `html[data-ix="e"] #idx .e.ey { padding-bottom: ${v}px; --bb: ${v + 1}px; }` },
    { id: "ea", name: "About below", prop: "--mx-ea", min: 0, max: 32, step: 1, live: 13, unit: px, page: 1, group: 4,
      css: (v) => `html[data-ix="e"] #idx .e.ea:not(.ereel) { padding-bottom: ${v}px; --bb: ${v - 3}px; }` },
    { id: "eag", name: "About gap", prop: "--mx-eag", min: 0, max: 16, step: 1, live: 3, unit: px, page: 1, group: 4,
      css: (v) => `html[data-ix="e"] #idx .e.ea:not(.ereel) .dk { margin-top: ${v}px; }` },
    { id: "fig", name: "Figure between", prop: "--mx-fig", min: 8, max: 48, step: 1, live: 24, unit: px, page: 1, group: 4,
      css: (v) => `html[data-ix="e"] #idx .e.efig + .e.efig { margin-top: ${v}px; }` },
    { id: "figg", name: "Figure gap", prop: "--mx-figg", min: 0, max: 20, step: 1, live: 7, unit: px, page: 1, group: 4,
      css: (v) => `html[data-ix="e"] #idx .e.efig .dk { margin-top: ${v}px; }` },
    { id: "cap", name: "Cap below", prop: "--mx-cap", min: 0, max: 20, step: 1, live: 5, unit: px, page: 1, group: 4,
      css: (v) => `html[data-ix="e"] #idx .e.ecap:not(.ecrd) { padding-bottom: ${v}px; --bb: ${v - 1}px; }` },
    { id: "tool", name: "Tool below", prop: "--mx-tool", min: 0, max: 24, step: 1, live: 10, unit: px, page: 1, group: 4,
      css: (v) => `html[data-ix="e"] #idx .e.etool { padding-bottom: ${v}px; --bb: ${v - 3}px; }` },
    { id: "bar", name: "Tool bar", prop: "--mx-bar", min: 0, max: 12, step: 1, live: 4, unit: px, page: 1, group: 4,
      css: (v) => `html[data-ix="e"] #idx .e.etool .bar { margin-top: ${v}px; }` },
    { id: "crd", name: "Credit rows", prop: "--mx-crd", min: 0, max: 16, step: 0.5, live: 6, unit: px, page: 1, group: 4,
      css: (v) => `/* live: 0.55em 0 0.6em of the 11px lists */\nhtml[data-ix="e"] #idx .e.ecap.ecrd { padding: ${v}px 0 ${r2(v + 0.55)}px; }` },
    { id: "rl", name: "Run leading", prop: "--mx-rl", min: 1.1, max: 2.2, step: 0.01, live: 1.5, unit: String, dp: 2, page: 1, group: 4,
      css: (v) => `/* the capability, tool and figure runs; the cell grid follows */\nhtml[data-ix="e"] #idx .erun { line-height: ${v}; }` },
    { id: "reel", name: "Reel around", prop: "--mx-reel", min: 0, max: 40, step: 1, live: 16, unit: px, page: 1, group: 4,
      css: (v) => `html[data-ix="e"] #idx .grp.ec .e.ereel { margin-top: ${v}px; margin-bottom: ${v + 2}px; }\nhtml[data-ix="e"] #idx .grp.ec h2.eh + .e.ereel { margin-top: 2px; }` },
    { id: "reelg", name: "Reel gap", prop: "--mx-reelg", min: 0, max: 24, step: 1, live: 10, unit: px, page: 1, group: 4,
      css: (v) => `html[data-ix="e"] #idx .e.ereel .rl { margin-bottom: ${v}px; }` },
  ];
  const BY = {}; KNOBS.forEach((k) => { BY[k.id] = k; });
  const PRESETS = {
    live: {},
    loud: { words: 30, lead: 22, years: 24, figs: 42, caps: 14, list: 10.5, dk: 11, labels: 10, weight: 700, lh: 1.4, eg: 20, gap: 56 },
    quiet: { words: 20, lead: 16, years: 15, figs: 20, caps: 12, list: 11.5, dk: 11.5, labels: 11, weight: 700, lh: 1.45, eg: 20, gap: 44 },
    air: { words: 26, lead: 22, years: 21, figs: 34, caps: 15, list: 11, dk: 11.5, labels: 11, weight: 600, lh: 1.55, eg: 32, gap: 72 },
    tight: { words: 24, lead: 20, years: 19, figs: 30, caps: 14, list: 10.5, dk: 11, labels: 10, weight: 600, lh: 1.32, eg: 14, gap: 32, ratio: 1.5 },
    /* his own tune, pasted back 31 Oct evening (also saved as the module tn-jeremy) */
    yours: { words: 20, lead: 20, years: 20, figs: 20, caps: 13, list: 11, dk: 11, labels: 8, weight: 500, lh: 1.5, eg: 48, gap: 60, top: 13, cc: -15, hb: 7, run: 40, figrun: 40, el: 20, elg: 5, pic: 11, efg: 4, efk: 13, ew: 20, ey: 13, ea: 32, eag: 2, fig: 32, figg: 2, cap: 17, tool: 19, bar: 8, crd: 7, rl: 2.09, reel: 24, reelg: 13 },
  };
  const r2 = (v) => Math.round(v * 100) / 100;
  const liveOf = (k) => (typeof k.live === "function" ? k.live() : k.live);
  const fmt = (k, v) => (k.dp ? (+v).toFixed(k.dp) : String(r2(v)));

  /* ── state: the knobs set, as numbers; a link's ?tune= wins over the
     stored state and is then stored ── */
  const clean = (o) => {
    const s = {}; if (!o || typeof o !== "object") return s;
    KNOBS.forEach((k) => { let v = o[k.id]; if (v == null || v === "") return; v = +v; if (!isFinite(v)) return; s[k.id] = r2(Math.min(k.max, Math.max(k.min, v))); });
    return s;
  };
  const parse = (s) => { if (!s) return null; try { return clean(JSON.parse(s)); } catch (e) { return null; } };
  const fromUrl = parse(new URLSearchParams(location.search).get("tune"));
  let state = fromUrl || parse(localStorage.getItem(KEY)) || {};
  const same = (a, b) => KNOBS.every((k) => (a[k.id] == null) === (b[k.id] == null) && (a[k.id] == null || Math.abs(a[k.id] - b[k.id]) < 1e-6));
  const presetOf = () => Object.keys(PRESETS).find((p) => same(PRESETS[p], state)) || null;

  /* the address: ?tune={"words":30,...}, lightly escaped so it reads as
     JSON in the bar; URLSearchParams decodes it on the way back in */
  const esc = (s) => s.replace(/%/g, "%25").replace(/"/g, "%22").replace(/#/g, "%23").replace(/&/g, "%26").replace(/\+/g, "%2B").replace(/ /g, "%20");
  const href = () => {
    const q = location.search.replace(/^\?/, "").split("&").filter((p) => p && !/^tune=/.test(p));
    if (Object.keys(state).length) q.push("tune=" + esc(JSON.stringify(state)));
    return location.origin + location.pathname + (q.length ? "?" + q.join("&") : "") + location.hash;
  };
  const save = () => {
    try { if (Object.keys(state).length) localStorage.setItem(KEY, JSON.stringify(state)); else localStorage.removeItem(KEY); } catch (e) { /* private mode */ }
    try { const u = href(); if (u !== location.href) history.replaceState(history.state, "", u); } catch (e) { /* file: */ }
  };

  /* ── the page: the properties on html, the gates, then the site's own
     fit (fitE, packE, the cell grid) and the wires, one every 120ms ── */
  let fitT = 0, fitAt = 0;
  const refit = () => {
    fitAt = performance.now(); fitT = 0;
    try { if (X.fit) X.fit(); } catch (e) { /* the site's own */ }
    try { if (X.rewire) X.rewire(); } catch (e) { /* the site's own */ }
    draw();
  };
  const soon = () => { clearTimeout(fitT); fitT = setTimeout(refit, Math.max(0, 120 - (performance.now() - fitAt))); };
  const apply = (fit) => {
    const any = Object.keys(state).length > 0;
    KNOBS.forEach((k) => { const v = state[k.id]; if (v == null) H.style.removeProperty(k.prop); else H.style.setProperty(k.prop, k.unit(v)); if (k.gate) { if (v == null) delete H.dataset[k.gate]; else H.dataset[k.gate] = "1"; } });
    if (any) H.dataset.mx = "1"; else delete H.dataset.mx;
    draw(); save(); if (fit !== false) soon();
  };

  /* ── the panel ── */
  const el = (tag, cls, parent, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; if (parent) parent.appendChild(e); return e; };
  const P = el("aside", "mx"); P.id = "mx"; P.setAttribute("aria-label", "Mixer");
  const head = el("div", "mx-h", P); el("b", null, head, "Mixer");
  const hideB = el("button", "mx-hide", head, "H hides"); hideB.type = "button"; hideB.title = "Hide the panel (H shows it again)";
  const pres = el("div", "mx-p", P); const PB = {};
  [["live", "Live"], ["loud", "Loud"], ["quiet", "Quiet"], ["air", "Air"], ["tight", "Tight"], ["yours", "Yours"]].forEach(([id, name]) => { const b = el("button", null, pres, name); b.type = "button"; b.dataset.p = id; PB[id] = b; });
  /* the pages: Type and Space, the open one remembered with the panel's state */
  const tabs = el("div", "mx-tabs", P); const TB = {};
  [["type", "Type"], ["space", "Space"]].forEach(([id, name]) => { const b = el("button", null, tabs, name); b.type = "button"; b.dataset.pg = id; TB[id] = b; });
  el("span", "mx-k", tabs, "2× name resets");
  const pages = [el("div", "mx-pg", P), el("div", "mx-pg", P)];
  const groups = [el("div", "mx-g", pages[0]), el("div", "mx-g", pages[0]), el("div", "mx-g", pages[0]), el("div", "mx-g", pages[1]), el("div", "mx-g", pages[1])];
  el("div", "mx-gn", groups[3], "Sections"); el("div", "mx-gn", groups[4], "Rows");
  /* the page to open: the one he had open, else the one a link's knobs are on */
  let page = null; try { page = localStorage.getItem(UI + "-page"); } catch (e) { /* private mode */ }
  if (page !== "type" && page !== "space") { const on = Object.keys(state).map((id) => BY[id]).filter(Boolean); page = on.length && on.every((k) => k.page === 1) ? "space" : "type"; }
  const showPage = (id) => { page = id; pages[0].hidden = id !== "type"; pages[1].hidden = id !== "space"; Object.keys(TB).forEach((t) => TB[t].classList.toggle("on", t === id)); try { localStorage.setItem(UI + "-page", id); } catch (e) { /* private mode */ } };
  tabs.addEventListener("click", (ev) => { const b = ev.target.closest("button[data-pg]"); if (b) showPage(b.dataset.pg); });
  const ROW = {};
  KNOBS.forEach((k) => {
    const r = el("label", "mx-r", groups[k.group]); const nm = el("span", "mx-l", r, k.name); nm.title = "Double-click to put this knob back to live";
    nm.addEventListener("dblclick", (ev) => { ev.preventDefault(); delete state[k.id]; apply(); clearTimeout(fitT); refit(); });
    const s = el("span", "mx-s", r); const tick = el("i", null, s);
    const inp = el("input", null, s); inp.type = "range"; inp.min = k.min; inp.max = k.max; inp.step = k.step; inp.setAttribute("aria-label", k.name);
    const v = el("output", "mx-v", r);
    ROW[k.id] = { r, inp, v, tick };
    inp.addEventListener("input", () => { state[k.id] = r2(+inp.value); apply(); });
    inp.addEventListener("change", () => { state[k.id] = r2(+inp.value); apply(); clearTimeout(fitT); refit(); });
  });
  const foot = el("div", "mx-f", P);
  const cssB = el("button", "mx-css", foot, "Copy CSS"); cssB.type = "button";
  const linkB = el("button", "mx-link", foot, "Copy link"); linkB.type = "button";
  const note = el("span", "mx-n", foot, "");
  const TA = el("textarea", "mx-t", P); TA.readOnly = true; TA.hidden = true; TA.spellcheck = false; TA.setAttribute("aria-label", "The tune as CSS");
  document.body.appendChild(P);

  const draw = () => {
    const p = presetOf();
    Object.keys(PB).forEach((id) => PB[id].classList.toggle("on", id === p));
    KNOBS.forEach((k) => {
      const row = ROW[k.id], set = state[k.id] != null, lv = liveOf(k), at = lv == null ? k.rest : lv;
      const v = set ? state[k.id] : at;
      if (document.activeElement !== row.inp || !set) row.inp.value = v;
      row.v.value = set ? fmt(k, state[k.id]) : lv == null ? "own" : fmt(k, lv);
      row.r.classList.toggle("set", set && (lv == null || Math.abs(state[k.id] - lv) > 1e-6));
      row.tick.style.setProperty("--at", ((at - k.min) / (k.max - k.min)).toFixed(4));
    });
    note.textContent = Object.keys(state).length ? Object.keys(state).filter((id) => { const lv = liveOf(BY[id]); return lv == null || Math.abs(state[id] - lv) > 1e-6; }).length + " from live" : "live";
  };
  /* the two fitted values move with the width: read again after a resize,
     while nothing is set and the page is live */
  const readLive = () => { if (!Object.keys(state).length) { LIVE.words = measureWords(); LIVE.lead = measureLead(); } draw(); };

  pres.addEventListener("click", (ev) => {
    const b = ev.target.closest("button[data-p]"); if (!b) return;
    state = Object.assign({}, PRESETS[b.dataset.p]); apply(); clearTimeout(fitT); refit();
  });

  /* ── Copy CSS: the knobs that differ from live, as the live selectors
     with concrete values; shown in the textarea as well ── */
  const stylesheet = () => {
    const rows = [], rules = [];
    KNOBS.forEach((k, i) => {
      const v = state[k.id], lv = liveOf(k);
      const was = lv == null ? "own" : fmt(k, lv) + (k.unit === px ? "px" : "");
      const now = v == null ? was : fmt(k, v) + (k.unit === px ? "px" : "");
      if (k.page === 1 && (i === 0 || KNOBS[i - 1].page !== 1)) rows.push("   Space:");
      rows.push(`   ${k.name.padEnd(15)} ${was} → ${now}`);
      /* the two fitted sizes go out whenever they are set, even at the live
         value: their live fit moves with the weight and the column, so a
         tune that changes either needs them fixed */
      if (v != null && (k.gate || lv == null || Math.abs(v - lv) > 1e-6)) rules.push(k.css(v));
    });
    const p = presetOf();
    const head = `/* reckon.house index, tuned with tn-mixer (${new Date().toISOString().slice(0, 10)})${p ? `, the ${p} preset` : ""}\n   knob: live → tune\n${rows.join("\n")}\n   Only the knobs that differ from the live page follow (the words and the\n   lead titles whenever set: crossref2.js fits them to the weight and the column). Load after crossref2.css.\n   The masonry packs once at build: loaded after the index is built (as a\n   live-rig module), call XREF.fit() so the columns re-pack for the new heights. */`;
    return head + "\n\n" + (rules.length ? rules.join("\n\n") + "\n" : "/* nothing differs from the live page */\n");
  };
  const copy = async (text, b, then) => {
    let ok = false;
    try { await navigator.clipboard.writeText(text); ok = true; } catch (e) { ok = false; }
    if (!ok) { try { TA.hidden = false; TA.value = text; TA.focus(); TA.select(); ok = document.execCommand("copy"); } catch (e) { ok = false; } }
    b.classList.add("did"); const was = b.textContent; b.textContent = ok ? "Copied" : "Select and copy"; setTimeout(() => { b.classList.remove("did"); b.textContent = was; }, 1400);
    if (then) then();
  };
  cssB.addEventListener("click", () => { const css = stylesheet(); copy(css, cssB, () => { TA.hidden = false; TA.value = css; TA.scrollTop = 0; }); });
  linkB.addEventListener("click", () => { copy(href(), linkB); });

  /* ── keys: H hides and shows (not while typing); a slider's arrows and
     the textarea's keys stay in the panel ── */
  const typing = (t) => t && (t.tagName === "TEXTAREA" || t.tagName === "INPUT" && t.type !== "range" || t.isContentEditable);
  const setOff = (off) => { P.classList.toggle("off", off); try { localStorage.setItem(UI, off ? "off" : "on"); } catch (e) { /* private mode */ } };
  document.addEventListener("keydown", (ev) => {
    if (ev.metaKey || ev.ctrlKey || ev.altKey || typing(ev.target)) return;
    if (ev.key === "h" || ev.key === "H") { ev.preventDefault(); setOff(!P.classList.contains("off")); }
  }, true);
  P.addEventListener("keydown", (ev) => { if (ev.key !== "Escape") ev.stopPropagation(); });
  hideB.addEventListener("click", () => setOff(true));
  let off = false; try { off = localStorage.getItem(UI) === "off"; } catch (e) { /* private mode */ }
  if (off) P.classList.add("off");

  /* a resize refits the page by crossref2's own path; the two fitted
     readings follow it */
  let rz = 0; addEventListener("resize", () => { clearTimeout(rz); rz = setTimeout(readLive, 260); });

  showPage(page);
  apply(Object.keys(state).length > 0);
  if (Object.keys(state).length) { clearTimeout(fitT); refit(); }
})();
