/* Figures, reframed (28 Nov 2026), his "i like this card but the numbers dont really mean anything, ya know? if i'm
   trying to show my range as a product, AI dev and designer of many mediums is there something that tells the story
   better?"

   Three ways to read the same card, on the same dot boards. Every number and every word of a caption comes from the
   site's own figure entries and the line written for each (density/entry-lines.js), quoted beside it below. Nothing
   here is a number the studies don't state.

   ?fig=roles    Product, AI and Design side by side, a board each, taking turns to move on. Reads as three jobs.
   ?fig=verbs    the same three boards under Think, Build and Make (his "tinkerer, builder, maker, doer, thinker,
                 strategy" spark). Reads as how he works, not what his title is.
   ?fig=mediums  one board, one figure for each of the six things he makes (What I Make's knobs under it, the lit one
                 naming the medium). Reads as range across mediums.
   ?fig=pairs    one board that shows the problem's number, then turns into the answer's: half a day into three
                 minutes. Reads as what the work changes, in every medium.
   Without ?fig, the card is the four lead figures as before. The deck's Figures button steps through them (it
   reloads the page, since the card is drawn once). The opened card is unchanged for now. */
/* the bulbs' colour and their glow; accent.js moves them with the picture on the glass */
window.ACC_LAMP = { c: '#FFE7BE', g: '255, 196, 110' };
(function () {
  if (!window.LOOKS || !LOOKS.defs.dots || !LOOKS.dotkit) return;
  const Q = new URLSearchParams(location.search);
  const MODES = [['leads', 'Leads'], ['roles', 'Roles'], ['verbs', 'Think, build, make'], ['mediums', 'Mediums'], ['pairs', 'Pairs'], ['names', 'Names']];
  const MODE = MODES.some(([m]) => m === Q.get('fig')) ? Q.get('fig') : 'names'; // Names is standard (29 Nov 2026, his "we can make the ones selected standard")
  const { cells, ready, css } = LOOKS.dotkit;
  /* sharper dot lettering (29 Nov 2026, his "some of these come out a little wonky looking ... i assume it's a scaling
     issue and not enough 'dots'"): long names like Rejuvenation shrank until a stroke was thinner than a dot, and one
     sample per dot dropped or doubled it. The letters are now drawn four times finer and a dot lights when the letter
     covers most of it, in Avenir Next Condensed, which keeps long names tall enough to read */
  /* an editorial script for the names (3 Dec 2026, his "what would it look like if we made these a really editorial
     script? i keep wanting to bring a little of my fashion editorial background into this and feel like a script font
     mixed in here and there might help"): ?script=snell (Snell Roundhand Black), didot (Didot Italic) or bodoni
     (Bodoni 72 Book Italic) sets the who frames of the reel (Nordstrom, Beyoncé, the brands) in that face; the whats
     (AI Strategy, Build ...) stay in Avenir, so the script comes in here and there. Without the flag, nothing changes. */
  const SCRIPTS = { snell: ['900', '"Snell Roundhand"', 0.4, 1.0], didot: ['italic 400', '"Didot"', 0.32, 1.02], bodoni: ['italic 400', '"Bodoni 72"', 0.32, 1.02] };
  // Bodoni is standard (3 Dec 2026, his "i think i like bodoni the most...it has a vintage vibe to it!"); ?script=off for Avenir throughout
  const SCRIPT = new URLSearchParams(location.search).get('script') === 'off' ? null : SCRIPTS[new URLSearchParams(location.search).get('script')] || SCRIPTS.bodoni;
  let FACE = null; // the face for the frame being drawn: a SCRIPTS entry, or null for Avenir
  /* and every board that draws through the shared kit (the opened Figures card's four lead boards; 29 Nov 2026, his
     "let's fix the inside of the figures with the dots too!"): the same finer drawing, in Avenir Next as before, turning
     to the condensed cut only when a figure has to shrink so far its letters would fall under 13 dots tall */
  const cells0 = LOOKS.dotkit.cells;
  LOOKS.dotkit.cells = (text, cols, rows, o = {}) => {
    try {
      const S = 4, c = document.createElement('canvas'); c.width = Math.max(cols, 4) * S; c.height = rows * S;
      const x = c.getContext('2d'), CW = c.width, W = (cols - 1) * S * (SCRIPT ? 0.92 : 1); // italics lean past their measured width
      // every dot board takes the Bodoni italic when it is on (3 Dec 2026, his "let's do that treatment for all words on all of these similar dotted treatments")
      const set = (fam, fs) => { x.font = SCRIPT ? `${SCRIPT[0]} ${fs.toFixed(1)}px ${SCRIPT[1]}, serif` : `${o.w || 700} ${fs.toFixed(1)}px ${fam}, sans-serif`; return x.measureText(text); };
      let fam = '"Avenir Next"', fs = (o.fs || rows * 0.98) * S, m = set(fam, fs);
      if (o.fit && m.width > W) { fs *= W / m.width; m = set(fam, fs); }
      if (!SCRIPT && o.fit && m.actualBoundingBoxAscent / S < 13) {
        fam = '"Avenir Next Condensed", "Avenir Next"'; fs = (o.fs || rows * 0.98) * S; m = set(fam, fs);
        if (m.width > W) { fs *= W / m.width; m = set(fam, fs); }
      }
      const asc = m.actualBoundingBoxAscent, h = asc + m.actualBoundingBoxDescent;
      const left = o.left != null ? o.left * S : Math.round((CW - m.width) / 2);
      x.fillText(text, left, Math.round((rows * S - h) / 2 + asc));
      const d = x.getImageData(0, 0, CW, rows * S).data, on = new Uint8Array(cols * rows);
      for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
        let a = 0; for (let v = 0; v < S; v++) { const r = ((j * S + v) * CW + i * S) * 4; for (let u = 0; u < S; u++) a += d[r + u * 4 + 3]; }
        on[j * cols + i] = a >= S * S * 255 * (SCRIPT ? SCRIPT[2] : 0.45) ? 1 : 0;
      }
      return { on, w: Math.ceil(m.width / S) };
    } catch (e) { LOOKS.dotkit.cells = cells0; return cells0(text, cols, rows, o); } // back to the kit's own for good, so its hand-off can't loop
  };
  /* the bulbs on every board (3 Dec 2026, his "i LOVE it! let's do that in all the other spots"): the kit's painter is
     swapped for one that draws lit dots as the same warm bulbs as the reel, breathing, with a chase and the odd blink,
     and keeps every board it painted glowing while it is on screen. A board whose lit colour is dark keeps plain dots. */
  /* whether a board is on screen, told by the browser rather than measured on every frame (a measure makes it settle the
     whole page's styles first) */
  const RMQ = matchMedia('(prefers-reduced-motion: reduce)'), OUT = new WeakSet();
  const isStill = () => document.documentElement.classList.contains('still') || RMQ.matches;
  const eye = window.IntersectionObserver ? new IntersectionObserver((es) => es.forEach((e) => OUT[e.isIntersecting ? 'delete' : 'add'](e.target))) : { observe() {}, unobserve() {} };
  const paint0 = LOOKS.dotkit.paint, LIVE = new Set(), SEED = new Float32Array(4096).map(() => Math.random());
  const light = (c) => { const m = /#([0-9a-f]{6})/i.exec(c || ''); if (!m) return /255|f2|ff/i.test(c || ''); const n = parseInt(m[1], 16); return ((n >> 16) * 0.3 + ((n >> 8) & 255) * 0.59 + (n & 255) * 0.11) > 150; };
  const bulbs = (cv, now) => {
    const b = cv._bulb; if (!b) return;
    const { cols, rows, p, on, lit, faint } = b, r = Math.min(2, window.devicePixelRatio || 1), W = cols * p, Hh = rows * p;
    if (cv.width !== Math.round(W * r)) { cv.width = Math.round(W * r); cv.height = Math.round(Hh * r); cv.style.width = W + 'px'; cv.style.height = Hh + 'px'; }
    const x = cv.getContext('2d'); x.setTransform(r, 0, 0, r, 0, 0); x.clearRect(0, 0, W, Hh);
    const rad = p * 0.36;
    if (faint) {
      if (!b.dark) { b.dark = new Path2D(); for (let n = 0; n < cols * rows; n++) if (!on[n]) { const cx = ((n % cols) + 0.5) * p, cy = (Math.floor(n / cols) + 0.5) * p; b.dark.moveTo(cx + rad, cy); b.dark.arc(cx, cy, rad, 0, 7); } }
      x.fillStyle = faint; x.fill(b.dark);
    }
    if (!light(lit)) { b.flat = true; x.beginPath(); for (let n = 0; n < cols * rows; n++) if (on[n]) { const cx = ((n % cols) + 0.5) * p, cy = (Math.floor(n / cols) + 0.5) * p; x.moveTo(cx + rad, cy); x.arc(cx, cy, rad, 0, 7); } x.fillStyle = lit; x.fill(); return; }
    const still = isStill(); b.held = still ? now : 0;
    const s = (still ? 0 : now) / 1000, head = ((s * 26) % ((cols + 40) * 1.6)) - 20, LV = 6, paths = Array.from({ length: LV }, () => new Path2D());
    for (let n = 0; n < cols * rows; n++) {
      if (!on[n]) continue;
      const i = n % cols, sd = SEED[n % SEED.length];
      let v = 0.8 + 0.12 * Math.sin(s * (1.2 + sd * 1.6) + sd * 40);
      const d = i - head; if (!still && d > -9 && d < 3) v += 0.4 * Math.cos((d + 3) / 12 * Math.PI) ** 2;
      if (!still && sd > 0.985 && ((s * 3 + sd * 100) % 7) < 0.35) v = 0.18;
      const lv = Math.max(0, Math.min(LV - 1, Math.round(v * (LV - 1)))), cx = (i + 0.5) * p, cy = (Math.floor(n / cols) + 0.5) * p;
      paths[lv].moveTo(cx + rad, cy); paths[lv].arc(cx, cy, rad, 0, 7);
    }
    x.fillStyle = window.ACC_LAMP.c;
    paths.forEach((p2, lv) => { const a = 0.35 + 0.65 * (lv / (LV - 1)); x.globalAlpha = a; x.shadowColor = 'rgba(' + window.ACC_LAMP.g + ', ' + (a * 0.85).toFixed(2) + ')'; x.shadowBlur = lv >= LV - 2 ? p * 1.6 : 0; x.fill(p2); });
    x.shadowBlur = 0; x.globalAlpha = 1;
  };
  /* a phone's card off screen (m/m.js marks it m-off) skips its boards' frames, and its rect is not asked for */
  const off = (cv) => { if (OUT.has(cv)) return true; if (!cv._tl) cv._tl = cv.closest('.tile'); return !!(cv._tl && cv._tl.classList.contains('m-off')) || HOLD(); };
  /* and while a card moves on a phone (about 0.7s) every board holds its glow where it is: the bulbs' breathing was
     the heaviest thing left in an open, and the frames went to the move (?mv=awake keeps it) */
  const HOLD = () => window.BENTO_M && document.documentElement.classList.contains('m-moving');
  if (SCRIPT) {
    LOOKS.dotkit.paint = (cv, cols, rows, p, on, lit, faint) => { cv._bulb = { cols, rows, p, on, lit, faint }; if (!LIVE.has(cv)) { LIVE.add(cv); eye.observe(cv); } bulbs(cv, performance.now()); };
    let lastB = 0; const loop = (now) => {
      requestAnimationFrame(loop); if (now - lastB < 33 || document.hidden) return; lastB = now;
      LIVE.forEach((cv) => { if (!cv.isConnected) { LIVE.delete(cv); eye.unobserve(cv); OUT.delete(cv); return; } if (off(cv)) return; const b = cv._bulb; if (b.flat || (b.held && isStill() && now - b.held < 1000)) return; bulbs(cv, now); }); // a plain or held board has nothing new to draw
    };
    requestAnimationFrame(loop);
  }
  const sharp = (text, cols, rows) => {
    const S = 4, c = document.createElement('canvas'); c.width = cols * S; c.height = rows * S;
    const x = c.getContext('2d'), W = (cols - 2) * S;
    let fs = rows * 0.98 * S * (FACE ? FACE[3] : 1); const font = () => FACE ? `${FACE[0]} ${fs.toFixed(1)}px ${FACE[1]}, serif` : `700 ${fs.toFixed(1)}px "Avenir Next Condensed", "Avenir Next", sans-serif`;
    x.font = font(); let m = x.measureText(text);
    if (m.width > W) { fs *= W / m.width; x.font = font(); m = x.measureText(text); }
    const asc = m.actualBoundingBoxAscent, h = asc + m.actualBoundingBoxDescent;
    x.fillText(text, Math.round((cols * S - m.width) / 2), Math.round((rows * S - h) / 2 + asc));
    const d = x.getImageData(0, 0, cols * S, rows * S).data, on = new Uint8Array(cols * rows), CW = cols * S;
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
      let a = 0; for (let v = 0; v < S; v++) { const r = ((j * S + v) * CW + i * S) * 4; for (let u = 0; u < S; u++) a += d[r + u * 4 + 3]; }
      on[j * cols + i] = a >= S * S * 255 * (FACE ? FACE[2] : 0.45) ? 1 : 0;
    }
    return on;
  };
  const pad = (n) => String(n).padStart(2, '0');

  /* ── the figures ─────────────────────────────────────────── */
  const ROLES = [
    { role: 'Product', items: [
      { k: 'fig/3m', w: '$3M', b: '$3M', em: 'saved at Nordstrom' }, // "The new CMS at Nordstrom saved $3M over four years."
      { k: 'fig/95', w: '95%', b: '95%', em: 'of Ivy Park sold out' }, // "95% of the product sold out within days."
      { k: 'fig/22', w: '22%', b: '22%', em: 'more engagement' }, // "Content engagement rose 22% over two years"
    ] },
    { role: 'AI', items: [
      { k: 'fig/three-minutes', w: '3', b: '3 minutes', em: 'per exec deck' }, // "In Sally Marketing OS it's one click and three minutes"
      { k: 'fig/8-hours', w: '~8', b: '~8 hours', em: 'per home, A.R.C.' }, // "A.R.C. documents a 1,168-item home in under eight hours."
      { k: 'fig/eleven-tools', w: '11', b: '11 tools', em: 'on an MCP server' }, // "With eleven tools on Dallas Sport Collective's MCP server"
      { k: 'fig/four-channels', w: '4', b: '4 channels', em: 'from one brief' }, // "turns one brief into all four channels in about a minute"
    ] },
    { role: 'Design', items: [
      { k: 'fig/400-square-feet', w: '400', b: '400 sq ft', em: 'in three marbles' }, // "400 square feet of hard surface ... Three marbles"
      { k: 'fig/four-setups', w: '4', b: '4 setups', em: 'one studio day' }, // "one day in the studio. One model and four setups"
      { k: 'fig/twelve-tiles', w: '12', b: '12 tiles', em: 'of print pattern' }, // "a pattern library of twelve tiles" (three lithographs)
      { k: 'fig/five-logos', w: '5', b: '5 logos', em: 'for five clients' }, // "five logos for five clients"
      { k: 'fig/16-feet', w: '16', b: '16 feet', em: 'of sliding glass' }, // "sliding glass doors 16 feet across"
    ] },
  ];
  /* ?fig=verbs, the same three boards as Roles under verbs instead (28 Nov 2026, his "tinkerer, builder, maker, doer,
     thinker, strategy...some buzz words that might spark an idea or two"): Think is the strategy (frameworks, operating
     models, leading the redesign), Build is what he makes run (the AI tools, the apps, the 4.8KB reel he tinkered
     into being), Make is what he designs you can stand in, hold or look at */
  const VERBS = [
    { role: 'Think', items: [
      { k: 'fig/22', w: '22%', b: '22%', em: 'more engagement' }, // "The framework I concepted sorted it into four named sections. Content engagement rose 22% over two years"
      { k: 'fig/27', w: '27%', b: '27%', em: 'from a new operating model' }, // "I built the in-house creative teams and a new operating model. Execution efficiency went up 27%."
      { k: 'fig/3m', w: '$3M', b: '$3M', em: 'saved by a new CMS' }, // "The new CMS at Nordstrom saved $3M over four years. I worked with engineering to roll it out."
      { k: 'fig/eight-years', w: '8', b: '8 years', em: 'leading Nordstrom digital' }, // "I spent eight years at Nordstrom and led the redesign of its digital experience"
    ] },
    { role: 'Build', items: [
      { k: 'fig/three-minutes', w: '3', b: '3 minutes', em: 'per exec deck' }, // "In Sally Marketing OS it's one click and three minutes"
      { k: 'fig/ten-weeks', w: '10', b: '10 weeks', em: 'to a live app, A.R.C.' }, // "went from concept to live product in ten weeks. I built it end to end"
      { k: 'fig/4-8kb', w: '4.8', b: '4.8KB', em: 'plays a whole sizzle reel' }, // "Faux Reel does it with stills and a 4.8KB web component"
      { k: 'fig/eleven-tools', w: '11', b: '11 tools', em: 'on an MCP server' }, // "With eleven tools on Dallas Sport Collective's MCP server"
      { k: 'fig/four-months', w: '4', b: '4 months', em: 'to six apps, one brain' }, // "In four months I rebuilt each tool with AI ... six deployed applications sharing one brain"
    ] },
    { role: 'Make', items: [
      { k: 'fig/400-square-feet', w: '400', b: '400 sq ft', em: 'in three marbles' }, // "400 square feet of hard surface ... Three marbles"
      { k: 'fig/four-setups', w: '4', b: '4 setups', em: 'one studio day' }, // "one day in the studio. One model and four setups"
      { k: 'fig/twelve-tiles', w: '12', b: '12 tiles', em: 'of print pattern' }, // "a pattern library of twelve tiles"
      { k: 'fig/16-feet', w: '16', b: '16 feet', em: 'of sliding glass' }, // "sliding glass doors 16 feet across"
      { k: 'fig/four-album-covers', w: '4', b: '4 album covers', em: 'folk to a DJ' }, // "The four covers go from folk to pop to ambient to a DJ."
    ] },
  ];
  /* ?fig=names (28 Nov 2026), his "would the project or brand be more recognizable? i guess - what WOULD get the
     eyeballs?": the name on the board, what he did under it. AI work sits under its client, not as a skill. */
  /* then (his list, 28 Nov): "a mix of who and what. this is a mini sizzle almost", and for the whats "a general
     statement because many projects fit under them vs just the one": the two names that pull on their own, and four
     whats carrying What I Make's own lines, cut fast */
  const NAMES = [
    { k: 'fig/eight-years', w: 'Nordstrom', l1: 'Eight years, the digital redesign', l2: 'Design system, direction and the team' }, // "eight years at Nordstrom and led the redesign of its digital experience ... a team of 27"
    { k: 'fig/1-5m', w: '$1.5M', l1: 'Saved every year, and five times the work', l2: 'Sally Marketing OS' }, // his 24 and 25 Dec answers
    { k: 'line/app', w: 'AI Strategy', l1: 'Native tools and AI products, built end to end', n: 1 }, // What I Make, Apps
    { k: 'credit/crate-barrel', w: 'Crate & Barrel', l1: 'Hill Country kitchen', l2: 'Interior design' }, // his list, 29 Nov 2026 ("let's just use these 4")
    { k: 'fig/95', w: 'Beyoncé', l1: 'Ivy Park’s digital launch', l2: 'Six weeks to live, 95% sold out' }, // "I led the digital launch, six weeks from concept to live" / "95% of the product sold out within days"
    { k: 'line/systems', w: 'Build', l1: 'Design systems, internal tools and new ways of working', n: 1 }, // What I Make, Systems
    { k: 'credit/cb2', w: 'CB2', l1: 'Fairview entry', l2: 'Interior design' }, // his list, 29 Nov 2026 ("let's just use these 4")
    { k: 'line/creative', w: 'Campaigns', l1: 'Creative direction and execution for international brands', n: 1 }, // What I Make, Campaigns
    { k: 'credit/design-within-reach', w: 'DWR', l1: 'Design Within Reach, Hill Country living room', l2: 'Interior design' }, // his list, 29 Nov 2026 ("let's just use these 4")
    { k: 'line/interiors', w: 'Interiors', l1: 'Rooms designed like products, down to the hardware', n: 1 }, // What I Make, Interiors
    { k: 'credit/rejuvenation', w: 'Rejuvenation', l1: 'Hill Country kitchen and bath', l2: 'Interior design' }, // his list, 29 Nov 2026 ("let's just use these 4")
  ];
  // one for each of What I Make's six, in its order (its knobs: --b1..6)
  const MEDIUMS = [
    { m: 'Digital', k: 'fig/3m', w: '$3M', b: '$3M', em: 'saved by a new CMS', src: 'Nordstrom' }, // "The new CMS at Nordstrom saved $3M over four years."
    { m: 'Apps', k: 'fig/8-hours', w: '~8', b: '~8 hours', em: 'to document a home', src: 'A.R.C.' }, // "A.R.C. documents a 1,168-item home in under eight hours."
    { m: 'Systems', k: 'fig/three-minutes', w: 'three', b: 'three minutes', em: 'per exec deck', src: 'Sally Marketing OS' }, // "the executive deck ... one click and three minutes"
    { m: 'Campaigns', k: 'fig/four-setups', w: 'four', b: 'four setups', em: 'one whole campaign', src: 'Robert Rodriguez x Neiman’s' }, // "One model and four setups were stretched into an entire campaign."
    { m: 'Branding', k: 'fig/five-logos', w: 'five', b: 'five logos', em: 'for five clients', src: 'Branding, print & apparel' }, // "Branding, Print & Apparel has five logos for five clients."
    { m: 'Interiors', k: 'fig/400-square-feet', w: '400', b: '400 sq ft', em: 'in three marbles', src: 'Hill Country home' }, // "400 square feet of hard surface ... Three marbles"
  ];
  // the problem's number, then the answer's
  const PAIRS = [
    { k: 'fig/three-minutes', a: '½ day', z: '3 min', bf: 'half a day', af: 'three minutes', src: 'An executive deck, Sally Marketing OS' }, // "used to take half a day of a designer's time ... one click and three minutes"
    { k: 'fig/8-hours', a: '128-192', z: '~8', bf: '128-192 hours by hand', af: 'under eight hours', src: 'A 1,168-item home, A.R.C.' }, // "By hand it's an estimated 128 to 192 hours ... under eight hours"
    { k: 'fig/four-setups', a: '1 day', z: '4 setups', bf: 'one studio day', af: 'four setups, a whole campaign', src: 'Robert Rodriguez x Neiman’s' }, // "covered one day in the studio. One model and four setups were stretched into an entire campaign."
    { k: 'fig/eleven-programs', a: '11', z: '1', bf: 'eleven programs', af: 'one booking engine', src: 'Dallas Sport Collective' }, // "runs eleven programs ... the booking platform ... where one engine checks every trainer's time"
    { k: 'fig/1440-wide', a: '1080', z: '1440', bf: 'a 1080-square post', af: 'a 1440-wide hero', src: 'Loved by Nordstrom, no new shoot' }, // "A crop spec scaled that up to a 1440-wide hero with no new art direction."
    { k: 'fig/400-square-feet', a: '400', z: '3', bf: '400 sq ft of hard surface', af: 'three marbles', src: 'Hill Country home, primary bath' }, // "400 square feet of hard surface ... Three marbles picked to go together"
  ];

  /* ── a dot board with three levels: faint, dim (the problem's number) and lit ── */
  const dpr = () => Math.min(2, window.devicePixelRatio || 1);
  function board(t, bd, P) {
    const cv = bd.querySelector('canvas'), B = { cols: 0, rows: 0, cur: null, text: '', lvl: 2, raf: 0 };
    const grid = (text, lvl) => { const on = sharp(text, B.cols, B.rows), g = new Uint8Array(on.length); for (let n = 0; n < on.length; n++) g[n] = on[n] ? lvl : 0; return g; };
    /* marquee bulbs (3 Dec 2026, his "it might be fun to make this feel more like a bunch of little lights - like a
       marquee sign type of vibe? the lights couple blink across it"): with B.bulbs on, the lit dots are warm bulbs, each
       a little brighter or dimmer at its own phase; a band of light chases across the letters every few seconds, and now
       and then a bulb blinks. The sweeping highlight goes (figs.css). Still and reduced motion keep the bulbs steady. */
    /* the card's colours are read once and again only when a palette, tone or the card's own state changes; the unlit
       dots of a resting board are kept as a shape, since only the lit ones move */
    let ink = null, rest = null; const cs = () => ink || (ink = { fg: css(t, '--fg'), faint: css(t, '--faint') });
    { const mo = new MutationObserver(() => { ink = null; });
      mo.observe(document.documentElement, { attributes: true, attributeFilter: ['class', 'data-tone', 'data-pal', 'data-v', 'data-look'] });
      mo.observe(t, { attributes: true, attributeFilter: ['class', 'style', 'data-lk'] }); }
    eye.observe(cv);
    const LV = 6, seed = new Float32Array(20000).map(() => Math.random());
    const draw = (g, now) => {
      const r = dpr(), W = B.cols * P, Hh = B.rows * P;
      if (cv.width !== Math.round(W * r) || cv.height !== Math.round(Hh * r)) { cv.width = Math.round(W * r); cv.height = Math.round(Hh * r); cv.style.width = W + 'px'; cv.style.height = Hh + 'px'; }
      const x = cv.getContext('2d'); x.setTransform(r, 0, 0, r, 0, 0); x.clearRect(0, 0, W, Hh);
      const rad = P * 0.36, { fg, faint } = cs(), dot = (cx, cy) => { x.moveTo(cx + rad, cy); x.arc(cx, cy, rad, 0, Math.PI * 2); };
      // faint and dim as before
      const shape = (v) => { const q = new Path2D(); for (let j = 0; j < B.rows; j++) for (let i = 0; i < B.cols; i++) if (g[j * B.cols + i] === v) { const cx = (i + 0.5) * P, cy = (j + 0.5) * P; q.moveTo(cx + rad, cy); q.arc(cx, cy, rad, 0, Math.PI * 2); } return q; };
      if (g !== B.cur || !rest || rest.g !== g) rest = { g: g === B.cur ? g : null, s: [shape(0), shape(1)] };
      [[0, faint, 1], [1, fg, 0.34]].forEach(([v, col, a]) => { x.globalAlpha = a; x.fillStyle = col; x.fill(rest.s[v]); });
      if (!B.bulbs || now == null) {
        x.beginPath(); for (let n = 0; n < g.length; n++) if (g[n] === 2) dot(((n % B.cols) + 0.5) * P, (Math.floor(n / B.cols) + 0.5) * P);
        x.globalAlpha = 1; x.fillStyle = fg; x.fill(); return;
      }
      // the bulbs, binned into a few brightnesses so each bin is one fill
      const s = now / 1000, span = B.cols + 40, head = ((s * 26) % (span * 1.6)) - 20, paths = Array.from({ length: LV }, () => new Path2D());
      for (let n = 0; n < g.length; n++) {
        if (g[n] !== 2) continue;
        const i = n % B.cols, j = Math.floor(n / B.cols), sd = seed[n % seed.length];
        let b = 0.8 + 0.12 * Math.sin(s * (1.2 + sd * 1.6) + sd * 40);           // each bulb breathing at its own pace
        const d = i - head; if (d > -9 && d < 3) b += 0.4 * Math.cos((d + 3) / 12 * Math.PI) ** 2; // the chase
        if (sd > 0.985 && ((s * 3 + sd * 100) % 7) < 0.35) b = 0.18;              // a bulb blinking off now and then
        const lv = Math.max(0, Math.min(LV - 1, Math.round(b * (LV - 1))));
        const cx = (i + 0.5) * P, cy = (j + 0.5) * P; paths[lv].moveTo(cx + rad, cy); paths[lv].arc(cx, cy, rad, 0, Math.PI * 2);
      }
      x.fillStyle = window.ACC_LAMP.c;
      paths.forEach((p2, lv) => { const a = 0.35 + 0.65 * (lv / (LV - 1)); x.globalAlpha = a; x.shadowColor = 'rgba(' + window.ACC_LAMP.g + ', ' + (a * 0.85).toFixed(2) + ')'; x.shadowBlur = lv >= LV - 2 ? P * 1.6 : 0; x.fill(p2); });
      x.shadowBlur = 0; x.globalAlpha = 1;
    };
    // while bulbs are on and the board isn't re-forming, it keeps glowing (about 30 frames a second)
    let last = 0, held = null; const glow = (now) => {
      requestAnimationFrame(glow);
      if (!B.bulbs || !B.cur || B.forming || now - last < 33 || document.hidden || off(cv)) return;
      const still = isStill();
      if (still && held === B.cur && now - last < 1000) return; // nothing moves, so nothing new to draw
      last = now; held = still ? B.cur : null; draw(B.cur, still ? 0 : now);
    };
    requestAnimationFrame(glow);
    B.size = () => { B.cols = Math.floor(bd.clientWidth / P); B.rows = Math.floor(bd.clientHeight / P); if (!B.cols || !B.rows) { B.cols = 0; return; } if (B.text) { B.cur = grid(B.text, B.lvl); draw(B.cur, B.bulbs ? performance.now() : undefined); } };
    B.show = (text, lvl = 2) => { B.text = text; B.lvl = lvl; if (!B.cols) return; cancelAnimationFrame(B.raf); B.cur = grid(text, lvl); draw(B.cur); };
    // re-form into the next: the cells change over in a sweep from the left, as the lead figures do
    B.to = (text, lvl = 2, D = 950) => {
      B.text = text; B.lvl = lvl; if (!B.cols) return;
      const from = B.cur || new Uint8Array(B.cols * B.rows), to = grid(text, lvl), N = from.length, at = new Float32Array(N), now = from.slice();
      for (let n = 0; n < N; n++) at[n] = ((n % B.cols) / B.cols) * D * 0.62 + Math.random() * D * 0.3;
      cancelAnimationFrame(B.raf); const t0 = performance.now(); B.forming = true;
      const tick = () => { const el = performance.now() - t0; for (let n = 0; n < N; n++) now[n] = el >= at[n] ? to[n] : from[n]; draw(now, performance.now()); if (el < D) B.raf = requestAnimationFrame(tick); else { B.cur = to; B.forming = false; draw(to, performance.now()); } };
      B.raf = requestAnimationFrame(tick);
    };
    ready(B.size); addEventListener('resize', () => ready(B.size));
    return B;
  }
  const BD = '<div class="dt-bd" aria-hidden="true"><canvas class="dt-cv"></canvas><i class="dt-scan"></i></div>';
  const FADE = { kf: { opacity: [0, 1] }, out: { opacity: [1, 0] }, opt: { duration: 500, delay: 250, fill: 'backwards' } };

  /* ── the faces ───────────────────────────────────────────── */
  // three boards side by side under their labels (Roles, and Think, build, make)
  const columns = (DATA) => ({
    html: (H) => { const E = (k) => H.T.figures.find((e) => e.key === k);
      return `<div class="dt-fig fg-roles">${DATA.map((c) => `<div class="fg-col"><span class="fg-role">${H.esc(c.role)}</span>${BD}
        <div class="dt-cap fg-cap">${c.items.map((f, i) => H.en(E(f.k), 'stk-i fv' + (i ? '' : ' on'), `<b>${H.esc(f.b)}</b> <em>${H.esc(f.em)}</em>`)).join('')}</div></div>`).join('')}</div>`; },
    live(k) {
      const cols = [...k.t.querySelectorAll('.face .fg-col')].map((el, c) => ({ B: board(k.t, el.querySelector('.dt-bd'), 3), caps: [...el.querySelectorAll('.fv')], items: DATA[c].items, i: 0 }));
      cols.forEach((c) => c.B.show(c.items[0].w));
      // the three take turns, so one moves at a time
      k.every(1700, (n) => { const c = cols[(n - 1) % 3]; c.i = (c.i + 1) % c.items.length; k.step(c.caps, c.i, FADE); c.B.to(c.items[c.i].w); });
    },
  });
  const FACES = {
    roles: columns(ROLES),
    verbs: columns(VERBS),
    mediums: {
      html: (H) => { const E = (k) => H.T.figures.find((e) => e.key === k);
        // the knobs stand in for the count (01/06): the lit one is the medium
        return `<div class="dt-fig fg-med">${BD}<div class="dt-cap fg-mrow">
          <span class="fg-mcap">${MEDIUMS.map((f, i) => H.en(E(f.k), 'stk-i fv' + (i ? '' : ' on'), `<span class="l1"><b>${H.esc(f.b)}</b> <em>${H.esc(f.em)}</em></span><span class="l2"><i>${H.esc(f.m)}</i> · ${H.esc(f.src)}</span>`)).join('')}</span>
          <span class="fg-knobs" aria-hidden="true">${MEDIUMS.map((f, i) => `<i class="bu${i ? '' : ' k'}" style="--b:var(--b${i + 1});--bt:var(--t${i + 1})">${H.esc(f.m[0])}</i>`).join('')}</span></div></div>`; },
      live(k) {
        const B = board(k.t, k.q('.dt-bd'), 5), caps = k.qa('.fv'), knobs = k.qa('.fg-knobs .bu'); let i = 0;
        B.show(MEDIUMS[0].w);
        k.every(4600, () => {
          i = (i + 1) % MEDIUMS.length; k.step(caps, i, FADE);
          knobs.forEach((b, j) => b.classList.toggle('k', j === i)); B.to(MEDIUMS[i].w);
        });
      },
    },
    names: {
      html: (H) => { const E = (k) => H.T.figures.find((e) => e.key === k) || H.T.lines.find((e) => e.key === k) || H.T.credits.find((e) => e.key === k);
        return `<div class="dt-fig fg-pairs fg-names">${BD}<div class="dt-cap fg-prow">
          <span class="fg-pcap">${NAMES.map((f, i) => H.en(E(f.k), 'stk-i fv lit' + (i ? '' : ' on'), `<span class="l1"><b>${H.esc(f.l1)}</b></span><span class="l2">${f.n ? E(f.k).count + ' projects' : H.esc(f.l2)}</span>`)).join('')}</span>
          <span class="dt-ix" aria-hidden="true"><b>01</b>/${pad(NAMES.length)}</span></div></div>`; },
      live(k) {
        const B = board(k.t, k.q('.dt-bd'), 3), caps = k.qa('.fv'), ix = k.q('.dt-ix b'); let i = 0; B.bulbs = true; k.t.classList.add('fg-bulbs'); // finer dots, so long names keep their strokes
        const face = () => { FACE = SCRIPT; }; // every frame, whats too (3 Dec 2026: "all words on all of these")
        face(NAMES[0]); B.show(NAMES[0].w);
        k.every(2200, () => { i = (i + 1) % NAMES.length; k.step(caps, i, { kf: { opacity: [0, 1] }, out: { opacity: [1, 0] }, opt: { duration: 300, delay: 120, fill: 'backwards' } }); ix.textContent = pad(i + 1); face(NAMES[i]); B.to(NAMES[i].w, 2, 520); });
      },
    },
    pairs: {
      html: (H) => { const E = (k) => H.T.figures.find((e) => e.key === k);
        return `<div class="dt-fig fg-pairs">${BD}<div class="dt-cap fg-prow">
          <span class="fg-pcap">${PAIRS.map((f, i) => H.en(E(f.k), 'stk-i fv' + (i ? '' : ' on'), `<span class="l1"><s>${H.esc(f.bf)}</s> <i class="ar">→</i> <b>${H.esc(f.af)}</b></span><span class="l2">${H.esc(f.src)}</span>`)).join('')}</span>
          <span class="dt-ix" aria-hidden="true"><b>01</b>/${pad(PAIRS.length)}</span></div></div>`; },
      live(k) {
        const B = board(k.t, k.q('.dt-bd'), 5), caps = k.qa('.fv'), ix = k.q('.dt-ix b'); let i = 0, tm = 0;
        // the problem's number sits dim, then the board re-forms into the answer's and the caption's answer lights
        const turn = () => { clearTimeout(tm); tm = setTimeout(() => { B.to(PAIRS[i].z, 2, 1100); caps[i].classList.add('lit'); }, 1500); };
        B.show(PAIRS[0].a, 1); turn();
        k.every(5600, () => {
          caps[i].classList.remove('lit'); i = (i + 1) % PAIRS.length; k.step(caps, i, FADE); ix.textContent = pad(i + 1);
          B.to(PAIRS[i].a, 1, 700); turn();
        });
      },
    },
  };
  if (MODE !== 'leads') {
    const f = FACES[MODE]; LOOKS.defs.dots.faces.figures = Object.assign({}, LOOKS.defs.dots.faces.figures, { html: f.html, live: f.live });
    document.documentElement.dataset.fig = MODE;
  }

  /* ── on the deck: Figures · Leads, Roles, Mediums, Pairs (reloads) ── */
  const add = () => {
    const row = document.querySelector('.mo .mo-row'), pal = row && row.querySelector('[data-a=pal]');
    if (!pal) return false; if (row.querySelector('.fg-b')) return true;
    const i = MODES.findIndex(([m]) => m === MODE), b = document.createElement('button');
    b.className = 'td-tone fg-b' + (MODE !== 'leads' ? ' on' : ''); b.textContent = 'Figures · ' + MODES[i][1];
    b.title = 'The Figures card: the lead figures, by role, think/build/make, by medium, or problem then answer (click for the next)';
    b.addEventListener('click', () => { const u = new URL(location.href), nx = MODES[(i + 1) % MODES.length][0]; if (nx === 'names') u.searchParams.delete('fig'); else u.searchParams.set('fig', nx); location.href = u.toString(); });
    row.insertBefore(b, pal); row.insertBefore(Object.assign(document.createElement('i'), { className: 'sep' }), pal);
    return true;
  };
  const go = () => { let n = 0; const t = setInterval(() => { if (add() || ++n > 60) clearInterval(t); }, 100); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();
