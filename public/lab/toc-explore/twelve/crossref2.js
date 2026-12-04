/* ── CROSS-REFERENCE TWO: the page's own code (27 Sept 2026) ──────────
   Starts from crossref.js (left as it was, so the two can be compared)
   and keeps its index, its cross-reference and its wires. What it adds:

   - Clusters. Where an entry holds pictures, the focus sets several with
     air instead of one: the largest at its honest size, the others small,
     each captioned with its study and year. Reels step four at a time.
   - The stage. A click opens the right half at one of two depths: a
     shelf (the studies an entry touches, as an editorial page of their
     board pictures) or a room (a study composed by study-panel.js from its
     own fragments). Nothing leaves the page.
   - Flights. The picture you click is the picture that arrives: it flies
     from its tile (or the focus, or the foot of the last room) into the
     room's cover while the rest drop away, and flies back on Close.
   - Addresses. Every depth has one (#line/digital, #study/arc, ...), the
     back button steps through them, and a link opens straight onto one.
   - The index in three hierarchies (27 Sept). ?index=a, b or c, or the
     letters at its foot, sets the same entries three ways; see THE
     INDEX, IN THREE HIERARCHIES below. It scrolls in its own half now,
     its pictures load as they near the view, and a study clicked in
     Work flies from its own picture there into the room.
   - Index D (27 Sept, later), the default until E. The first version's
     four columns of small type, fitted to one screen by measuring, with a
     type scale and a few pictures set into them; see INDEX D below.
   - Index E, the default since F (27 Sept, latest). His "i still think
     i prefer E", after the back of the book was set beside it. The
     page with no ?index opens on E; the others are a letter away.
   - No category colour (27 Sept, later). The lines lost their squares,
     their coloured words and their coloured grounds, in every version and
     on every depth. A line is a word now. A study's own palette inside
     its room is the study's, and stays.
   - The shelf as a magazine grid (27 Sept, later). Pictures edge to
     edge with nothing between, justified rows, and heroes that run past
     the edge and scroll sideways. Flights clip to what is on screen
     (visRect), so a hero scrolled halfway flies from the half you see.
   - The shelf, pluggable (27 Sept, latest). How a shelf sets its studies
     is a layout any file can register, so several can be compared on one
     page; the grid is shelf-grid.js now, calmed (the entry's name on
     paper above the pictures, never over them). See THE SHELF CONTRACT
     just below, and THE SHELF, PLUGGABLE for the frame the page keeps.

   - A phone's strip (19 Oct 2026, his "norgram has a split desktop like
     mine and they do a toggle/tab in mobile at the bottom - would
     something like that be simple and work?", with the wires kept and
     the index in columns). A phone no longer stacks the page: it runs
     as a desk does, the index and the glass side by side on one strip
     (#strip, and html.tab, both from crossref2.html), the wires between
     them, and phone-tab.js slides the strip with a tab at the foot or a
     swipe. What differs on a phone is marked TAB; the strip's look is
     phone-tab.css.

   Nothing here writes a sentence; every word on the page is a fragment's
   own. The words of its own are structural: Close, Next, Work, and the
   group names the index already used. */
/* ── THE SHELF CONTRACT (27 Sept 2026) ────────────────────────────────
   He wants ways of setting a category side by side: "let's see if we can
   keep pushing the categories on the right side - it's closer but not
   quite there yet...do we do some options?". So how a shelf sets its
   studies is a layout any file can register, and the page keeps
   everything around it. A layout is

     window.XREF_SHELVES = window.XREF_SHELVES || {};
     window.XREF_SHELVES[id] = { label, render(container, ctx) -> view };

   id is its address (?shelf=<id>) and label its word in the switch.
   render is called when a shelf of any kind becomes the page, with an
   empty container under the running head, and returns a view.

   ctx, which is all it gets (nothing of the page's internals):
     entry     { kind, id, key, group, name, sentence?, mark?, label? }
               kind is the address's first word (line, year, cap, tool,
               fig, about), id its second, key the two ("line/digital"),
               group the index's name for the kind ("Lines"). name,
               sentence and label are his words, verbatim, with no em
               dash: a line's sentence, About's lede, the sentence that
               names a tool or holds a figure (mark is then that tool or
               figure, inside it), or a table figure's label and its note
               (label, sentence).
     studies   [k, ...] in shelf order (a line opens on its lead study)
     pics(k)   that study's picture fragments in reading order, each
               { id, k, src, w, h, t384, t768, alt, alpha } (alpha is a
               transparent file, which shows paper through)
     lead(k)   the board's lead picture in the same shape, lead: true
     width, height   the stage's width (less the 20px right margin on a
               desk), and its height under the running
               head. Read live (they are getters)
     scroller  the element that scrolls vertically (the root for an
               IntersectionObserver that loads pictures as they near)
     head      the running head's height, over the scroller's top
     phone     true when the stage is a sheet over a phone
     open(k, fromEl)   open that study's room. The page flies fromEl's
               visible rect into the room's cover and keeps the address.
               fromEl is what shows the picture (a box its img covers, or
               the img); an _f or data-f (a fragment id) on it lets the
               flight home find the same picture in the room
     hover(k|null, el?)   light the index for that study, with hairlines
               to el (else to tileFor(k)); null when the pointer leaves
     esc(s), clean(s)   escape for HTML / take out em dashes
     label(s)  a small label's words in the page's case (title case
               unless ?labels=caps or sentence; the rooms' own rule)
     D         the kit (density.js): D.img(f, cssW) with an honest
               srcset, D.maxCss(f) = w/2, D.rung, D.title(k), D.year(k),
               D.study(k)

   view, what it gives back:
     destroy()         take itself out, stop its observers and timers
     tileFor(k)        the element a closing room flies back to (the
                       study's picture on screen, else its first), or null
     onResize?()       the window changed size; lay out again if it
                       matters. Without it the page sets the layout afresh
                       when the stage moves much
     enter?({ delay, back, keep })   the shelf is the page: on opening, and
                       when a room closes onto it (back). keep is the
                       element a picture is flying home to; leave it be
     leave?(keep)      a room is opening over it; keep is flying out, and
                       stays where it is, hidden
     light?(set|null)  an index entry is under the pointer: the studies it
                       touches, or null once it has gone
   Without enter and leave the page fades the container in and out.

   The page keeps: the running head (the kind of entry, its name once the
   layout's own head, marked data-head, has gone under it, the switch,
   Close), the next entry of the same kind at the foot, Escape, the
   addresses, the flights, the wires. The switch lists every registered
   layout by its label with the current one underlined; the choice is
   kept in the address (?shelf=<id>) and in localStorage, so it holds
   while he browses. A layout whose file did not load is not in the
   switch; one that throws gives way to the grid. Every layout keeps the
   house rules: nothing written (his words, and short structural labels),
   no em dash, no picture drawn wider than half its pixels, only what is
   near the screen loaded, Avenir Next only, paper, ink and one grey, no
   colour for a category, no type over a busy picture. The layouts are
   shelf-grid.js (grid), shelf-spread.js, shelf-sheet.js, shelf-reel.js,
   each with its own .css, loaded by crossref2.html before this file. */
(() => {
  const D = window.D, DATA = D.data, SP = window.StudyPanel;
  const $ = (s) => document.querySelector(s);
  const el = (t, c, h) => { const e = document.createElement(t); if (c) e.className = c; if (h != null) e.innerHTML = h; return e; };
  /* the house rule: no em dash reaches the page. A range keeps its
     figures with an en dash; anywhere else it becomes a middle dot */
  const clean = (s) => String(s == null ? "" : s).replace(/(\d)\s*\u2014\s*(\d)/g, "$1\u2013$2").replace(/\s*\u2014\s*/g, " \u00b7 ");
  const esc = (s) => D.esc(clean(s));
  const reEsc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const HTML = document.documentElement;
  /* the fonts are waited on before the first screen sets its names, but not
     for ever: a font request that stalls held the page at its logo (25 Oct
     2026, his "didn't seem to load at all - I waited over a minute" on an
     iPhone). After 4s it sets them in what it has, and sets them again when
     the fonts come */
  const FONTS_IN = !(document.fonts && document.fonts.ready) ? Promise.resolve() : Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 4000))]);
  const phone = () => HTML.classList.contains("stack");
  /* TAB: a phone's strip (19 Oct 2026, see the top of this file):
     crossref2.html sets html.tab at 760px and under, and on a phone held
     sideways, where it had set html.stack */
  const TAB = () => HTML.classList.contains("tab");
  const STRIP = $("#strip");
  const IDX = $("#idx"), MARK = $("#mark"), FOCUS = $("#focus"), FIELD = $("#field"), WIRES = $("#wires"), STAGE = $("#stage");
  /* the wires are drawn twice: behind the index, where the words wear a
     halo of paper so a wire passes under them instead of striking them
     out, and over the stage, clipped to it, so a wire into a shelf or a
     room still lands on the picture (27 Sept) */
  const WIRES_BACK = $("#wiresBack");
  /* wires going (27 Sept, his "when switching projects or attributes the
     wires lines just 'blink' away then blink back in. it might be cool
     is there was a quick draw in, draw out, then draw back in for the new
     selection"): asked to go quietly, each wire draws itself back to its
     entry, quickly, and its dot fades; draw() then waits that long before
     the new ones draw in. Anything else that clears them (a room opening,
     a shelf) still clears them at once. Says whether any were leaving */
  /* slower and one after another, since at 180 and 420ms, all but at
     once, he could not tell they drew at all ("maybe it's so fast? maybe
     it's because they happen all at the same time?", 27 Sept) */
  const WIRE_OUT = 280, WIRE_IN = 760, WIRE_STEP = 45, WIRE_SPREAD = 520;
  const clearWires = (anim) => {
    if (!anim || matchMedia("(prefers-reduced-motion: reduce)").matches) { WIRES.innerHTML = ""; if (WIRES_BACK) WIRES_BACK.innerHTML = ""; return false; }
    let any = false;
    [...WIRES.children].concat(WIRES_BACK ? [...WIRES_BACK.children] : []).forEach((g) => {
      if (g._going) return; g._going = true;
      if (!g.classList.contains("live") && !g.classList.contains("in")) { g.remove(); return; }
      any = true;
      g.querySelectorAll("path").forEach((pth) => {
        const L = pth.getTotalLength();
        pth.style.transition = "stroke-dashoffset " + WIRE_OUT + "ms cubic-bezier(0.55, 0, 0.75, 0.3)";
        pth.style.strokeDasharray = L; pth.style.strokeDashoffset = L;
      });
      g.querySelectorAll("circle").forEach((c) => { c.style.transition = "opacity " + WIRE_OUT + "ms ease"; c.style.opacity = "0"; });
      setTimeout(() => g.remove(), WIRE_OUT + 40);
    });
    return any;
  };
  const EASE = "cubic-bezier(0.2, 0.7, 0.2, 1)";
  /* the site's exit curve: leaving is quicker than arriving (reveal.module.css) */
  const EXIT = "cubic-bezier(0.4, 0, 0.7, 1)";
  const DROP = "cubic-bezier(0.5, 0, 0.75, 0)";
  const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  const ratio = (f) => f.w / f.h;

  /* ── the studies, newest first ── */
  const ORDER = DATA.studies.map((s, i) => [s, i]).sort((a, b) => b[0].y - a[0].y || a[1] - b[1]).map((x) => x[0]);
  const RANK = {}; ORDER.forEach((s, i) => { RANK[s.k] = i; });
  const FIDX = new Map(); D.frags.forEach((f, i) => FIDX.set(f, i));
  const picsOf = (k) => D.byStudy(k).filter((f) => f.kind === "pic");
  const heroOf = (k) => { const p = picsOf(k); return p.find((f) => !f.alpha) || p[0] || null; };
  const byRank = (ks) => ks.filter((k) => D.study(k)).sort((a, b) => RANK[a] - RANK[b]);
  /* the board's own picture for a study, as a picture the kit can size */
  const LEADS = {};
  const leadOf = (k) => {
    if (k in LEADS) return LEADS[k];
    const s = D.study(k); const l = s && s.lead;
    LEADS[k] = l ? { id: "lead:" + k, k, lead: true, src: l.src, w: l.w, h: l.h, t384: l.t384 || null, t768: l.t768 || null, alt: D.title(k), alpha: false } : null;
    return LEADS[k];
  };
  const faceOf = (k) => leadOf(k) || heroOf(k);

  /* ── which studies a sentence of About names ── */
  const STOP = new Set(["Various", "Home", "Hill", "Country", "Black", "White", "Type", "Mountain", "View", "West", "Texas", "Spring",
    "Campaign", "Marketing", "Sport", "Collective", "Faux", "Reel", "Suite", "Beauty", "Personalization", "Framework", "Loved",
    "Inventory", "Floor", "Decor", "Park", "Design", "Boot"]);
  const KEYS = DATA.studies.map((s) => ({
    k: s.k, full: s.t.toLowerCase(),
    words: s.t.split(/\s+/).map((w) => w.replace(/[’']s$/, "").replace(/[,;:]$/, "")).filter((w) => w.length >= 4 && /^[A-Z]/.test(w) && !STOP.has(w)),
  }));
  const mentions = (text) => {
    const out = new Set(), low = String(text).toLowerCase();
    KEYS.forEach(({ k, full, words }) => {
      if (low.includes(full) || words.some((w) => new RegExp("(^|[^A-Za-z])" + reEsc(w)).test(text))) out.add(k);
    });
    return out;
  };
  const ABOUT = (DATA.about || []).map((a) => ({ a, rel: new Set([...mentions([a.lede].concat(a.body).join(" ")), "about:" + a.id]) }));
  const aboutOf = (text) => ABOUT.find(({ a }) => a.lede === text || a.body.some((b) => b.includes(text))) || null;
  const relOf = (f) => {
    if (f.k !== "about") return new Set([f.k]);
    const s = mentions(D.words(f)); const x = aboutOf(f.text || "");
    if (x) s.add("about:" + x.a.id);
    return s;
  };
  const studyOf = (rel) => byRank([...rel])[0] || null;

  /* ── figures: every num value, and the figures inside his sentences,
     taken verbatim (the same pattern crossref.js reads them with) ── */
  const NUMW = { two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12, thirteen: 13, fourteen: 14, fifteen: 15, twenty: 20, thirty: 30 };
  const TIME = "weeks?|years?|months?|days?|hours?|minutes?";
  const COUNT = "stores|tools|trainers|programs|categories|materials|marbles|stones|prints|tiles|shapes|collections|logos|setups|photographs|frames|finishes|weights|colorways|providers|applications|channels|locations|rooms|album covers|clients|lockups|feet";
  const RW = new RegExp("\\b(" + Object.keys(NUMW).join("|") + ")[- ](" + TIME + "|" + COUNT + ")\\b", "gi");
  const RD = /(?<![A-Za-z0-9'’.\-])(?:Weeks? )?~?\$?\d[\d,]*(?:\.\d+)?(?:[-–]\$?\d[\d,]*(?:\.\d+)?)?(?:%|\+|x\d+|x|KB|MB|ms|fps|M|")?(?:[- ](?:square feet|foot|feet|hours|minutes|weeks|wks|items|stores|store|square|wide|degree|per page|SKUs))?(?![A-Za-z0-9])/g;
  const figsIn = (text) => {
    const out = []; let m;
    const rd = new RegExp(RD.source, "g");
    while ((m = rd.exec(text))) {
      const s = m[0].trim().replace(/[,.]+$/, "");
      if (!s) continue;
      if (/^\d+$/.test(s)) { const n = +s; if (s.length < 2 || (n >= 2000 && n <= 2030)) continue; }
      if (/^\d+\.\d+$/.test(s)) continue;
      out.push({ s, at: m.index });
    }
    const rw = new RegExp(RW.source, "gi");
    while ((m = rw.exec(text))) {
      const n = NUMW[m[1].toLowerCase()]; const time = new RegExp("^(" + TIME + ")$", "i").test(m[2]);
      if (time || n >= 4) out.push({ s: m[0], at: m.index });
    }
    return out.sort((a, b) => a.at - b.at).map((x) => x.s);
  };
  const FIGS = new Map();
  const addFig = (s, f, item) => {
    const key = s.toLowerCase();
    if (!FIGS.has(key)) FIGS.set(key, { s, src: [], rel: new Set(), order: Infinity });
    const g = FIGS.get(key); g.src.push({ f, item }); relOf(f).forEach((k) => g.rel.add(k));
    const o = (f.k === "about" ? -1e6 : (RANK[f.k] || 0) * 1e4) + FIDX.get(f); g.order = Math.min(g.order, o);
  };
  D.frags.forEach((f) => {
    if (f.kind === "num") addFig(f.value, f, { t: "fig", fig: f.value, label: f.label, sub: f.sub, k: f.k });
    else if (f.kind === "chart") {
      if (f.callout) addFig(f.callout, f, { t: "chart", f, hl: f.callout, k: f.k });
      f.bars.forEach((b) => figsIn(b.value).forEach((s) => addFig(s, f, { t: "chart", f, hl: s, k: f.k })));
    } else if (f.kind === "steps") {
      figsIn(f.duration || "").forEach((s) => addFig(s, f, { t: "steps", f, hl: s, k: f.k }));
      f.steps.forEach((st) => figsIn(st.note || "").forEach((s) => addFig(s, f, { t: "steps", f, hl: s, k: f.k })));
    } else if (f.kind === "line" && f.num) {
      figsIn(f.text).forEach((s) => addFig(s, f, { t: "fig", fig: s, sent: f.text, k: studyOf(relOf(f)) || f.k, about: f.k === "about" }));
    }
  });

  /* ── services and tools, one entry per thing. The studies spell some of
     them two ways (Design System and Design Systems, Material
     Specification and Material specification, Adobe Photoshop and
     Photoshop), and the index listed each spelling as its own entry. Now
     a name in another case, in the plural, or with Adobe's name in front
     is the same entry, and a name one study lists as a service and
     another as a tool is a capability. The name shown is always one of
     his own spellings: the one the most studies use, a service's first ── */
  const slug = (s) => String(s).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "x";
  const normKey = (v) => v.toLowerCase().replace(/^adobe\s+/, "").split(/\s+/).map((w) => w.replace(/ies$/, "y").replace(/([^s])s$/, "$1")).join(" ");
  const TOOLS = (() => {
    const m = new Map();
    D.byKind("tool").forEach((f) => {
      const key = normKey(f.value), svc = f.label === "Service";
      if (!m.has(key)) m.set(key, { rel: new Set(), sp: new Map(), service: false });
      const x = m.get(key); x.rel.add(f.k); if (svc) x.service = true;
      if (!x.sp.has(f.value)) x.sp.set(f.value, { ks: new Set(), svc: false, tool: false });
      const s = x.sp.get(f.value); s.ks.add(f.k); if (svc) s.svc = true; else s.tool = true;
    });
    return [...m.values()].map((x) => {
      const sp = [...x.sp.entries()];
      const pick = sp.filter(([, s]) => !x.service || s.svc).sort((a, b) => b[1].ks.size - a[1].ks.size || a[0].length - b[0].length)[0][0];
      /* the old addresses of every spelling still open this entry */
      const alias = sp.flatMap(([v, s]) => (s.svc ? ["cap/" + slug(v)] : []).concat(s.tool ? ["tool/" + slug(v)] : []));
      return { v: pick, vs: sp.map(([v]) => v), rel: x.rel, service: x.service, alias };
    }).sort((a, b) => a.v.localeCompare(b.v));
  })();
  /* a figure with no unit and no noun ("0", "2", "1.0x") says nothing in a
     list of figures; it stays in its study, and leaves the index */
  const bare = (s) => /^\d+\+?$/.test(s) || /^[\d.,–-]+x$/i.test(s);
  /* the sentences that name a tool, shorter first so the big type stays big */
  const namedIn = (v, rel) => {
    const out = [], seen = new Set();
    const tries = [v].concat(v.split(/[^A-Za-z0-9.#]+/).filter((w) => w.length >= 4 && w.toLowerCase() !== "adobe"));
    for (const name of tries) {
      const re = new RegExp("(^|[^A-Za-z0-9])" + reEsc(name) + "(?![A-Za-z])", "i");
      [...rel].forEach((k) => D.byStudy(k).forEach((f) => {
        if (seen.has(f)) return;
        if (f.kind === "line" && re.test(f.text)) { seen.add(f); out.push({ t: "text", text: f.text, hl: name, k, f }); }
        else if (f.kind === "fact" && re.test(f.value)) { seen.add(f); out.push({ t: "text", text: f.value, hl: name, label: f.label, k, f }); }
      }));
      if (out.length) break;
    }
    out.sort((a, b) => (a.label ? 1 : 0) - (b.label ? 1 : 0) || a.text.length - b.text.length);
    return out;
  };

  /* ── the reels: what an entry can put in focus, best first. Pictures
     come four at a time as a cluster ── */
  const chunk = (list, n) => { const out = []; for (let i = 0; i < list.length; i += n) out.push(list.slice(i, i + n)); return out; };
  /* a cluster of two or more becomes a mosaic filling the half, keeping
     the cluster to fall back on */
  const fill = (c, title) => (c.pics && c.pics.length >= 2 ? { t: "mosaic", pics: c.pics, title: title || null, k: c.k, fallback: c } : c);
  const facesOf = (ks) => ks.map((k) => (faceOf(k) ? { f: faceOf(k), k } : null)).filter(Boolean);
  const clusters = (pics, multi) => chunk(pics, 4).map((p) => ({ t: "cluster", pics: p, multi, k: multi ? null : p[0].k }));
  const studyReel = (k) => {
    const fr = D.byStudy(k), out = [], s = D.study(k);
    const own = picsOf(k), face = faceOf(k);
    /* the board's picture large, then three of its own; the first of its
       own is usually the board's picture again, uncropped, so it waits */
    const rest = face && face.lead ? own.slice(1) : own.filter((f) => f !== face);
    const first = rest.filter((f) => !f.alpha).slice(0, 3);
    const later = rest.filter((f) => !first.includes(f));
    /* the open half filled (27 Sept, his "more filled in, big editorial
       feeling to balance the feel of the TOC"): the study's picture to
       the edges of the half first, then its next pictures butted in a
       mosaic. Each is resolved at the size of the glass when it shows,
       and gives way to the cluster when no picture has the pixels */
    const pool = [face].concat(own).filter((f, i, a) => f && !f.alpha && a.indexOf(f) === i);
    const clu = face ? { t: "cluster", pics: [face].concat(first).map((f) => ({ f, k })), multi: false, k } : null;
    if (face) out.push({ t: "bleed", k, pool, fallback: clu });
    else if (s && s.fact) out.push({ t: "text", text: s.fact, grey: s.rest, k });
    if (first.length >= 2) out.push({ t: "mosaic", pics: first.map((f) => ({ f, k })), k, fallback: clu && { t: "cluster", pics: first.map((f) => ({ f, k })), multi: false, k } });
    fr.filter((f) => f.kind === "line" && f.weight === "display").forEach((f) => out.push({ t: "text", text: f.text, k }));
    fr.filter((f) => f.kind === "num").forEach((f) => out.push({ t: "fig", fig: f.value, label: f.label, sub: f.sub, k }));
    fr.filter((f) => f.kind === "chart").forEach((f) => out.push({ t: "chart", f, hl: f.callout, k }));
    fr.filter((f) => f.kind === "steps").forEach((f) => out.push({ t: "steps", f, k }));
    fr.filter((f) => f.kind === "palette").slice(0, 1).forEach((f) => out.push({ t: "palette", f, k }));
    return out.concat(clusters(later.map((f) => ({ f, k })), false).map((c) => fill(c)));
  };
  const lineReel = (l) => chunk(facesOf(l.studies.filter((k) => D.study(k))), 4).map((pics) => ({ t: "mosaic", pics, title: l.name, sub: l.sentence, fallback: { t: "linefield", line: l, pics } }));
  const yearReel = (y, rel) => {
    const ks = byRank([...rel]); let pics = facesOf(ks);
    /* a year with one or two rooms fills its cluster with their pictures */
    if (pics.length < 3) ks.forEach((k) => picsOf(k).slice(1).filter((f) => !f.alpha).forEach((f) => { if (pics.length < 4) pics.push({ f, k }); }));
    return chunk(pics, 4).map((p) => ({ t: "mosaic", pics: p, title: String(y), fallback: { t: "yearfield", y, rel, pics: p } }));
  };
  const capReel = (v, rel) => {
    const pool = [...rel].flatMap((k) => picsOf(k));
    const hits = D.search(v, pool).filter((r) => r.score >= 3 && D.tokens(v).some((t) => new RegExp("\\b" + reEsc(t)).test((r.f.alt || "").toLowerCase())));
    const pics = hits.slice(0, 16).map((r) => ({ f: r.f, k: r.f.k }));
    const shown = new Set(pics.map((p) => p.k));
    return clusters(pics.concat(facesOf(byRank([...rel]).filter((k) => !shown.has(k)))), true).map((c) => fill(c, v));
  };
  const toolReel = (v, rel) => {
    const texts = namedIn(v, rel).slice(0, 12);
    const faces = facesOf(byRank([...rel]));
    const out = [];
    if (texts.length) out.push(Object.assign({}, texts[0], { t: "toolpics", pics: faces.slice(0, 3) }));
    return out.concat(texts.slice(1), clusters(texts.length ? faces.slice(3) : faces, true));
  };

  /* ── the index ── */
  const ENTRIES = [];
  const GROUPS = [
    { id: "work", name: "Work", mode: "list", pre: "study" },
    /* "Lines" is the house's word; his "which we should probably title
       something more user friendly" (27 Sept). His own verb, from the
       lede beside it: "I make things across brand, product, and place" */
    { id: "lines", name: "What I make", mode: "list", pre: "line" },
    { id: "about", name: "About", mode: "list", pre: "about" },
    { id: "years", name: "Years", mode: "run", pre: "year" },
    { id: "capabilities", name: "Capabilities", mode: "run", pre: "cap" },
    { id: "tools", name: "Tools", mode: "run", pre: "tool" },
    { id: "figures", name: "Figures", mode: "run", pre: "fig" },
    /* the footer's credits (30 Sept), each reaching its studies */
    { id: "credits", name: "Worked with, spotted by & featured in", mode: "list", pre: "credit" },
  ];
  const G = {}; GROUPS.forEach((g) => { G[g.id] = g; g.items = []; });
  const KEYMAP = new Map(); const WORK = {};
  const add = (g, o, id) => {
    o.g = G[g]; o.i = ENTRIES.length; ENTRIES.push(o); G[g].items.push(o);
    let key = G[g].pre + "/" + id, n = 2; while (KEYMAP.has(key)) key = G[g].pre + "/" + id + "-" + n++;
    o.key = key; KEYMAP.set(key, o);
    let r = null; o.reel = () => (r = r || o.make().filter(Boolean));
    return o;
  };
  ORDER.forEach((s) => { WORK[s.k] = add("work", { label: D.title(s.k), k: s.k, rel: new Set([s.k]), make: () => studyReel(s.k) }, s.k); });
  (DATA.lines || []).forEach((l) => add("lines", { label: l.name, line: l, rel: new Set(l.studies), make: () => lineReel(l) }, l.tag));
  ABOUT.forEach(({ a, rel }) => add("about", { label: a.name, about: a, rel,
    make: () => [{ t: "about", a }].concat(clusters(facesOf(byRank([...rel])), true)) }, a.id));
  /* Signal (6 Oct 2026, his "i want it worked into this version of the
     site"): the AI news he reads, a room of its own. On the index it is
     one entry under About, its name and the room's first line (his "for
     now let's just make it an entry point - name and little
     description"); hovered, the open half sets that line large, as
     About's entries do; clicked, the room opens. Its words are signal.js
     (scripts/build-signal.mjs from src/data/signal.ts), kept out of the
     studies' data so it never counts as work, a year or a figure */
  const SIGR = window.DENSITY_ROOMS && window.DENSITY_ROOMS.signal;
  if (SIGR) { const a = { id: "signal", name: SIGR.study.t, lede: SIGR.study.fact, body: [SIGR.study.rest] };
    add("about", { label: a.name, about: a, room: "signal", rel: new Set(), make: () => [{ t: "about", a }] }, "signal"); }
  [...new Set(ORDER.map((s) => s.y))].forEach((y) => {
    const rel = new Set(ORDER.filter((s) => s.y === y).map((s) => s.k));
    add("years", { label: String(y), y, rel, make: () => yearReel(y, rel) }, String(y));
  });
  TOOLS.filter((t) => t.service).forEach(({ v, vs, rel, alias }) => add("capabilities", { label: v, v, vs, rel, alias, make: () => capReel(v, rel) }, slug(v)));
  TOOLS.filter((t) => !t.service).forEach(({ v, vs, rel, alias }) => add("tools", { label: v, v, vs, rel, alias, make: () => toolReel(v, rel) }, slug(v)));
  /* figures that are a spec rather than a claim leave the index (27 Sept,
     his "drop them"): A.R.C.'s eight category averages, a frame rate, a
     shelf talker's width, and a search's debounce and page size. They
     read only inside their studies, and the rooms still set them there */
  const FIG_SKIP = new Set(["$680", "$425", "$580", "$890", "$310", "$185", "$695", "$5,000+", "20fps", "3.667\"", "300ms", "24 per page"]);
  [...FIGS.values()].filter((g) => !bare(g.s) && !FIG_SKIP.has(g.s)).sort((a, b) => a.order - b.order).forEach((g) => add("figures", { label: g.s, fig: g, rel: g.rel,
    make: () => g.src.map((x) => x.item) }, slug(g.s)));
  /* the credits (30 Sept 2026, his "yes link them in the index too"):
     each brand the footer names (credits.js) reaches the studies whose
     own words name it, a client's work, and the ones it posted or wrote
     about (features.js, his words). A brand with neither waits on him:
     it lights nothing and opens nothing. Typed, as he chose; the marks
     again under ?credits=marks */
  const CREDM = (new URLSearchParams(location.search).get("credits") || "").toLowerCase() === "marks" ? "marks" : "names";
  HTML.dataset.credits = CREDM;
  const brandIn = (name) => {
    const out = new Set(), n = String(name).toLowerCase();
    D.frags.forEach((f) => { if (f.k !== "about" && D.study(f.k) && [f.text, f.label, f.value, f.alt, f.sub].some((v) => v && String(v).toLowerCase().includes(n))) out.add(f.k); });
    return out;
  };
  const FEAT_BY = {};
  Object.entries(window.DENSITY_FEATURES || {}).forEach(([k, list]) => (list || []).forEach((x) => { (FEAT_BY[x.by] = FEAT_BY[x.by] || new Set()).add(k); }));
  (window.DENSITY_CREDITS || []).forEach((c) => {
    const rel = brandIn(c.name.split(" by ")[0]);
    (FEAT_BY[c.name] || new Set()).forEach((k) => { if (D.study(k)) rel.add(k); });
    add("credits", { label: c.name, credit: c, rel, make: () => clusters(facesOf(byRank([...rel])), true) }, slug(c.name));
  });
  ENTRIES.forEach((o) => (o.alias || []).forEach((k) => { if (!KEYMAP.has(k)) KEYMAP.set(k, o); }));
  /* where each entry reaches beyond the studies' own lists (entry-reach.js,
     his "lean towards OVER doing it rather than under"): studies are only
     ever added, before anything counts, ranks or marks by them */
  Object.entries(window.ENTRY_REACH || {}).forEach(([key, ks]) => {
    const o = KEYMAP.get(key); if (!o || !o.rel) return;
    (ks || []).forEach((k) => { if (D.study(k)) o.rel.add(k); });
  });

  /* ════════════════════════════════════════════════════════════════════
     THE INDEX, IN THREE HIERARCHIES (27 Sept 2026). He looked at the
     index as one size of type everywhere and asked for "some visual
     hierarchy ... maybe the main lines are large in size and lead then
     maybe the font sizes scale down per section ... maybe there are some
     thumbnails worked in for projects". Three answers, switched by the
     address (?index=a, b, c) or the letters at the foot of the index:

     A  three sizes, because three read as a system and six read as
        decoration. The six lines large, each with a strip of its studies'
        board pictures at the height of its capitals; Work as a contact
        sheet, each name beside its picture; the figures bold, a wall of
        numbers, since they are the evidence with no pictures; the rest
        (About, Years, Capabilities, Tools) as a book index's fine print.
     B  his idea as he said it: the lines largest, then each section one
        step smaller in order (32, 22, 17, 14, 12, 11), Work running on
        as a paragraph with each study's picture set in the line like a
        word.
     C  pictures lead: the lines as large words in their own colours,
        Work as a true contact sheet of every board picture in one grid
        with the names small under them, the rest as fine print below.

     All three are the same entries doing the same things; only the
     setting changes. The pictures are the board's own leads at their
     smallest size, and a picture in the index lights and dims with its
     entry, so the cross-reference reads in pictures as well as words.
     ════════════════════════════════════════════════════════════════════ */
  /* ════════════════════════════════════════════════════════════════════
     INDEX D (27 Sept 2026, later). He looked at A, B and C and asked for
     "one that's more columns like the original ... i loved the dense
     editorial/magazine look it had just maybe with some type scale and
     images mixed in". So D is crossref.html's index again (four columns
     of small type on his MacBook, Work, Lines and About as lists, the rest
     run on with middle dots, the type fitted by measuring until the whole
     index sits on one screen) with a contents page's scale set into it:

     - the six lines lead the first column as the largest words, with how
       many studies each holds, sized so the longest fills the column;
     - in Work, each line's lead study is a feature: a size up, with its
       board picture butted to its name, two lines of its type tall. The
       other twenty-four stay rows;
     - four figures are set large inside the Figures run, the number
       large and any noun after it at the run's size.

     Four sizes and no more (the mark aside): the caps over each group,
     the run, the features, the lines and big figures. The pictures are
     six, one per line, all at one height and each in its own proportion,
     so a phone screen is narrow and a storefront wide. Lines, features
     and figures are the same entries doing the same things as in A, B and
     C.
     ════════════════════════════════════════════════════════════════════ */
  const FEAT = new Set((DATA.lines || []).map((l) => l.lead).filter((k) => D.study(k)));
  /* the figures set large: the biggest claims, from four studies */
  /* the four figures set large, AI first (27 Sept, his "make the four big
     figures AI first too"): the marketing brain's scale, the deck that
     went from half a day to three minutes, the home A.R.C. documents in
     about thirty, then Nordstrom's $3M as the one proof from before the
     AI work. The rest run on in the Figures run. A.R.C.'s is the whole
     home since 1 Oct (his sixteen rooms, 1,168 items, under eight hours),
     which replaced the 73-item home's ~30 minutes */
  const BIGFIG = ["2,000+ stores", "three minutes", "~8 hours", "$3M"];
  /* the homepage lines (entry-lines.js): one line per entry, written for
     this page, used in place of a sentence pulled from a study */
  const LINES = window.ENTRY_LINES || {};
  /* a line in two tones, as a study's lead is: its first sentence ink */
  /* a sentence ends on a period after a small letter, a figure or a
     bracket, so an initial or an acronym ("J. Christianson", "A.R.C.")
     does not end the ink half early */
  const twoTone = (t) => { const m = /[a-z0-9%)"'\u2019\u201d][.!?]\s+(?=[A-Z])/.exec(t); return m ? esc(t.slice(0, m.index + 2)) + ' <span class="g">' + esc(t.slice(m.index + m[0].length)) + "</span>" : esc(t); };

  const IXS = ["a", "b", "c", "d", "e", "f"];
  let IX = (new URLSearchParams(location.search).get("index") || "e").toLowerCase();
  if (!IXS.includes(IX)) IX = "e";
  HTML.dataset.ix = IX;
  /* cards (1 Oct 2026, a lever pull): his xAI Grok Voice references,
     "these light/warm containers with content in them", then "what would
     a version on the TOC/index look like with cards? ... if it would make
     the TOC look a little more modern yet still keep that dense busy
     look". E as it is, each section a warm card packed tight against the
     next, the pictures rounded inside them, and an entry the mark lights
     lifting onto white the way a chip sits in one of those cards. Plain
     cards, his "can we try it without the dots?": the texture and the
     cell grid stay out unless asked (?texture=on, ?grid=on). ?cards=on */
  const CARDS = ["on", "1"].includes((new URLSearchParams(location.search).get("cards") || "").toLowerCase());
  if (CARDS) HTML.dataset.cards = "on";
  /* faux reels in the index (1 Oct 2026, a lever pull): his "the bottom
     half of the TOC is obviously text heavy...i am wondering if we work a
     few 'faux reels' in as thumbnails just like the ones as the top that
     are static. for instance 'ecommerce design' might cycle through a few
     images that are within that term". Four terms whose studies' board
     pictures look like the term leave their runs and stand as features in
     their own sections, each a <sizzle-reel> (the Faux Reel study's own
     product, as its tile plays) cutting through those pictures in the
     studies' own colours. The pictures load as the index nears them.
     Then "i like the faux reels mixed in! instead of sketchup and photo
     direction can we do ones that are more tech/ai focused? i want to
     lean that way": Engineering (AI-assisted) and Claude Code, whose
     studies are the four AI products alone, each ahead of its section's
     other reel. On by default since his "make the box highlight and reels
     the default"; ?reels=off shows the index without them */
  const REEL_KEYS = ["off", "0"].includes((new URLSearchParams(location.search).get("reels") || "").toLowerCase())
    ? [] : ["cap/engineering-ai-assisted", "cap/ecommerce-design", "tool/claude-code", "credit/nordstrom"];
  const isReel = (o) => REEL_KEYS.includes(o.key);
  let REELS = [], rio = null;
  /* the index's small labels (1 Oct 2026, his "all the labels that are ALL
     CAPS and tracked out...can we look at them just title case and normal
     tracking?"): a section's head, a lead study's line, a reel's kind, a
     credit, a figure's source. Title case at normal tracking; ?labels=caps
     is the rooms' label they were (8.5px bold, tracked 0.2em), and
     ?labels=sentence leaves them as written ("What I make") */
  { const q = (new URLSearchParams(location.search).get("labels") || "").toLowerCase(); HTML.dataset.labels = ["caps", "title", "sentence"].includes(q) ? q : "title"; }
  /* the rules under those labels, a section's head and a feature's line
     (2 Oct 2026, his "can we try removing these thin rules under the
     section labels? i'm not sure we need them"): off, the labels on air
     alone; ?rules=on draws them again */
  { const q = (new URLSearchParams(location.search).get("rules") || "").toLowerCase(); HTML.dataset.rules = ["on", "1"].includes(q) ? "on" : "off"; }
  /* the index's columns start on one line (4 Oct 2026, his "let's also top
     align the columns in the TOC section"); ?stagger=on drops the third
     and fourth columns' lead studies again, as they were */
  { const q = (new URLSearchParams(location.search).get("stagger") || "").toLowerCase(); HTML.dataset.stagger = ["on", "1"].includes(q) ? "on" : "off"; }
  /* a line's head on its shelf, and its copy in the foot before it, in the
     rooms' one statement style (6 Oct 2026, his "should we make these the
     same size/weight as the style we're doing the case studies?"): medium,
     at 1.1, sized as a room sizes it (shelf-stack.js); ?statement=demi
     keeps the demi they had, as it does in the rooms */
  if ((new URLSearchParams(location.search).get("statement") || "").toLowerCase() !== "demi") HTML.classList.add("st-one");
  /* the copy under a head reads as the body since 10 Oct 2026 (study-panel.css,
     TWO STYLES); ?deck=old brings back the middle size */
  if ((new URLSearchParams(location.search).get("deck") || "").toLowerCase() === "old") HTML.classList.add("deck-old");
  /* a shelf's head in the rooms' two styles since 11 Oct 2026: the name at
     a section head's size, the line under it as the body (his "maybe the
     styling is more like this second screenshot", shelf-stack.css SHELF
     HEAD). ?shelfhead=title keeps the name at a room title's size and the
     line in the statement, as it went live first; ?shelfhead=old the 64px
     name and the 15px line. ?shelfhead=run (3 Nov 2026, his ask to try the
     case-study style) sets a capability's, tool's, figure's or About's
     head as a line's is, name and sentence one two-tone run (shelf-stack.js
     RUNS), and its foot the same */
  { const q = (new URLSearchParams(location.search).get("shelfhead") || "").toLowerCase();
    if (q === "old") HTML.classList.add("sh-old"); else if (q === "title") HTML.classList.add("sh-title"); else if (q === "run") HTML.classList.add("sh-run"); }
  /* the cover's small line over the statement is his name and the contact
     (4 Oct 2026, his "Work by Jeremy Prasatik hello@reckon.house LinkedIn
     in the small section above the main statement - nothing at the top?").
     ?by=off brings back the practice line, with the links at the top */
  const BY = !["off", "0"].includes((new URLSearchParams(location.search).get("by") || "").toLowerCase());
  const BY_LINE = "Work by Jeremy Prasatik";
  /* a line's count (2 Oct 2026, his "can we try moving these project
     number/labels locked up with the category?"): locked up with the
     line's name, hung at its cap height the way the capabilities carry
     theirs; ?count=above sets it on its own row over the name again */
  const CNT_UP = (new URLSearchParams(location.search).get("count") || "").toLowerCase() === "above";
  HTML.dataset.count = CNT_UP ? "above" : "name";
  /* the words cased by the rooms' own rule (StudyPanel.label), so a label
     reads the same in the index and in a room ("Worked With, Spotted by") */
  const LBL = (window.StudyPanel && StudyPanel.label) || ((t) => t);
  /* the highlight's colour by eye: ?hl=ece7de (hex, with or without #) */
  { const hl = (new URLSearchParams(location.search).get("hl") || "").replace(/^#/, ""); if (/^([0-9a-f]{3}|[0-9a-f]{6})$/i.test(hl)) HTML.style.setProperty("--hl", "#" + hl); }
  let THUMBS = [], STRIPS = [], tio = null;

  /* a study's board picture, small. It loads when it nears the view; the
     rung is chosen by the size it is drawn at under cover, never above
     half its pixels */
  const thumb = (k, cls) => {
    const f = leadOf(k); if (!f) return null;
    const s = el("span", "th" + (cls ? " " + cls : "")); s.dataset.k = k; s._f = f;
    THUMBS.push(s); return s;
  };
  const loadThumb = (s) => {
    if (s._loaded || !s.isConnected) return; s._loaded = true;
    const f = s._f, w = s.offsetWidth || 40, h = s.offsetHeight || 27;
    const drawn = Math.max(w, h * ratio(f));
    const im = el("img"); im.alt = ""; im.decoding = "async"; im.src = encodeURI(D.rung(f, drawn));
    im.addEventListener("load", () => s.classList.add("in"), { once: true });
    s.appendChild(im);
  };
  /* ── MOTION (27 Sept): his "add animations ... so things dont just
     'pop' into place". Each group of the index settles in (a short rise
     and fade) the first time it comes into view, a beat after the one
     before it, and E's rules and bars draw as their section arrives. A
     group that the observer never reports (a hidden tab) is shown anyway
     after two seconds, so nothing can stay invisible ── */
  let sio = null, seenT = 0;
  HTML.classList.toggle("anim", !still());
  const watchSeen = () => {
    if (sio) sio.disconnect(); clearTimeout(seenT);
    const groups = [...IDX.querySelectorAll(".grp")];
    if (still()) { groups.forEach((g) => g.classList.add("seen")); return; }
    sio = new IntersectionObserver((es) => {
      let n = 0;
      es.forEach((e) => { if (!e.isIntersecting) return; sio.unobserve(e.target);
        const d = n++ * 70; e.target.style.transitionDelay = d + "ms"; e.target.style.setProperty("--gd", d + "ms"); e.target.classList.add("seen");
        setTimeout(() => { e.target.style.transitionDelay = ""; }, 900 + n * 70); });
    }, { root: phone() ? null : IDX, rootMargin: "0px 0px -6% 0px" });
    groups.forEach((g) => { if (!g.classList.contains("seen")) sio.observe(g); });
    seenT = setTimeout(() => groups.forEach((g) => g.classList.add("seen")), 2000);
  };
  /* a reel's pictures: eight at most, at the rung its box is drawn at.
     Each study's board lead first, in the shelf's order, then up to two
     more of each study's own pictures, taken in turn, so a term with only
     three or four studies (the AI ones) still cuts through eight frames;
     its colour frames are those studies' own fills */
  const loadReel = (R) => {
    if (R.done || !R.r.isConnected) return; R.done = true;
    const ks = byRank([...R.o.rel]);
    const lists = ks.map((k) => {
      const l = leadOf(k), out = l ? [l] : [];
      picsOf(k).filter((f) => !f.alpha && (f.t384 || f.t768) && (!l || f.src !== l.src)).slice(0, 2).forEach((f) => out.push(f));
      return out;
    }).filter((x) => x.length);
    const frames = [];
    for (let i = 0; frames.length < 8 && lists.some((x) => x[i]); i++) lists.forEach((x) => { if (x[i] && frames.length < 8) frames.push(x[i]); });
    const big = (R.r.offsetWidth || 160) * Math.min(2, window.devicePixelRatio || 1) > 384;
    R.r.setAttribute("colors", [...new Set(ks.map((k) => (D.study(k) || {}).fill).filter(Boolean))].slice(0, 5).join(", ") || "#ECECEC, #000000");
    R.r.setAttribute("images", frames.map((f) => encodeURI((big ? f.t768 : f.t384) || f.t768 || f.t384 || f.src)).join(", "));
  };
  const watchReels = () => {
    if (rio) rio.disconnect();
    if (!REELS.length) return;
    rio = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { rio.unobserve(e.target); loadReel(e.target._reel); } }),
      { root: phone() ? null : IDX, rootMargin: "320px 0px 420px 0px" });
    REELS.forEach((R) => { R.a._reel = R; if (!R.done) rio.observe(R.a); });
  };
  const watchThumbs = () => {
    if (tio) tio.disconnect();
    tio = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { tio.unobserve(e.target); loadThumb(e.target); } }),
      { root: phone() ? null : IDX, rootMargin: "240px 0px 320px 0px" });
    THUMBS.forEach((s) => { if (!s._loaded) tio.observe(s); });
  };

  /* one entry, set for the version: mode is how its group is set */
  const entryEl = (o, mode) => {
    const a = el("a", "e"); a.href = "#" + o.key; a.dataset.i = o.i; o.a = a;
    const g = o.g.id;
    if (mode && mode[0] === "E") return entryE(o, mode, a);
    if (mode && mode[0] === "F") return entryF(o, mode, a);
    if (g === "work") {
      a.classList.add("w");
      /* D pictures only its features; the other studies are words */
      const th = mode === "dwork" && !FEAT.has(o.k) ? null : thumb(o.k, mode === "tile" ? "we" : "");
      if (th) a.appendChild(th);
      if (mode === "tile") a.appendChild(el("span", "tc", '<span class="t">' + esc(o.label) + '</span> <span class="y">' + D.year(o.k) + "</span>"));
      else if (mode === "dwork" && FEAT.has(o.k)) {
        /* D: a line's lead study is a feature, set a size up with its
           picture butted to the name; every other study stays a row */
        a.classList.add("ft");
        /* each picture keeps its own proportion, within reason, at one height */
        if (th) th.style.setProperty("--r", Math.max(0.8, Math.min(1.6, ratio(th._f))).toFixed(3));
        /* the year after the name, floated to the column's edge on the
           name's last line (27 Sept review). Floated on the first line it
           cut that line short, so a long name broke as "Hill / Country
           home, / kitchen", and on a wide glass ran under the picture */
        a.appendChild(el("span", "tx", '<span class="t">' + esc(o.label) + '</span> <span class="y we">' + D.year(o.k) + "</span>"));
      } else if (mode === "inline") {
        /* running on as text: the picture never parts from the first word
           of its name, nor the year from the last */
        const words = clean(o.label).split(" "), first = words.shift();
        const t = el("span", "t"), hold = el("span", "hold");
        if (th) hold.appendChild(th);
        hold.appendChild(document.createTextNode(first)); t.appendChild(hold);
        if (words.length) t.appendChild(document.createTextNode(" " + words.join(" ")));
        a.replaceChildren(t, document.createTextNode("\u00a0"), el("span", "y we", String(D.year(o.k))));
      } else a.insertAdjacentHTML("beforeend", '<span class="t">' + esc(o.label) + '</span><span class="y we">' + D.year(o.k) + "</span>");
    } else if (g === "lines") {
      /* a line is a word: no square, no colour of its own (27 Sept) */
      const l = o.line;
      if (mode === "row") {
        a.classList.add("ln");
        a.appendChild(el("span", "nm", '<span class="t">' + esc(o.label) + "</span>"));
        const strip = el("span", "strip we");
        l.studies.filter((k) => D.study(k)).forEach((k) => { const th = thumb(k); if (th) { strip.appendChild(th); STRIPS.push(th); } });
        a.appendChild(strip);
      } else if (mode === "word") { a.classList.add("lw"); a.innerHTML = '<span class="t">' + esc(o.label) + "</span>"; }
      else if (mode === "dline") {
        /* D: the largest words on the page, with how many studies each holds */
        a.classList.add("ld");
        a.innerHTML = '<span class="t">' + esc(o.label) + '</span><span class="y we">' + l.studies.filter((k) => D.study(k)).length + "</span>";
      } else a.innerHTML = '<span class="t">' + esc(o.label) + "</span>";
    } else if (g === "figures" && mode === "dfig" && BIGFIG.includes(o.label)) {
      /* D: a handful of figures set large. The number is large and a noun
         after it stays at the size of the run, as a magazine sets a figure */
      const m = /^([~$]?[\d][\d,.]*[%+MKx]*)(.*)$/.exec(clean(o.label)) || [0, clean(o.label), ""];
      a.classList.add("fig", "bf");
      a.innerHTML = '<span class="t"><span class="fn">' + D.esc(m[1]) + "</span>" + (m[2] ? '<span class="fu">' + D.esc(m[2]) + "</span>" : "") + "</span>";
    } else {
      a.innerHTML = '<span class="t">' + esc(o.label) + "</span>";
      if (g === "figures") a.classList.add("fig");
    }
    return a;
  };
  /* a group: its small caps head and count over its entries. "run" and
     "wall" set the entries on as text with a middle dot between */
  const section = (id, mode) => {
    const g = G[id]; if (!g.items.length) return null;
    /* D's modes are the first version's list and run, with its own scale */
    const sec = el("section", "grp " + ({ dfig: "run dfig", dline: "list dline", dwork: "list dwork" }[mode] || mode)); sec.dataset.g = id;
    const h = el("h2", null, "<span>" + g.name + '</span><span class="n">' + g.items.length + "</span>");
    g.count = h.querySelector(".n"); sec.appendChild(h);
    const box = el("div", "items");
    g.items.forEach((o, j) => {
      const a = entryEl(o, mode);
      if (mode === "run" || mode === "wall" || mode === "dfig") {
        if (o.label.length <= 22) a.classList.add("nw");
        const big = a.classList.contains("bf");
        const it = el("span", "it" + (big ? " bf" : "")); it.appendChild(a);
        /* a figure set large stands on its own line, with no dot after it */
        if (j < g.items.length - 1 && !big) it.appendChild(el("span", "sep", "·"));
        box.appendChild(it); box.appendChild(document.createTextNode(" "));
      } else { box.appendChild(a); if (mode === "inline" || mode === "word") box.appendChild(document.createTextNode(" ")); }
    });
    sec.appendChild(box); return sec;
  };
  const block = (cls, kids) => { const d = el("div", cls); kids.filter(Boolean).forEach((k) => d.appendChild(k)); return d; };

  /* ════════════════════════════════════════════════════════════════════
     INDEX E, THE CONTENTS PAGE (27 Sept 2026, latest). He sent magazine
     contents pages (big numbers over titles, pictures under them, vertical
     rules between the columns, a dense list beside an airy feature) and
     asked to push the index: "a little more spacing in some spots to vary
     things - maybe vertical grid lines? maybe a few variations within
     each smaller section too? the 'mind' concept had some of that".

     So E is set as a contents page on a four-column grid, with a hairline
     rule in every gutter from top to foot, and numbered sections the way a
     magazine numbers its own ("01 LINES"):
     - 01 Lines: the six lines large down the first column, each with its
       sentence; beside them, across the other three columns, each line's
       lead study as a feature: the line over it, its year set large where
       a magazine sets the page number, its name, its picture at the
       column's width, its sentence and its discipline under.
     - 02 Work: the other twenty-four as a contents list, each name run to
       its year by a leader of dots, its discipline under it in grey.
     - 03 Years: each year large with a square for every study made in it,
       so the column is also a chart of the practice by year.
     - 04 About: the four sections, each with its first sentence.
     - 05 Figures: four figures set large, each with the sentence it comes
       from; the rest run on.
     - 06 Capabilities: the five the most studies list, a size up with
       their counts; the rest run on.
     - 07 Tools: the five the most studies list as a short bar chart; the
       rest run on.
     Every section has a rich setting and a dense one, the air falls in
     different places, and nothing is typed: the sentences are the
     studies', the lines' and About's own. The feature's type and picture
     are one entry, so it lights, locks and wires like any other.
     ════════════════════════════════════════════════════════════════════ */
  const LEAD_OF = {}; (DATA.lines || []).forEach((l, i) => { if (D.study(l.lead) && !LEAD_OF[l.lead]) LEAD_OF[l.lead] = { l, i }; });
  /* one feature swapped (1 Oct 2026), his "instead of highlighting the
     amber project let's show the Nordstrom personalization project - i
     think it's more relevant to the work i'm doing today". It takes
     Branding's place under a line it is on, Systems ("Design systems,
     internal tools and new ways of working"); Amber Shockey goes back to
     the work list. The index only: the Branding line still opens on its
     own lead */
  [["amber-shockey-co", "nordstrom-personalization", "systems"]].forEach(([was, k, tag]) => {
    const l = (DATA.lines || []).find((x) => x.tag === tag);
    if (!LEAD_OF[was] || LEAD_OF[k] || !D.study(k) || !l || !l.studies.includes(k)) return;
    LEAD_OF[k] = { l, i: LEAD_OF[was].i }; delete LEAD_OF[was];
  });
  const two = (n) => String(n).padStart(2, "0");
  /* a large word in a mask of its own, so it can rise into place the
     first time its section is seen (27 Sept, the load pass) */
  const mk = (html) => '<span class="mk"><span class="mi">' + html + "</span></span>";
  /* the sentence a figure comes from, the figure in ink inside it */
  const boldIn = (t, s) => { const i = t.indexOf(s); return i < 0 ? esc(t) : esc(t.slice(0, i)) + "<b>" + esc(s) + "</b>" + esc(t.slice(i + s.length)); };
  const figSource = (fig, key) => {
    const src = fig.src.find((x) => x.item.sent) || fig.src[0]; const it = src.item;
    /* the credit carries the figure's place, study and section: 26.03 */
    const credit = it.about ? ((aboutOf(it.sent || "") || {}).a || {}).name || "About" : it.k ? D.title(it.k) + " " + D.year(it.k) + (src.f && src.f.k === it.k ? "  " + D.loc(src.f) : "") : "";
    if (key && LINES[key]) return { html: boldIn(LINES[key], fig.s), credit };
    if (it.sent) {
      const i = it.sent.indexOf(fig.s);
      const html = i < 0 ? esc(it.sent) : esc(it.sent.slice(0, i)) + "<b>" + esc(fig.s) + "</b>" + esc(it.sent.slice(i + fig.s.length));
      return { html, credit };
    }
    return { label: it.label || "", html: esc(it.sub || ""), credit };
  };
  const TOPN = 5;
  const topBy = (id) => G[id].items.slice().sort((x, y) => y.rel.size - x.rel.size || x.label.localeCompare(y.label)).slice(0, TOPN);
  /* the five capabilities set large are chosen, not counted (27 Sept).
     Counting put the broadest first once entries reached further. His
     call: AI goes at the top, for the kind of role he is after (building
     AI tools and workflows a marketing team and its customers can use,
     at a company like Databricks); then the range behind it. In this
     order; a key that is missing is skipped and the count fills in */
  const FEATURED_CAPS = ["cap/ai-strategy", "cap/ai-integration", "cap/product-design", "cap/creative-direction", "cap/interior-design"];
  const featuredCaps = () => {
    const picked = FEATURED_CAPS.map((k) => KEYMAP.get(k)).filter((o) => o && o.g && o.g.id === "capabilities" && !isReel(o));
    return picked.concat(topBy("capabilities").filter((o) => !picked.includes(o) && !isReel(o))).slice(0, TOPN);
  };
  /* and the five tools set large, AI first, the same way (his "yes, AI
     tools first"). Their bars are sized against each other, not against
     the most-listed tool, so a chart of five AI tools does not read as
     five tools barely used */
  const FEATURED_TOOLS = ["tool/claude-code", "tool/claude", "tool/gemini", "tool/openai", "tool/supabase-pgvector"];
  let toolMax = 0;
  const featuredTools = () => {
    /* a tool shown as a reel (Claude Code, under ?reels=on) leads the
       section from its reel and is not set twice; the bars under it are
       then the other AI tools alone, with no count-led filler, since a
       Photoshop at 18 would shrink them back to barely used */
    const picked = FEATURED_TOOLS.map((k) => KEYMAP.get(k)).filter((o) => o && o.g && o.g.id === "tools" && !isReel(o));
    const fill = REEL_KEYS.some((k) => FEATURED_TOOLS.includes(k)) ? [] : topBy("tools").filter((o) => !picked.includes(o) && !isReel(o));
    const list = picked.concat(fill).slice(0, TOPN);
    toolMax = Math.max(1, ...list.map((o) => o.rel.size));
    return list;
  };
  const entryE = (o, mode, a) => {
    const g = o.g.id;
    if (mode === "Eline") {
      const l = o.line, i = (DATA.lines || []).indexOf(l);
      a.classList.add("el");
      const n = l.studies.filter((k) => D.study(k)).length;
      a.innerHTML = '<span class="kk caps"><span>' + two(i + 1) + "</span>" + (CNT_UP ? '<span class="cnt">' + n + "</span>" : "") + "</span>" +
        '<span class="nr"><span class="t">' + mk(esc(o.label)) + "</span>" + (CNT_UP ? "" : '<sup class="cnt">' + n + "</sup>") + '</span><span class="dk">' + esc(l.sentence) + "</span>";
      a.style.setProperty("--i", i);
    } else if (mode === "Efeat") {
      const s = D.study(o.k), L = (EDL && EDL[o.k]) || LEAD_OF[o.k];
      a.classList.add("w", "ef");
      /* .nr is the name's own row, so a mark can fill the cell around it */
      a.innerHTML = '<span class="kk caps"><span>' + esc(LBL(L ? L.l.name : "")) + '</span><span class="wn">' + D.num(o.k) + '</span></span><span class="fy">' + mk(D.year(o.k)) + '</span><span class="nr"><span class="t">' + esc(o.label) + "</span></span>";
      /* the picture first, then the name (1 Oct 2026, his "can we try
         moving the image first, then headline - flipping them. it might
         be a little cleaner"): under the line's label, over its name */
      const th = thumb(o.k, "fth");
      if (th) { th.style.setProperty("--r", Math.max(0.78, Math.min(1.5, ratio(th._f))).toFixed(3)); a.insertBefore(th, a.querySelector(".nr")); }
      if (s && s.fact) a.appendChild(el("span", "dk", esc(s.fact)));
      if (s && s.s) a.appendChild(el("span", "cr caps", esc(LBL(s.s))));
    } else if (mode === "Ework") {
      const s = D.study(o.k);
      a.classList.add("w", "ew");
      /* a room's name already carries its discipline ("Hill Country home,
         kitchen"), so its credit would say it twice */
      const credit = s && s.s && D.title(o.k) === s.t ? '<span class="cr">' + esc(s.s) + "</span>" : "";
      /* the study's number leads its row, as a figure's does in a picture index */
      a.innerHTML = '<span class="er"><span class="wn">' + D.num(o.k) + '</span><span class="t">' + esc(o.label) + '</span><span class="ld"></span><span class="y we">' + D.year(o.k) + "</span></span>" + credit;
    } else if (mode === "Eyear") {
      a.classList.add("ey");
      a.innerHTML = '<span class="t">' + mk(esc(o.label)) + '</span><span class="pips" aria-hidden="true">' + [...Array(o.rel.size)].map((_, j) => '<i style="--d:' + j + '"></i>').join("") + "</span>";
    } else if (mode === "Ereel") {
      /* the reel stands where a feature's picture would, between its kind
         and its name; marked on its name's row, as an About section is */
      const kind = { capabilities: "Capability", tools: "Tool", credits: "Worked with" }[g] || "";
      a.classList.add("ea", "ereel");
      a.innerHTML = '<span class="kk caps"><span>' + esc(LBL(kind)) + '</span><span class="wn">' + o.rel.size + "</span></span>";
      const box = el("span", "rl"), r = document.createElement("sizzle-reel");
      r.setAttribute("aspect", "1.4"); r.setAttribute("radius", "var(--pr, 4px)"); r.setAttribute("offset", String(REELS.length * 3));
      box.appendChild(r); a.appendChild(box); REELS.push({ a, r, o });
      a.appendChild(el("span", "nr", '<span class="t">' + esc(o.label) + "</span>"));
      if (LINES[o.key]) a.appendChild(el("span", "dk", twoTone(LINES[o.key])));
    } else if (mode === "Eabout") {
      a.classList.add("ea"); if (o.room) a.href = "#study/" + o.room;
      a.innerHTML = '<span class="nr"><span class="t">' + esc(o.label) + '</span></span><span class="dk">' + esc(o.about.lede || "") + "</span>";
    } else if (mode === "Efig") {
      const m = /^([~$]?[\d][\d,.]*[%+MKx]*)(.*)$/.exec(clean(o.label)) || [0, clean(o.label), ""];
      const src = figSource(o.fig, o.key);
      a.classList.add("fig", "efig"); if (m[0] && /^[~$]?\d/.test(m[1])) a.classList.add("fnum");
      a.innerHTML = '<span class="nr"><span class="t"><span class="fn">' + mk(D.esc(m[1])) + "</span>" + (m[2] ? '<span class="fu">' + D.esc(m[2]) + "</span>" : "") + "</span></span>" +
        (src.label ? '<span class="kk caps">' + esc(LBL(src.label)) + "</span>" : "") + (src.html ? '<span class="dk">' + src.html + "</span>" : "") +
        (src.credit ? '<span class="cr caps">' + esc(LBL(src.credit)) + "</span>" : "");
    } else if (mode === "Ecap") {
      a.classList.add("ecap");
      a.innerHTML = '<span class="t">' + esc(o.label) + '</span><sup class="cnt">' + o.rel.size + "</sup>";
    } else if (mode === "Ecred") {
      /* a credit: its name in the work list's type, or its mark under
         ?credits=marks; one that reaches no study yet cannot be opened */
      const c = o.credit || {};
      a.classList.add("ecap", "ecrd");
      if (!o.rel.size) a.classList.add("bare");
      a.innerHTML = CREDM === "marks" && c.src
        ? '<span class="t"><img src="' + D.esc(c.src) + '" alt="' + esc(o.label) + '" decoding="async" style="--mh:' + (c.height || 15) + "px\"" + (c.asis ? ' class="asis"' : "") + "></span>"
        : '<span class="t">' + esc(o.label) + "</span>";
    } else if (mode === "Etool") {
      const max = toolMax || Math.max(...G.tools.items.map((x) => x.rel.size));
      a.classList.add("etool");
      a.innerHTML = '<span class="er"><span class="t">' + esc(o.label) + '</span><span class="cnt">' + o.rel.size + '</span></span><span class="bar" aria-hidden="true"><i style="width:' +
        (o.rel.size / max * 100).toFixed(1) + '%"></i></span>';
    } else {
      a.innerHTML = '<span class="t">' + esc(o.label) + "</span>";
      if (g === "figures") a.classList.add("fig");
    }
    return a;
  };
  const headE = (n, id, name) => {
    const g = G[id];
    const h = el("h2", "eh", '<span><b>' + n + "</b>" + esc(LBL(name || g.name)) + '</span><span class="n">' + g.items.length + "</span>");
    g.count = h.querySelector(".n");
    return h;
  };
  /* a run of entries set on as text, a middle dot between */
  /* ?weights=on, tightened (8 Nov 2026, his "maybe we dont use heavy and we
     dont use italics"): Regular, Capitals and Condensed take turns, no two
     neighbours alike. ?weights=all keeps the first try with Heavy and italics */
  const WQ = new URLSearchParams(location.search).get("weights");
  const WEIGHTS = WQ === "on" || WQ === "all";
  if (WEIGHTS) document.documentElement.dataset.weights = "on";
  /* ?weights=cloud (8 Nov 2026, his "is there a way to get this type of vibe
     worked into any of the sections", Chapters' cloud): one cut, entries in
     ink and grey by turns, and every fourth a small picture of a study it
     touches set inline before it, the way the rooms set theirs */
  const CLOUD = WQ === "cloud";
  if (CLOUD) document.documentElement.dataset.weights = "cloud";
  const CLOUD_USED = new Set();
  const WSEQ = WQ === "all" ? ["h", "r", "n", "i", "c", "hi", "r", "h", "i", "n", "c", "r", "hi", "h"] : ["r", "n", "c", "r", "c", "n"];
  const WOFF = {};
  const runE = (items, cls) => {
    const box = el("div", "erun" + (cls ? " " + cls : ""));
    items.forEach((o, j) => {
      const a = entryEl(o, "Erun"); if (o.label.length <= 22) a.classList.add("nw");
      /* THREE, ?weights=on (8 Nov 2026, his "maybe then we'll try some varying
         font weights and such like the image attached", Credits' runs): each
         entry takes the next Avenir cut in turn */
      if (WEIGHTS) a.classList.add("w-" + WSEQ[(j + (WOFF[cls] || 0)) % WSEQ.length]);
      const it = el("span", "it");
      if (CLOUD) {
        a.classList.add(j % 2 ? "c-g" : "c-i");
        if (j % 4 === 0) {
          const ks = [...(o.rel || [])].filter((k) => leadOf(k));
          const k = ks.find((x) => !CLOUD_USED.has(x)) || ks[0];
          if (k) { CLOUD_USED.add(k); const t = thumb(k, "rth"); if (t) it.appendChild(t); }
        }
      }
      it.appendChild(a);
      if (j < items.length - 1) it.appendChild(el("span", "sep", "·"));
      box.appendChild(it); box.appendChild(document.createTextNode(" "));
    });
    return box;
  };
  /* a section of the contents: a group's entries, set by E, spanning some
     of the four columns */
  /* ?acc=on (8 Nov 2026, his "for the labels - wondering if we try what we
     did on one of the other versions where it's an accordion?! and maybe
     this is where we can work in a big popped number"): a section's head is
     a row you press, its count a big number (Bodoni, or Avenir with
     ?num=sans), and what it holds folds away under it. What I Make stays
     open; ?acc=open starts every section open. */
  const ACCQ = new URLSearchParams(location.search).get("acc");
  const ACC = ACCQ === "on" || ACCQ === "open" || ACCQ === "shut";
  if (ACC) { HTML.dataset.acc = "on"; HTML.dataset.num = new URLSearchParams(location.search).get("num") === "sans" ? "sans" : "serif"; }
  /* TWELVE (10 Nov 2026, lab copy at toc-explore/twelve; his "what changes
     would it make to continue to elevate, refine, more negative space, more
     editorial ... the two column with accordion"). ?t=tuned is the same page
     with twelve.css's tune on it, nothing moved. ?t=order builds the index in
     one reading order (buildOrder, below): each section a band the full
     width of the index, its body in two columns of its own. ?fold=ref starts
     the reference sections folded, so the page opens as a contents page.
     ?ed=all|brand|product|place adds the editions (EDITIONS, below) */
  const TQ = new URLSearchParams(location.search).get("t");
  const T12 = TQ === "tuned" || TQ === "order" ? TQ : "";
  if (T12) HTML.dataset.t = T12;
  const INORDER = T12 === "order";
  const FOLD_REF = new URLSearchParams(location.search).get("fold") === "ref";
  /* ?hd=: the section head's count as something other than the big serif
     number (10 Nov 2026, his "are the big script numbers too 'typical'? is
     there another element that could be interesting, make sense, be clever
     and add a little flare? some sort of tab? tag? could be a san serif
     too"). tab: the label on a divider tab that steps along the rule, one
     step a section; tag: the count in a small pill that fills with the
     share in play; marks: the count as tally marks, one stroke an entry,
     each lit with its entry; figure: the count set as the index sets its
     figures. dressHeads() and headLit() below */
  const HDQ = new URLSearchParams(location.search).get("hd");
  const HD = T12 && ["tab", "tag", "marks", "figure"].includes(HDQ) ? HDQ : "";
  if (HD) HTML.dataset.hd = HD;
  /* EDITIONS (?ed=, with ?t=order): the cover's statement says "design across
     brand, product and place", and the studies split that way with almost no
     overlap (Campaigns and Branding 19, Apps and Systems 7, Interiors 8;
     three in both brand and product, place shares none). An edition is the
     same index edited for one of the three: its own six lead studies, only
     the entries its studies reach, the counts to match, and its own section
     order. All is the whole index. Each has its own address (?ed=place).
     The six leads of each edition are picks to be replaced by his own */
  const EDS = ["all", "brand", "product", "place"];
  const EDQ = (new URLSearchParams(location.search).get("ed") || "").toLowerCase();
  let ED = INORDER && EDS.includes(EDQ) ? EDQ : "";
  if (ED) HTML.dataset.ed = ED;
  const ED_OWN = { brand: ["creative", "branding"], product: ["app", "systems"], place: ["interiors"] };
  const ED_LEADS = {
    brand: ["robert-rodriguez", "ivy-park", "capitan-boot-co", "amber-shockey-co", "loved-by-nordstrom", "neiman-marcus"],
    product: ["sally-os", "arc", "nordstrom-personalization", "dsc", "sizzle", "sally-design-system"],
    place: ["hill-country-kitchen", "fairview-sitting", "hill-country-bath", "chalet", "hill-country-living", "fairview-entry"],
  };
  /* what an edition puts straight after the work, and opens when the rest is folded */
  const ED_SIG = { brand: "capabilities", product: "tools", place: "credits" };
  const edLines = () => (ED && ED_OWN[ED] ? (DATA.lines || []).filter((l) => ED_OWN[ED].includes(l.tag)) : []);
  let EDL = null; /* the edition's leads, as LEAD_OF holds the index's own: study -> { l: its line, i: its place } */
  const ACC_PLUS = '<svg class="apm" viewBox="0 0 20 20" aria-hidden="true"><path d="M10 3v14M3 10h14" fill="none" stroke="currentColor" stroke-width="1.25"/></svg>';
  const accToggle = (c, open) => {
    const h = c.querySelector(":scope > h2.eh"), inner = c.querySelector(":scope > .accb > .acci");
    if (open) { inner.hidden = false; inner.inert = false; void inner.offsetHeight; }
    c.classList.toggle("shut", !open); h.setAttribute("aria-expanded", open ? "true" : "false");
    const done = () => { if (c.classList.contains("shut")) { inner.hidden = true; inner.inert = true; } if (window.XREF && XREF.rewire) XREF.rewire(); };
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) done(); else c.querySelector(":scope > .accb").addEventListener("transitionend", done, { once: true });
    if (window.XREF && XREF.rewire) setTimeout(XREF.rewire, 60);
  };
  const cellE = (id, span, kids, cls) => {
    const c = el("section", "grp ec" + (cls ? " " + cls : "")); c.dataset.g = id; c.style.setProperty("--span", span);
    const ks = kids.filter(Boolean);
    if (ACC && ks[0] && ks[0].matches && ks[0].matches("h2.eh")) {
      const h = ks[0]; c.appendChild(h); c.classList.add("acc");
      h.insertAdjacentHTML("beforeend", '<span class="bign" aria-hidden="true">' + G[id].items.length + "</span>" + ACC_PLUS);
      h.setAttribute("role", "button"); h.tabIndex = 0;
      const box = el("div", "accb"), inner = el("div", "acci"); box.appendChild(inner); c.appendChild(box);
      ks.slice(1).forEach((k) => inner.appendChild(k));
      /* every section starts open so the columns pack on their real heights
         (8 Nov 2026, his "when they are all closed on load a bunch of them
         landed in the same column and it doesnt rewrap"); ?acc=shut folds
         all but What I Make on load */
      const open = INORDER && FOLD_REF ? id === "lines" || id === "work" || (ED && ED_SIG[ED] === id) : ACCQ !== "shut" || id === "lines";
      if (!open) { c.classList.add("shut"); inner.hidden = true; inner.inert = true; }
      h.setAttribute("aria-expanded", open ? "true" : "false");
      h.addEventListener("click", () => accToggle(c, c.classList.contains("shut")));
      h.addEventListener("keydown", (ev) => { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); accToggle(c, c.classList.contains("shut")); } });
      return c;
    }
    ks.forEach((k) => c.appendChild(k)); return c;
  };
  /* E is masonry now (27 Sept, his "what if we got rid of these gaps in
     the TOC so it felt more masonry and things were connected a bit
     more?"): four columns that each run on, with no row waiting for its
     tallest cell. The lines head the first column and the six lead
     studies the other three, two each, staggered; then Work, Years,
     About, Figures, Capabilities and Tools each go to whichever column is
     shortest when its turn comes (packE, measured), so the columns close
     up and end near one another. A phone reads the same blocks as one
     column in this order. */
  /* TWELVE, ?t=order: the two-column accordion read in one order. Every
     section is a band across the whole index, its head a row of a contents
     page (label, plus, the count big at the right), its body set in two
     columns of its own: plates first (lead studies, reels), then the lead
     entries, then the run. Nothing is packed by height, so a section that
     folds or opens never sends another to a different column (8 Nov, his
     "a bunch of them landed in the same column and it doesnt rewrap").
     The order is the page's argument: what I make, the work, what it took
     (capabilities, figures, tools), who is behind it, and the years last
     (29 Oct, his "featuring the years makes some work feel old") */
  const buildOrder = (wrap) => {
    HTML.dataset.cols = 2;
    const mas = el("div", "emas"); wrap.appendChild(mas);
    const col = el("div", "ecol"); mas.appendChild(col);
    /* the edition: the studies of its lines, or none for the whole index */
    const ls = edLines(), E = ls.length ? new Set(ls.flatMap((l) => l.studies)) : null;
    const reach = (o) => (E ? [...(o.rel || [])].filter((k) => E.has(k)).length : o.rel ? o.rel.size : 0);
    const inE = (o) => !E || reach(o) > 0;
    EDL = null;
    if (E) {
      /* an entry the edition leaves out has no element, so nothing lights or wires to one from the last build */
      ENTRIES.forEach((x) => { x.a = null; });
      EDL = {}; ED_LEADS[ED].forEach((k, i) => { const l = ls.find((x) => x.studies.includes(k)); if (l && WORK[k]) EDL[k] = { l, i }; });
    }
    const LEADS = EDL || LEAD_OF;
    const reels = (g) => G[g].items.filter((o) => isReel(o) && inE(o)).sort((x, y) => REEL_KEYS.indexOf(x.key) - REEL_KEYS.indexOf(y.key)).map((o) => entryEl(o, "Ereel"));
    /* an edition's lead entries: his chosen ones that it reaches, then the ones it reaches most */
    const leadsOf = (picked, id, n) => {
      if (!E) return picked;
      const mine = picked.filter(inE);
      const more = G[id].items.filter((o) => inE(o) && !isReel(o) && !mine.includes(o)).sort((x, y) => reach(y) - reach(x) || x.label.localeCompare(y.label));
      return mine.concat(more).slice(0, n);
    };
    const S = {}, N = {};
    const band = (id, kids, cls) => { S[id] = cellE(id, 1, [headE("00", id), ...kids], cls); return S[id]; };

    const lines = el("div", "elines");
    G.lines.items.forEach((o) => {
      const a = entryEl(o, "Eline"); lines.appendChild(a);
      if (!E) return;
      const c = a.querySelector(".cnt"); if (c) c.textContent = reach(o);
      if (!ED_OWN[ED].includes(o.line && o.line.tag)) a.classList.add("ed-off");
    });
    band("lines", [lines], "c-lines"); N.lines = E ? ls.length : G.lines.items.length;

    /* the six lead studies open Work as three pairs of plates, then the rest as the list */
    const leads = el("div", "eleads");
    G.work.items.filter((o) => LEADS[o.k]).sort((x, y) => LEADS[x.k].i - LEADS[y.k].i).forEach((o) => leads.appendChild(entryEl(o, "Efeat")));
    const wl = el("div", "elist"); G.work.items.filter((o) => !LEADS[o.k] && inE(o)).sort((x, y) => D.num(y.k).localeCompare(D.num(x.k))).forEach((o) => wl.appendChild(entryEl(o, "Ework")));
    band("work", [leads, wl.children.length ? wl : null], "c-work"); N.work = leads.children.length + wl.children.length;

    const tc = leadsOf(featuredCaps(), "capabilities", TOPN), tt = leadsOf(featuredTools(), "tools", 4);
    const cl = el("div", "ecaps"); tc.forEach((o, i) => { const a = entryEl(o, "Ecap"); a.style.setProperty("--d", i); if (E) { const c = a.querySelector(".cnt"); if (c) c.textContent = reach(o); } cl.appendChild(a); });
    const crun = G.capabilities.items.filter((o) => !tc.includes(o) && !isReel(o) && inE(o));
    band("capabilities", [...reels("capabilities"), cl, crun.length ? runE(crun) : null]); N.capabilities = G.capabilities.items.filter(inE).length;

    const big = G.figures.items.filter((o) => BIGFIG.includes(o.label) && inE(o)).sort((x, y) => BIGFIG.indexOf(x.label) - BIGFIG.indexOf(y.label));
    const bl = el("div", "ebig"); big.forEach((o, i) => { const a = entryEl(o, "Efig"); a.style.setProperty("--i", i); bl.appendChild(a); });
    const frun = G.figures.items.filter((o) => !big.includes(o) && inE(o));
    band("figures", [big.length ? bl : null, frun.length ? runE(frun) : null]); N.figures = G.figures.items.filter(inE).length;

    const tl = el("div", "etools"); tt.forEach((o, i) => { const a = entryEl(o, "Etool"); a.style.setProperty("--d", i); if (E) { const c = a.querySelector(".cnt"); if (c) c.textContent = reach(o); } tl.appendChild(a); });
    const trun = G.tools.items.filter((o) => !tt.includes(o) && !isReel(o) && inE(o));
    const tr = reels("tools"); if (!tr.length) tl.classList.add("wide");
    band("tools", [...tr, tl, trun.length ? runE(trun) : null]); N.tools = G.tools.items.filter(inE).length;

    const al = el("div", "eabout"); G.about.items.forEach((o) => al.appendChild(entryEl(o, "Eabout")));
    band("about", [al]); N.about = G.about.items.length;

    const creds = G.credits.items.filter((o) => (E ? reach(o) > 0 : true));
    if (creds.length) {
      const cr = el("div", "ecred"); creds.filter((o) => !isReel(o)).forEach((o) => cr.appendChild(entryEl(o, "Ecred")));
      const rr = reels("credits"); if (!rr.length) cr.classList.add("wide");
      band("credits", [...rr, cr]); N.credits = creds.length;
    }

    const yl = el("div", "eyears"); G.years.items.filter(inE).forEach((o, i) => { const a = entryEl(o, "Eyear"); a.style.setProperty("--i", i); yl.appendChild(a); });
    band("years", [yl]); N.years = yl.children.length;

    /* the order: an edition's own section follows the work */
    const DEF = ["lines", "work", "capabilities", "figures", "tools", "about", "credits", "years"];
    const sig = E && ED_SIG[ED];
    const ord = sig ? ["lines", "work", sig].concat(DEF.filter((id) => !["lines", "work", sig].includes(id))) : DEF;
    ord.filter((id) => S[id]).forEach((id, i) => {
      const c = S[id]; c.style.order = i; col.appendChild(c);
      const b = c.querySelector("h2.eh b"); if (b) b.textContent = two(i + 1);
      c.querySelectorAll(":scope > h2.eh > :is(.n, .bign)").forEach((n) => { n.textContent = N[id]; });
      if (E && !N[id]) c.hidden = true;
    });
    return wrap;
  };
  const buildE = () => {
    const wrap = el("div", "eg");
    if (INORDER && !TAB()) return buildOrder(wrap);
    /* TAB: two columns on a phone's strip, the desk's four halved */
    /* THREE (8 Nov 2026, lab copy at toc-explore/three): his "what if we took
       the exact live version now and made the TOC side 3 columns instead of
       4 and everything could get a little larger?" Two rules, three columns */
    /* ?cols=2 (8 Nov 2026, his "what would 2 columns look like?"): one rule,
       two columns, the leads alternating sides as a phone's strip has them */
    const NC = new URLSearchParams(location.search).get("cols") === "2" ? 2 : 3;
    HTML.dataset.cols = NC;
    (TAB() || NC === 2 ? ["vr1"] : ["vr1", "vr2"]).forEach((v) => wrap.appendChild(el("i", "vr " + v)));
    const mas = el("div", "emas"); wrap.appendChild(mas);
    const cols = (TAB() || NC === 2 ? [0, 1] : [0, 1, 2]).map(() => { const c = el("div", "ecol"); mas.appendChild(c); return c; });
    let order = 0;
    const put = (node, ci) => { node.style.order = order++; if (ci != null) cols[ci].appendChild(node); else { node.classList.add("pk"); cols[0].appendChild(node); } return node; };

    /* 01 Lines, and each line's lead study as a feature */
    const lines = el("div", "elines"); G.lines.items.forEach((o) => lines.appendChild(entryEl(o, "Eline")));
    put(cellE("lines", 1, [headE("01", "lines"), lines], "c-lines"), 0);
    G.work.items.filter((o) => LEAD_OF[o.k]).sort((x, y) => LEAD_OF[x.k].i - LEAD_OF[y.k].i)
      .forEach((o, i) => { const c = cellE("work", 1, [entryEl(o, "Efeat")], "c-feat"); c.dataset.tx = "lead-" + LEAD_OF[o.k].l.tag; put(c, TAB() || NC === 2 ? (i % 2 ? 0 : 1) : 1 + (i % 2)); });

    /* the rest, packed where there is room */
    /* the list counts down by the studies' numbers, so the column reads
       as a picture index does (27 Sept, the locators) */
    const wl = el("div", "elist"); G.work.items.filter((o) => !LEAD_OF[o.k]).sort((x, y) => D.num(y.k).localeCompare(D.num(x.k))).forEach((o) => wl.appendChild(entryEl(o, "Ework")));
    put(cellE("work", 1, [headE("02", "work"), wl]));
    const yl = el("div", "eyears"); G.years.items.forEach((o, i) => { const a = entryEl(o, "Eyear"); a.style.setProperty("--i", i); yl.appendChild(a); });
    put(cellE("years", 1, [headE("03", "years"), yl]));
    const al = el("div", "eabout"); G.about.items.forEach((o) => al.appendChild(entryEl(o, "Eabout")));
    put(cellE("about", 1, [headE("04", "about"), al]));
    const big = G.figures.items.filter((o) => BIGFIG.includes(o.label)).sort((x, y) => BIGFIG.indexOf(x.label) - BIGFIG.indexOf(y.label));
    const bl = el("div", "ebig"); big.forEach((o, i) => { const a = entryEl(o, "Efig"); a.style.setProperty("--i", i); bl.appendChild(a); });
    put(cellE("figures", 1, [headE("05", "figures"), bl, runE(G.figures.items.filter((o) => !big.includes(o)))]));
    const tc = featuredCaps(), tt = featuredTools();
    const reels = (g) => G[g].items.filter(isReel).sort((x, y) => REEL_KEYS.indexOf(x.key) - REEL_KEYS.indexOf(y.key)).map((o) => entryEl(o, "Ereel"));
    const cl = el("div", "ecaps"); tc.forEach((o, i) => { const a = entryEl(o, "Ecap"); a.style.setProperty("--d", i); cl.appendChild(a); });
    put(cellE("capabilities", 1, [headE("06", "capabilities"), cl, ...reels("capabilities"), runE(G.capabilities.items.filter((o) => !tc.includes(o) && !isReel(o)))]));
    const tl = el("div", "etools"); tt.forEach((o, i) => { const a = entryEl(o, "Etool"); a.style.setProperty("--d", i); tl.appendChild(a); });
    put(cellE("tools", 1, [headE("07", "tools"), ...reels("tools"), tl, runE(G.tools.items.filter((o) => !tt.includes(o) && !isReel(o)))]));
    /* 08 the credits (30 Sept 2026, his "we need the section that
       currently says 'Worked with, spotted by & featured in.' showing the
       brands"): the live footer's own list, in its order, a cell each,
       as entries since his "yes link them in the index too" */
    if (G.credits.items.length) {
      const cl = el("div", "ecred"); G.credits.items.filter((o) => !isReel(o)).forEach((o) => cl.appendChild(entryEl(o, "Ecred")));
      put(cellE("credits", 1, [headE("08", "credits"), ...reels("credits"), cl]));
    }
    return wrap;
  };
  /* where the blocks still to place go: every way of sending them to the
     four columns (each column keeps them in reading order) is tried, and
     the one whose tallest column is shortest wins, then the one whose
     columns end nearest one another. Six blocks over four columns is
     4,096 tries of simple sums, measured once. A phone reads them as one
     column, in order, so there it only puts them back */
  const packE = () => {
    const mas = IDX.querySelector(".emas"); if (!mas) return;
    const cols = [...mas.children];
    const rest = [...mas.querySelectorAll(".grp.ec.pk")].sort((a, b) => a.style.order - b.style.order);
    rest.forEach((b) => b.remove());
    if (phone()) { rest.forEach((b) => cols[0].appendChild(b)); return; }
    const gap = parseFloat(getComputedStyle(cols[0]).rowGap) || 0;
    const base = cols.map((c) => c.offsetHeight);
    const hs = rest.map((b) => { cols[0].appendChild(b); const h = b.offsetHeight; b.remove(); return h; });
    const n = rest.length, m = cols.length;
    let best = null;
    for (let code = 0; n <= 8 && code < m ** n; code++) {
      const H = base.slice(); let c = code;
      for (let i = 0; i < n; i++) { const ci = c % m; c = Math.floor(c / m); H[ci] += (H[ci] > 0 ? gap : 0) + hs[i]; }
      const mx = Math.max(...H), spread = mx - Math.min(...H);
      if (!best || mx < best.mx - 0.5 || (Math.abs(mx - best.mx) <= 0.5 && spread < best.spread)) best = { code, mx, spread };
    }
    let c = best ? best.code : 0;
    rest.forEach((b) => { const ci = best ? c % m : cols.indexOf(cols.reduce((x, y) => (y.offsetHeight < x.offsetHeight - 1 ? y : x), cols[0])); c = Math.floor(c / m); cols[ci].appendChild(b); });
  };
  /* ════════════════════════════════════════════════════════════════════
     INDEX F, THE BACK OF THE BOOK (27 Sept 2026, a lever pull). His
     "i want to keep 'pulling the lever'", with a catalogue's picture
     index (numbers and pages in columns), a magazine's A to Z index
     (a legend of kinds, each name with its page), 1/1 Studio's numbered
     index and Exe's related row beside it; and his own reading of the
     page, "a table of contents and an index mixed into one".

     So F is both, as a book has them: the contents first, the thirty
     studies counting down by number with their year and discipline; then
     the index, every line, capability, tool, figure and About section
     from A to Z under its letter, marked by kind with a shape (no
     colour), each with its locators the way a book gives page numbers:
     a study's number, or its number and section (26.02) where the index
     knows the place. A locator opens the study there; a name opens its
     shelf, as everywhere. Years are the contents' own column.
     ════════════════════════════════════════════════════════════════════ */
  const KIND = { lines: ["\u25C6", "Line"], capabilities: ["\u25CF", "Capability"], tools: ["\u25CB", "Tool"], figures: ["\u25A0", "Figure"], about: ["\u25B2", "About"] };
  /* an entry's locators: each of its studies once, oldest first, at the
     sections the index knows, else the study alone */
  const locatorsF = (o) => {
    if (!o.rel) return [];
    const ks = [...o.rel].filter((k) => D.study(k)).sort((a, b) => D.num(a).localeCompare(D.num(b)));
    const out = [];
    ks.forEach((k) => {
      const ls = ["capabilities", "tools", "figures"].includes(o.g.id) ? locsOf(o, k) : [];
      if (ls.length) ls.forEach((l) => out.push({ k, at: l.at, t: D.num(k) + "." + l.s }));
      else out.push({ k, at: null, t: D.num(k) });
    });
    return out;
  };
  const entryF = (o, mode, a) => {
    if (mode === "Fwork") {
      const s = D.study(o.k) || {};
      a.classList.add("w", "fw");
      a.innerHTML = '<span class="fn">' + D.num(o.k) + '</span><span class="fy">' + D.year(o.k) + '</span><span class="fx"><span class="t">' + esc(o.label) + "</span>" +
        (s.s ? '<span class="fd">' + esc(s.s) + "</span>" : "") + "</span>";
      return a;
    }
    const kind = KIND[o.g.id] || ["", ""];
    a.classList.add("ft");
    const ls = locatorsF(o);
    a.innerHTML = '<span class="fk" title="' + kind[1] + '">' + kind[0] + '</span><span class="fx"><span class="t">' + esc(nameOf(o)) + "</span>" +
      (ls.length ? '<span class="fl">' + ls.map((l) => '<span class="floc" data-k="' + D.esc(l.k) + '"' + (l.at ? ' data-at="' + D.esc(l.at) + '"' : "") + ' title="' + esc(D.title(l.k)) + '">' + l.t + "</span>").join(", ") + "</span>" : "") + "</span>";
    return a;
  };
  const headF = (n, name, count) => el("h2", "fh", "<span><b>" + n + "</b>" + esc(name) + '</span><span class="n">' + count + "</span>");
  const buildF = () => {
    const wrap = el("div", "fg");
    wrap.appendChild(el("div", "flegend caps", Object.values(KIND).map(([m, n]) => "<span><i>" + m + "</i>" + n + "</span>").join("")));
    const body = el("div", "fbody");
    /* 01 Contents: the studies, counting down by number */
    const con = el("section", "grp fcon"); con.dataset.g = "work";
    con.appendChild(headF("01", "Contents", G.work.items.length));
    const rows = el("div", "frows");
    G.work.items.slice().sort((x, y) => D.num(y.k).localeCompare(D.num(x.k))).forEach((o) => rows.appendChild(entryEl(o, "Fwork")));
    con.appendChild(rows); body.appendChild(con);
    /* 02 Index: everything else, A to Z, under its letter */
    const terms = ["lines", "capabilities", "tools", "figures", "about"].flatMap((g) => G[g].items);
    const sortKey = (o) => clean(nameOf(o)).toLowerCase().replace(/^[^a-z0-9]+/, "");
    terms.sort((x, y) => sortKey(x).localeCompare(sortKey(y), "en", { numeric: true }));
    const idx = el("section", "grp findex"); idx.dataset.g = "index";
    idx.appendChild(headF("02", "Index", terms.length));
    const cols = el("div", "fcols");
    let letter = null, block = null;
    terms.forEach((o) => {
      const c = sortKey(o).charAt(0); const L = /[a-z]/.test(c) ? c.toUpperCase() : "0\u20139";
      if (L !== letter) { letter = L; block = el("div", "fblock"); block.appendChild(el("div", "flh", L)); cols.appendChild(block); }
      block.appendChild(entryEl(o, "Fterm"));
    });
    idx.appendChild(cols); body.appendChild(idx);
    wrap.appendChild(body);
    return wrap;
  };
  const LAYOUT = {
    a: () => [section("lines", "row"), section("work", "sheet"), section("figures", "wall"),
      block("fine", [section("about", "list"), section("years", "run"), section("capabilities", "run"), section("tools", "run")])],
    b: () => [section("lines", "inline"), section("work", "inline"), section("about", "run"), section("years", "run"),
      section("figures", "run"), section("capabilities", "run"), section("tools", "run")],
    c: () => [section("lines", "word"), section("work", "tile"),
      block("fine", [section("about", "list"), section("years", "run"), section("figures", "run"), section("capabilities", "run"), section("tools", "run")])],
    d: () => [block("dcols", [section("lines", "dline"), section("work", "dwork"), section("about", "list"), section("years", "run"),
      section("capabilities", "run"), section("tools", "run"), section("figures", "dfig")])],
    e: () => [buildE()],
    f: () => [buildF()],
  };
  const buildIndex = () => {
    THUMBS = []; STRIPS = []; REELS = [];
    GROUPS.forEach((g) => { g.count = null; });
    const markIn = IDX.contains(MARK);
    IDX.replaceChildren();
    /* the mark heads the index alone. The four rows of switches that sat
       beside it (Index, Mark, Texture, Motion) came off with his "let's
       go ahead and remove these options so we can start to see how the
       final site will look" (27 Sept): the page shows its settled
       choices, E, grey, the texture on and wipe. The others still answer
       to ?index=, ?mark=, ?texture= and ?motion=, and to XREF in the
       console, for comparing */
    const top = el("div", "ixtop");
    if (markIn) top.appendChild(MARK);
    if (ED && IX === "e" && !TAB()) {
      const sw = el("div", "edsw caps", '<span class="edl">Edition</span>' + EDS.map((x) => '<button type="button" data-ed="' + x + '" aria-pressed="' + (x === ED) + '">' + x[0].toUpperCase() + x.slice(1) + "</button>").join(""));
      sw.setAttribute("role", "group"); sw.setAttribute("aria-label", "Edition"); top.appendChild(sw);
    }
    IDX.appendChild(top);
    LAYOUT[IX]().filter(Boolean).forEach((n) => IDX.appendChild(n));
    dressHeads();
    /* in D the mark and the switch head the first column only, as the
       first version's mark did, so the other three run to the top */
    const cols = IX === "d" && IDX.querySelector(".dcols");
    if (cols) cols.insertBefore(top, cols.firstChild);
    wireTextures(); wireGrid();
    /* the index scrolls as the rooms do (30 Sept, his "let's just make
       anything in the content column scroll the same as the case
       studies"); on a phone the page itself scrolls, so it keeps that */
    if (!phone()) heavy(IDX);
  };
  /* an edition is a fresh build of the index, as a change of version is */
  const setEdition = (x) => {
    if (!ED || !EDS.includes(x) || x === ED) return;
    ED = x; HTML.dataset.ed = x;
    const u = new URL(location.href); u.searchParams.set("ed", x);
    history.replaceState(history.state, "", u.pathname + u.search + u.hash);
    show(null);
    buildIndex(); fit(true);
    paint(painted[0], painted[1]);
    if (locked && locked.a) locked.a.classList.add("lock");
    clearWires();
    try { if (IDX._lenis && IDX._lenis.scrollTo) IDX._lenis.scrollTo(0, { immediate: true }); else IDX.scrollTop = 0; } catch (e) { IDX.scrollTop = 0; }
  };
  document.addEventListener("click", (ev) => {
    const b = ev.target && ev.target.closest && ev.target.closest(".edsw button, .edw"); if (!b || !ED) return;
    ev.preventDefault(); ev.stopPropagation();
    setEdition(b.dataset.ed === ED ? "all" : b.dataset.ed);
  }, true);
  const setIndex = (x) => {
    if (x === IX || !IXS.includes(x)) return;
    IX = x; HTML.dataset.ix = x;
    const u = new URL(location.href); u.searchParams.set("index", x);
    history.replaceState(history.state, "", u.pathname + u.search + u.hash);
    buildIndex(); fit(true);
    paint(painted[0], painted[1]);
    if (locked && locked.a) locked.a.classList.add("lock");
    clearWires();
    if (!staged()) requestAnimationFrame(() => wire());
  };

  /* fit: the index scrolls in its own half now, so fitting is only the
     few sizes each version measures: the strips' pictures (A) to the room
     the longest strip has, and the coloured words (C) to two lines */
  /* D is fitted the way the first version was: four columns (two on a
     phone, one per group), and the run's type stepped down from 12.5px until the whole
     index fits the glass with nothing past the last column. Every other
     size follows the run's, except the lines', which are sized to their
     column: the longest name and its count fill it. Below 10.25px the
     index keeps its columns, balanced, and scrolls in its own half */
  const fitD = () => {
    const root = HTML.style, box = IDX.querySelector(".dcols"); if (!box) return;
    HTML.classList.remove("dscroll");
    /* a phone reads down, so there the index is one column and each group
       sets its own measure (the lines in two, Work as one list, the runs
       full width); two columns of the whole index would mean reading one
       long column and scrolling back up for the next */
    root.setProperty("--cols", phone() ? 1 : Math.max(3, Math.min(5, Math.round(box.clientWidth / 172))));
    const lines = () => {
      const ls = [...box.querySelectorAll(".e.ld")]; if (!ls.length) return;
      root.setProperty("--fl", "100px");
      const w = Math.max(...ls.map((a) => a.querySelector(".t").offsetWidth));
      const n = Math.max(...ls.map((a) => a.querySelector(".y").offsetWidth));
      const room = ls[0].clientWidth - n - 6;
      root.setProperty("--fl", Math.floor(Math.min(phone() ? 44 : 40, (room / w) * 100 * 0.985) * 4) / 4 + "px");
    };
    if (phone()) { root.setProperty("--fs", "12px"); lines(); return; }
    for (let fs = 12.5; fs >= 10.24; fs -= 0.125) {
      root.setProperty("--fs", fs + "px"); lines();
      if (box.scrollWidth <= box.clientWidth + 1) return;
    }
    HTML.classList.add("dscroll");
    root.setProperty("--fs", "11.25px"); lines();
  };
  /* E: the list type is fixed; the lines' names are sized so the longest
     fills its column beside nothing, as the contents page's largest words */
  const fitE = () => {
    const root = HTML.style;
    root.setProperty("--fs", phone() ? "12px" : TAB() ? "11.5px" : "11px");
    const ls = [...IDX.querySelectorAll(".e.el")]; if (!ls.length) { root.removeProperty("--fl"); return; }
    /* the probe size goes on the names themselves, the only readers of
       --fl here: on the page's root it restyled every element twice per
       fit, which a phone pays on every turn (20 Oct 2026, measured) */
    ls.forEach((a) => a.style.setProperty("--fl", "100px"));
    const room = ls[0].clientWidth * 0.97;
    /* a count locked up with its name keeps its own size, so its width
       comes off the room before the name is scaled into what is left */
    const fl = Math.min(...ls.map((a) => {
      const c = a.querySelector(".nr .cnt"), cw = c ? c.offsetWidth + (parseFloat(getComputedStyle(c).marginLeft) || 0) : 0;
      return ((room - cw) / a.querySelector(".t").offsetWidth) * 100;
    }));
    ls.forEach((a) => a.style.removeProperty("--fl"));
    /* no larger than 26px, his size from the tweaks panel (27 Sept) */
    const v = Math.floor(Math.min(26, fl) * 4) / 4 + "px";
    if (root.getPropertyValue("--fl") !== v) root.setProperty("--fl", v);
  };
  const sizeIndex = () => {
    const root = HTML.style;
    root.removeProperty("--ts"); root.removeProperty("--lw"); root.removeProperty("--gc");
    root.removeProperty("--fs"); if (IX !== "e") root.removeProperty("--fl"); root.removeProperty("--cols");
    if (IX === "e") { fitE(); packE(); gridSoon(); }
    else if (IX === "d") fitD();
    else if (IX === "a") {
      const strips = [...IDX.querySelectorAll(".strip")]; if (!strips.length) return;
      const n = Math.max(...strips.map((s) => s.children.length));
      const w = strips[0].clientWidth;
      root.setProperty("--ts", Math.max(12, Math.min(phone() ? 22 : 23, Math.floor((w + 3) / n) - 3)) + "px");
    } else if (IX === "c") {
      root.setProperty("--gc", phone() ? 3 : 6);
      const box = IDX.querySelector('.grp[data-g="lines"] .items'); if (!box) return;
      const lines = phone() ? 3 : 2, max = phone() ? 46 : 64;
      let lo = 20, hi = max;
      for (let i = 0; i < 10; i++) {
        const mid = (lo + hi) / 2; root.setProperty("--lw", mid + "px");
        if (box.offsetHeight <= mid * 1.02 * lines + 2 && box.scrollWidth <= box.clientWidth + 1) lo = mid; else hi = mid;
      }
      root.setProperty("--lw", Math.floor(lo) + "px");
    }
  };
  /* the work cards' names, all at one size: as large as the widest word
     among them allows in the column, up to 26px, so no name breaks a
     word (27 Sept, his "Ivy Park by Beyonce is WAY more important than
     the year ... i saw we make these more powerful and do more work than
     just a year"; the year was the big line, the name 13px under it) */
  const fitFeat = () => {
    const ts = [...IDX.querySelectorAll(".e.ef .t")]; if (!ts.length) return;
    ts.forEach((t) => { t.style.fontSize = ""; });
    const pr = document.createElement("span"); pr.style.cssText = "position:absolute;visibility:hidden;white-space:nowrap;font-size:100px";
    let size = 26; /* his 26px from the tweaks panel is the top (27 Sept) */
    /* every word is set in its own probe and all are measured in one pass:
       a probe rewritten word by word cost a layout per word (20 Oct 2026) */
    const ws = ts.map((t) => t.parentNode.clientWidth || t.clientWidth);
    const words = ts.map((t) => t.textContent.trim().split(/\s+/));
    const prs = ts.map((t, i) => (!ws[i] ? [] : words[i].map((x) => { const p = pr.cloneNode(); p.textContent = x; t.appendChild(p); return p; })));
    prs.forEach((ps, i) => {
      if (!ws[i]) return;
      let wid = 1; ps.forEach((p) => { wid = Math.max(wid, p.offsetWidth); });
      size = Math.min(size, (ws[i] / wid) * 100 * 0.98);
    });
    prs.forEach((ps) => ps.forEach((p) => p.remove()));
    size = Math.max(15, Math.floor(size * 2) / 2);
    ts.forEach((t) => { t.style.fontSize = size + "px"; });
  };
  const fit = (fresh) => {
    const was = HTML.classList.contains("stack");
    /* TAB: a phone's strip runs as a desk, never stacked */
    let stack = !TAB() && (innerWidth <= 760 || Math.min(innerWidth * 0.46, 760) < 430);
    HTML.classList.remove("scrolly");
    HTML.classList.toggle("stack", stack);
    /* on a desk the mark heads the index on one line with the switch, as
       buildIndex meant it to (it had been set a line above); stacked, it
       sits over the band */
    const top = IDX.querySelector(".ixtop");
    /* TAB: beside the focus, wherever that sits (the layers are on the
       strip at every width, which is nothing on a desk) */
    if (stack) { if (MARK.parentNode !== FOCUS.parentNode) FOCUS.parentNode.insertBefore(MARK, FOCUS); }
    else if (top && top.firstChild !== MARK) top.insertBefore(MARK, top.firstChild);
    sizeIndex();
    fitFeat();
    if (fresh || stack !== was || !tio) { watchThumbs(); watchReels(); watchSeen(); }
  };

  /* ── the cross-reference: how what shares a study is marked. Ink, a
     black band, is the default (27 Sept); ?mark=dim keeps the old grey ── */
  const QMARK = (new URLSearchParams(location.search).get("mark") || "").toLowerCase();
  const MARKMODE = QMARK === "dim" ? "dim" : "ink";
  HTML.dataset.mark = MARKMODE;
  /* how E's entries take the ink (27 Sept, his "the black bars behind the
     text are nice but the padding is so tight it looks off ... editorial
     meets tech/system design?"). Three settings on a switch by the index's:
     - cell, the default: the band fills the entry's cell of the grid, rule
       to rule, the way a system marks a selected row. The gutter is its
       padding, so the words never move and never crowd its edges;
     - bar: the band on the words, as before, given room to breathe;
     - node: no band. A square sits on the column's rule beside the entry,
       a point on an axis, and a rule of ink draws under its name;
     - grey, the default since his "could we try the cell in a grey AND
       keep the node? but maybe the node is a circle vs a square?" (27
       Sept): the cell's fill in a light grey, the words staying ink, and
       a circle of ink on the rule at the row's left edge.
     The runs of capabilities, tools and figures stay bold in all four.
     - box (1 Oct 2026): his "can we try filling the entire 'section'
       when things are selected or highlighted? right now it's just the
       headline...let's try the entire box". The grey's fill and its node,
       the fill now the whole entry. The default since his "make the box
       highlight and reels the default"; ?mark=grey is the name's row
       alone, as it was. */
  const MKS = ["grey", "cell", "bar", "node", "box"];
  let MK = MKS.includes(QMARK) ? QMARK : QMARK === "ink" ? "bar" : "box";
  HTML.dataset.mk = MK;
  const setMark = (x) => {
    if (!MKS.includes(x) || x === MK) return;
    MK = x; HTML.dataset.mk = x;
    const u = new URL(location.href); u.searchParams.set("mark", x);
    history.replaceState(history.state, "", u.pathname + u.search + u.hash);
    IDX.querySelectorAll(".mksw a").forEach((a) => { const on = a.dataset.mk === x; a.classList.toggle("on", on); if (on) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current"); });
  };

  /* ── the texture, one to a section (27 Sept). The first pass laid one
     texture under the whole index, from his "what if we tried a super
     subtle texture in the background of the nav panels? ... ascii type
     design...not colored like what i attached but the patterns
     themselves" (he attached a grid of full stops, a wall of base64 and a
     grid of plus signs, all typed). Then his "i was kinda thinking each
     section was unique - lines is one ..., ivy park has one, capabilities
     has one, arc, etc, etc. probably a little more subtle for all and
     just contain it to that specific section, no spilling out of the
     left and right into the gutters". So each of E's sections carries a
     pattern of its own, set in type (10px mono, on cells 6 wide and 12
     tall) and drawn into a canvas inside the section: exactly its
     measure, half a line over and under, centred so both edges keep the
     same margin, never into a gutter. Each pattern is picked for what
     its section holds:
     - What I make (the six lines): the house's asterisk;
     - Digital's lead, Ivy Park: this page's own source, as an editor
       shows it, indented and cut off at the edge, a site being code;
     - Apps' lead, A.R.C.: its own sentences in base64, an app being code;
     - Systems' lead, Sally OS: registration crosses;
     - Campaigns' lead, Robert Rodriguez: polka dots on a half drop, after
       the dress in its hero picture;
     - Branding's lead, Amber Shockey Co.: a floret in a half-drop
       repeat, the way a tableware pattern is built;
     - Interiors' lead, the Hill Country kitchen: tiles in brackets, laid
       in a running bond;
     - Work: full stops on a 12px grid, the quietest, for the longest list;
     - Years: the years themselves, in binary;
     - About: weather, a character a cell from a slow noise field;
     - Figures: their own numbers, set as a ledger;
     - Capabilities: cross stitch;
     - Tools: the marks code is made of.
     All ink at a few percent, fainter than the first pass. Then his
     "make it the default so it's always on" and "let's pick something
     different for Ivy Park and the long lines - maybe some sort of ascii
     code type of look mixed into some of them?": the patterns drawn as
     long lines (scan lines, a trellis, a hatch, tally marks) became the
     four above, two of them code. On, the settled choice; ?texture=none
     turns it off (the row that did came off with the other switches).
     Then, 2 Oct 2026, his "let's try removing the tiny textured dots
     behind the TOC column too - just clean surface": off by default, the
     paper bare behind every section. ?texture=on puts the dots back,
     ?texture=glyphs the marks. ── */
  const TXS = ["none", "on", "glyphs"];
  const QTX = (new URLSearchParams(location.search).get("texture") || "").toLowerCase();
  let TX = TXS.includes(QTX) ? QTX : "none";
  HTML.dataset.tx = TX;
  const toB64 = (s) => {
    const u = new TextEncoder().encode(s); let bin = "";
    for (let i = 0; i < u.length; i += 8192) bin += String.fromCharCode.apply(null, u.subarray(i, i + 8192));
    return btoa(bin);
  };
  /* the weather: value noise in two octaves, on a fixed seed, so it is the
     same on every visit */
  const hash2 = (x, y) => { let h = Math.imul(x, 374761393) + Math.imul(y, 668265263) ^ 0x5bd1e995; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967295; };
  const ease3 = (t) => t * t * (3 - 2 * t);
  const noise = (x, y) => {
    const xi = Math.floor(x), yi = Math.floor(y), xf = ease3(x - xi), yf = ease3(y - yi);
    const a = hash2(xi, yi), b = hash2(xi + 1, yi), c = hash2(xi, yi + 1), d = hash2(xi + 1, yi + 1);
    return a + (b - a) * xf + (c - a) * yf + (a - b - c + d) * xf * yf;
  };
  const RAMP = " .:-=+*#", CODE = "{}[]<>();=/";
  const mod = (a, n) => ((a % n) + n) % n;
  /* a lead study's own sentences, and the figures' own numbers */
  const WORDS64 = new Map();
  const words64 = (sec) => {
    const a = sec.querySelector(".e[data-i]"), o = a && ENTRIES[+a.dataset.i]; if (!o || !o.k) return "";
    if (!WORDS64.has(o.k)) WORDS64.set(o.k, toB64(D.byStudy(o.k).filter((f) => f.kind === "line").map((f) => f.text).join(" ").slice(0, 6000)));
    return WORDS64.get(o.k);
  };
  const ledger = () => G.figures.items.map((o) => (o.label.replace(/,/g, "").match(/\d+(?:\.\d+)?/) || [])[0]).filter(Boolean);
  /* this page's own source: the functions that build and draw E, their
     comments taken out, blank lines closed up, indents kept */
  let SRC = null;
  const source = () => SRC || (SRC = [buildE, packE, drawSec, cellE, headE, runE].map(String).join("\n")
    .replace(/\/\*[\s\S]*?\*\//g, "").split("\n").map((l) => l.replace(/\s+$/, "")).filter((l) => l.trim()));
  const binYears = () => G.years.items.map((o) => parseInt(o.label, 10)).filter((y) => y > 0).map((y) => y.toString(2));
  /* a floret, five cells by three, for the half-drop repeat */
  const FLORET = ["  o  ", "o . o", "  o  "];
  /* the texture (27 Sept, his "can we make these patterns for more
     dense, texture like behind each section in the TOC? right now
     they're reading pattern vs tactile"). Every pattern is set on a fine
     grid of small marks, 7px on cells 4.5 by 8 (they were 10px marks,
     the lattices one every 12 to 24px), and a slow two-octave noise,
     seeded per section, lifts and lowers them, so a section reads as a
     surface with a grain rather than a repeat. A lattice keeps its one
     mark and scatters it, thicker where the noise rises; the patterns
     made of words keep their words, finer. Each section keeps its own
     mark: the stars, the plus signs, the brackets, the code */
  const TCW = 4.5, TLH = 8, TFONT = 6.5;
  const PAT = {
    lines: { a: 0.095, ch: "*", fill: 0.5 },
    "lead-digital": { a: 0.075, code: true },
    "lead-app": { a: 0.055, text: words64 },
    "lead-systems": { a: 0.095, ch: "+", fill: 0.5 },
    "lead-creative": { a: 0.085, ch: "\u2022", fill: 0.48 },
    "lead-branding": { a: 0.1, cell: (i, j) => { const c = Math.floor(i / 6), r = mod(j - (mod(c, 2) ? 2 : 0), 4), k = mod(i, 6); return r < 3 && k < 5 ? FLORET[r][k] : null; } },
    "lead-interiors": { a: 0.075, cell: (i, j) => "[  ]"[mod(i + (mod(j, 2) ? 2 : 0), 4)] },
    work: { a: 0.12, ch: ".", fill: 0.62 },
    years: { a: 0.065, binary: true },
    about: { a: 0.075, field: true },
    figures: { a: 0.055, ledger: true },
    capabilities: { a: 0.085, ch: "x", fill: 0.46 },
    tools: { a: 0.07, cell: (i, j) => (hash2(i + 11, j + 101) < 0.62 ? CODE[Math.floor(hash2(i + 7, j + 3) * CODE.length) % CODE.length] : null) },
  };
  const PADV = 8;
  /* four strengths of the same mark, by the noise under it */
  const LEVELS = [0.72, 0.88, 1.04, 1.2];
  /* the dot grid (27 Sept, his "so the texture - for some reason it's
     just not working...my idea was to incorporate a little techy old
     school type of vibe. just something subtle", with a dot-matrix
     ground from a retro screen as the reference, "we dont need the color
     change"). One device-crisp dot every 5px, in a light grey, even all
     over, every section on the one grid (it is laid from the index's own
     corner, so neighbouring sections line up), still kept inside each
     section. The marks per section (stars, code, brackets) are
     ?texture=glyphs */
  /* 0.2 of ink at first; "even more subtle", 27 Sept (0.11); under the
     grid, "can we bring the texture pattern down in opacity some?", 30
     Sept (0.07). ?dots= tries another, for tuning by eye */
  const QDOT = parseFloat(new URLSearchParams(location.search).get("dots"));
  const DOT_P = 5, DOT_A = QDOT > 0 && QDOT < 1 ? QDOT : 0.07;
  const drawDots = (cv, g, sec, W, H, dpr) => {
    const P = Math.round(DOT_P * dpr), d = Math.max(1, Math.round(dpr));
    const tile = document.createElement("canvas"); tile.width = tile.height = P;
    const tg = tile.getContext("2d"); tg.fillStyle = "#000"; tg.fillRect(0, 0, d, d);
    const ir = IDX.getBoundingClientRect(), sr = sec.getBoundingClientRect();
    const ox = mod(Math.round((ir.left - sr.left) * dpr), P), oy = mod(Math.round((ir.top - (sr.top - PADV)) * dpr), P);
    const pt = g.createPattern(tile, "repeat");
    if (pt.setTransform) pt.setTransform(new DOMMatrix().translate(ox, oy));
    g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = DOT_A; g.fillStyle = pt;
    g.fillRect(0, 0, cv.width, cv.height);
  };
  const drawSec = (sec) => {
    let cv = sec.querySelector(":scope > canvas.stx");
    const key0 = sec.dataset.tx || sec.dataset.g, pat = PAT[key0];
    if (TX === "none" || !pat) { if (cv) cv.remove(); return; }
    if (!cv) { cv = el("canvas", "stx"); cv.setAttribute("aria-hidden", "true"); sec.insertBefore(cv, sec.firstChild); }
    const W = sec.clientWidth, H = sec.clientHeight + PADV * 2;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const key = W + "," + H + "," + dpr + "," + TX; if (cv._k === key) return; cv._k = key;
    if (!W || !H) return;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    const g = cv.getContext("2d");
    if (TX === "on") { drawDots(cv, g, sec, W, H, dpr); return; }
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.font = TFONT + "px " + (getComputedStyle(HTML).getPropertyValue("--mono").trim() || "monospace");
    g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = "#000";
    /* the section's own weather: a seed from its name */
    let seed = 0; for (const c of key0) seed = (seed * 31 + c.charCodeAt(0)) % 997;
    const wx = 3 + seed * 0.37, wy = 7 + seed * 0.53;
    const weather = (x, y) => Math.max(0, Math.min(1, 0.62 * noise(x / 84 + wx, y / 84 + wy) + 0.38 * noise(x / 26 + wy, y / 26 + wx)));
    const cols = Math.floor(W / TCW), rows = Math.floor(H / TLH);
    const ox = (W - cols * TCW) / 2 + TCW / 2, oy = (H - rows * TLH) / 2 + TLH / 2;
    const buckets = LEVELS.map(() => []);
    const put = (i, j, ch) => {
      if (!ch || ch === " ") return;
      const x = ox + i * TCW, y = oy + j * TLH;
      buckets[Math.min(LEVELS.length - 1, Math.floor(weather(x, y) * LEVELS.length))].push(ch, x, y);
    };
    if (pat.ch) {
      /* scattered evenly, the noise moving its strength more than its
         count, and each mark knocked a pixel or so off the grid, so no
         row or column of them lines up into a pattern */
      for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
        const x = ox + i * TCW, y = oy + j * TLH;
        if (hash2(i + seed, j + 3 * seed) >= pat.fill) continue;
        const jx = (hash2(i * 3 + 1, j * 7 + seed) - 0.5) * 2.2, jy = (hash2(i * 5 + seed, j * 3 + 2) - 0.5) * 3;
        buckets[Math.min(LEVELS.length - 1, Math.floor(weather(x, y) * LEVELS.length))].push(pat.ch, x + jx, y + jy);
      }
    } else if (pat.text) {
      const t = pat.text(sec); if (!t) return;
      for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) put(i, j, t[(j * cols + i) % t.length]);
    } else if (pat.ledger) {
      const nums = ledger(); if (!nums.length) return;
      const run = nums.join(" ");
      for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) put(i, j, run[(j * cols + i + j * 7) % run.length]);
    } else if (pat.code) {
      const run = source().map((l) => l.trim()).join(" ");
      for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) put(i, j, run[(j * cols + i) % run.length]);
    } else if (pat.binary) {
      const bins = binYears(); if (!bins.length) return;
      for (let j = 0; j < rows; j++) {
        let row = "", k = j; while (row.length < cols) row += bins[k++ % bins.length] + " ";
        for (let i = 0; i < cols; i++) put(i, j, row[i]);
      }
    } else if (pat.field) {
      for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
        const v = Math.max(0, Math.min(1, (weather(ox + i * TCW, oy + j * TLH) - 0.2) / 0.8));
        put(i, j, RAMP[1 + Math.min(RAMP.length - 2, Math.floor(v * (RAMP.length - 1)))]);
      }
    } else for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
      /* a drawn figure (the florets, the brackets): thinned where the
         noise is low and each mark nudged off the grid, like a print that
         did not take evenly */
      const ch = pat.cell(i, j); if (!ch || ch === " ") continue;
      const x = ox + i * TCW, y = oy + j * TLH, w = weather(x, y);
      buckets[Math.min(LEVELS.length - 1, Math.floor(w * LEVELS.length))].push(ch, x + (hash2(i * 3, j * 5 + seed) - 0.5) * 1.4, y + (hash2(i * 7 + seed, j) - 0.5) * 1.8);
    }
    buckets.forEach((b, l) => {
      if (!b.length) return;
      g.globalAlpha = Math.min(0.5, pat.a * LEVELS[l]);
      for (let q = 0; q < b.length; q += 3) g.fillText(b[q], b[q + 1], b[q + 2]);
    });
  };
  /* each section is drawn when it is built, and again whenever its size
     moves (a column narrows, a font arrives) */
  let txRO = null;
  const wireTextures = () => {
    if (txRO) txRO.disconnect();
    const secs = [...IDX.querySelectorAll(".grp.ec")];
    if (TX !== "none" && !txRO && "ResizeObserver" in window) txRO = new ResizeObserver((es) => es.forEach((e) => drawSec(e.target)));
    secs.forEach((s) => { drawSec(s); if (TX !== "none" && txRO) txRO.observe(s); });
  };
  const setTexture = (x) => {
    if (!TXS.includes(x) || x === TX) return;
    TX = x; HTML.dataset.tx = x;
    const u = new URL(location.href); u.searchParams.set("texture", x);
    history.replaceState(history.state, "", u.pathname + u.search + u.hash);
    IDX.querySelectorAll(".txsw a").forEach((a) => { const on = a.dataset.tx === x; a.classList.toggle("on", on); if (on) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current"); });
    wireTextures();
  };
  /* ── THE GRID (30 Sept 2026, a lever pull): his "can we try a super
     faint grid - so it looks like a spreadsheet with true cells? we're
     already filling the space with the hover which is nice - i was
     wondering what it would look like with the lines...FAINT ones". So
     E's sections are ruled into cells: a faint rule between every row,
     out to the gutter rules either side, the same cell a row's hover
     fills, and one more under the last. A run's entries share a rule
     when they share a line. Drawn from layout, never from rects, so a
     section still settling in is measured where it will rest; drawn
     again whenever a section's size moves. On since his "i actually
     kinda like the grid!" (30 Sept); ?grid=off, or XREF.setGrid("off"),
     shows the page without it ── */
  /* soft corners (30 Sept 2026, a lever pull): his reference "ever so
     slightly rounds the corners of the images - can you see it JUST
     enough to take the edge off and make it feel slightly soft/modern".
     Every picture box is rounded a little: the index, the focus, the
     shelves and the rooms. 4px is his pick ("let's try 4"); ?round=N
     tries another, ?round=0 shows them square */
  {
    const q = (new URLSearchParams(location.search).get("round") || "").toLowerCase();
    const r = q === "" || q === "on" ? 4 : q === "off" ? 0 : parseFloat(q);
    if (r > 0 && r <= 40) { HTML.dataset.round = "on"; HTML.style.setProperty("--pr", r + "px"); }
  }
  const GRIDS = ["off", "on"];
  const QGR = (new URLSearchParams(location.search).get("grid") || "").toLowerCase();
  let GRID = GRIDS.includes(QGR) ? QGR : CARDS ? "off" : "on";
  HTML.dataset.grid = GRID;
  /* where a node sits inside another, by offsets, so no transform counts */
  const offIn = (node, root) => {
    const at = (n) => { let x = 0, y = 0; while (n) { x += n.offsetLeft; y += n.offsetTop; n = n.offsetParent; } return { x, y }; };
    const a = at(node), b = at(root); return { x: a.x - b.x, y: a.y - b.y };
  };
  const drawGrid = () => {
    const eg = IDX.querySelector(".eg");
    let lay = eg && eg.querySelector(":scope > .egrid");
    if (!eg || GRID !== "on" || IX !== "e") { if (lay) lay.remove(); return; }
    if (!lay) { lay = el("div", "egrid"); lay.setAttribute("aria-hidden", "true"); eg.prepend(lay); }
    const gap = parseFloat(getComputedStyle(IDX).getPropertyValue("--eg")) || 20, lone = phone();
    let out = "";
    eg.querySelectorAll(".grp.ec").forEach((sec) => {
      if (!sec.offsetHeight) return;
      /* in a card the rules stay inside it, between its own padding */
      const cs = CARDS ? getComputedStyle(sec) : null, pl = cs ? parseFloat(cs.paddingLeft) || 0 : 0, pr = cs ? parseFloat(cs.paddingRight) || 0 : 0;
      const s = offIn(sec, eg), x = Math.round(CARDS ? s.x + pl : s.x - (lone ? 0 : gap / 2)), w = Math.round(CARDS ? sec.clientWidth - pl - pr : sec.offsetWidth + (lone ? 0 : gap));
      /* each row: an entry's words, top to foot, less the air it keeps
         under itself; entries on one line are one row */
      const rows = [];
      sec.querySelectorAll(".e, .ecr").forEach((e) => {
        if (!e.offsetHeight) return;
        /* the cloud is one block of type: no rules between its lines (8 Nov
           2026, his "let's try it without the grey dividers") */
        if (CLOUD && e.closest(".erun")) return;
        const p = offIn(e, eg), pb = parseFloat(getComputedStyle(e).paddingBottom) || 0;
        rows.push([p.y, p.y + e.offsetHeight - pb]);
      });
      rows.sort((a, b) => a[0] - b[0]);
      const m = [];
      rows.forEach(([t, b]) => { const r = m[m.length - 1]; if (r && t < r[1] - 2) r[1] = Math.max(r[1], b); else m.push([t, b]); });
      const gaps = m.slice(1).map((r, i) => r[0] - m[i][1]).filter((g) => g > 0).sort((a, b) => a - b);
      const half = gaps.length ? gaps[gaps.length >> 1] / 2 : 5;
      m.forEach((r, i) => {
        const y = i + 1 < m.length ? (r[1] + m[i + 1][0]) / 2 : r[1] + Math.max(4, half);
        out += '<i style="left:' + x + "px;width:" + w + "px;top:" + Math.round(y) + 'px"></i>';
      });
    });
    lay.innerHTML = out;
  };
  let gridT = 0, gridRO = null;
  const gridSoon = () => { clearTimeout(gridT); gridT = setTimeout(drawGrid, 40); };
  const wireGrid = () => {
    if (gridRO) { gridRO.disconnect(); gridRO = null; }
    if (GRID === "on" && IX === "e" && "ResizeObserver" in window) {
      gridRO = new ResizeObserver(gridSoon);
      IDX.querySelectorAll(".eg, .grp.ec").forEach((n) => gridRO.observe(n));
    }
    drawGrid();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(gridSoon);
  };
  const setGrid = (x) => {
    if (!GRIDS.includes(x) || x === GRID) return;
    GRID = x; HTML.dataset.grid = x;
    const u = new URL(location.href); u.searchParams.set("grid", x);
    history.replaceState(history.state, "", u.pathname + u.search + u.hash);
    wireGrid();
  };
  /* ── MOTION (27 Sept, his "maybe before we do we do some animation
     explorations? ... put together 5-6 different animations options for
     the text, images, etc. since we're more of an editorial interface
     interactive TOC - what type of animations would work better - fit
     more style wise?"). Six families on one switch, the room's in
     study-panel.js (above FAM) and css, a shelf's pictures here in
     XREF_IN. Wipe is the settled choice since his pick ("wipe is
     awesome!", 27 Sept); ?motion= or XREF.setMotion() changes it, and
     choosing one, or the one already chosen, plays what is on screen
     again ── */
  const MOTS = ["rise", "set", "wipe", "focus", "cut", "scrub"];
  const QMO = (new URLSearchParams(location.search).get("motion") || "").toLowerCase();
  let MOT = MOTS.includes(QMO) ? QMO : "wipe";
  HTML.dataset.motion = MOT;
  /* number labels (27 Sept): off unless ?nums=on; the CSS says which */
  HTML.dataset.nums = (new URLSearchParams(location.search).get("nums") || "") === "on" ? "on" : "off";
  /* the rooms' one type system (27 Sept, study-panel.css): ?type=bold
     shows the set it replaced */
  if ((new URLSearchParams(location.search).get("type") || "") === "bold") HTML.dataset.type = "bold";
  const setMotion = (x) => {
    if (!MOTS.includes(x)) return;
    if (x !== MOT) {
      MOT = x; HTML.dataset.motion = x;
      const u = new URL(location.href); u.searchParams.set("motion", x);
      history.replaceState(history.state, "", u.pathname + u.search + u.hash);
      IDX.querySelectorAll(".mosw a").forEach((a) => { const on = a.dataset.mo === x; a.classList.toggle("on", on); if (on) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current"); });
    }
    if (VIEW.v === "study" && RM && RM.room && RM.room.replay) RM.room.replay();
    else if (SH && SH.visible) shelfEnter(SH, {});
  };
  /* a shelf's opener and its head, in the family's terms; null keeps the
     layout's own (rise, and scrub, which has no clock to give a shelf) */
  window.XREF_IN = (words) => {
    const IN = "cubic-bezier(0.45, 0, 0.2, 1)";
    switch (MOT) {
      case "set": return words
        ? { kf: [{ clipPath: "inset(-20% 100% -20% 0)" }, { clipPath: "inset(-20% 0 -20% 0)" }], dur: 560, ease: "linear" }
        : { kf: [{ clipPath: "inset(50% 0 50% 0)" }, { clipPath: "inset(0 0 0 0)" }], dur: 800, ease: "cubic-bezier(0.7, 0, 0.15, 1)" };
      case "wipe": return words
        ? { kf: [{ clipPath: "inset(-20% 100% -20% 0)" }, { clipPath: "inset(-20% 0 -20% 0)" }], dur: 420, ease: IN }
        : { kf: [{ clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0 0 0)" }], dur: 640, ease: IN };
      case "focus": return words
        ? { kf: [{ opacity: 0, filter: "blur(6px)" }, { opacity: 1, filter: "blur(0px)" }], dur: 800, ease: "ease-out" }
        : { kf: [{ opacity: 0, filter: "blur(14px)", transform: "scale(1.04)" }, { opacity: 1, filter: "blur(0px)", transform: "none" }], dur: 1000, ease: "cubic-bezier(0.16, 1, 0.3, 1)" };
      case "cut": return { kf: [{ opacity: 0 }, { opacity: 1 }], dur: 90, ease: "steps(1, end)", step: 1.6 };
      default: return null;
    }
  };
  /* ?hd=: every accordion head gets its count again as a small element
     (.hcnt) and, for marks, a row of tally groups (.hmk), four strokes and
     a slash, one stroke for each entry the section sets, in the entries'
     own order. --f on the section is its place among the heads, 0 to 1:
     the tab steps along the rule by it */
  let HEADS = null;
  const dressHeads = () => {
    HEADS = null;
    if (!HD || IX !== "e" || TAB()) return;
    const secs = [...IDX.querySelectorAll(".grp.acc")].filter((c) => !c.hidden && c.querySelector(":scope > h2.eh .bign"));
    secs.sort((x, y) => (+(x.style.order || 0)) - (+(y.style.order || 0)));
    HEADS = secs.map((c, k) => {
      const id = c.dataset.g, h = c.querySelector(":scope > h2.eh"), big = h.querySelector(".bign");
      c.style.setProperty("--f", secs.length > 1 ? (k / (secs.length - 1)).toFixed(4) : "0");
      const items = G[id].items.filter((o) => o.a && o.a.isConnected && !o.a.classList.contains("ed-off"));
      const n = +big.textContent || items.length;
      const cnt = el("span", "hcnt", String(n)); cnt.setAttribute("aria-hidden", "true");
      h.insertBefore(cnt, big);
      let strokes = null;
      if (HD === "marks") {
        let s = "";
        for (let g = 0; g * 5 < n; g++) {
          const m = Math.min(5, n - g * 5);
          s += '<svg viewBox="0 0 18 16" width="18" height="16">';
          for (let j = 0; j < Math.min(m, 4); j++) s += '<path class="s" d="M' + (2.5 + j * 4) + ' 1.5v13"/>';
          if (m === 5) s += '<path class="s" d="M0 12.5L17 3.5"/>';
          s += "</svg>";
        }
        const mk = el("span", "hmk", s); mk.setAttribute("aria-hidden", "true");
        h.insertBefore(mk, cnt);
        strokes = [...mk.querySelectorAll(".s")];
      }
      return { c, n, items, cnt, strokes };
    });
  };
  /* what is in play, read off the heads: a section's strokes light with
     their entries, and the tag fills and counts its share, as the live
     index's own counts do (n/all). A folded section answers too */
  const headLit = () => {
    if (!HEADS) return;
    const any = !!painted[0];
    HEADS.forEach((H) => {
      let k = 0;
      H.items.forEach((o, i) => {
        const on = any && o.a.classList.contains("on"); if (on) k++;
        if (H.strokes && H.strokes[i]) H.strokes[i].classList.toggle("lit", on);
      });
      H.c.classList.toggle("hit", k > 0);
      if (HD === "tag") { if (k) H.cnt.innerHTML = '<span class="k">' + k + "</span>/" + H.n; else H.cnt.textContent = H.n; }
    });
  };
  const meets = (a, b) => { for (const k of a) if (b.has(k)) return true; return false; };
  let lit = [], painted = [null, null];
  const paint = (rel, me) => {
    painted = [rel, me];
    document.body.classList.toggle("x", !!rel);
    lit = [];
    /* a line never lights the other lines: every one of them shares a
       study with Digital, so the names went solid black and said nothing */
    const lineMe = !!me && me.g && me.g.id === "lines";
    ENTRIES.forEach((x) => {
      /* an entry a version does not set (F leaves years to its contents) */
      if (!x.a) return;
      const on = !!rel && (x === me || (meets(x.rel, rel) && !(lineMe && x.g && x.g.id === "lines")));
      x.a.classList.toggle("on", on); x.a.classList.toggle("me", !!me && x === me);
      if (on && x !== me) lit.push(x);
    });
    /* lit from the top down (1 Oct 2026, his "when the wipe comes in
       they're all at the exact same rate - can the most top come in
       slightly earlier than on down from there"): each lit entry waits by
       how far down the glass it sits, a quarter second from top to foot.
       The box mark sweeps by it; the others ignore it */
    if (rel) {
      const top = Math.max(0, IDX.getBoundingClientRect().top), H = innerHeight || 800;
      ENTRIES.forEach((x) => { if (x.a && x.a.classList.contains("on")) x.a.style.setProperty("--wd", Math.round(Math.max(0, Math.min(1, (x.a.getBoundingClientRect().top - top) / H)) * 260) + "ms"); });
    }
    /* a line's strip lights picture by picture: only the studies in play */
    STRIPS.forEach((s) => s.classList.toggle("hit", !!rel && rel.has(s.dataset.k)));
    GROUPS.forEach((g) => {
      if (!g.count) return;
      if (!rel) { g.count.textContent = g.items.length; return; }
      const n = g.items.filter((x) => x.a && x.a.classList.contains("on")).length;
      g.count.innerHTML = "<b>" + n + "</b>/" + g.items.length;
    });
    headLit();
  };
  let locked = null;
  const lockEntry = (o) => { if (locked && locked.a) locked.a.classList.remove("lock"); locked = o || null; if (locked && locked.a) locked.a.classList.add("lock"); };

  /* ── type: Avenir Next, tracked in as it grows (his call, 27 Sept) ── */
  const track = (px) => (px >= 150 ? -0.06 : px >= 90 ? -0.055 : px >= 54 ? -0.05 : px >= 34 ? -0.042 : px >= 21 ? -0.03 : -0.012);
  const setSize = (node, px, tr) => { node.style.fontSize = px + "px"; node.style.letterSpacing = (tr != null ? tr : track(px)) + "em"; };
  /* the largest size (up to max) at which a block fits a box; tr holds
     its tracking, else it is tracked by size */
  const fitType = (node, W, H, max, min, tr) => {
    let lo = min || 14, hi = max, best = lo;
    node.style.maxWidth = W + "px";
    for (let n = 0; n < 12; n++) {
      const mid = (lo + hi) / 2; setSize(node, mid, tr);
      if (node.scrollWidth <= W + 1 && node.offsetHeight <= H) { best = mid; lo = mid; } else hi = mid;
    }
    setSize(node, Math.floor(best), tr);
    return Math.floor(best);
  };
  /* one line, as large as the width and height allow */
  const oneLine = (node, W, H, max, tr) => {
    node.style.whiteSpace = "nowrap";
    let size = max;
    for (let i = 0; i < 2; i++) {
      setSize(node, 100, tr != null ? tr : track(size));
      const w = node.scrollWidth || 1; size = Math.min(max, (W / w) * 100 * 0.985, H);
    }
    setSize(node, Math.floor(size), tr); return Math.floor(size);
  };

  /* a picture, honestly: never wider than half its pixels, the thumbnail
     first, the honest rung once the pointer has stayed a beat */
  let timers = [];
  const picture = (f, w) => {
    /* Faux Reel runs instead, in the still's own shape: its frames are
       1600 wide, so it may be drawn up to 800, where the still stopped */
    if (liveOf(f)) {
      const rw = Math.floor(Math.min(w, 800)), rb = el("div", "pic");
      rb.style.width = rw + "px"; rb.style.height = Math.round(rw / ratio(f)) + "px";
      liveReel(f, rb); return rb;
    }
    w = Math.floor(Math.min(w, D.maxCss(f))); const h = Math.round(w / ratio(f));
    const box = el("div", "pic" + (f.alpha ? " alpha" : "")); box.style.width = w + "px"; box.style.height = h + "px";
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const quick = w * dpr <= 384 ? f.t384 : f.t768 || f.t384;
    const want = D.rung(f, w);
    if (quick && quick !== want) {
      const pv = el("img"); pv.alt = ""; pv.decoding = "async"; pv.src = encodeURI(quick); box.appendChild(pv);
      timers.push(setTimeout(() => {
        if (!box.isConnected) return;
        const im = D.img(f, w, { eager: true });
        /* out of sight until whole and decoded: a progressive file drew
           its coarse first pass over the sharp rung (4 Oct) */
        im.style.visibility = "hidden";
        const go = () => { im.style.visibility = ""; requestAnimationFrame(() => pv.remove()); };
        im.addEventListener("load", () => { if (im.decode) im.decode().then(go, go); else go(); }, { once: true });
        box.appendChild(im);
      }, 260));
    } else box.appendChild(D.img(f, w, { eager: true }));
    return box;
  };

  /* ── a cluster: one picture large at its honest size, the others small
     in a column beside it with air, staggered, and one that does not fit
     the column set under it. Captions are the study and its year, on one
     line or two, measured ── */
  const CAPX = document.createElement("canvas").getContext("2d");
  const cluster = (pics, W, H, o) => {
    o = o || {};
    const caps = !!o.caps;
    const ch = (p, w) => {
      if (!caps) return 0;
      CAPX.font = "600 " + (phone() ? 10.5 : 11) + "px 'Avenir Next'";
      return 7 + 14 * (CAPX.measureText(D.title(p.k) + "  " + D.year(p.k)).width <= w - 2 ? 1 : 2);
    };
    const gx = Math.max(16, Math.round(W * 0.036)), gy = Math.max(14, Math.round(H * 0.035));
    const L = pics[0]; const rL = ratio(L.f);
    const smalls = pics.slice(1, 4);
    const minW = Math.min(96, W * 0.26);
    const tryPlan = (sm, share, underOne) => {
      let Lw = Math.floor(Math.min(D.maxCss(L.f), W * (sm.length ? share : 1), (H - ch(L, 9999)) * rL));
      if (Lw / rL + ch(L, Lw) > H) Lw = Math.floor((H - ch(L, Lw)) * rL);
      const Lh = Lw / rL, LH = Lh + ch(L, Lw);
      if (!sm.length) return { Lw, Lh, LH, col: [], under: [], sw: 0, uh: 0, Hc: LH };
      const cw = W - Lw - gx; if (cw < minW) return null;
      const col = underOne ? sm.slice(0, -1) : sm.slice(), under = underOne ? sm.slice(-1) : [];
      if (!col.length) return null;
      const inv = col.reduce((a2, p) => a2 + 1 / ratio(p.f), 0), n = col.length;
      const Hcol = Math.min(H, Math.max(LH, H * 0.5));
      /* the column's width, solved against its captions, which may wrap */
      let capSum = n * ch(col[0], 9999), sw = 0;
      for (let it = 0; it < 3; it++) {
        sw = Math.min(cw, W * 0.3, Math.min(...col.map((p) => D.maxCss(p.f))), (Hcol - capSum - (n - 1) * gy) / inv);
        capSum = col.reduce((a2, p) => a2 + ch(p, sw), 0);
      }
      if (sw < minW) return null;
      const colH = sw * inv + capSum + (n - 1) * gy;
      if (colH > H + 1) return null;
      const top = Math.max(LH, colH);
      let uh = 0, uc = 0;
      if (under.length) {
        const p = under[0];
        uc = ch(p, 9999);
        uh = Math.min(H - top - gy - uc, Lh * 0.42, sw / 1.05, D.maxCss(p.f) / ratio(p.f));
        uc = ch(p, uh * ratio(p.f)); uh = Math.min(uh, H - top - gy - uc);
        if (uh < 70 || uh * ratio(p.f) > Lw * 0.66) return null;
      }
      return { Lw, Lh, LH, col, under, sw, uh, uc, colH, Hc: top + (under.length ? gy + uh + uc : 0) };
    };
    /* every arrangement that fits; the one with the most pictures wins,
       then the one whose large picture is largest */
    let plan = null;
    for (const share of [0.66, 0.6, 0.54, 0.48]) {
      for (let n = smalls.length; n >= 0; n--) {
        for (const u of n >= 2 ? [false, true] : [false]) {
          const c = tryPlan(smalls.slice(0, n), share, u);
          if (!c || c.Hc > H + 1) continue;
          const score = (n + 1) * 1e7 + c.Lw * c.Lh + (u ? 2e4 : 0);
          if (!plan || score > plan.score) plan = Object.assign(c, { score });
        }
      }
    }
    if (!plan) plan = tryPlan([], 1, false);
    const { Lw, Lh, LH, col, under, sw, uh, colH } = plan;
    const flip = !!o.flip;
    const wrap = el("div", "clu");
    const colX = flip ? 0 : Lw + gx, LX = flip ? W - Lw : 0;
    const top = Math.max(LH, colH || 0);
    const Hc = Math.ceil(plan.Hc);
    const items = [];
    const place = (p, x, y, w, i) => {
      const cp = el("div", "cp"); cp.style.left = Math.round(x) + "px"; cp.style.top = Math.round(y) + "px"; cp.style.width = Math.round(w) + "px";
      const box = picture(p.f, w); cp.appendChild(box);
      if (caps) cp.appendChild(el("div", "cc", '<span class="t">' + esc(D.title(p.k)) + '</span> <span class="y">' + D.year(p.k) + "</span>"));
      cp.dataset.k = p.k; cp._f = p.f; cp._box = box; cp.dataset.i = i;
      wrap.appendChild(cp); items.push(cp);
      return cp;
    };
    /* the large one sits on the cluster's floor */
    place(L, LX, top - LH, Lw, 0);
    /* the column: its first level with the top of the large one, its last
       on the floor, the middle between; they step in and out across it */
    const cw = W - Lw - gx;
    const slack = Math.max(0, top - (colH || 0));
    let y = 0;
    col.forEach((p, i) => {
      const w = Math.min(sw, D.maxCss(p.f));
      const shift = cw - w > 24 ? (i % 2 ? cw - w : 0) : 0;
      const x = flip ? cw - w - shift : colX + shift;
      place(p, x, y, w, i + 1);
      y += w / ratio(p.f) + ch(p, sw) + gy + (col.length > 1 ? slack / (col.length - 1) : 0);
    });
    /* one under the large one, set in from its edge */
    under.forEach((p, i) => {
      const w = Math.min(uh * ratio(p.f), D.maxCss(p.f));
      const x = flip ? LX + Lw * 0.66 - w : LX + Lw * 0.34;
      place(p, Math.max(0, x), top + gy, w, col.length + 1 + i);
    });
    wrap.style.width = W + "px"; wrap.style.height = Hc + "px";
    wrap._items = items;
    return wrap;
  };

  const title = (k) => (D.study(k) ? esc(D.title(k)) : "");
  const who = (k) => {
    const s = D.study(k); if (!s) return "";
    return '<span class="who">' + esc(D.title(k)) + '<span class="g">' + s.y + '</span><span class="g">' + esc(s.s) + "</span></span>";
  };
  const hl = (text, s) => {
    const t = esc(text); if (!s) return t;
    const i = t.toLowerCase().indexOf(esc(s).toLowerCase());
    return i < 0 ? t : t.slice(0, i) + "<mark>" + t.slice(i, i + esc(s).length) + "</mark>" + t.slice(i + esc(s).length);
  };
  const greyHl = (text, s) => '<span class="g">' + hl(text, s).replace("<mark>", '</span><span class="h">').replace("</mark>", '</span><span class="g">') + "</span>";

  /* ── THE OPEN HALF, FILLED (27 Sept). A picture fills the half only if
     it has the pixels: its drawn width under cover, max(width, height x
     its ratio), is no more than half its own. The size is the half's own
     at the moment it shows, less a strip for the caption; a phone keeps
     the band it has ── */
  const drawnOf = (f, W, H) => Math.max(W, H * ratio(f));
  const honestAt = (f, W, H) => !!f && !f.alpha && f.w / 2 >= drawnOf(f, W, H) * 0.985;
  const FILLCAP = 58;
  const fillWH = () => ({ W: STAGE.clientWidth, H: innerHeight - FILLCAP });
  /* the tiles of a mosaic: two side by side, three as one tall beside two
     stacked, four as a square of four; widths follow the pictures a little */
  const tilesOf = (n, W, H) => {
    if (n === 2) { const a = Math.round(W * 0.56); return [[0, 0, a, H], [a, 0, W - a, H]]; }
    if (n === 3) { const a = Math.round(W * 0.58), h = Math.round(H / 2); return [[0, 0, a, H], [a, 0, W - a, h], [a, h, W - a, H - h]]; }
    const a = Math.round(W / 2), h = Math.round(H * 0.54); return [[0, 0, a, h], [a, 0, W - a, h], [0, h, a, H - h], [a, h, W - a, H - h]];
  };
  const resolveFill = (it) => {
    if (phone()) return null;
    const { W, H } = fillWH(); if (W < 300 || H < 300) return null;
    if (it.t === "bleed") {
      /* the study's own picture first if it has the pixels, else its largest that does */
      const pool = it.pool.slice(0, 1).concat(it.pool.slice(1).sort((a, b) => b.w - a.w));
      const f = pool.find((x) => honestAt(x, W, H));
      return f ? { t: "bleed", f, k: it.k } : null;
    }
    /* a mosaic: each tile its picture, or another of the same study that
       has the pixels, or it leaves; under two tiles it is a cluster again */
    let pics = it.pics.slice(0, 4);
    for (let n = pics.length; n >= 2; n--) {
      const T = tilesOf(n, W, H), out = [];
      pics.slice(0, n).forEach((p, i) => {
        const t = T[i]; if (!t) return;
        const f = [p.f].concat(p.k ? picsOf(p.k).filter((x) => !x.alpha).sort((a, b) => b.w - a.w) : []).find((x) => honestAt(x, t[2], t[3]));
        if (f) out.push({ f, k: p.k || f.k });
      });
      if (out.length === n) return { t: "mosaic", tiles: out, title: it.title, sub: it.sub, k: it.k };
      if (out.length >= 2) pics = out;
    }
    return null;
  };
  /* ── Faux Reel runs (27 Sept, his "then for 'faux reel' let's make it
     function vs just being static"). The study is a tool that cuts stills
     fast enough to read as motion, and its only picture here was a still
     of it; the board already lets its tile run. So wherever that picture
     would stand (a shelf in any layout, the focus, its room's cover) the
     product stands instead: <sizzle-reel>, from /lab/sizzle-reel.js,
     playing its own default cut, the seven frames and five colours
     src/data/sizzle-case-study.ts names (RANGE_IMAGES, RANGE_COLORS).
     The frames are made 1600 wide for it (thumbs/reel/), so a reel across
     the stage is still drawn at half its pixels. It pauses off screen and
     holds still under reduced motion on its own. A layout asks with
     window.XREF_LIVE(f) and mounts with XREF_LIVE(f, box) ── */
  const LIVE = {
    sizzle: {
      frames: [
        "nordstrom-personalization-system-design-woman-model-blue-floral-print-dress-black-white-geometric-strappy-heels-yellow-sofa-editorial",
        "hill-country-bath-vanity-marble-globe-sconces-sage",
        "nordstrom-content-framework-lockup-whats-now",
        "hill-country-kitchen-island-pendants-marble-wide",
        "hill-country-oakworks-outdoor-banner-whiskey-barrels-colorful-background-tree-texas-born-oakcraft",
        "j-christianson-storefront-tree-stripe-window-mockup",
        "capitan-boot-co-western-original-buffalo-silhouette-desert-landscape-mesa-mountains-sage-brush-terrain-branding-campaign",
      ].map((n) => "/lab/density/thumbs/reel/" + n + "@1600.webp"),
      colors: ["#0AA7CA", "#181B17", "#776549", "#F5EAE7", "#8A8784"],
    },
  };
  const liveOf = (f) => (f && f.lead && LIVE[f.k] && window.customElements && customElements.get("sizzle-reel") ? LIVE[f.k] : null);
  const liveReel = (f, box) => {
    const L = liveOf(f); if (!L || !box) return L;
    const r = document.createElement("sizzle-reel"); r.className = "live";
    r.setAttribute("images", L.frames.join(", "));
    r.setAttribute("colors", L.colors.join(", "));
    box.appendChild(r); box.classList.add("in", "reel");
    return r;
  };
  window.XREF_LIVE = liveReel;

  /* a picture cropped to a box, its rung chosen by the size it is drawn at
     under cover; the preview first, the honest file a beat later */
  const coverBox = (f, W, H) => {
    const box = el("div", "pic cov"); box.style.width = Math.round(W) + "px"; box.style.height = Math.round(H) + "px";
    if (liveOf(f)) { liveReel(f, box); return box; }
    const want = D.rung(f, drawnOf(f, W, H)), quick = f.t768 || f.t384;
    const add = (src) => { const im = el("img"); im.alt = f.alt || ""; im.decoding = "async"; im.src = encodeURI(src); box.appendChild(im); return im; };
    if (quick && quick !== want) {
      const pv = add(quick);
      timers.push(setTimeout(() => {
        if (!box.isConnected) return;
        const im = add(want); im.classList.add("hi");
        /* its fade starts once it is decoded, not merely arrived, so the
           rung under it never goes while it is still blank (4 Oct) */
        const go = () => { im.classList.add("in"); setTimeout(() => pv.remove(), 320); };
        im.addEventListener("load", () => { if (im.decode) im.decode().then(go, go); else go(); }, { once: true });
      }, 220));
    } else add(want);
    return box;
  };

  /* ── the focus renderers: one thing, as large as it honestly goes ── */
  const V = {
    bleed(main, W, H, it) { const b = coverBox(it.f, W, H); b.classList.add("fillpic"); main.appendChild(b); },
    /* the shelf the entry opens, built in the open half as the stage would
       hold it: its running head, its layout, its foot. A click hands this
       very shelf to the stage (promote), so nothing loads again, moves or
       plays twice */
    shelf(main, W, H, it) {
      const P = buildShelf(it.o, false, { host: main, pv: true });
      main.parentNode._pv = P;
      shelfEnter(P, { delay: 0 });
    },
    mosaic(main, W, H, it) {
      const wrap = el("div", "mos"); wrap.style.width = W + "px"; wrap.style.height = H + "px";
      tilesOf(it.tiles.length, W, H).forEach(([x, y, w, h], i) => {
        const p = it.tiles[i];
        const t = el("div", "tile"); t.style.cssText = "left:" + x + "px;top:" + y + "px;width:" + w + "px;height:" + h + "px;--i:" + i;
        t.appendChild(coverBox(p.f, w, h));
        if (!it.k && p.k && D.study(p.k)) t.appendChild(el("div", "tc", '<span class="t">' + esc(D.title(p.k)) + '</span> <span class="y">' + D.year(p.k) + "</span>"));
        t.dataset.k = p.k || ""; wrap.appendChild(t);
      });
      main.appendChild(wrap);
    },
    rest(main, W, H) {
      const st = DATA.statement || {};
      const wrap = el("div", "rest");
      /* email and LinkedIn only (his "let's remove 'book 30min' and
         instgram from the contact list too"), the email as its address */
      const links = (DATA.links || []).filter((l) => /^mailto:|linkedin\.com/.test(l.v));
      const linkA = (l) => { const mail = /^mailto:/.test(l.v); return '<a href="' + D.esc(l.v) + '"' + (mail ? ' class="em"' : "") + ">" + esc(mail ? l.v.slice(7) : LBL(l.k)) + "</a>"; };
      /* his name, then the contact, over the statement (BY, above) */
      if (BY) wrap.appendChild(el("div", "caps prac by", "<span>" + esc(BY_LINE) + "</span>" + links.map(linkA).join("")));
      else if (DATA.practice && DATA.practice.length) wrap.appendChild(el("div", "caps prac", DATA.practice.map((p) => "<span>" + esc(LBL(p)) + "</span>").join("")));
      /* the board's two-tone lead: his first sentence in ink, the rest in
         grey, one size and one weight */
      /* a compound keeps its halves on one line ("cross-referenced" had
         broken at its hyphen) */
      const whole = (t) => esc(t).replace(/(\w+-\w+)/g, '<span class="nw">$1</span>');
      /* EDITIONS: the statement's three words are the switch too */
      const edw = (h) => (ED ? h.replace(/\b(brand|product|place)\b/g, '<button type="button" class="edw" data-ed="$1">$1</button>') : h);
      const say = el("div", "say", edw(whole(st.ink)) + (st.grey ? ' <span class="g">' + whole(st.grey) + "</span>" : "")); wrap.appendChild(say);
      /* the folio is the contact (1 Oct 2026). It carried the index's counts
         (Work 30, What I Make 6, Figures 58, the years) until his "let's
         remove these and put contact info in here - i think at some point
         we lost contact": the links under the statement had been pushed
         below the fold by its size. On a desk they take the cover's head,
         the email as its address; a phone has no folio, so they stay under
         the statement there */
      const lay = main.parentNode;
      /* with his line over the statement the cover's head is empty, and
         a phone needs no links under the statement either */
      const f = !BY && lay && !phone() && links.length ? el("div", "caps folio contact", links.map(linkA).join("")) : null;
      if (!BY && links.length && !f) wrap.appendChild(el("div", "links", links.map((l) => '<a href="' + D.esc(l.v) + '">' + esc(l.k) + "</a>").join("")));
      /* on a desk, the home: the cover, then the work (homeBuild) */
      if (lay && !phone()) homeBuild(lay, main, wrap, f);
      else { main.appendChild(wrap); if (f) lay.appendChild(f); }
      /* in the rooms' one statement style (6 Oct 2026, his "oh good call -
         yea lets take a look at it"): medium at 1.1, tracked as the rooms
         track it, at the size a room sets its titles on this glass
         (shelf-stack.js stand()) and over a room title's measure, 18em,
         fitted down only where the cover is too short for it.
         ?statement=demi keeps the demi, fitted to 36 and 28 over 600px */
      const fh = Math.max(80, H - 150);
      if (HTML.classList.contains("st-one") && HTML.dataset.type !== "bold") {
        const gw = (lay && lay.clientWidth) || W, mx = Math.min(40, Math.max(24, gw * 0.048));
        const fw = phone() ? W : Math.min(W, Math.round(mx * 18));
        say.style.maxWidth = fw + "px"; setSize(say, mx, -0.045);
        if (say.scrollWidth > fw + 1 || say.offsetHeight > fh) fitType(say, fw, fh, mx, 19, -0.045);
      } else fitType(say, Math.min(W, phone() ? W : 600), fh, phone() || TAB() ? 28 : 36, 19);
    },
    pic(main, W, H, it) { main.appendChild(picture(it.f, Math.min(W, H * ratio(it.f)))); main.firstChild.classList.add("rise"); },
    cluster(main, W, H, it) { main.appendChild(cluster(it.pics, W, H, { caps: it.multi, flip: !!cur && (cur.o.i + cur.n) % 2 === 1 })); },
    text(main, W, H, it) {
      const say = el("div", "say", it.hl ? greyHl(it.text, it.hl) : esc(it.text) + (it.grey ? ' <span class="g">' + esc(it.grey) + "</span>" : ""));
      if (it.label) main.appendChild(el("div", "caps lk", esc(LBL(it.label))));
      main.appendChild(say);
      const len = it.text.length + (it.grey ? it.grey.length : 0);
      fitType(say, W, (H - (it.label ? 30 : 0)) * 0.78, len < 40 ? 104 : len < 90 ? 78 : len < 160 ? 56 : 42, 18);
    },
    /* a tool: the studies that use it, small, over the sentence that names it */
    toolpics(main, W, H, it) {
      const top = it.pics.length ? cluster(it.pics, W, Math.min(H * 0.5, 330), { caps: true, flip: true }) : null;
      if (top) { main.appendChild(top); top.style.marginBottom = "30px"; }
      if (it.label) main.appendChild(el("div", "caps lk", esc(LBL(it.label))));
      const say = el("div", "say", greyHl(it.text, it.hl)); main.appendChild(say);
      const used = (top ? top.offsetHeight + 30 : 0) + (it.label ? 30 : 0);
      fitType(say, W, Math.max(60, (H - used) * 0.9), it.text.length < 90 ? 60 : 44, 17);
    },
    fig(main, W, H, it) {
      const wrap = el("div", "fig");
      /* the picture of the study the figure comes from, over it (his "an
         image with these", 27 Sept). A figure from About names no one
         study, so it stands alone rather than borrow a guessed picture */
      const k = !it.about && it.k && D.study(it.k) ? it.k : null, pf = k ? faceOf(k) : null;
      let top = null;
      if (pf) {
        const ph = Math.min(H * 0.4, 320);
        top = el("div", "figpic");
        top.appendChild(picture(pf, Math.min(W * 0.52, ph * ratio(pf))));
        top.appendChild(el("div", "cc", '<span class="t">' + esc(D.title(k)) + '</span> <span class="y">' + D.year(k) + "</span>"));
        wrap.appendChild(top);
      }
      const big = el("div", "big", esc(it.fig)); wrap.appendChild(big);
      let under = null;
      if (it.sent) under = el("p", "sent", hl(it.sent, it.fig));
      else if (it.label) under = el("p", "lbl", '<span class="caps">' + esc(LBL(it.label)) + "</span>" + (it.sub ? '<span class="g">' + esc(it.sub) + "</span>" : ""));
      if (under) wrap.appendChild(under);
      main.appendChild(wrap);
      const uh = (under ? under.offsetHeight + 24 : 0) + (top ? top.offsetHeight + 30 : 0);
      oneLine(big, W, Math.min((H - uh) * 1.1, 420), 420, -0.06);
    },
    /* a line: four of its studies on its own colour, its sentence, its name */
    linefield(main, W, H, it) {
      const l = it.line;
      const wrap = el("div", "fieldv");
      const sent = el("p", "sent", esc(l.sentence));
      const big = el("div", "big", esc(l.name));
      wrap.appendChild(sent); wrap.appendChild(big); main.appendChild(wrap);
      oneLine(big, W, H * (phone() ? 0.22 : 0.27), 230);
      /* measured, not estimated: the cluster gets exactly what is left */
      const used = wrap.offsetHeight + 26 + 2;
      const c = cluster(it.pics, W, Math.max(80, H - used), { caps: true, flip: l.tag.length % 2 === 1 });
      wrap.insertBefore(c, sent);
    },
    yearfield(main, W, H, it) {
      const wrap = el("div", "fieldv yr");
      const big = el("div", "big", String(it.y)); big.style.lineHeight = "0.8"; big.style.fontWeight = "800"; big.style.marginTop = "0";
      wrap.appendChild(big); main.appendChild(wrap);
      oneLine(big, W, H * (phone() ? 0.26 : 0.32), 320, -0.065);
      const multi = new Set(it.pics.map((p) => p.k)).size > 1;
      const c = cluster(it.pics, W, Math.max(80, H - big.offsetHeight - 32), { caps: multi, flip: it.y % 2 === 1 });
      c.style.marginBottom = "30px";
      wrap.insertBefore(c, big);
    },
    about(main, W, H, it) {
      const a = it.a;
      const say = el("div", "say", esc(a.lede)); main.appendChild(say);
      const body = el("div", "body2", a.body.map((p) => "<p>" + esc(p) + "</p>").join("")); main.appendChild(body);
      body.style.maxWidth = W + "px";
      while (body.children.length > 1 && body.offsetHeight > H * 0.58) body.lastElementChild.remove();
      fitType(say, W, Math.max(60, H - body.offsetHeight - 30), 58, 20);
    },
    chart(main, W, H, it) {
      const f = it.f;
      main.appendChild(el("div", "caps", esc(LBL(f.title))));
      const big = el("div", "big", esc(f.callout) + (f.suffix ? ' <span class="g">' + esc(f.suffix) + "</span>" : "")); big.style.whiteSpace = "nowrap"; big.style.fontWeight = "800";
      main.appendChild(big);
      const bars = el("div", "bars", f.bars.map((b) => '<div class="bar' + (it.hl && (b.value.includes(it.hl) || it.hl === f.callout) ? " hl" : "") + '"><span>' + esc(b.label) + "</span><span>" + esc(b.value) + '</span><i style="width:' + Math.max(1, b.width) + '%"></i></div>').join(""));
      main.appendChild(bars); main.style.width = W + "px";
      oneLine(big, W, H - bars.offsetHeight - 60, 220, -0.06); big.style.marginTop = "12px";
    },
    steps(main, W, H, it) {
      const f = it.f;
      main.appendChild(el("div", "caps", esc(LBL(f.title))));
      const big = el("div", "big", esc(f.duration)); main.appendChild(big);
      const row = el("div", "steps", f.steps.map((s) => "<div>" + esc(s.title) + (s.note ? "<span>" + esc(s.note) + "</span>" : "") + "</div>").join(""));
      main.appendChild(row); main.style.width = W + "px";
      fitType(big, W, Math.max(60, H - row.offsetHeight - 50), 96, 20); big.style.marginTop = "10px";
    },
    palette(main, W, H, it) {
      const cs = it.f.colors; const sw = el("div", "swatches");
      const w = Math.floor(Math.min(W, 640) / cs.length); const h = Math.min(H, 420);
      cs.forEach((c) => {
        const d = el("div", "caps", esc(c.hex.toUpperCase()) + (c.name ? "<br>" + esc(LBL(c.name)) : ""));
        d.style.cssText = "width:" + w + "px;height:" + h + "px;background:" + c.hex + ";color:" + D.ink(c.hex);
        sw.appendChild(d);
      });
      sw.classList.add("rise"); main.appendChild(sw);
    },
  };

  let cur = null; /* { o: entry, n: index in its reel } */
  let shownK = null;
  const layerOf = () => FOCUS.querySelector(".layer:not(.out)");
  /* what a hover shows. A line, a year or a capability shows the shelf a
     click on it opens, as it will be (27 Sept, his "on hover instead of
     loading this grid let's just load the stack - it's one less variable
     and consistent with what the user will end up seeing anyways"). Then
     tools and figures too (27 Sept, later, his "in the 'Tools' section
     when you hover the images it loads arent full width - in fact the
     hover and the 'click' experience are different ... let's keep it
     consistent"), and About with them, whose shelf is set the same way.
     Every kind now; a phone keeps its band */
  const PREVIEWED = new Set(["lines", "years", "capabilities", "tools", "figures", "about"]);
  /* a study hovered at rest shows its one picture (4 Oct 2026, his "maybe
     it just loads the one image and a user either clicks into the
     project or moves off and it goes back to the main homepage
     statement?"). The wheel stepped on through its mosaics, display
     lines, figures and palette, which out of their room read as awkward
     crops and random statements. ?reel=all steps through them again */
  const REEL_ALL = ["all", "on"].includes((new URLSearchParams(location.search).get("reel") || "").toLowerCase());
  /* a room's entry (Signal) has no shelf to preview: it shows its own line */
  const reelOf = (o) => (!phone() && !o.room && PREVIEWED.has(o.g.id) && shelfIds().length ? o._sv || (o._sv = [{ t: "shelf", o }])
    : !phone() && !REEL_ALL && o.g.id === "work" ? o.reel().slice(0, 1) : o.reel());
  const itemOf = () => {
    const reel = cur ? reelOf(cur.o) : [];
    return { reel, it: cur && reel.length ? reel[(cur.n % reel.length + reel.length) % reel.length] : { t: "rest" } };
  };
  /* ── the cover's reel (12 Oct 2026, his "can we try doing some image
     rotating/behind the text here? might be kinda cool if it lands on the
     black, sits for a few seconds then a fast motion/reel through 5 or 6
     images then pause back on the black...then maybe another 5 or 6
     images then back to black"). On by default; ?cover=off. At rest the field holds
     black, then cuts through six of one line's openers behind the
     statement, the line named small at the field's head, and cuts back to
     black; the next run is the next line's. Straight cuts, as the reels
     have had since 11 Oct. A run waits until all its pictures are decoded,
     so no frame lands half drawn. Anything hovered, a room or a shelf
     open, a hidden tab, a phone or reduced motion: it stops on black ── */
  const CVR = (() => {
    /* on by default since 15 Oct, his pick of Mix on the reel's motion;
       ?cover=off for the plain black field */
    const cover = (new URLSearchParams(location.search).get("cover") || "").toLowerCase(), on = cover !== "off";
    /* the film (22 Oct 2026, his "the desktop video is amazing! let's push
       it up"): the uber reel from the lab, cut twelve since 25 Oct (his
       notes on cut eleven's landings and chapter breaks; cut eleven
       played from 22 Oct) (/lab/cover-fable.html?c=uber12, his take
       uber12-1), rendered frame
       by frame without the statement, plays in the field at rest on a
       desk, by default; on a phone's tab (H's glass), its phone render
       (23 Oct, his "mobile version of this sizzle"). ?cvx= or ?cover=reel
       brings back the reels below, ?cover=off the plain black; reduced
       motion or a data saver keeps the black */
    const FILM = on && cover !== "reel" && !phone() && !new URLSearchParams(location.search).has("cvx") && !(navigator.connection && navigator.connection.saveData);
    if (!on || matchMedia("(prefers-reduced-motion: reduce)").matches) return { sync() {} };
    const HOLD = 3500, PER = 6;
    /* how a picture arrives (12 Oct, his "maybe it's a tiny bit too fast?
       or, do we work some quick transition in like faux reel has or some
       of our signature swipes?"), ?cvx=: cut, straight, a little slower
       than the first 150ms; wipe, the site's swipe in from the left and
       away to the right; rise, up from the foot as the field itself
       rises, the black flooding back up over the last; slide, Faux Reel's
       push in from the right. A moving picture moves, then holds */
    /* mix (the default since his "should we mix them? and throw a burn or
       two like faux reel has?"): each run plays one of four sentences of
       moves, straight cuts between the moving ones and a burn in each, and
       goes back to black by the black coming up or by a cut */
    /* and since 16 Oct, the six sizzles of cover-reel.js (his "let's put
       together 5 or 6 options and then take a look at those"): reel,
       words, credits, band, colour, sheet. A picker on the field's head
       (this machine, or ?cvx= in the address) switches them live */
    const XR = window.CoverReel || null;
    let mode = (() => { const q = (new URLSearchParams(location.search).get("cvx") || "").toLowerCase(); return ["cut", "wipe", "rise", "slide", "mix"].includes(q) ? q : (XR && XR.id(q)) || "mix"; })();
    const MIX = [
      { ins: ["burn", "cut", "cut", "rise", "cut", "wipe"], out: "rise" },
      { ins: ["rise", "cut", "wipe", "cut", "burn", "cut"], out: "rise" },
      { ins: ["wipe", "cut", "cut", "slide", "burn", "cut"], out: "cut" },
      { ins: ["slide", "cut", "rise", "cut", "cut", "burn"], out: "rise" },
    ];
    const MOVE = 300, STILL = 170;
    const EZS = { wipe: "cubic-bezier(0.45, 0, 0.2, 1)", rise: "cubic-bezier(0.2, 0.7, 0.2, 1)", slide: "cubic-bezier(0.7, 0, 0.15, 1)", burn: "cubic-bezier(0.72, 0, 0.18, 1)" };
    /* a straight cut is quicker among moving pictures than alone; a burn
       is Faux Reel's beat, 640ms */
    const stepOf = (kind) => (kind === "cut" ? (mode === "mix" ? 200 : 230) : kind === "burn" ? 640 : MOVE + STILL);
    /* when the picture under the new one can go: once the new one covers it */
    const coverAt = (kind) => (kind === "cut" ? 0 : kind === "burn" ? 200 : MOVE + 20);
    const enter = (kind, im, prev) => {
      if (kind === "wipe") im.animate([{ clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0 0 0)" }], { duration: MOVE, easing: EZS.wipe });
      else if (kind === "rise") im.animate([{ clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0 0 0 0)" }], { duration: MOVE, easing: EZS.rise });
      else if (kind === "slide") {
        im.animate([{ transform: "translateX(100%)" }, { transform: "translateX(0)" }], { duration: MOVE, easing: EZS.slide });
        if (prev) prev.animate([{ transform: "translateX(0)" }, { transform: "translateX(-30%)" }], { duration: MOVE, easing: EZS.slide, fill: "forwards" });
      } else if (kind === "burn") {
        /* Faux Reel's burn (sizzle-reel.js szBurnImg, szBurnPop,
           szBurnWash): the picture flares in hot and settles, a cream
           wash flashes over it, and a pop punches the colour; its blur is
           left out, as every cut's has been since 29 Sept */
        im.animate([
          { opacity: 0, transform: "scale(1.02)", filter: "brightness(1.5) saturate(2.6) contrast(1.5)" },
          { opacity: 1, transform: "scale(1.015)", filter: "brightness(1.35) saturate(2.2) contrast(1.4)", offset: 0.22 },
          { opacity: 1, transform: "scale(1)", filter: "brightness(1) saturate(1) contrast(1)" },
        ], { duration: 640, easing: EZS.burn });
        [["cvr-p", [{ opacity: 0 }, { opacity: 1, offset: 0.18 }, { opacity: 0 }]], ["cvr-w", [{ opacity: 0 }, { opacity: 0.95, offset: 0.16 }, { opacity: 0.3, offset: 0.4 }, { opacity: 0 }]]].forEach(([c, kf]) => {
          const o = el("i", c); box.appendChild(o);
          o.animate(kf, { duration: 640, easing: EZS.burn }).finished.then(() => o.remove(), () => o.remove());
        });
      }
    };
    /* back to black: a cut; the last picture wiped away or pushed off; or
       the black coming up over it, as the field came up at the start */
    const leave = (kind, im) => new Promise((res) => {
      let a = null;
      if (kind === "wipe") a = im.animate([{ clipPath: "inset(0 0 0 0)" }, { clipPath: "inset(0 0 0 100%)" }], { duration: MOVE, easing: EZS.wipe, fill: "forwards" });
      else if (kind === "rise") { const k = el("i", "cvr-k"); box.appendChild(k); a = k.animate([{ clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0 0 0 0)" }], { duration: MOVE + 80, easing: EZS.rise, fill: "forwards" }); }
      else if (kind === "slide") a = im.animate([{ transform: "translateX(0)" }, { transform: "translateX(-100%)" }], { duration: MOVE, easing: EZS.slide, fill: "forwards" });
      if (a) a.finished.then(res, res); else res();
    });
    const box = el("div", "cvr"), frames = el("div", "cvr-f"), name = el("div", "cvr-n");
    box.appendChild(frames); box.appendChild(name); FIELD.appendChild(box);
    /* the film, rendered for three shapes of field: tall, a laptop's
       (1488x1680, a 14" MacBook's field at 2x), wide, a monitor's
       (1632x1398), and phone, H's glass (730x1352, the black card of a
       393-wide phone at 2x). A phone's tab plays phone, a desk the nearer
       of the other two, AV1 where the browser takes it
       and H.264 elsewhere. It waits on the black until it can play
       through, picks up where a hover left it, and at its end holds the
       black and starts over. The names at the field's head are the page's
       own, cued from the render: [second, words] */
    const film = FILM ? (() => {
      const CUES = [
        [0, ""], [0.4, "Selected work"], [0.533, "Campaigns"], [1.533, "Capitan Boot Co."],
        [2.033, "Selected work"], [4.033, "Ivy Park by Beyoncé"], [4.167, "Capitan Boot Co."], [4.533, "Ivy Park by Beyoncé"],
        [5.3, "Black & white type"], [6.3, "Selected work"], [7.8, "Digital"], [9.033, "Nordstrom personalization"],
        [9.533, "Nordstrom framework"], [10.3, "Nordstrom personalization"], [10.533, "Selected work"], [12.533, "Nordstrom personalization"],
        [13.3, "Selected work"], [14.8, "Apps"], [16.033, "A.R.C. - AI Home Inventory"], [16.533, "Sally Marketing OS"],
        [17.3, "A.R.C. - AI Home Inventory"], [18.167, "Sally Marketing OS"], [18.8, "A.R.C. - AI Home Inventory"], [18.9, "Sally Marketing OS"],
        [19.167, "Dallas Sport Collective"], [19.533, "Selected work"], [23.033, "Interiors"], [24.3, "Hill Country home"],
        [25.533, "Selected work"], [30.933, ""],
      ];
      /* TAB: at the index, the wires follow the film's names to their
         entries (tabReel), as they follow the reel's pictures; the names
         are matched to the studies once the index is built */
      let KEY = null, KS = [];
      const keyed = () => { if (KEY) return; KEY = new Map(Object.keys(WORK).map((k) => [D.study(k) ? D.title(k) : "", k])); KS = [...new Set(CUES.map((c) => KEY.get(c[1])).filter(Boolean))]; };
      const TALL = 1488 / 1680, WIDE = 1632 / 1398;
      const sh = TAB() ? "phone" : FIELD.clientWidth / Math.max(1, FIELD.clientHeight) < Math.sqrt(TALL * WIDE) ? "tall" : "wide";
      const v = el("video", "cvr-v");
      v.muted = true; v.playsInline = true; v.preload = "auto"; v.disablePictureInPicture = true;
      ["muted", "playsinline"].forEach((a) => v.setAttribute(a, "")); v.setAttribute("aria-hidden", "true");
      /* the film's files are asked for once the fonts are in, when the
         first screen draws: asked for with the page, a phone on a slow
         connection shared the first screen's bandwidth with them (23 Oct
         2026, measured) */
      const feed = () => [["av1.mp4", 'video/mp4; codecs="av01.0.12M.10"'], ["mp4", 'video/mp4; codecs="avc1.640032"']].forEach(([x, type]) => {
        const so = document.createElement("source"); so.src = "/lab/density/cover/uber12-" + sh + "." + x; so.type = type; v.appendChild(so);
      });
      box.insertBefore(v, frames);
      FONTS_IN.then(() => requestAnimationFrame(feed));
      /* once it can play through, a pause keeps what it has */
      const can = new Promise((res) => v.addEventListener("canplaythrough", res, { once: true }));
      let my = -1, cb = 0;
      const said = (t) => { let w = ""; for (const c of CUES) { if (c[0] > t + 0.001) break; w = c[1]; } if (name.textContent !== w) { name.textContent = w; if (KEY) tabReel.cut(KEY.get(w) || null); } };
      const tick = (now, md) => {
        cb = 0;
        if (my !== gen || v.paused) return;
        said(md ? md.mediaTime : v.currentTime);
        cb = v.requestVideoFrameCallback ? v.requestVideoFrameCallback(tick) : requestAnimationFrame(() => tick());
      };
      v.addEventListener("ended", () => { if (my !== gen) return; clear(); v.currentTime = 0; if (ok()) later(); else stop(); });
      return {
        async run(g) {
          my = g;
          /* TAB: a phone fetches a film on play(), not on preload, so a
             muted play, paused at once, asks for it before the wait */
          if (TAB() && v.readyState < 4) { try { await v.play(); v.pause(); v.currentTime = 0; } catch (e) {} if (my !== gen) return; }
          await can;
          if (my !== gen) return;
          if (!ok()) { stop(); return; }
          const say = document.querySelector("#focus .layer.dark .say"), fr = FIELD.getBoundingClientRect();
          name.style.left = Math.max(20, say ? Math.round(say.getBoundingClientRect().left - fr.left) : 32) + "px";
          if (TAB()) { keyed(); tabReel.run({ line: null }, KS); }
          said(v.currentTime); box.classList.add("on");
          try { await v.play(); } catch (e) { if (my === gen) clear(); return; }
          if (my !== gen) { v.pause(); return; }
          tick();
        },
        halt() { v.pause(); if (cb) { if (v.cancelVideoFrameCallback) v.cancelVideoFrameCallback(cb); else cancelAnimationFrame(cb); cb = 0; } },
      };
    })() : null;
    let t = null, live = false, gen = 0, li = 0, lap = 0;
    /* the studies the last two runs showed: a study sits in several lines,
       and the same picture twice running reads as a mistake */
    const recent = [];
    const ok = () => FIELD.classList.contains("on") && !document.body.classList.contains("staged") && !phone() && !document.hidden;
    /* full colour, and only the studies' big heroes (12 Oct, his "can we
       try them full color?! and maybe only use the really larger hero
       images we have in the case studies"): a room's top picture, opaque
       and at least 2400px across */
    /* TAB: a run knows its line, so a phone wires the line's entry too (tabReel) */
    const runs = () => (G.lines ? G.lines.items : []).map((o) => { const ks = shelfOrder(o); return { name: nameOf(o), line: o.line, ks, pics: ks.map((k) => ({ k, p: D.study(k) && D.study(k).top })).filter((x) => x.p && x.p.src && x.p.w >= 2400 && !x.p.alpha) }; })
      .filter((r) => r.pics.length >= 3);
    /* a hero averages a megabyte, so the site asks the image service for
       the width the field draws it at (cover in a tall field draws it
       wider than the field), AVIF or WebP; on this machine's dev server,
       which serves no resized images, the file itself */
    const LOCAL = /^(localhost|127\.|\[::1\])/.test(location.hostname);
    const SIZES = [1600, 1920, 2400, 3840];
    const srcOf = (p) => {
      if (LOCAL) return encodeURI(p.src);
      const fw = FIELD.clientWidth || 800, fh = FIELD.clientHeight || 900, need = Math.max(fw, fh * (p.w / p.h)) * Math.min(2, devicePixelRatio || 1);
      /* TAB: a phone asks for 1920 across at most: the cover draws a
         hero far wider than the phone, six of them a run, on a phone's data */
      const top = TAB() ? 1920 : Infinity;
      const w = SIZES.find((x) => x >= need && x <= p.w && x <= top) || SIZES.filter((x) => x <= p.w && x <= top).pop() || 1600;
      return "/_next/image?url=" + encodeURIComponent(p.src) + "&w=" + w + "&q=75";
    };
    const load = (src) => new Promise((res) => {
      const im = new Image(); im.alt = ""; im.decoding = "async"; let done = false;
      const fin = (x) => { if (!done) { done = true; res(x); } };
      im.onload = () => (im.decode ? im.decode().then(() => fin(im), () => fin(im)) : fin(im)); im.onerror = () => fin(null);
      setTimeout(() => fin(im.complete && im.naturalWidth ? im : null), 3000);
      im.src = src;
    });
    const clear = () => { if (TAB()) tabReel.run(null); if (XR) XR.halt(); if (film) film.halt(); box.classList.remove("on"); frames.replaceChildren(); name.textContent = ""; box.querySelectorAll(".cvr-k, .cvr-p, .cvr-w").forEach((x) => x.remove()); };
    const stop = () => { live = false; gen++; clearTimeout(t); t = null; clear(); };
    const sizzle = () => (XR ? XR.get(mode) : null);
    /* a sizzle's next run is planned the same way twice, so its pictures
       can be fetched and decoded during the black before it */
    const planOf = (X, R) => X.plan({ R, r: R[li % R.length], n: li, lap, study: D.study, title: D.title, year: D.year });
    const later = () => {
      clearTimeout(t); const X = sizzle();
      if (X) { try { const R = runs(); if (R.length) (planOf(X, R).pics || []).forEach((x) => load(srcOf(x.p))); } catch (e) { /* plans again when it plays */ } }
      t = setTimeout(run, X ? X.hold : HOLD);
    };
    const run = async () => {
      const my = ++gen; if (!ok()) { stop(); return; }
      if (film) { film.run(my); return; }
      const R = runs(); if (!R.length) return;
      const X = sizzle();
      if (X) {
        const rr = R[li % R.length];
        const P = planOf(X, R); li++; if (li % R.length === 0) lap++;
        const pics = P.pics || [];
        const got = await Promise.all(pics.map((x) => load(srcOf(x.p))));
        if (my !== gen) return;
        if (!ok()) { stop(); return; }
        pics.forEach((x, i) => { x.im = got[i]; });
        P.pics = pics.filter((x) => x.im);
        if (P.groups) P.groups.forEach((g) => { g.pics = g.pics.filter((x) => x.im); });
        if (pics.length && P.pics.length < 3) { later(); return; }
        box.classList.add("on");
        if (TAB()) tabReel.run(rr, P.pics.map((x) => x.k));
        try { await X.play(box, P); } catch (e) { if (window.console) console.warn("cover sizzle", e); }
        if (my !== gen) return;
        clear(); if (ok()) later(); else stop();
        return;
      }
      const r = R[li % R.length]; li++; if (li % R.length === 0) lap++;
      /* each lap starts a line's run further along its studies, so a run is seldom the same six twice */
      const start = (lap * PER) % r.pics.length, order = [], pick = [];
      for (let i = 0; i < r.pics.length; i++) order.push(r.pics[(start + i) % r.pics.length]);
      order.forEach((x) => { if (pick.length < PER && !recent.includes(x.k)) pick.push(x); });
      order.forEach((x) => { if (pick.length < Math.min(PER, 3) && !pick.includes(x)) pick.push(x); });
      pick.forEach((x) => recent.push(x.k)); recent.splice(0, Math.max(0, recent.length - PER * 2));
      const got = await Promise.all(pick.map((x) => load(srcOf(x.p))));
      const ims = got.filter(Boolean), iks = pick.filter((x, i) => got[i]).map((x) => x.k);
      if (my !== gen) return;
      if (!ok()) { stop(); return; }
      if (ims.length < 3) { later(); return; }
      frames.replaceChildren(...ims);
      const say = document.querySelector("#focus .layer.dark .say"), fr = FIELD.getBoundingClientRect();
      name.style.left = Math.max(20, say ? Math.round(say.getBoundingClientRect().left - fr.left) : 32) + "px";
      name.textContent = r.name;
      box.classList.add("on");
      if (TAB()) tabReel.run(r, iks);
      const plan = mode === "mix" ? MIX[(li - 1) % MIX.length] : { ins: ims.map(() => mode), out: mode };
      let at = 0;
      ims.forEach((im, i) => {
        const kind = plan.ins[i] || "cut";
        setTimeout(() => {
          if (my !== gen) return;
          im.style.zIndex = String(i + 1); im.classList.add("on");
          enter(kind, im, ims[i - 1]);
          if (TAB()) tabReel.cut(iks[i]);
          /* the ones under it go once this one covers them */
          const under = ims.slice(0, i);
          setTimeout(() => { if (my === gen) under.forEach((x) => x.classList.remove("on")); }, coverAt(kind));
        }, at);
        at += stepOf(kind);
      });
      setTimeout(async () => {
        if (my !== gen) return;
        await leave(plan.out, ims[ims.length - 1]);
        if (my !== gen) return;
        clear(); if (ok()) later(); else stop();
      }, at);
    };
    document.addEventListener("visibilitychange", () => { if (document.hidden) stop(); else if (ok()) { live = true; later(); } });
    /* the picker: on this machine, or with ?cvx= in the address. A pick
       plays at once and goes in the address, so a reload keeps it */
    const playNow = () => { if (!ok()) return; stop(); live = true; run(); };
    if (XR && !film && (LOCAL || new URLSearchParams(location.search).has("cvx"))) XR.picker({
      get: () => mode,
      set: (m) => {
        mode = m;
        try { const u = new URL(location.href); u.searchParams.set("cvx", m); history.replaceState(history.state, "", u.pathname + u.search + u.hash); } catch (e) { /* no address */ }
        playNow();
      },
      play: playNow,
    });
    return {
      /* the field at rest or not, from render */
      sync(rest) {
        if (XR) XR.rest(rest && !phone());
        /* a sizzle works on the statement it found, so a fresh one (a
           resize, a hover that kept the rest) stops it and starts the
           black's clock again */
        if (rest && live && XR && XR.playing()) { stop(); live = true; later(); return; }
        if (rest && !live) { live = true; later(); }
        else if (!rest && live) stop();
      },
    };
  })();
  const render = () => {
    let { reel, it } = itemOf();
    timers.forEach(clearTimeout); timers = [];
    const old = layerOf();
    if (old) {
      old.classList.add("out");
      /* a preview the pointer has left loads nothing more, though it stays
         on the glass through its fade */
      if (old._pv && old._pv.pv) old._pv.gone = true;
      /* a preview that became the shelf has left this layer; one that did
         not goes with it */
      setTimeout(() => { old.remove(); const P = old._pv; if (P && P.pv) destroyShelf(P); }, 200);
    }
    if (it.t === "bleed" || it.t === "mosaic") it = resolveFill(it) || it.fallback || { t: "rest" };
    const full = it.t === "bleed" || it.t === "mosaic" || it.t === "shelf";
    const layer = el("div", "layer" + (full ? " bleed" : "") + (it.t === "shelf" ? " pvl" : "")); const main = el("div", "main"); const cap = el("div", "cap");
    layer.appendChild(main); layer.appendChild(cap); FOCUS.appendChild(layer);

    /* a line no longer fills the open half with its colour (27 Sept): its
       studies and its name sit on paper, in ink, like everything else.
       At rest the half is black and his statement is set light on it (27
       Sept, his "let's try making this black with lighter text"): the
       field rises under it, and falls away when anything is hovered */
    const dark = it.t === "rest" && !phone() && !document.body.classList.contains("staged");
    if (dark) { FIELD.style.setProperty("--fc", "var(--ink)"); FIELD.classList.add("on"); layer.classList.add("dark"); }
    else FIELD.classList.remove("on");
    CVR.sync(dark);

    /* the caption first, so the thing itself gets whatever height is left.
       A cluster of one study names it here; a cluster of several names
       each picture under itself */
    /* a figure from About is his, not a study's: it was credited to the
       newest study its sentence's words matched ("At Nordstrom the new CMS
       saved $3M" read as Nordstrom beauty, 2018), so it is credited to
       its About section instead (27 Sept) */
    const k = it.k && D.study(it.k) && !it.about ? it.k : null;
    G.work.items.forEach((x) => { if (x.a) x.a.classList.toggle("cur", !!cur && !!k && x.rel.has(k) && x !== cur.o); });
    shownK = k;
    let left = "";
    if (k) {
      left = who(k);
      const f = it.t === "pic" ? it.f : it.t === "cluster" ? it.pics[0].f : null;
      if (f && f.alt && !f.lead) left += '<span class="alt">' + esc(f.alt) + "</span>";
    } else if (it.about && it.sent) {
      const x = aboutOf(it.sent);
      if (x) left = '<span class="who">About<span class="g">' + esc(x.a.name) + "</span></span>";
    }
    if (it.t === "mosaic" && it.title && !k) left = '<span class="who">' + esc(it.title) + (it.sub ? '<span class="g">' + esc(it.sub) + "</span>" : "") + "</span>";
    let act = "";
    if (cur && reel.length > 1) act = '<span class="caps">' + ((cur.n % reel.length + reel.length) % reel.length + 1) + "/" + reel.length + "</span>";
    if (left || act) cap.innerHTML = '<div class="l">' + left + "</div>" + (act ? '<div class="act">' + act + "</div>" : "");
    if (it.t === "palette") { const p = it.f.colors.map((c) => '<i style="background:' + c.hex + '"></i>').join(""); const w = cap.querySelector(".who"); if (w) w.insertAdjacentHTML("beforeend", '<span class="pal">' + p + "</span>"); }

    const W = layer.clientWidth;
    const H = layer.clientHeight - (cap.innerHTML ? cap.offsetHeight + 14 : 0);
    (V[it.t] || V.rest)(main, W, Math.max(40, H), it);
    main.classList.toggle("go", !!cur);
    requestAnimationFrame(wire);
  };

  /* ── the wires ── */
  const NS = "http://www.w3.org/2000/svg";
  /* a wire leaves an entry at the end of what it shows: a strip's last
     picture, a year after its name, a frame's edge. An entry the index
     has scrolled out of view sends none */
  const endOf = (x) => {
    if (!x.a) return null;
    const t = x.a.querySelector(".we") || x.a.querySelector(".t"); const rs = (t || x.a).getClientRects(); const b = rs[rs.length - 1];
    if (!b || !b.width) return null;
    const y = b.top + b.height / 2;
    if (!phone()) { const r = IDX.getBoundingClientRect(); if (y < r.top + 6 || y > r.bottom - 6) return null; }
    return [b.right + 3, y];
  };
  /* each wire leaves its entry level and bends early, so it crosses the
     columns on a slant rather than riding along a row of words, where the
     bits showing between them read as dashes (27 Sept) */
  const pathD = (p, q) => {
    const d = Math.max(24, Math.min(90, (q[0] - p[0]) * 0.22));
    return "M" + p[0].toFixed(1) + " " + p[1].toFixed(1) + " C" + (p[0] + d).toFixed(1) + " " + p[1].toFixed(1) + " " + (q[0] - d * 1.6).toFixed(1) + " " + q[1].toFixed(1) + " " + q[0].toFixed(1) + " " + q[1].toFixed(1);
  };
  /* pairs: [{ x: entry, q: [x, y], me }]; dots at each end on the stage.
     Every ground is paper now (27 Sept), so a wire is ink all the way */
  const draw = (pairs, o) => {
    const going = clearWires(!(o && o.live));
    if (phone() || !pairs.length) return null;
    /* TAB: the wires ride the strip, so they are drawn in its frame */
    const ox = TAB() && STRIP ? STRIP.getBoundingClientRect().left : 0;
    const g = document.createElementNS(NS, "g");
    const dots = new Map();
    pairs.forEach(({ x, q, me }) => {
      let p = endOf(x); if (!p || !q) return;
      p = [p[0] - ox, p[1]]; q = [q[0] - ox, q[1]];
      const path = document.createElementNS(NS, "path"); path.setAttribute("d", pathD(p, q));
      if (me) path.setAttribute("class", "me");
      g.appendChild(path);
      dots.set(q[0].toFixed(0) + "," + q[1].toFixed(0), q);
    });
    dots.forEach((q) => { const d = document.createElementNS(NS, "circle"); d.setAttribute("cx", q[0]); d.setAttribute("cy", q[1]); d.setAttribute("r", 2.2); g.appendChild(d); });
    WIRES.appendChild(g);
    const back = WIRES_BACK ? g.cloneNode(true) : null;
    if (back) WIRES_BACK.appendChild(back);
    const both = back ? [g, back] : [g];
    if (o && o.live) { both.forEach((x) => x.classList.add("live")); return g; }
    /* every wire draws in from its entry, one a moment after another,
       after the ones before have drawn out; the dots come with them */
    const wait = going ? WIRE_OUT : 0;
    /* the start is set with no transition and committed first: measuring
       a wire settles its style at 0, so a transition set with the start
       ran from 0 and the wire never hid */
    both.forEach((x) => {
      x.querySelectorAll("path").forEach((pth, i) => {
        const L = pth.getTotalLength();
        pth.style.transition = "none";
        pth.style.strokeDasharray = L; pth.style.strokeDashoffset = L;
        pth._tr = "stroke-dashoffset " + WIRE_IN + "ms cubic-bezier(0.6, 0, 0.3, 1) " + (wait + Math.min(i * WIRE_STEP, WIRE_SPREAD)) + "ms";
      });
      x.querySelectorAll("circle").forEach((c) => { c.style.transition = "none"; c.style.opacity = "0"; });
    });
    void WIRES.getBoundingClientRect();
    requestAnimationFrame(() => requestAnimationFrame(() => both.forEach((x) => {
      if (x._going) return;
      x.classList.add("in");
      x.querySelectorAll("path").forEach((pth) => { pth.style.transition = pth._tr; pth.style.strokeDashoffset = 0; });
      x.querySelectorAll("circle").forEach((c) => { c.style.transition = "opacity 240ms ease " + (wait + WIRE_IN * 0.7) + "ms"; c.style.opacity = ""; });
    })));
    return g;
  };
  const wire = (live) => {
    if (staged()) return;
    if (phone() || !cur) { if (!phone() && !cur && TAB() && tabReel.wired(live === true)) return; clearWires(true); return; }
    const layer = layerOf(); if (!layer) return;
    const m = layer.querySelector(".main"); if (!m) return;
    const r = m.getBoundingClientRect();
    const q = [r.left - 12, r.top + r.height / 2];
    const shown = shownK ? G.work.items.find((x) => x.rel.has(shownK) && x !== cur.o) : null;
    /* every related entry is wired again (27 Sept, his "i do kinda miss
       the curved lines that mapped back to the words"). They pass behind
       the index now, so crossing a column no longer reads as a
       strikethrough */
    const pairs = lit.filter((x) => x !== shown).map((x) => ({ x, q }));
    if (shown) pairs.push({ x: shown, q, me: true });
    pairs.push({ x: cur.o, q, me: true });
    draw(pairs, live === true ? { live: true } : null);
  };
  /* TAB: the cover's reel wired to the index (19 Oct 2026, his "the
     wirelines are gone...is there a world we can keep those somehow?").
     A phone has no hover, so at rest the reel does what a hover does on a
     desk: while a run plays, each study in it sends a hairline from its
     name in the index to the black card's edge, the line's own name with
     them, and the study on the glass is drawn in ink. Back to black, they
     draw back to their names. Only while the index is in view */
  const tabReel = (() => {
    let R = null; /* { o: the line's entry, ks: its studies, me: the one on the glass } */
    const node = () => { const f = FIELD.getBoundingClientRect(); return [f.left - 3, f.top + f.height * 0.5]; };
    const pairs = () => {
      const q = node(), out = [];
      R.ks.forEach((k) => { const x = WORK[k]; if (x && x.a) out.push({ x, q, me: k === R.me }); });
      if (R.o && R.o.a) out.push({ x: R.o, q, me: true });
      return out;
    };
    const ok = () => TAB() && !staged() && !cur && HTML.classList.contains("at-index");
    return {
      run(r, ks) {
        if (!r) { const had = !!R; R = null; if (had && ok()) clearWires(true); return; }
        R = { o: (G.lines && G.lines.items.find((x) => x.line === r.line)) || null, ks: [...new Set(ks || [])], me: null };
        if (ok()) draw(pairs());
      },
      cut(k) { if (!R) return; R.me = k; if (ok()) draw(pairs(), { live: true }); },
      /* drawn again where the index has scrolled, or once it comes into view */
      wired(live) { if (!R || !ok()) return false; draw(pairs(), live ? { live: true } : null); return true; },
    };
  })();

  /* ── hover, stepping ── */
  const show = (o, n) => {
    const same = cur && o && cur.o === o && cur.n === (n || 0);
    cur = o ? { o, n: n || 0 } : null;
    if (same || staged()) return;
    paint(o ? o.rel : null, o); render();
  };
  const step = (d) => {
    if (!cur) return; const n = reelOf(cur.o).length; if (n < 2) return;
    cur = { o: cur.o, n: (cur.n + d + n) % n }; render();
  };
  const entryOf = (t) => { const a = t && t.closest && t.closest(".e"); return a ? ENTRIES[+a.dataset.i] : null; };

  /* ════════════════════════════════════════════════════════════════════
     THE STAGE. Three depths on the right half: rest (the focus), a shelf,
     a room. VIEW is where the page is; SH and RM are what is mounted.
     ════════════════════════════════════════════════════════════════════ */
  let VIEW = { v: "rest" };
  let SH = null; /* { key, o, layer, ks, tiles, units, io, W, visible } */
  let RM = null; /* { k, from, c, room } */
  /* every room put on the stage, until it is taken off (3 Nov 2026, his
     "when closing it the reel stays even after navigating to a new
     project"). A room was taken off only by the step after it, once that
     step's curtain had landed, so a click, Close, Escape or Back while a
     curtain was still down left the room before it on the stage: on the
     glass, its cover still playing, and the cover's player drawn over the
     next room's cover. Now whatever closes or replaces a room takes every
     room left behind with it */
  const ROOMS_ON = new Set();
  const takeOff = (R) => { if (!R || !ROOMS_ON.delete(R)) return; R.room.destroy(); R.c.remove(); };
  /* every room but this one and the open one: out of sight at once; on
     the glass, when asked, lowered as a closing room is */
  const takeOffRest = (keep, lower) => ROOMS_ON.forEach((R) => {
    if (R === keep || R === RM) return;
    if (!lower || still() || phone() || R.c.style.visibility === "hidden") { takeOff(R); return; }
    R.c.style.pointerEvents = "none";
    R.c.animate([{ clipPath: "inset(0 0 0 0)" }, { clipPath: "inset(100% 0 0 0)" }], { duration: 460, easing: "cubic-bezier(0.4, 0, 0.6, 1)", fill: "forwards" }).finished.then(() => takeOff(R), () => takeOff(R));
  });
  const staged = () => document.body.classList.contains("staged");
  const setStaged = (on) => {
    document.body.classList.toggle("staged", on);
    HTML.classList.toggle("sheet", on && phone());
    if (on) { FIELD.classList.remove("on"); clearWires(); }
  };
  const keyOf = (st) => (st.v === "shelf" ? st.key : st.v === "study" ? "study/" + st.k : "");
  const parentOf = (st) => (st.v === "study" && st.from && KEYMAP.has(st.from) ? { v: "shelf", key: st.from } : { v: "rest" });
  const rectIn = (r, box) => r.bottom > box.top + 8 && r.top < box.bottom - 8 && r.width > 0;
  /* a credit is named by its brand (11 Oct 2026): it has no value of its
     own, so its shelf, its foot and its running head had opened nameless */
  const nameOf = (o) => (o.g.id === "work" ? D.title(o.k) : o.g.id === "lines" ? o.line.name : o.g.id === "about" ? o.about.name
    : o.g.id === "years" ? String(o.y) : o.g.id === "figures" ? o.fig.s : o.g.id === "credits" ? o.credit.name : o.v);

  /* ── the flight: a picture showing its whole frame at A becomes the same
     picture cropped to B. The image is sized to cover B, clipped to B,
     and at the start scaled (evenly, so it never distorts) and clipped
     back to A. Only transform and clip-path move ── */
  const shownSrc = (box, f) => {
    const ims = (box.tagName === "IMG" ? [box] : [...box.querySelectorAll("img")]).filter((im) => im.complete && im.naturalWidth);
    const im = ims[ims.length - 1];
    return im ? im.currentSrc || im.src : encodeURI(f.t384 || f.t768 || f.src);
  };
  /* what of a box is on the glass: its rect cut by every ancestor that
     clips it (a hero's sideways scroller, the shelf under its running
     head, the room, the index). A picture flies from and lands on only
     that much, so a hero scrolled halfway leaves from the half you see */
  const visRect = (box) => {
    const r = box.getBoundingClientRect();
    let L = r.left, T = r.top, R = r.right, B = r.bottom;
    for (let a = box.parentElement; a && a !== document.body && a !== HTML; a = a.parentElement) {
      const cs = getComputedStyle(a);
      if (cs.overflowX === "visible" && cs.overflowY === "visible") continue;
      const q = a.getBoundingClientRect();
      if (cs.overflowX !== "visible") { L = Math.max(L, q.left); R = Math.min(R, q.right); }
      if (cs.overflowY !== "visible") { T = Math.max(T, q.top + (a.classList.contains("shelf") ? HEAD : 0)); B = Math.min(B, q.bottom); }
    }
    L = Math.max(L, 0); T = Math.max(T, 0); R = Math.min(R, innerWidth); B = Math.min(B, innerHeight);
    return R - L > 2 && B - T > 2 ? { left: L, top: T, right: R, bottom: B, width: R - L, height: B - T } : null;
  };
  const fly = (fromBox, f, toBox, opt) => {
    opt = opt || {};
    const A0 = fromBox.getBoundingClientRect(), B0 = toBox.getBoundingClientRect();
    if (!A0.width || !B0.width || still()) return null;
    const A = opt.clipA || visRect(fromBox) || A0, B = opt.clipB || visRect(toBox) || B0;
    const r = ratio(f);
    const full = (R) => { const w = Math.max(R.width, R.height * r), h = w / r; return { x: R.left + (R.width - w) / 2, y: R.top + (R.height - h) / 2, w, h }; };
    /* a picture landing on a box that shows another picture covers only
       the part of the box on screen, then gives way to it: covering the
       whole of a hero wider than the stage would blow it up */
    /* a picture drifting in its box (.par, .par2: drawn a tenth taller and
       moved) flies from, or lands on, where it is drawn, not the box's
       middle, so the flight does not start or end with a jump (8 Oct 2026,
       the drift on the shelves) */
    const drawn = (bx, R) => { const im2 = bx.classList && (bx.classList.contains("par") || bx.classList.contains("par2")) ? bx.querySelector("img") : null; return im2 ? im2.getBoundingClientRect() : R; };
    const FA = full(drawn(fromBox, A0)), FB = full(opt.fitB ? B : drawn(toBox, B0)), s = FA.w / FB.w;
    const im = document.createElement("img"); im.className = "flyer"; im.alt = ""; im.decoding = "sync";
    im.src = shownSrc(fromBox, f);
    Object.assign(im.style, { left: FB.x + "px", top: FB.y + "px", width: FB.w + "px", height: FB.h + "px" });
    const inset = (R, F, sc) => [(R.top - F.y) / sc, (F.x + F.w - R.right) / sc, (F.y + F.h - R.bottom) / sc, (R.left - F.x) / sc].map((v) => Math.max(0, v).toFixed(1) + "px").join(" ");
    const k0 = { transform: "translate(" + (FA.x - FB.x).toFixed(1) + "px," + (FA.y - FB.y).toFixed(1) + "px) scale(" + s.toFixed(5) + ")", clipPath: "inset(" + inset(A, FA, s) + ")" };
    const k1 = { transform: "translate(0px,0px) scale(1)", clipPath: "inset(" + inset(B, FB, 1) + ")" };
    im.style.transform = k0.transform; im.style.clipPath = k0.clipPath;
    document.body.appendChild(im);
    const an = im.animate([k0, k1], { duration: opt.ms || 580, easing: EASE, fill: "forwards" });
    const flight = { im, an };
    FLIGHTS.add(flight);
    return flight;
  };
  /* a new step cuts any picture still in the air: it finishes where it
     was going (its callbacks run) and the flyer goes at once */
  const FLIGHTS = new Set();
  const cutFlights = () => { FLIGHTS.forEach((f) => { f.cut = true; f.an.cancel(); }); };
  /* the flyer stays until the picture under it has loaded, then goes */
  const land = (flight, box, after) => {
    if (!flight) { if (after) after(); return; }
    const gone = () => { FLIGHTS.delete(flight); flight.im.remove(); };
    flight.an.finished.then(() => {
      if (after) after();
      const t0 = performance.now();
      const done = () => {
        if (flight.cut) { gone(); return; }
        const ok = !box || !box.isConnected || box.classList.contains("in") || (box.tagName === "IMG" ? [box] : [...box.querySelectorAll("img")]).some((im) => im.complete && im.naturalWidth && im.style.opacity !== "0");
        if (!ok && performance.now() - t0 < 1400) { requestAnimationFrame(done); return; }
        flight.im.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 220, easing: "ease", fill: "forwards" }).finished.then(gone, gone);
      };
      requestAnimationFrame(done);
    }, () => { if (after) after(); gone(); });
  };

  /* ── a shelf ── */
  const shelfStudies = (o) => (o.g.id === "lines" ? o.line.studies.filter((k) => D.study(k)) : byRank([...o.rel]));
  /* the order a shelf deals its studies in: a line opens on its own lead */
  const shelfOrder = (o) => {
    const ks = shelfStudies(o), lead = o.g.id === "lines" && o.line.lead;
    return lead && ks.includes(lead) ? [lead].concat(ks.filter((k) => k !== lead)) : ks;
  };
  /* the words a shelf's entry carries, verbatim: a line's sentence,
     About's lede, the sentence that names a tool (the tool marked in it),
     the sentence a figure sits in (the figure marked), or a table
     figure's label and its note */
  /* a sentence's paragraph from that sentence on, while it stays about two
     lines long; and the title of the column it sits in, when it sits in one */
  const PARAS = new Map();
  D.frags.forEach((f) => { if (f.kind === "line" && f.pi != null) { const key = f.k + "|" + f.si + "|" + f.pi; if (!PARAS.has(key)) PARAS.set(key, []); PARAS.get(key).push(f); } });
  const paraFrom = (f) => {
    const list = PARAS.get(f.k + "|" + f.si + "|" + f.pi) || [f];
    let i = list.indexOf(f); if (i < 0) return f.text;
    let out = list[i].text;
    for (i++; i < list.length && (out + " " + list[i].text).length <= 280; i++) out += " " + list[i].text;
    return out;
  };
  const colTitle = (f) => {
    let best = null;
    for (const x of D.byStudy(f.k)) {
      if (x.si !== f.si || x.kind !== "line" || x.weight !== "head" || x.where === "section-header" || !(x.pi < f.pi)) continue;
      if (!best || x.pi > best.pi) best = x;
    }
    return best ? clean(best.text).replace(/[.:]\s*$/, "") : null;
  };
  const shelfSentence = (o) => {
    /* a line written for this page outranks anything pulled from a study */
    if (LINES[o.key]) return { text: LINES[o.key], lead: true, mark: o.fig ? o.fig.s : null };
    if (o.g.id === "lines") return { text: o.line.sentence };
    if (o.g.id === "about") return { text: o.about.lede };
    if (o.g.id === "tools") { const t = namedIn(o.v, o.rel).find((x) => !x.label); return t ? { text: t.text, mark: t.hl } : null; }
    if (o.g.id === "figures") {
      const src = o.fig.src[0]; if (!src) return null; const it = src.item;
      /* a figure's sentence alone read like a fragment of a spec ("Four
         photographs, a typeface family, and a color field."). His "it's
         not very homepage friendly context": so it carries on with the
         sentences after it in its paragraph, to about two lines' worth,
         under the title of the column it sits in ("The System"). All his
         own words, only more of them (27 Sept) */
      if (it.sent) {
        const para = paraFrom(src.f);
        const col = colTitle(src.f);
        return Object.assign({ text: para, mark: o.fig.s }, col ? { label: col } : {});
      }
      if (it.label) return it.sub ? { label: it.label, text: it.sub } : { label: it.label };
      /* a figure from a chart or a timeline had no sentence at all, so its
         shelf opened on a bare number. It reads the chart instead: its
         title over its own bars, or the timeline over its steps */
      if (it.t === "chart" && it.f) {
        const bars = (it.f.bars || []).map((x) => x.label + ": " + x.value + ".").join(" ");
        const call = it.f.callout ? " " + it.f.callout + (it.f.suffix ? " " + it.f.suffix : "") + "." : "";
        return { label: it.f.title, text: (bars + call).trim(), mark: o.fig.s };
      }
      if (it.t === "steps" && it.f) {
        const st = (it.f.steps || []).map((x) => x.title + (x.note ? ", " + x.note : "") + ".").join(" ");
        return { label: it.f.title, text: ((it.f.duration ? it.f.duration + ". " : "") + st).trim(), mark: o.fig.s };
      }
    }
    return null;
  };

  /* ════════════════════════════════════════════════════════════════════
     THE SHELF, PLUGGABLE (27 Sept 2026, latest). How a shelf sets its
     pictures is a layout on window.XREF_SHELVES (the contract is at the
     top of this file; the edge-to-edge grid that lived here is
     shelf-grid.js now). What stays here is the frame every layout sits
     in: the running head (the kind of entry, its name once the layout's
     own head has gone by, the switch between layouts, Close), the next
     entry at the foot, on paper, the hairlines to the index, and the
     flights into and out of a room. A layout is mounted only while its
     shelf is the page, so a shelf held behind a room loads nothing until
     Close brings it back.
     ════════════════════════════════════════════════════════════════════ */
  const HEAD = 44; /* the running head: paper, on the index's top line */
  const SHELVES = (window.XREF_SHELVES = window.XREF_SHELVES || {});
  /* Stack first and the default since 27 Sept (his "instead of grids
     what if we stacked the heros"); the grid stays one click away */
  const SHELF_ORDER = ["stack", "grid", "spread", "sheet", "reel"];
  const SHELF_DEF = "stack";
  const shelfIds = () => Object.keys(SHELVES).filter((id) => SHELVES[id] && typeof SHELVES[id].render === "function")
    .sort((a, b) => (SHELF_ORDER.indexOf(a) + 1 || 99) - (SHELF_ORDER.indexOf(b) + 1 || 99));
  /* a new key when the default changed, so a choice remembered from
     before (the grid, mostly) does not hide the new default */
  const SHELF_LS = "crossref2.shelf.2";
  /* the stack is the shelf now: the switch that chose between the layouts
     came off (27 Sept, his "remove the Stack Grid Spread switch from the
     shelves"), so no remembered choice overrides it; ?shelf= still
     opens another, and XREF.setShelf() in the console */
  let shelfPref = ((new URLSearchParams(location.search).get("shelf")) || "").toLowerCase();
  const layoutId = () => { const ids = shelfIds(); return ids.includes(shelfPref) ? shelfPref : ids.includes(SHELF_DEF) ? SHELF_DEF : ids.includes("grid") ? "grid" : ids[0] || null; };
  /* a choice remembered from an earlier visit goes into the address, so a
     link copied now opens on it. One asked for by the address and not
     loaded is left there for when it is */
  const keepShelfParam = () => {
    const id = layoutId(), u = new URL(location.href);
    if (!id || u.searchParams.has("shelf") || id === SHELF_DEF) return;
    u.searchParams.set("shelf", id);
    history.replaceState(history.state, "", u.pathname + u.search + u.hash);
  };
  /* what a layout is told about its entry, and nothing of the page's */
  const entryInfo = (o) => {
    const e = { kind: o.g.pre, id: o.key.slice(o.g.pre.length + 1), key: o.key, group: o.g.name, name: clean(nameOf(o)) };
    const s = shelfSentence(o);
    if (s && s.text) e.sentence = clean(s.text);
    if (s && s.mark) e.mark = clean(s.mark);
    if (s && s.label) e.label = clean(s.label);
    if (s && s.lead) e.lead = true;
    /* the page's own longer line (entry-lines.js, ENTRY_LONG): a shelf's
       head can say more than the index's card or the next-panel's, which
       keep the short one (2 Oct 2026, his "in the description portion i
       think we can say even more than what the TOC section has") */
    const long = (window.ENTRY_LONG || {})[o.key];
    if (long) { e.sentence = clean(long); e.lead = true; }
    const see = seeAlso(o); if (see.length) e.see = see.map((x) => ({ key: x.key, name: clean(nameOf(x)) }));
    return e;
  };
  /* ── the reference system (27 Sept): where in a study an entry is, and
     what to read next. A place is the section a fragment that names the
     entry sits in (D.secOf); an entry only listed in a study's title
     block has the study's number and no section ── */
  const locFrags = (o, k) => {
    switch (o.g.id) {
      case "capabilities": case "tools": {
        const vs = (o.vs || [o.v]).map((v) => v.toLowerCase());
        /* a name may be written with a possessive inside it: "Perceptron's Mk1" */
        const pat = (v) => v.split(/\s+/).map(reEsc).join("(?:['\u2019]s)?\\s+");
        const re = new RegExp("(^|[^A-Za-z0-9])(" + (o.vs || [o.v]).map(pat).join("|") + ")(?![A-Za-z])", "i");
        return D.byStudy(k).filter((f) => (f.kind === "line" && re.test(f.text)) || (f.kind === "tool" && vs.includes(f.value.toLowerCase())));
      }
      case "figures": return o.fig.src.map((x) => x.f).filter((f, i, a) => f && f.k === k && a.indexOf(f) === i);
      default: return [];
    }
  };
  const locsOf = (o, k) => {
    const out = [], seen = new Set();
    locFrags(o, k).filter((f) => f.kind !== "tool").sort((a, b) => FIDX.get(a) - FIDX.get(b)).forEach((f) => {
      const sec = D.secOf(f); if (seen.has(sec)) return; seen.add(sec);
      out.push({ s: sec, at: f.id });
    });
    return out.sort((a, b) => a.s.localeCompare(b.s));
  };
  const SEE = window.ENTRY_SEE || {};
  const seeAlso = (o) => {
    const out = [];
    (SEE[o.key] || []).forEach((key) => { const x = KEYMAP.get(key); if (x && x !== o && !out.includes(x)) out.push(x); });
    if (["capabilities", "tools", "figures"].includes(o.g.id) && o.rel && o.rel.size && out.length < 4) {
      /* the entries that share the most of its studies, for their size */
      const J = (x) => { let i = 0; o.rel.forEach((k) => { if (x.rel.has(k)) i++; }); return i ? i / (o.rel.size + x.rel.size - i) : 0; };
      G.capabilities.items.concat(G.tools.items).filter((x) => x !== o && !out.includes(x)).map((x) => [x, J(x)])
        .filter(([, j]) => j >= 0.34).sort((a, b) => b[1] - a[1] || b[0].rel.size - a[0].rel.size || a[0].label.localeCompare(b[0].label))
        .slice(0, 4 - out.length).forEach(([x]) => out.push(x));
    }
    return out.slice(0, 4);
  };

  const shelfCtx = (S) => ({
    entry: entryInfo(S.o),
    studies: S.ks.slice(),
    pics: (k) => picsOf(k),
    lead: (k) => leadOf(k),
    /* less the site's 20px margin on a desk, so a shelf's pictures stop
       where its type does instead of running off the right edge */
    get width() { return (S.layer.clientWidth || STAGE.clientWidth) - (phone() || TAB() ? 0 : 20); },
    get height() { return Math.max(0, (S.layer.clientHeight || innerHeight) - HEAD); },
    scroller: S.layer,
    head: HEAD,
    get phone() { return phone() || TAB(); },
    /* a preview until a click makes it the shelf; a layout may load less
       while it is only a preview */
    get preview() { return !!S.pv; },
    get gone() { return !!S.gone; },
    open: (k, fromEl, at) => (S.pv ? pvOpen(S, k, fromEl, at) : shelfOpen(S, k, fromEl, at)),
    /* the reference system: a study's number, and where in it this entry is */
    num: (k) => D.num(k),
    locs: (k) => locsOf(S.o, k),
    hover: (k, at) => (S.pv ? pvHover(S, k, at) : shelfHover(S, k, at)),
    esc, clean, D,
    label: LBL,
  });
  /* the same for a foot's preview of the next shelf (4 Oct): that entry's
     studies, measured on the glass the foot is on, which is as wide as
     the shelf it will open */
  const peekCtx = (o, layer) => ({
    entry: entryInfo(o),
    studies: shelfOrder(o).slice(),
    pics: (k) => picsOf(k),
    lead: (k) => leadOf(k),
    get width() { return (layer.clientWidth || STAGE.clientWidth) - (phone() || TAB() ? 0 : 20); },
    get height() { return Math.max(0, (layer.clientHeight || innerHeight) - HEAD); },
    scroller: layer,
    head: HEAD,
    get phone() { return phone() || TAB(); },
    preview: false,
    gone: false,
    num: (k) => D.num(k),
    locs: (k) => locsOf(o, k),
    esc, clean, D,
    label: LBL,
  });
  /* a foot sets the next shelf's first openers under its name, where that
     shelf will set them, when shelves open in the stack (shelf-stack.js,
     peek). The foot keeps it as _peek, for the carry-on to read */
  const peekFoot = (foot, o, layer) => {
    if (!foot || !o || layoutId() !== "stack" || !SHELVES.stack || typeof SHELVES.stack.peek !== "function") return null;
    try { return (foot._peek = SHELVES.stack.peek(foot, peekCtx(o, layer))); }
    catch (e) { console.warn("crossref2: a foot's preview could not be set", e); return null; }
  };
  const unpeek = (foot) => { if (foot && foot._peek) { try { foot._peek.destroy(); } catch (e) { /* the layout's own */ } foot._peek = null; } };
  /* a shelf's own foot: set once its layout is, so the head it measures
     has the shelf's sizes; its files come as it nears, a glass and a half
     ahead. A preview is looked at, not scrolled to its end, so it has none */
  const peekShelf = (S) => {
    unpeek(S.foot);
    if (!S.foot || S.pv || !S.nx) return;
    const pk = peekFoot(S.foot, S.nx, S.layer);
    if (pk) pk.near("150%");
  };

  /* a foot's words: the entry's name, count, column and sentence, set
     where its shelf will put them. A line comes as the one run its head
     is set in (the stack's .xk-stand), so the scroll into it lands on the
     same words. A shelf's foot carries the next entry under "Next"; the
     home's carries the first line under the name of the lines */
  /* a run as the stack sets it (shelf-stack.js runOf): the name in ink,
     the sentence after it in grey, said once if the sentence opens on it */
  const runOf = (nm, t) => {
    const rest = t.slice(nm.length);
    if (nm && t.slice(0, nm.length).toLowerCase() === nm.toLowerCase() && /^[\s,'’]/.test(rest)) return esc(t.slice(0, nm.length)) + '<span class="g">' + esc(rest) + "</span>";
    return esc(nm) + (/[.!?]$/.test(nm) ? "" : ".") + ' <span class="g">' + esc(t) + "</span>";
  };
  const footEl = (nx, label) => {
    const a = el("a", "sh-foot"); a.href = "#" + nx.key; a.dataset.key = nx.key;
    const ns = shelfSentence(nx), n = shelfOrder(nx).length;
    /* under ?shelfhead=run a capability, tool, figure or About comes as
       the run its shelf sets, from the shelf's own words (entryInfo, so a
       longer line written for the shelf is the one it lands on), its label
       under it */
    const ei = HTML.classList.contains("sh-run") && ["capabilities", "tools", "figures", "about"].includes(nx.g.id) ? entryInfo(nx) : null;
    const asRun = !!(ei && ei.sentence);
    const run = asRun || (nx.g.id === "lines" && ns && ns.text);
    const lb = asRun ? ei.label : !run && ns ? ns.label : null;
    a.innerHTML = '<span class="sh-foot-k caps"><span>' + esc(LBL(label || "Next")) + '</span><i></i></span>' +
      '<span class="sh-foot-hl">' + (asRun ? '<span class="sh-foot-t stand">' + runOf(ei.name, ei.sentence) + "</span>"
        : run ? '<span class="sh-foot-t stand">' + esc(nameOf(nx)) + '. <span class="g">' + esc(clean(ns.text)) + "</span></span>"
        : '<span class="sh-foot-t' + (nx.g.id === "years" || nx.g.id === "figures" ? " num" : "") + '">' + esc(nameOf(nx)) + "</span>") +
      (n ? '<span class="sh-foot-n caps">' + esc(LBL("Work")) + "<b>" + n + "</b></span>" : "") + "</span>" +
      (lb ? '<span class="sh-foot-l caps">' + esc(LBL(clean(lb))) + "</span>" : "") +
      (!run && ns && ns.text ? '<span class="sh-foot-s' + (ns.lead ? " lead" : "") + '">' + (ns.lead ? twoTone(clean(ns.text)) : esc(clean(ns.text))) + "</span>" : "");
    return a;
  };

  /* ── the home (27 Sept, his "when a user hits the homepage we should
     allow them to keep scrolling on the right into the work vs it being a
     deadend"). On a desk the half at rest scrolls: the statement is its
     first glass, and under it, on paper and a glass tall, the first line
     comes up as its shelf will open, the way a shelf's foot brings up the
     next. Reaching the end carries on into that shelf, and the shelves
     carry on from there, line after line. Scrolling back up out of the
     first shelf comes back here at the end; Close comes back to the top.
     Where it stands is kept across the hovers that rebuild it ── */
  /* ── the content side's weight (30 Sept 2026, his "do all sections on
     the content side have the lenis scroll? the categories feel like they
     dont quite scroll as 'heavy' as the case studies", then "let's just
     make anything in the content column scroll the same"). Only the rooms
     had it (study-panel.js, the live site's settings); the shelves, the
     home and the index take the same now, the numbers copied from there,
     not re-derived. naiveDimensions reads the box's height live, so a shelf
     still loading its pictures scrolls to its true end; a box that has
     left the page takes its Lenis with it ── */
  const heavy = (box) => {
    if (box._lenis !== undefined) return box._lenis;
    box._lenis = null;
    if (!window.Lenis || matchMedia("(prefers-reduced-motion: reduce)").matches) return null;
    /* TAB: under a finger Lenis eases nothing (its syncTouch is off), so a
       phone with no mouse or trackpad keeps only the blocking touch
       listener Lenis brought, which lets the strip's swipe stop a scroll,
       and not its clock, a frame loop per box for as long as the box
       lives (20 Oct 2026, measured) */
    if (TAB() && !matchMedia("(any-pointer: fine)").matches) { box.addEventListener("touchmove", () => {}, { passive: false }); return null; }
    let L = null;
    try { L = new window.Lenis({ wrapper: box, content: box, smoothWheel: true, duration: 1.65, easing: (t) => 1 - Math.pow(1 - t, 6), wheelMultiplier: 0.65, touchMultiplier: 1.4, naiveDimensions: true }); } catch (e) { return null; }
    const tick = (t) => { if (!box.isConnected) { L.destroy(); box._lenis = undefined; return; } L.raf(t); requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
    return (box._lenis = L);
  };
  /* a scroll set where Lenis owns the box goes through it, or it is undone */
  const setY = (box, y) => { if (box._lenis) box._lenis.scrollTo(y, { immediate: true, force: true }); else box.scrollTop = y; };
  /* ── the end of a box, for a foot's carry-on (2 Nov 2026, his "there's
     a slight pause/hiccup when it finally loads"). Lenis eases the last
     of a glide out over most of a second: the foot's rule sat between 95
     and 100% for ~580ms (measured) while the page crawled its last 45px,
     and only then did the next shelf come. Where Lenis owns the box, the
     end is reached RIDE px short of it: the glide is sent the rest of the
     way (carryOn) and the next shelf rides those px with it (ride), so
     nothing waits and nothing jumps, and the rule beside Next is full
     there, where it carries on. A box Lenis does not own (a phone's)
     ends where it stops ── */
  const RIDE = 64;
  const restOf = (box) => { const L = box._lenis; return L ? Math.max(0, L.limit - L.animatedScroll) : 0; };
  const atEndOf = (box) => (box._lenis ? restOf(box) <= RIDE : box.scrollTop + box.clientHeight >= box.scrollHeight - 2);
  /* a foot reached from below carries on again only once the reader has
     gone back up off it, past where it would */
  const armAt = (box) => HEAD + 60 + (box._lenis ? RIDE : 0);
  const fpOf = (box, lb, fb) => Math.max(0, Math.min(1, (lb.bottom - fb.top) / Math.max(1, fb.height - (box._lenis ? RIDE : 0))));
  /* what is left of the way to the end, as a glide: Lenis sent there,
     if it was not already headed there. False when there is none left */
  const glideOn = (box) => {
    const L = box._lenis; if (!L || restOf(box) < 0.5) return false;
    if (L.targetScroll < L.limit - 0.5) L.scrollTo(L.limit);
    return true;
  };
  /* the shelf carried on to follows what is left of the glide on the box
     it came from, frame by frame, its words and pictures held that far
     down until the glide is spent; then `done`. The rest of the flick
     that brought the reader here is not its to take: the shelf holds
     still under the ride, as the end of the box before held still, so it
     lands on its head and the two never part while one fades in over
     the other */
  const ride = (S, box, done) => {
    const L = box._lenis, N = S.layer._lenis, t0 = performance.now();
    let over = false, off = null;
    const fin = () => { if (over) return; over = true; if (off) off(); S.body.style.translate = ""; if (N) N.start(); if (done) done(); };
    const step = () => {
      if (over) return;
      if (!(box.isConnected && SH === S && S.layer.isConnected)) { fin(); return; }
      const r = restOf(box);
      S.body.style.translate = r < 0.5 ? "" : "0 " + r.toFixed(2) + "px";
      if (S.view && S.view.drift) { try { S.view.drift(); } catch (e) { /* the layout's own */ } }
      /* the box before is let go once the shelf has faded in over it (240ms) */
      if (r < 0.5) { const w = 240 - (performance.now() - t0); if (w <= 0) fin(); else setTimeout(step, w); }
    };
    if (!L) { fin(); return; }
    if (N) N.stop();
    off = L.on("scroll", step);
    step();
    /* a glide Lenis leaves short of its end (a resize, a box gone) lets go */
    setTimeout(fin, 2400);
  };
  let homeY = 0, homeAt = null;
  /* the home's foot carries the first line's openers (4 Oct). Their small
     files are asked for once the page has loaded and gone quiet, the rest
     at the reader's first scroll down, so the pictures are on the paper
     before the reader gets there. The home is built again on every hover
     at rest; the files it has shown come straight back */
  let homeFoot = null, homePrimed = false;
  const primeHome = () => { homePrimed = true; if (homeFoot && homeFoot.isConnected && homeFoot._peek) homeFoot._peek.load(true); };
  const whenQuiet = () => { if (window.requestIdleCallback) requestIdleCallback(primeHome, { timeout: 2500 }); else setTimeout(primeHome, 1200); };
  if (document.readyState === "complete") whenQuiet(); else addEventListener("load", whenQuiet, { once: true });
  const homeBuild = (lay, main, wrap, folio) => {
    const first = G.lines && G.lines.items[0];
    lay.classList.add("home");
    heavy(lay);
    const cover = el("div", "hm-cover");
    if (folio) cover.appendChild(folio);
    cover.appendChild(wrap);
    main.appendChild(cover);
    if (!first) return;
    const foot = footEl(first, G.lines.name); foot.classList.add("hm-foot");
    main.appendChild(foot);
    homeFoot = foot;
    const pk = peekFoot(foot, first, lay);
    if (pk && homePrimed) pk.load(true);
    let armed = true, t = 0;
    const check = () => {
      t = 0;
      if (!lay.isConnected || lay.classList.contains("out") || staged()) return;
      homeY = lay.scrollTop;
      if (pk && homeY > 8) pk.load(false);
      const lb = lay.getBoundingClientRect(), fb = foot.getBoundingClientRect();
      foot.style.setProperty("--fp", fpOf(lay, lb, fb).toFixed(3));
      /* back from below, it waits until the reader has scrolled up off the foot */
      if (!armed && fb.top > lb.top + armAt(lay)) armed = true;
      /* the last pixels first: "at the end" allows two, and the shelf
         lands where the very end puts the foot (4 Oct); where Lenis owns
         the home, the last RIDE px are glided and ridden (2 Nov, atEndOf) */
      if (armed && atEndOf(lay) && fb.top - restOf(lay) <= lb.top + HEAD + 12) {
        armed = false;
        const glide = glideOn(lay);
        if (!glide) setY(lay, lay.scrollHeight);
        go({ v: "shelf", key: first.key }, { push: true, via: "scroll", home: true, glide });
      }
    };
    lay.addEventListener("scroll", () => { if (!t) t = requestAnimationFrame(check); }, { passive: true });
    foot.addEventListener("click", (ev) => {
      if (ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.button) return;
      ev.preventDefault(); go({ v: "shelf", key: first.key }, { push: true });
    });
    if (homeAt === "end") { setY(lay, lay.scrollHeight); armed = false; homeAt = null; }
    else setY(lay, homeY);
    check();
  };

  /* the frame: the running head, an empty body for the layout, the foot */
  const frameShelf = (S) => {
    const o = S.o;
    const bar = el("div", "sh-bar");
    bar.appendChild(el("span", "sh-bar-k caps", esc(LBL(o.g.name))));
    bar.appendChild(el("span", "sh-bar-t", esc(nameOf(o))));
    const sw = el("span", "sh-sw"); bar.appendChild(sw);
    const x = el("button", "sh-x", "Close"); x.type = "button"; x.addEventListener("click", (ev) => { ev.stopPropagation(); closeTo({ v: "rest" }); });
    if (S.pv) x.tabIndex = -1;
    bar.appendChild(x);
    const body = el("div", "sh-body");
    const kids = [bar, body];
    /* the foot: the next entry of the same kind, on paper, so a shelf never
       ends in a wall. Since 27 Sept (his "instead of clicking 'next' ...
       can the user just keep scrolling maybe?") it is a glass tall and set
       as that entry's own shelf opens, its name, count, column and
       sentence where the stack will put them; a rule beside Next fills as
       it comes up, and reaching its end carries on into that shelf */
    const items = o.g.items.filter((x) => !x.room), nx = items[(items.indexOf(o) + 1) % items.length];
    S.foot = null; S.nx = null;
    if (nx && nx !== o) { const a = footEl(nx); kids.push(a); S.foot = a; S.nx = nx; }
    S.layer.replaceChildren(...kids);
    Object.assign(S, { bar, body, sw });
  };
  /* the switch: every layout that loaded, by its own word, the current
     one underlined. Plain words, nothing else */
  const drawSwitch = (S) => {
    S.sw.innerHTML = ""; return;
    const ids = shelfIds();
    S.sw.innerHTML = ids.map((id) => {
      const u = new URL(location.href); u.searchParams.set("shelf", id);
      return '<a href="' + D.esc(u.pathname + u.search + u.hash) + '" data-shelf="' + D.esc(id) + '"' + (S.pv ? ' tabindex="-1"' : "") + (id === S.lid ? ' class="on" aria-current="true"' : "") + ">" + esc(SHELVES[id].label || id) + "</a>";
    }).join("");
  };
  const unmountLayout = (S) => {
    if (S.view) { try { S.view.destroy(); } catch (e) { /* the layout's own */ } }
    S.view = null; S.hovK = null; S.hovAt = null;
    if (S.fade) { S.fade.cancel(); S.fade = null; }
    if (S.body) S.body.replaceChildren();
  };
  const mountLayout = (S) => {
    unmountLayout(S);
    S.lid = layoutId(); S.stale = false;
    S.W = S.layer.clientWidth; S.V = S.layer.clientHeight;
    const put = (id) => {
      S.body.dataset.layout = id;
      S.ctx = shelfCtx(S);
      try { S.view = SHELVES[id].render(S.body, S.ctx) || null; return true; }
      catch (e) { console.warn("crossref2: the " + id + " shelf could not be set", e); unmountLayout(S); return false; }
    };
    /* a layout that throws gives way to the grid */
    if (S.lid && !put(S.lid) && S.lid !== "grid" && SHELVES.grid) { S.lid = "grid"; put("grid"); }
    drawSwitch(S); fitFoot(S); peekShelf(S);
    S.headEl = S.body.querySelector("[data-head]");
    pastCheck(S);
  };
  /* the next entry's name is fitted as the stack fits its own (two lines
     at most, never past the edge), so it lands where it will stand */
  const fitFoot = (S) => {
    const t = S.foot && S.foot.querySelector(".sh-foot-t"); if (!t || t.classList.contains("stand")) return;
    /* since 11 Oct the stack's own hand: a section head's size, which is
       the CSS's alone, or under ?shelfhead=title a room title's, fitted */
    const ST = SHELVES.stack, m = ST && ST.headMode ? ST.headMode() : "old";
    if (m === "sub" || m === "run") { t.style.fontSize = ""; return; }
    if (m === "title" && ST.fitTitle) { ST.fitTitle(t, S.layer.clientWidth); return; }
    t.style.fontSize = ""; let fs = parseFloat(getComputedStyle(t).fontSize) || 64;
    const over = () => t.scrollWidth > t.clientWidth + 1 || t.offsetHeight > fs * 2.05;
    for (let i = 0; i < 24 && fs > 22 && over(); i++) { fs -= 2; t.style.fontSize = fs + "px"; }
  };
  /* how far the next entry has come up, and at the end of it, its shelf.
     A shelf arrived at from below (scrolling back up) starts at its end
     with this disarmed, until the reader has scrolled up off the foot */
  const footScroll = (S) => {
    const f = S.foot; if (!f || !f.isConnected || S.pv) return;
    const lb = S.layer.getBoundingClientRect(), fb = f.getBoundingClientRect();
    f.style.setProperty("--fp", fpOf(S.layer, lb, fb).toFixed(3));
    if (S.contd && SH === S && fb.top > lb.top + armAt(S.layer)) S.contd = false;
    if (atEndOf(S.layer) && fb.top - restOf(S.layer) <= lb.top + HEAD + 12 && !S.contd) carryOn(S);
  };
  /* the glide still running is left to finish under the next shelf, which
     rides it (ride); a box at rest is set at its very end, as before */
  const carryOn = (S) => {
    if (!S.foot || S.gone2 || VIEW.v !== "shelf" || SH !== S || !S.visible || S.pv) return;
    S.contd = true; S.gone2 = true;
    const glide = glideOn(S.layer);
    if (!glide) setY(S.layer, S.layer.scrollHeight);
    go({ v: "shelf", key: S.foot.dataset.key }, { push: true, via: "scroll", glide });
  };
  /* back up the way the reader came: past the top of a shelf reached by
     carrying on, to the end of the one before, through the history */
  let backUp = null;
  const carryBack = (S) => {
    /* an empty back is the home, carried on from its foot */
    if (S.back == null || S.gone2 || VIEW.v !== "shelf" || SH !== S || !S.visible || S.pv) return;
    const hs = history.state; if (!hs || hs.key !== S.key || hs.back !== S.back) return;
    S.gone2 = true; backUp = S.back;
    history.back();
  };
  /* a pull past either end, by wheel or by finger, counted until it is
     plainly meant: a pause or a turn starts the count again */
  const edgePull = (S) => {
    let acc = 0, dir = 0, at = 0, ty = null;
    const edge = () => ({ top: S.layer.scrollTop <= 1, end: S.layer.scrollTop + S.layer.clientHeight >= S.layer.scrollHeight - 2 });
    const push = (d, need) => {
      const now = performance.now(), sgn = Math.sign(d);
      if (sgn !== dir || now - at > 260) { acc = 0; dir = sgn; }
      at = now; acc += Math.abs(d);
      if (acc < need) return;
      acc = 0;
      const e = edge();
      if (sgn < 0 && e.top) carryBack(S);
      else if (sgn > 0 && e.end) carryOn(S);
    };
    S.layer.addEventListener("wheel", (ev) => {
      const e = edge(); if (!(ev.deltaY < 0 && e.top) && !(ev.deltaY > 0 && e.end)) { acc = 0; return; }
      push(ev.deltaY, 140);
    }, { passive: true });
    S.layer.addEventListener("touchstart", (ev) => { ty = ev.touches[0].clientY; acc = 0; }, { passive: true });
    S.layer.addEventListener("touchmove", (ev) => {
      if (ty == null) return; const y = ev.touches[0].clientY, d = ty - y; ty = y;
      const e = edge(); if (!(d < 0 && e.top) && !(d > 0 && e.end)) { acc = 0; return; }
      push(d, 90);
    }, { passive: true });
    S.layer.addEventListener("touchend", () => { ty = null; }, { passive: true });
  };
  /* the running head names the entry once the layout's own head (or a
     third of the glass, for a layout without one) has gone under it */
  const pastCheck = (S) => {
    const h = S.headEl, lb = S.layer.getBoundingClientRect();
    S.layer.classList.toggle("past", h && h.isConnected ? h.getBoundingClientRect().bottom < lb.top + HEAD + 4 : S.layer.scrollTop > S.layer.clientHeight * 0.33);
    /* and a hairline under it once anything has gone under it, so a
       sentence passing beneath never reads as part of the head */
    S.layer.classList.toggle("moved", S.layer.scrollTop > 2);
  };
  const buildShelf = (o, held, opt) => {
    opt = opt || {};
    const layer = el("div", "shelf" + (opt.pv ? " pv" : ""));
    layer.dataset.key = o.key;
    if (held) layer.style.visibility = "hidden";
    (opt.host || STAGE).appendChild(layer);
    /* a preview is looked at, not scrolled; it takes its weight on stage */
    if (!opt.pv) heavy(layer);
    const S = { key: o.key, o, layer, ks: shelfOrder(o), view: null, lid: null, visible: !held, clicked: null, hovK: null, hovAt: null, fade: null,
      pv: !!opt.pv, host: opt.host ? opt.host.parentNode : null };
    frameShelf(S);
    /* a shelf held behind a room is framed but not laid out: it loads
       nothing until Close brings it back */
    if (!held) mountLayout(S);
    layer.addEventListener("click", (ev) => shelfClick(S, ev));
    edgePull(S);
    let sc = 0;
    layer.addEventListener("scroll", () => {
      cancelAnimationFrame(sc); sc = requestAnimationFrame(() => {
        pastCheck(S);
        footScroll(S);
        /* a preview keeps a picture's wires on it as it scrolls */
        if (S.pv) { if (S.hovK) wireTile(S); return; }
        /* a scroll still gliding when a picture is clicked lands after the
           room has opened; its wires belong to the shelf, so they are drawn
           only while the shelf is the page (27 Sept review) */
        if (VIEW.v !== "shelf" || SH !== S) return;
        if (S.hovK) wireTile(S); else if (hov) wireShelf(S, hov); else if (TAB()) wireShelf(S, S.o);
      });
    }, { passive: true });
    return S;
  };
  const destroyShelf = (S) => { if (!S) return; unpeek(S.foot); unmountLayout(S); S.layer.remove(); };
  const setShelfLayout = (id) => {
    if (!SHELVES[id] || typeof SHELVES[id].render !== "function") return;
    shelfPref = id;
    try { localStorage.setItem(SHELF_LS, id); } catch (e) { /* a private window */ }
    const u = new URL(location.href); u.searchParams.set("shelf", id);
    history.replaceState(history.state, "", u.pathname + u.search + u.hash);
    if (!SH) return;
    if (!SH.visible) { SH.stale = true; return; }
    if (SH.lid === id) { drawSwitch(SH); return; }
    clearWires(); hov = null;
    setY(SH.layer, 0); mountLayout(SH);
    paint(SH.o.rel, SH.o);
    shelfEnter(SH, { delay: 0 });
  };
  /* in and out: the layout's own when it has them, else the page fades
     its body */
  const shelfEnter = (S, o) => {
    if (S.fade) { S.fade.cancel(); S.fade = null; }
    if (S.foot) S.foot.getAnimations().forEach((a) => a.cancel());
    if (S.view && S.view.enter) { try { S.view.enter(o || {}); } catch (e) { /* the layout's own */ } return; }
    if (still()) return;
    S.fade = S.body.animate([{ opacity: 0, transform: "translateY(14px)" }, { opacity: 1, transform: "none" }], { duration: 520, delay: (o && o.delay) || 0, easing: EASE, fill: "backwards" });
  };
  const shelfLeave = (S, keep) => {
    if (S.foot) S.foot.animate([{ opacity: 1 }, { opacity: 0 }], { duration: still() ? 0 : 240, fill: "forwards" });
    if (S.view && S.view.leave) { try { S.view.leave(keep || null); } catch (e) { /* the layout's own */ } return; }
    if (S.fade) S.fade.cancel();
    S.fade = S.body.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 300, easing: DROP, fill: "forwards" });
  };
  const shelfLight = (S, ks) => { if (S.view && S.view.light) { try { S.view.light(ks); } catch (e) { /* the layout's own */ } } };
  const tileOf = (S, k) => {
    if (!S || !S.view || !S.view.tileFor) return null;
    try { const n = S.view.tileFor(k); return n && n.isConnected ? n : null; } catch (e) { return null; }
  };
  /* the picture an element of a layout shows, as a fragment: its own
     (node._f, or data-f), else the one its image's file is, else what the
     image itself says, else the study's board lead */
  const PICS = new Map(); D.frags.forEach((f) => { if (f.kind === "pic") PICS.set(f.id, f); });
  const picOfEl = (node, k) => {
    if (!node || !node.isConnected) return null;
    const ims = node.tagName === "IMG" ? [node] : [...node.querySelectorAll("img")];
    const im = ims.filter((i) => i.complete && i.naturalWidth).pop() || ims[0] || null;
    let f = node._f || null;
    if (!f && node.dataset && node.dataset.f) f = PICS.get(node.dataset.f) || (node.dataset.f === "lead:" + k ? leadOf(k) : null);
    if (!f && im) {
      const s = im.currentSrc || im.src || "";
      let p = ""; try { p = decodeURI(new URL(s, location.href).pathname); } catch (e) { /* not an address */ }
      f = [leadOf(k)].concat(picsOf(k)).find((x) => x && [x.src, x.t384, x.t768].includes(p)) || null;
      if (!f && im.naturalWidth) f = { id: null, k, src: p || s, w: im.naturalWidth, h: im.naturalHeight, alt: "" };
    }
    if (!f) f = leadOf(k) || heroOf(k);
    return f ? { box: node, f } : null;
  };
  /* a study opened from a shelf: the picture clicked flies into its room */
  const shelfOpen = (S, k, fromEl, at) => {
    if (SH !== S || VIEW.v !== "shelf" || !D.study(k)) return;
    const p = fromEl ? picOfEl(fromEl, k) : null;
    S.clicked = { k, el: p ? p.box : null };
    /* the study comes in under the curtain, at its place when a locator
       was clicked (27 Sept, his "yes, use the curtain there too"); the
       tile is kept so Close can fly the picture home to it */
    go({ v: "study", k, from: S.key }, { push: true, at: at || null, curtain: true });
  };
  const shelfClick = (S, ev) => {
    if (ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.button) return; /* a new tab is still a new tab */
    const sa = ev.target.closest("a[data-see]");
    if (sa && S.layer.contains(sa)) { ev.preventDefault(); go({ v: "shelf", key: sa.dataset.see }, { push: true }); return; }
    const sw = ev.target.closest(".sh-sw a");
    if (sw) { ev.preventDefault(); setShelfLayout(sw.dataset.shelf); return; }
    const nx = ev.target.closest(".sh-foot");
    if (nx) { ev.preventDefault(); go({ v: "shelf", key: nx.dataset.key }, { push: true }); return; }
    /* a layout that leaves a study's link to the page: it opens in place,
       from the picture inside it */
    if (ev.defaultPrevented) return;
    const a = ev.target.closest('a[href^="#study/"]');
    if (a && S.body.contains(a)) {
      ev.preventDefault();
      const ims = a.querySelectorAll("img");
      (S.pv ? pvOpen : shelfOpen)(S, decodeURIComponent(a.getAttribute("href").slice(7)), ims.length ? ims[ims.length - 1] : null);
    }
  };

  /* hovering in a shelf: a picture lights what its study holds, wired to
     it; an entry sets solid what it touches (the layout's light), wired */
  const anchorOf = (box, clampTo) => {
    const r = box.getBoundingClientRect(), s = (clampTo || STAGE).getBoundingClientRect();
    const top = s.top + HEAD + 6; /* below the running head */
    const y = Math.max(top, Math.min(s.bottom - 10, (Math.max(r.top, top) + Math.min(r.bottom, s.bottom)) / 2));
    /* inside the picture's own edge: edge to edge, a point just left of it
       was on the picture next door (27 Sept review) */
    return [Math.max(s.left + 2, r.left + 10), y];
  };
  const wireTile = (S) => {
    const k = S.hovK, node = S.hovAt && S.hovAt.isConnected ? S.hovAt : tileOf(S, k);
    if (!node) { clearWires(); return; }
    const q = anchorOf(node, S.layer), me = WORK[k];
    draw(lit.filter((x) => x !== me).map((x) => ({ x, q })).concat(me ? [{ x: me, q, me: true }] : []), { live: true });
  };
  const shelfHover = (S, k, at) => {
    if (VIEW.v !== "shelf" || SH !== S) return;
    if (!k || !D.study(k)) { if (S.hovK) { S.hovK = null; S.hovAt = null; stageNeutral(); } return; }
    /* a picture under the pointer outranks an entry just left in the index,
       whose neutral would otherwise land on it a beat later */
    clearTimeout(restT); hov = null;
    S.hovK = k; S.hovAt = at || null;
    paint(new Set([k]), WORK[k]);
    wireTile(S);
  };
  const wireShelf = (S, o, anim) => {
    const lb = S.layer.getBoundingClientRect(), view = { top: lb.top + HEAD, bottom: lb.bottom };
    const pairs = S.ks.filter((k) => o.rel.has(k)).map((k) => tileOf(S, k))
      .filter((n) => n && rectIn(n.getBoundingClientRect(), view)).map((n) => ({ x: o, q: anchorOf(n, S.layer), me: true }));
    draw(pairs, anim ? null : { live: true });
  };

  /* ── the preview: the shelf a hover shows. A picture under the pointer
     lights what its study holds, wired to it, as on the shelf; the pointer
     leaving it gives the entry back its own light and fan ── */
  const pvHover = (S, k, at) => {
    if (!S.pv || staged() || !cur || cur.o !== S.o) return;
    if (!k || !D.study(k)) { if (S.hovK) { S.hovK = null; S.hovAt = null; paint(S.o.rel, S.o); wire(true); } return; }
    clearTimeout(restT);
    S.hovK = k; S.hovAt = at || null;
    paint(new Set([k]), WORK[k]);
    wireTile(S);
  };
  /* a picture clicked in a preview: the preview becomes the shelf, and the
     picture flies from it into its room, as from any shelf. Close comes
     back to that shelf, as it was */
  const pvOpen = (S, k, fromEl, at) => {
    if (!S.pv || staged() || !D.study(k)) return;
    go({ v: "shelf", key: S.key }, { push: true });
    if (SH === S) shelfOpen(S, k, fromEl, at);
  };
  const pvOf = (o) => { const l = layerOf(); const P = l && l._pv; return P && P.pv && P.o === o && !phone() ? P : null; };
  /* the preview moves to the stage as it is: the same element, its layout,
     its loaded pictures and where it was scrolled. Only its running head's
     own controls arrive */
  const promote = (P) => {
    const top = P.layer.scrollTop;
    P.pv = false; P.visible = true;
    if (P.host && P.host._pv === P) P.host._pv = null;
    STAGE.appendChild(P.layer);
    heavy(P.layer); setY(P.layer, top);
    P.layer.classList.remove("pv");
    P.bar.querySelectorAll("[tabindex]").forEach((n) => n.removeAttribute("tabindex"));
    pastCheck(P);
    peekShelf(P);
    return P;
  };

  /* open a shelf over whatever the stage holds */
  const openShelf = (o, how) => {
    const old = SH, oldRoom = RM, was = staged();
    const P = !was ? pvOf(o) : null;
    const S = P ? promote(P) : buildShelf(o); SH = S; RM = null;
    /* reached by carrying on from the shelf before: the way back up */
    const hs = history.state;
    S.back = hs && hs.v === "shelf" && hs.key === o.key && hs.via === "scroll" && typeof hs.back === "string" ? hs.back : null;
    setStaged(true); lockEntry(o); cur = null;
    paint(o.rel, o);
    keepShelfParam();
    /* from its preview, the shelf is already on the glass: nothing rises */
    if (P) {
      setTimeout(() => {
        if (old && old !== SH) destroyShelf(old);
        takeOffRest(null);
      }, 520);
      return;
    }
    /* carried on from the foot of the shelf before: its name is already
       where that foot left it, so the shelf only has to appear, and only
       its pictures arrive. Those the foot already showed (4 Oct) are
       where it showed them, and stay still */
    if (how && how.via === "scroll" && ((old && old.visible && !oldRoom) || how.home)) {
      const from = how.home ? homeFoot : old && old.foot;
      /* from the home, the home stays whole under the shelf while the
         shelf comes up over it, and goes after. Both fading at once let
         the paper through halfway, a blink over pictures that were
         already there (4 Oct 2026, his "there's a blink/fade when it
         reloads"); a shelf's own foot never faded, so it had none */
      if (how.home) { FOCUS.style.transition = "none"; FOCUS.style.opacity = "1"; setTimeout(() => { FOCUS.style.opacity = ""; FOCUS.style.transition = ""; }, 260); }
      if (!still()) S.layer.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, easing: "ease" });
      shelfEnter(S, { delay: 0, keep: S.body.querySelector("header"), shown: from && from._peek ? from._peek.n : 0 });
      /* carried on mid-glide (2 Nov): the shelf rides what is left of it,
         and the one it came from stays under it until the glide is spent */
      const src = how.home ? from && from.closest(".home") : old && old.layer;
      let gone = false;
      const drop = () => { if (gone) return; gone = true; if (old && old !== SH) destroyShelf(old); takeOffRest(null); };
      if (how.glide && src) ride(S, src, drop);
      else setTimeout(drop, 240);
      return;
    }
    /* back up from the shelf after it: this one arrives at its end, its
       foot carrying the name the reader was just under, and the pictures
       are above, where they were */
    if (how && how.via === "scroll-up" && old && old.visible && !oldRoom) {
      const f = S.foot;
      if (f) { S.layer.scrollTop += f.getBoundingClientRect().top - (S.layer.getBoundingClientRect().top + HEAD); pastCheck(S); }
      S.contd = true;
      footScroll(S);
      if (!still()) S.layer.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, easing: "ease" });
      setTimeout(() => { if (old && old !== SH) destroyShelf(old); takeOffRest(null); }, 240);
      return;
    }
    const rise = !still() && !(phone() && !was);
    if (rise) S.layer.animate([{ clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0 0 0 0)" }], { duration: 560, easing: EASE });
    shelfEnter(S, { delay: rise ? 160 : phone() && !was ? 220 : 60 });
    setTimeout(() => {
      if (old && old !== SH) destroyShelf(old);
      takeOffRest(null);
    }, rise ? 580 : 520);
  };
  /* a shelf held behind a room, for Close to return to */
  const holdShelf = (o) => {
    if (SH && SH.key === o.key) return;
    if (SH) destroyShelf(SH);
    SH = buildShelf(o, true);
  };

  /* ── a room ── */
  const orderFor = (k, from) => {
    const o = from && KEYMAP.get(from);
    const ks = o ? shelfStudies(o) : [];
    return ks.length > 1 && ks.includes(k) ? ks : ORDER.map((s) => s.k);
  };
  const focusFace = (k) => {
    if (staged()) return null;
    const cp = [...FOCUS.querySelectorAll(".layer:not(.out) .cp")].find((c) => c.dataset.k === k && c._f && c._f.lead);
    return cp ? { box: cp._box, f: cp._f, target: "cover" } : null;
  };
  let revealT = 0;
  const openRoom = (k, from, how) => {
    how = how || {};
    const prev = RM, was = staged();
    if (prev) prev.c.style.pointerEvents = "none";
    const c = el("div", "roomc"); c.style.visibility = "hidden"; STAGE.appendChild(c);
    const order = orderFor(k, from), i = order.indexOf(k);
    const nk = D.isRoom && D.isRoom(k) ? null : order.length > 1 ? order[(i + 1) % order.length] : null;
    const room = SP.render(c, k, {
      next: nk ? { k: nk, t: D.title(nk) } : null,
      onNext: (x) => go({ v: "study", k: x, from }, { push: true, via: "next", curtain: true }),
      onClose: () => closeTo(parentOf(VIEW)),
      /* its words wait to rise until the room is on stage (play, below) */
      hold: true,
    });
    RM = { k, from, c, room }; ROOMS_ON.add(RM);
    const me = RM;
    if (room.cover && liveOf(leadOf(k))) liveReel(leadOf(k), room.cover);
    /* on the glass: the room before goes, and so does any a click passed
       over while its curtain was down */
    const reveal = () => {
      clearTimeout(revealT);
      c.style.visibility = "";
      if (SH && SH.visible && RM && RM.c === c) { SH.visible = false; SH.layer.style.visibility = "hidden"; }
      takeOffRest(me);
    };
    /* opened from a locator: the room starts at that place, marked */
    if (how.at && room.find(how.at)) { room.scrollTo(how.at); room.mark([how.at]); }
    let rsc = 0;
    c.addEventListener("scroll", () => { cancelAnimationFrame(rsc); rsc = requestAnimationFrame(() => { if (LW) drawLive(); else wireRoom(true); }); }, { passive: true });

    /* opened from the index (27 Sept, his "if i click instead of the
       transtion inside the content column the thumbnail image
       'moves/animates' from the the left side to the right side and zooms
       into place. can we remove that and just have the curtain type of
       animation happen and load the case study on the content column?"):
       no flight. The site's own curtain plays in the content column, the
       study's name down a white panel that falls and a black one that
       rises over it. At full black the room is put in place under it,
       whatever the column showed goes, and the black lifts off the room
       as its words rise. The index keeps working the whole time. Then
       every other way in as well, his "yes, use the curtain there too":
       a shelf's picture or locator, Next, the focus, back and forward.
       Only an address opened cold, a phone and reduced motion keep the
       old ways, so a picture flies only home to its tile on Close */
    if (how.curtain !== false && window.Curtain && window.Curtain.cover && !still() && !phone()) {
      RM.curtain = true;
      lockEntry(WORK[k]);
      const s = D.study(k) || {};
      /* the room's own section labels, in its order, for the curtains that
         list what is in it (curtain.js, ?curtain=list | sequence) */
      const kicks = [...room.el.querySelectorAll(".sp-sec > .sp-kick > span")].filter((e) => e.textContent.trim());
      const list = kicks.map((e) => e.textContent.trim());
      /* where each starts down the room's own length, for the loaders that
         draw the room as a scale; and when the room's cover picture is in,
         so a loader does not finish before there is something to see */
      const rt = room.el.getBoundingClientRect(), rh = Math.max(1, room.el.scrollHeight || rt.height);
      const at = kicks.map((e) => Math.max(0, Math.min(0.999, (e.closest(".sp-sec").getBoundingClientRect().top - rt.top) / rh)));
      const cov = room.cover;
      const ready = new Promise((res) => {
        if (!cov || cov.classList.contains("in")) { res(); return; }
        const mo = new MutationObserver(() => { if (cov.classList.contains("in")) { mo.disconnect(); res(); } });
        mo.observe(cov, { attributes: true, attributeFilter: ["class"] });
        setTimeout(() => { mo.disconnect(); res(); }, 3000);
      });
      window.Curtain.cover(D.title(k), s.s || "", { y: s.y, pics: picsOf(k).filter((f) => !f.alpha && f.t384).slice(0, 12).map((f) => f.t384), list, at, ready }).then(() => {
        /* a later click took the curtain over; it lifts it. A close, or a
           step elsewhere, lifts it here */
        if (!RM || RM.c !== c) { if (!RM || !RM.curtain) window.Curtain.lift(); return; }
        setStaged(true); cur = null;
        lockEntry(WORK[k]); paintRoom();
        c.style.visibility = "";
        if (SH && SH.visible) shelfLeave(SH, null);
        reveal();
        room.play({ delay: 140, settle: true });
        window.Curtain.lift();
        setTimeout(() => { if (RM && RM.c === c) roomWires(true); }, 260);
      });
      return;
    }

    /* where the picture flies from: what was clicked, else the foot of the
       last room, else the study's tile on the shelf, else the focus */
    let src = how.src || null;
    if (!src && how.via === "next" && prev) {
      const np = prev.room.el.querySelector(".sp-next-pic");
      if (np && rectIn(np.getBoundingClientRect(), prev.c.getBoundingClientRect())) src = { box: np, f: leadOf(k), target: "cover" };
    }
    /* on a shelf: the tile clicked (a study can show twice on a short
       shelf), else its first on screen. It lands on the room's cover, so
       the study opens at its top; a tile showing another of the study's
       pictures gives way to the board's lead there as it lands */
    if (!src && SH && SH.visible && !prev) {
      const node = SH.clicked && SH.clicked.k === k && SH.clicked.el && SH.clicked.el.isConnected ? SH.clicked.el : tileOf(SH, k);
      const p = node && visRect(node) ? picOfEl(node, k) : null;
      if (p) src = { box: p.box, f: p.f, target: "cover", shelf: true };
    }
    if (!src && !was) src = focusFace(k);
    if (src && phone() && !was) src = null; /* the sheet is still rising */
    /* where it lands: the cover, or the picture itself inside the room */
    let to = room.cover;
    if (src && src.target && src.target !== "cover") {
      if (room.scrollTo(src.target)) to = room.find(src.target) || room.cover;
    }
    if (src && !to) src = null;

    setStaged(true); cur = null;
    lockEntry(WORK[k]); paintRoom();
    const flight = src && !still() ? fly(src.box, src.f, to) : null;
    /* what a picture flies to shows at once and holds still */
    if (flight) room.shown(to);
    if (flight) {
      /* the room comes up on paper behind the picture in flight; its own
         cover waits under the flyer until the flyer lands on it */
      const restore = src.box;
      restore.style.visibility = "hidden"; to.style.visibility = "hidden";
      c.style.visibility = "";
      c.animate([{ clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0 0 0 0)" }], { duration: 520, delay: 40, easing: EASE, fill: "backwards" });
      room.el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 360, delay: 330, easing: "ease", fill: "backwards" });
      if (SH && SH.visible && src.shelf) shelfLeave(SH, src.box);
      if (prev) prev.c.animate([{ opacity: 1, transform: "none" }, { opacity: 0, transform: "translateY(-24px)" }], { duration: 320, easing: DROP, fill: "forwards" });
      land(flight, to, () => { to.style.visibility = ""; restore.style.visibility = ""; reveal(); roomWires(true); });
      /* the words rise as the room's paper comes up behind the flight */
      room.play({ delay: 380 });
    } else {
      c.style.visibility = "";
      /* no flight: the cover settles as the paper rises, and the words
         come up a beat behind it */
      room.play({ delay: phone() && !was ? 200 : 240, settle: true });
      if (!was && phone()) { reveal(); return; }
      if (!still()) c.animate([{ clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0 0 0 0)" }], { duration: 560, easing: EASE });
      if (prev) prev.c.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 300, fill: "forwards" });
      if (SH && SH.visible) shelfLeave(SH, null);
      revealT = setTimeout(() => { reveal(); roomWires(true); }, still() ? 0 : 560);
    }
  };
  /* back from a room to the shelf it came from: the picture flies home and
     the others rise again */
  const backToShelf = () => {
    const S = SH, R = RM; RM = null;
    R.c.style.pointerEvents = "none";
    S.layer.style.visibility = ""; S.visible = true;
    /* a shelf held behind a room is laid out only now, and so is one whose
       layout was switched while it waited */
    if (!S.view || S.stale || S.lid !== layoutId()) mountLayout(S);
    const node = (S.clicked && S.clicked.k === R.k && S.clicked.el && S.clicked.el.isConnected ? S.clicked.el : null) || tileOf(S, R.k);
    if (node) {
      /* bring its picture home into view, most of it, before it flies
         there. A hero keeps where it was scrolled sideways */
      const lb = S.layer.getBoundingClientRect(), tb = node.getBoundingClientRect();
      const top = lb.top + HEAD, vh = lb.height - HEAD;
      const seen = Math.min(tb.bottom, lb.bottom) - Math.max(tb.top, top);
      if (seen < Math.min(tb.height, vh) * 0.8) S.layer.scrollTop += tb.top - top - Math.max(0, (vh - tb.height) / 2);
    }
    lockEntry(S.o); paint(S.o.rel, S.o); clearLive(); pastCheck(S);
    /* it flies home from where the room shows it: the picture itself when
       the room has it in view, else the cover (the board's lead, which
       gives way to the shelf's own picture as it lands) */
    const tp = node ? picOfEl(node, R.k) : null;
    let from = R.room.cover, ff = leadOf(R.k);
    if (tp && !tp.f.lead && tp.f.id) { const e = R.room.find(tp.f.id); if (e && e !== R.room.cover && visRect(e)) { from = e; ff = tp.f; } }
    const flight = tp && from && ff && visRect(from) && visRect(tp.box) ? fly(from, ff, tp.box, { ms: 540, fitB: ff.src !== tp.f.src }) : null;
    shelfEnter(S, { back: true, delay: 200, keep: flight ? tp.box : null });
    if (flight) { tp.box.style.visibility = "hidden"; from.style.visibility = "hidden"; land(flight, tp.box, () => { tp.box.style.visibility = ""; }); }
    /* the room's words go first, lifting away on the site's exit curve,
       then its paper lowers off the shelf */
    R.room.el.animate([{ opacity: 1, transform: "none" }, { opacity: 0, transform: "translateY(-12px)" }], { duration: still() ? 0 : 300, easing: EXIT, fill: "forwards" });
    const lower = still() ? R.c.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 0, fill: "forwards" })
      : R.c.animate([{ clipPath: "inset(0 0 0 0)" }, { clipPath: "inset(100% 0 0 0)" }], { duration: 480, delay: 90, easing: "cubic-bezier(0.4, 0, 0.6, 1)", fill: "forwards" });
    lower.finished.then(() => takeOff(R), () => takeOff(R));
    takeOffRest(R, true);
  };
  /* all the way back to rest */
  const closeStage = (how) => {
    const S = SH, R = RM; SH = null; RM = null;
    /* back up out of the first shelf, the home comes back at its end and
       the shelf only fades; any other way back, the home is at its top */
    const up = !!(how && how.via === "scroll-up");
    if (!up) homeY = 0;
    lockEntry(null); clearLive(); cur = null;
    const was = staged();
    setStaged(false);
    paint(null); render();
    /* closed before its curtain landed: the room never reached the glass */
    if (!was) { takeOffRest(null); return; }
    const drop = (node, then) => {
      if (still() || phone()) { setTimeout(then, phone() ? 520 : 0); return; }
      node.animate([{ clipPath: "inset(0 0 0 0)" }, { clipPath: "inset(100% 0 0 0)" }], { duration: 460, easing: "cubic-bezier(0.4, 0, 0.6, 1)", fill: "forwards" }).finished.then(then);
    };
    if (R) {
      R.c.style.pointerEvents = "none";
      if (!still() && !phone()) R.room.el.animate([{ opacity: 1, transform: "none" }, { opacity: 0, transform: "translateY(-12px)" }], { duration: 300, easing: EXIT, fill: "forwards" });
      drop(R.c, () => takeOff(R));
    }
    takeOffRest(R, true);
    if (S && up && S.visible && !still()) { S.layer.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 200, easing: "ease", fill: "forwards" }).finished.then(() => destroyShelf(S)); return; }
    if (S) { if (S.visible) drop(S.layer, () => destroyShelf(S)); else destroyShelf(S); }
  };

  /* the index as the room's spec sheet */
  const paintRoom = () => { if (!RM) return; paint(new Set([RM.k]), null); };
  /* where an entry sits inside the room: the fragment it came from */
  const roomTargets = (o, k) => {
    const R = RM.room;
    const byF = (fs) => fs.sort((a, b) => FIDX.get(a) - FIDX.get(b)).map((f) => R.find(f.id)).filter(Boolean);
    switch (o.g.id) {
      case "work": return [R.cover || R.el.querySelector(".sp-title")].filter(Boolean);
      case "lines": return [...R.el.querySelectorAll(".sp-line")].filter((e) => e.textContent.trim() === o.line.name);
      case "years": { const kk = R.el.querySelector(".sp-meta .sp-kk .y") || R.el.querySelector(".sp-kk .y"); return kk ? [kk] : []; }
      case "capabilities": case "tools": {
        /* every spelling the entry stands for */
        const vs = (o.vs || [o.v]).map((v) => v.toLowerCase());
        const re = new RegExp("(^|[^A-Za-z0-9])(" + (o.vs || [o.v]).map(reEsc).join("|") + ")(?![A-Za-z])", "i");
        return byF(D.byStudy(k).filter((f) => (f.kind === "tool" && vs.includes(f.value.toLowerCase())) || (f.kind === "line" && re.test(f.text)) || (f.kind === "fact" && re.test(f.value))));
      }
      case "figures": return byF(o.fig.src.map((x) => x.f).filter((f, i, a) => f.k === k && a.indexOf(f) === i));
      default: return [];
    }
  };
  let manual = [];
  const markEls = (els) => {
    manual.forEach((e) => e.classList.remove("sp-on")); manual = [];
    if (!RM) return;
    const ids = [];
    els.forEach((e) => { if (e.dataset && e.dataset.f) ids.push(e.dataset.f); else { e.classList.add("sp-on"); manual.push(e); } });
    RM.room.mark(ids);
  };
  /* a long way is a cut to just short of it and a short glide in, so the
     room never scrolls past a whole study to reach one line */
  const scrollToEl = (e) => {
    const c = RM.c;
    const top = e === RM.room.cover ? 0 : Math.max(0, e.getBoundingClientRect().top - c.getBoundingClientRect().top + c.scrollTop - Math.round(c.clientHeight * 0.2));
    const d = top - c.scrollTop, near = c.clientHeight * 0.5;
    /* the room's scroll is Lenis's when it has one: a write past it would
       be undone */
    const L = RM.room.lenis;
    if (L) {
      L.resize();
      if (Math.abs(d) > c.clientHeight * 1.4) L.scrollTo(top - Math.sign(d) * near, { immediate: true, force: true });
      L.scrollTo(top, { duration: 1.1, force: true });
      return;
    }
    if (Math.abs(d) > c.clientHeight * 1.4) c.scrollTop = top - Math.sign(d) * near;
    c.scrollTo({ top, behavior: still() ? "auto" : "smooth" });
  };
  /* the room wired to all it touches (27 Sept, his "can we have ALL the
     curve lines going to all the other attributes that case study has -
     does that make sense? in theory most case studies would have a BUNCH
     of the curves indicator lines pointing to it"). Every entry the open
     study lights sends a wire to one point on the room's edge, level with
     the middle of its cover while the cover shows; its own entry's wire
     is drawn in ink. The fan stays while an entry is pointed at, under
     that entry's own wire to its place */
  const roomNode = () => {
    const s = RM.c.getBoundingClientRect();
    /* the cover when it shows; a room that opens on its title (the live
       site's cover, study-panel.js) has its picture a glass or two down,
       so the wires meet the title until the picture comes up */
    let cv = RM.room.cover && RM.room.cover.getBoundingClientRect();
    if (!cv || !cv.height || cv.top > s.bottom - 60 || cv.bottom < s.top + 60) { const t = RM.room.el.querySelector(".sp-ct"); if (t) cv = t.getBoundingClientRect(); }
    const mid = cv && cv.height ? cv.top + Math.min(cv.height / 2, 220) : s.top + 60;
    /* TAB: just inside the room's edge, so the fan shows on either half */
    return [s.left + (TAB() ? 7 : -1), Math.max(s.top + 60, Math.min(s.bottom - 60, mid))];
  };
  const fanPairs = (except, inkOwn) => {
    const q = roomNode(), own = WORK[RM.k];
    const out = lit.filter((x) => x !== except && x !== own).map((x) => ({ x, q }));
    if (own && own !== except) out.push({ x: own, q, me: inkOwn });
    return out;
  };
  const wireRoom = (live) => {
    if (!RM || VIEW.v !== "study" || LW || phone() || !staged()) return;
    draw(fanPairs(null, true), live ? { live: true } : null);
  };
  /* once a room is in place: an entry pointed at while it came in keeps
     its own wire (a click lands before the hover it began), else the fan
     draws in */
  const roomWires = (anim) => { if (!RM) return; if (LW) drawLive(); else wireRoom(!anim); };
  /* one live hairline, from an entry to the fragment it points at, kept
     on it while the room scrolls */
  let LW = null;
  const drawLive = () => {
    if (!LW || !RM) return;
    const e = LW.t; const rs = [...e.getClientRects()]; const r = rs.find((x) => x.width > 4) || e.getBoundingClientRect();
    const s = RM.c.getBoundingClientRect();
    const pic = e.classList.contains("sp-pic") || e.classList.contains("sp-pal");
    const y = Math.max(s.top + 10, Math.min(s.bottom - 10, r.top + (pic ? Math.min(r.height / 2, 40) : r.height / 2)));
    const x = Math.max(s.left + 3, r.left - 7);
    draw(fanPairs(LW.o, false).concat([{ x: LW.o, q: [x, y], me: true }]), { live: true });
  };
  const clearLive = () => { LW = null; clearWires(); };
  const pointAt = (o) => {
    const k = RM.k;
    if (!o.rel.has(k)) { paintRoom(); clearLive(); wireRoom(true); return; }
    paint(new Set([k]), o);
    const ts = roomTargets(o, k);
    if (!ts.length) { clearLive(); markEls([]); wireRoom(true); return; }
    markEls(ts); scrollToEl(ts[0]);
    LW = { o, t: ts[0], raf: 0 }; drawLive();
  };

  /* hover while the stage is open */
  let hov = null;
  const stageHover = (o) => {
    hov = o;
    if (VIEW.v === "shelf" && SH) {
      SH.hovK = null; SH.hovAt = null;
      paint(o.rel, o);
      /* nothing on the shelf dims: its layout sets solid what the entry
         touches (27 Sept, latest) */
      shelfLight(SH, new Set(SH.ks.filter((k) => o.rel.has(k))));
      wireShelf(SH, o);
    } else if (VIEW.v === "study" && RM) pointAt(o);
  };
  const stageNeutral = () => {
    hov = null;
    if (VIEW.v === "shelf" && SH) { shelfLight(SH, null); paint(SH.o.rel, SH.o); clearWires(); }
    else if (VIEW.v === "study" && RM) { paintRoom(); LW = null; wireRoom(true); }
  };

  /* ── addresses: one per depth, and the back button steps through them ── */
  const parse = (h) => {
    const s = decodeURIComponent(String(h || "").replace(/^#/, ""));
    if (!s) return { v: "rest" };
    if (s.startsWith("study/")) { const k = s.slice(6); return D.study(k) ? { v: "study", k, from: null } : { v: "rest" }; }
    /* an old address (a spelling since merged) opens the entry it joined */
    if (!KEYMAP.has(s)) return { v: "rest" };
    /* a room's entry (Signal) has no shelf: its address opens the room */
    const o = KEYMAP.get(s);
    return o.room ? { v: "study", k: o.room, from: null } : { v: "shelf", key: o.key };
  };
  const apply0 = (st, how) => {
    how = how || {};
    cutFlights();
    VIEW = st; hov = null;
    if (st.v === "rest") { closeStage(how); return; }
    if (st.v === "shelf") {
      const o = KEYMAP.get(st.key);
      if (!o) { VIEW = { v: "rest" }; closeStage(); return; }
      if (RM && SH && SH.key === st.key) { backToShelf(); return; }
      if (SH && SH.key === st.key && SH.visible) return;
      openShelf(o, how);
      return;
    }
    if (RM && RM.k === st.k) { RM.from = st.from; return; }
    if (st.from && KEYMAP.has(st.from)) holdShelf(KEYMAP.get(st.from));
    else if (SH && !RM) { /* a room opened from a shelf it does not belong to keeps no shelf behind it */ }
    openRoom(st.k, st.from && KEYMAP.has(st.from) ? st.from : null, how);
  };
  /* TAB: every step tells the strip, so it can slide to what changed
     (phone-tab.js); a shelf on a phone is wired to its entry once its
     pictures are down, since no pointer will hover it */
  const apply = (st, how) => {
    const was = VIEW;
    apply0(st, how);
    if (!TAB()) return;
    const v = VIEW;
    document.dispatchEvent(new CustomEvent("xref:view", { detail: { v: v.v, key: v.key || null, k: v.k || null, was: was.v, label: tabLabel(v) } }));
    if (v.v === "shelf") setTimeout(() => { if (VIEW === v && SH && SH.visible && !hov && !SH.hovK) wireShelf(SH, SH.o, true); }, 820);
  };
  const tabLabel = (st) => (st.v === "study" ? D.title(st.k) : st.v === "shelf" && KEYMAP.get(st.key) ? nameOf(KEYMAP.get(st.key)) : "");
  const go = (st, how) => {
    how = how || {};
    if (how.push) {
      const h = keyOf(st);
      history.pushState({ v: st.v, key: st.key || null, k: st.k || null, from: st.from || null, back: keyOf(VIEW), via: how.via || null }, "", h ? "#" + h : location.pathname + location.search);
    }
    apply(st, how);
  };
  /* Close goes back one depth: through history when that is where we came
     from, otherwise as a new step */
  const closeTo = (target) => {
    const s = history.state;
    if (s && s.back === keyOf(target)) history.back(); else go(target, { push: true });
  };
  addEventListener("popstate", (ev) => {
    const s = ev.state;
    const st = s && s.v ? (s.v === "study" ? { v: "study", k: s.k, from: s.from } : s.v === "shelf" ? { v: "shelf", key: s.key } : { v: "rest" }) : parse(location.hash);
    const up = backUp && st.v === "shelf" && st.key === backUp;
    const home = backUp === "" && st.v === "rest"; backUp = null;
    if (home) homeAt = "end";
    apply(st, up || home ? { via: "scroll-up" } : {});
  });

  /* what a click on an entry opens */
  const open = (o, how) => {
    if (o.room) {
      if (VIEW.v === "study" && RM && RM.k === o.room) return;
      go({ v: "study", k: o.room, from: null }, Object.assign({ push: true, curtain: true }, how || {}));
      return;
    }
    if (o.g.id === "work") {
      if (VIEW.v === "study" && RM && RM.k === o.k) return;
      const from = VIEW.v === "shelf" ? VIEW.key : VIEW.v === "study" ? VIEW.from : null;
      go({ v: "study", k: o.k, from }, Object.assign({ push: true, curtain: true }, how || {}));
      return;
    }
    if (VIEW.v === "shelf" && VIEW.key === o.key) { closeTo({ v: "rest" }); return; }
    go({ v: "shelf", key: o.key }, { push: true });
  };

  /* ── pointer and keys ── */
  let restT = 0, intentT = 0;
  /* a scroll is not a hover (4 Oct 2026): html.scrolling while the page
     moves under the pointer, so a picture under a still one keeps its
     size (shelf-stack.css); a carry-on had found the foot's picture
     zoomed and the shelf's not */
  { let t = 0; const on = () => { if (!HTML.classList.contains("scrolling")) HTML.classList.add("scrolling"); clearTimeout(t); t = setTimeout(() => HTML.classList.remove("scrolling"), 200); };
    document.addEventListener("scroll", on, { capture: true, passive: true });
    document.addEventListener("wheel", on, { capture: true, passive: true }); }
  const hoverIn = (o) => { if (staged()) { if (hov !== o) stageHover(o); } else show(o, 0); };
  /* only a moving pointer hovers. A scroll carries entries under a still
     one, and each used to take the open half in turn, a new picture each
     time; the preview now stays until the pointer moves (1 Oct 2026) */
  let lastX = -1, lastY = -1;
  const moved = (ev) => { const m = ev.clientX !== lastX || ev.clientY !== lastY; lastX = ev.clientX; lastY = ev.clientY; return m; };
  IDX.addEventListener("pointerover", (ev) => {
    if (ev.pointerType !== "mouse" || !moved(ev)) return;
    const o = entryOf(ev.target);
    clearTimeout(intentT);
    if (!o) { offEntry(); return; }
    clearTimeout(restT);
    intentT = setTimeout(() => hoverIn(o), staged() ? (VIEW.v === "study" ? 150 : 70) : cur ? 90 : 0);
  });
  IDX.addEventListener("pointermove", (ev) => {
    if (ev.pointerType !== "mouse" || !moved(ev)) return;
    const o = entryOf(ev.target); if (!o) return;
    if (staged() ? hov === o : cur && cur.o === o) return;
    clearTimeout(intentT); intentT = setTimeout(() => hoverIn(o), staged() && VIEW.v === "study" ? 150 : 90);
  });
  IDX.addEventListener("focusin", (ev) => { const o = entryOf(ev.target); if (o && ev.target.matches(":focus-visible")) hoverIn(o); });
  /* back to the statement a beat after the pointer leaves (it waited
     700ms, long enough to read as stuck) */
  const goRest = () => { clearTimeout(restT); restT = setTimeout(() => { if (!staged()) show(null); }, 380); };
  /* off every entry while still over the index (the air between entries,
     a section's head) counts as off the project too (4 Oct 2026, his
     "when i move the mouse off the project it doesnt always go back to
     the main screen"): only leaving the index used to bring the statement
     back. Reaching another entry first keeps the preview going */
  const offEntry = () => {
    if (staged()) { if (hov) { clearTimeout(restT); restT = setTimeout(() => { if (hov) stageNeutral(); }, 380); } return; }
    if (cur) goRest();
  };
  IDX.addEventListener("pointerleave", (ev) => {
    if (ev.pointerType !== "mouse") return;
    clearTimeout(intentT);
    if (staged()) { clearTimeout(restT); restT = setTimeout(() => { if (hov) stageNeutral(); }, 380); } else goRest();
  });
  FOCUS.addEventListener("pointerenter", () => clearTimeout(restT));
  FOCUS.addEventListener("pointerleave", (ev) => { if (ev.pointerType === "mouse" && !IDX.contains(ev.relatedTarget) && !staged()) goRest(); });

  IDX.addEventListener("click", (ev) => {
    /* a locator in index F: the study, at the place, with the entry's
       shelf held behind it for Close */
    const lc = ev.target.closest(".floc");
    if (lc && !(ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.button)) {
      ev.preventDefault(); clearTimeout(intentT);
      const o2 = entryOf(ev.target);
      go({ v: "study", k: lc.dataset.k, from: o2 && o2.g.id !== "work" ? o2.key : null }, { push: true, at: lc.dataset.at || null, curtain: true });
      return;
    }
    const o = entryOf(ev.target); if (!o) return;
    if (ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.button) return; /* a new tab is still a new tab */
    ev.preventDefault();
    clearTimeout(intentT);
    /* on glass a tap is the hover; a second tap opens */
    if (phone() && !staged() && !(cur && cur.o === o)) { show(o, 0); return; }
    /* TAB: a tap in the index brings the glass to what it opens */
    if (TAB()) document.dispatchEvent(new CustomEvent("xref:tap", { detail: { key: o.key } }));
    /* a study opens under the curtain in the content column; its picture
       no longer flies over from the index (27 Sept, see openRoom) */
    open(o, o.g.id === "work" ? { curtain: true } : null);
  });
  /* ── LEAVING (27 Sept): a full study, or the board through the mark,
     is left under the site's own curtain (curtain.js), the name of what
     is arriving repeating down it; the page that arrives lifts it ── */
  document.addEventListener("click", (ev) => {
    if (ev.defaultPrevented || ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey || ev.button || !window.Curtain) return;
    const a = ev.target.closest("a.sp-full, a#mark"); if (!a || !a.href) return;
    let title = "Reckon*House", sub = "";
    if (a.classList.contains("sp-full")) {
      const k = (a.closest(".sp") || {}).dataset ? a.closest(".sp").dataset.k : null; const s = k && D.study(k);
      if (s) { title = D.title(k); sub = s.s || ""; }
    }
    ev.preventDefault();
    window.Curtain.go(a.href, title, sub);
  });
  /* on glass, a sideways swipe on the focus steps it */
  let sx = null, sy = 0, swiped = false;
  FOCUS.addEventListener("touchstart", (ev) => { const t = ev.touches[0]; sx = t.clientX; sy = t.clientY; swiped = false; }, { passive: true });
  FOCUS.addEventListener("touchend", (ev) => {
    if (sx == null || !cur) return; const t = ev.changedTouches[0]; const dx = t.clientX - sx, dy = t.clientY - sy; sx = null;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.4) { swiped = true; step(dx < 0 ? 1 : -1); }
  }, { passive: true });
  /* a picture in the focus opens its study, flying into it; anywhere else
     on the focus opens what the entry holds */
  FOCUS.addEventListener("click", (ev) => {
    if (swiped) { swiped = false; return; }
    if (ev.defaultPrevented) return; /* a preview's picture, already opening */
    if (ev.target.closest("a") || staged()) return;
    const cp = ev.target.closest(".cp");
    if (cp && cp._f) {
      const from = null;
      go({ v: "study", k: cp.dataset.k, from }, { push: true, curtain: true });
      return;
    }
    if (cur) open(cur.o);
  });
  /* the wheel over a study's pictures turns one picture per gesture (1 Oct
     2026, his "lots of stuttering and weird images trying to load"). A
     trackpad keeps sending wheel events through its momentum, and the old
     accumulator, reset to 400 the other way after a step, crossed its
     threshold backwards on the next event: every event stepped, back and
     forth, each one a new picture. Now a step holds until the wheel has
     been still for a moment */
  let wheelAcc = 0, wheelAt = 0, wheelHeld = false;
  FOCUS.addEventListener("wheel", (ev) => {
    if (phone() || !cur || staged()) return;
    /* a preview scrolls, as its shelf will */
    const lp = layerOf(); if (lp && lp._pv) return;
    ev.preventDefault();
    const now = performance.now(), gap = now - wheelAt; wheelAt = now;
    if (gap > 220) { wheelHeld = false; wheelAcc = 0; }
    if (wheelHeld) return;
    wheelAcc += ev.deltaY || ev.deltaX;
    if (Math.abs(wheelAcc) < 60) return;
    wheelHeld = true;
    step(wheelAcc > 0 ? 1 : -1);
  }, { passive: false });
  document.addEventListener("keydown", (ev) => {
    if (ev.key === "Escape") {
      if (VIEW.v !== "rest") { ev.preventDefault(); closeTo(parentOf(VIEW)); }
      else { show(null); }
    } else if (!staged() && cur && (ev.key === "ArrowRight" || ev.key === "ArrowDown")) { ev.preventDefault(); step(1); }
    else if (!staged() && cur && (ev.key === "ArrowLeft" || ev.key === "ArrowUp")) { ev.preventDefault(); step(-1); }
  });

  /* the index scrolls in its own half; the wires follow it */
  let sc = 0;
  const rewire = () => {
    if (!staged()) { wire(true); return; }
    if (VIEW.v === "shelf" && SH) { if (SH.hovK) wireTile(SH); else if (hov) wireShelf(SH, hov); else if (TAB()) wireShelf(SH, SH.o); }
    else if (VIEW.v === "study" && RM) { if (LW) drawLive(); else wireRoom(true); }
  };
  IDX.addEventListener("scroll", () => { cancelAnimationFrame(sc); sc = requestAnimationFrame(rewire); }, { passive: true });
  let rz = 0;
  addEventListener("resize", () => {
    cancelAnimationFrame(rz);
    rz = requestAnimationFrame(() => {
      fit();
      HTML.classList.toggle("sheet", staged() && phone());
      if (!staged()) render();
      /* the shelf's layout hears of it; one that does not listen is set
         afresh when the stage's width or height moves much */
      if (SH && SH.visible && SH.view) {
        if (SH.view.onResize) { try { SH.view.onResize(); } catch (e) { /* the layout's own */ } if (SH.foot && SH.foot._peek) SH.foot._peek.relayout(); }
        else if (Math.abs(SH.layer.clientWidth - SH.W) > 30 || Math.abs(SH.layer.clientHeight - SH.V) > 80) {
          const f = SH.layer.scrollTop / Math.max(1, SH.layer.scrollHeight); mountLayout(SH); setY(SH.layer, f * SH.layer.scrollHeight);
        }
        SH.W = SH.layer.clientWidth; SH.V = SH.layer.clientHeight; pastCheck(SH);
      }
      clearWires();
      /* a room keeps its fan */
      if (VIEW.v === "study" && RM) { if (LW) drawLive(); else wireRoom(true); }
      else if (TAB() && VIEW.v === "shelf" && SH) wireShelf(SH, SH.o);
    });
  });

  buildIndex();
  const start = () => {
    fit(true); render(); HTML.classList.add("ready");
    /* an address opens its depth directly */
    const st = history.state && history.state.v ? (history.state.v === "study" ? { v: "study", k: history.state.k, from: history.state.from } : history.state.v === "shelf" ? { v: "shelf", key: history.state.key } : { v: "rest" }) : parse(location.hash);
    if (keyOf(st) !== decodeURIComponent(location.hash.replace(/^#/, ""))) Object.assign(st, parse(location.hash));
    history.replaceState({ v: st.v, key: st.key || null, k: st.k || null, from: st.from || null, back: history.state ? history.state.back : undefined }, "", keyOf(st) ? "#" + keyOf(st) : location.pathname + location.search);
    /* an address opened cold rises as it did: the page's own arrival is
       the curtain there */
    if (st.v !== "rest") apply(st, { curtain: false });
  };
  FONTS_IN.then((f) => { start(); if (!f && document.fonts) document.fonts.ready.then(() => dispatchEvent(new Event("resize"))); });
  window.XREF = { ENTRIES, GROUPS, FIGS, KEYMAP, show, fit, go, setIndex, setEdition, get edition() { return ED; }, setMark, setTexture, setMotion, setGrid, get ix() { return IX; }, get view() { return VIEW; }, get shelf() { return SH; }, get room() { return RM; }, shelves: SHELVES, get layout() { return SH ? SH.lid : layoutId(); }, setShelf: setShelfLayout, rewire };
})();
