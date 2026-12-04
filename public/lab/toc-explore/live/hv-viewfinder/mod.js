/* hv-viewfinder (Hover lane, 29 Oct 2026)

   THE IDEA. The six lead pictures become viewfinders. Rest on anything and
   each frame whose own study is not related swaps to a study that is, so
   the six pictures turn into a contact sheet of whatever you are on: rest
   on 2023 and five more 2023 studies fill the frames around the kitchen;
   rest on a work row with no picture (Mountain View) and its picture
   appears in its discipline's window. A lead that is itself related keeps
   its frame and its box.

   TRY IT. Rest on a year (2023), a capability (Creative Direction), a
   figure (2,000+ stores), then a bare work row (Mountain View, The
   Fairview Suite). Move off and the frames return to their leads.

   WHAT IT ADDS, WHERE. Inside every .e.ef .th.fth: a .hv-vf layer with two
   images that crossfade, four viewfinder corners and a caption with the
   study's own title and year (its words from the index). A frame showing
   another study marks its card .hv-swap, and the card's own words fall to
   faint for as long as the frame is borrowed. Nothing moves in the layout,
   so the wires need no rewire. Same discipline is preferred when filling a
   frame (an interior goes to the Interiors window first), then the rest
   of the related set in the Work list's order. No accent.

   NEXT. The caption could carry the study's kind line; a frame could take
   the study's second picture when the first is already on the glass; on
   click the borrowed frame could fly to the shelf as the lead does. */
(() => {
  const X = window.XREF, D = window.DENSITY, IDX = document.getElementById("idx");
  if (!X || !D || !IDX) return;
  const S = {}; (D.studies || []).forEach((s) => { S[s.k] = s; });
  /* a study's lead picture: the small thumb when the rig has it, else the
     larger, else the board's own; the first that loads is remembered */
  const chain = (k) => { const s = S[k], l = s && s.lead; return l ? [l.t384, l.t768, l.src].filter(Boolean).map((u) => encodeURI(u)) : []; };
  const PIC = {}; /* k -> url that loaded */
  const resolve = (k, done) => {
    if (PIC[k]) { done(PIC[k]); return; }
    const c = chain(k); let i = 0;
    const next = () => { if (i >= c.length) { done(null); return; } const u = c[i++]; const im = new Image(); im.decoding = "async"; im.onload = () => { PIC[k] = u; done(u); }; im.onerror = next; im.src = u; };
    next();
  };
  const WORK = {}; X.ENTRIES.forEach((x) => { if (x.g && x.g.id === "work" && x.k) WORK[x.k] = x; });
  const ORDER = X.ENTRIES.filter((x) => x.g && x.g.id === "work" && x.k).map((x) => x.k);
  const LINES = {}; X.ENTRIES.forEach((x) => { if (x.g && x.g.id === "lines") LINES[x.label] = x.rel; });
  const year = (k) => (S[k] && S[k].y) || "";
  const title = (k) => (WORK[k] ? WORK[k].label : S[k] ? S[k].t : k);

  /* the six frames */
  const frames = [...IDX.querySelectorAll(".e.ef")].map((a) => {
    const th = a.querySelector(".th.fth"); if (!th || !th.dataset.k) return null;
    const vf = document.createElement("span"); vf.className = "hv-vf"; vf.setAttribute("aria-hidden", "true");
    vf.innerHTML = '<img alt="" decoding="async"><img alt="" decoding="async"><span class="hv-c tl"></span><span class="hv-c tr"></span><span class="hv-c bl"></span><span class="hv-c br"></span><span class="hv-cap"></span>';
    th.appendChild(vf);
    const kk = a.querySelector(".kk > span");
    return { a, vf, imgs: [...vf.querySelectorAll("img")], cap: vf.querySelector(".hv-cap"), lead: th.dataset.k, disc: kk ? kk.textContent.trim() : "", k: null, which: 0 };
  }).filter(Boolean);
  if (!frames.length) return;

  /* every study's lead picture is warmed once the page is quiet, so a swap
     never waits on the network */
  const warm = () => ORDER.forEach((k) => resolve(k, () => {}));
  if (window.requestIdleCallback) requestIdleCallback(warm, { timeout: 4000 }); else setTimeout(warm, 1500);

  /* which study each frame shows for a related set: a lead in the set
     keeps its frame; the others fill, same discipline first, then any */
  const assign = (rel) => {
    const out = frames.map(() => null);
    const used = new Set(frames.filter((f) => rel.has(f.lead)).map((f) => f.lead));
    const related = ORDER.filter((k) => rel.has(k));
    frames.forEach((f, i) => { if (rel.has(f.lead)) return; const L = LINES[f.disc]; const k = L && related.find((k) => !used.has(k) && L.has(k)); if (k) { used.add(k); out[i] = k; } });
    frames.forEach((f, i) => { if (rel.has(f.lead) || out[i]) return; const k = related.find((k) => !used.has(k)); if (k) { used.add(k); out[i] = k; } });
    return out;
  };
  const show = (f, k, n) => {
    f.k = k;
    resolve(k, (p) => {
      if (!p || f.k !== k) return; /* the frame moved on while this loaded */
      const im = f.imgs[f.which ^= 1], other = f.imgs[f.which ^ 1];
      im.src = p; im.classList.add("on"); other.classList.remove("on");
      f.cap.innerHTML = ""; f.cap.append(title(k)); const y = document.createElement("i"); y.textContent = year(k); f.cap.appendChild(y);
      f.vf.style.setProperty("--hvd", n * 55 + "ms"); f.vf.classList.add("in"); f.a.classList.add("hv-swap");
    });
  };
  const hide = (f) => { f.vf.style.setProperty("--hvd", "0ms"); f.vf.classList.remove("in"); f.a.classList.remove("hv-swap"); f.k = null; };
  const apply = (o) => {
    const out = o ? assign(o.rel) : frames.map(() => null); let n = 0;
    frames.forEach((f, i) => { const k = out[i]; if (!k) { if (f.k) hide(f); return; } if (f.k !== k) show(f, k, n); n++; });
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
