/* A case study as a bento (22 Dec 2026). His ask: "look at doing a case study in a bento design to work with the left side
   a little more?" Lab only, on a copy of the homepage: /lab/density/crossref2-bstudy.html#study/sally-os (mk.py makes it).

   How it fits: study-panel.js draws every study's room on the right (StudyPanel.render). This wraps that one call; a study
   with a board here gets the board, every other study keeps its page. Nothing in the homepage's own files changes.

   The board sits on the left side's own rows, corners, gutters and paper. At rest it is the whole study on one screen; each
   card opens into a board of its own (grown out of the card that was clicked), and closes back into it. The two halves talk:
   resting on a card wires it to its entries on the left, an entry on the left halos its card, and while the study is open
   the left's red becomes the study's.

   Escape or the x goes back to the board, the arrow keys, the arrows and a swipe step through the boards. ?sb=0 turns it off. */
(function () {
  const SP = window.StudyPanel; if (!SP) return;
  const orig = SP.render;
  const q = new URLSearchParams(location.search), H = document.documentElement;
  if (q.get('sb') === '0') return;
  const C = '/case-studies/sally-os/cards/', P = '/case-studies/sally-os/portal/sally-os-portal-', HUB = '/lab/sally-demos/assets/hub/', INT = '/lab/sally-demos/assets/intel/', DM = '/lab/sally-demos/';
  const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const EZ = 'cubic-bezier(.62,0,.12,1)', OUT = 'cubic-bezier(.2,.75,.2,1)';
  const plus = '<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M6 1.2v9.6M1.2 6h9.6"/></svg>';
  const cross = '<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M2.4 2.4l7.2 7.2M9.6 2.4L2.4 9.6"/></svg>';
  const arr = (r) => `<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.6" style="rotate:${r}deg"><path d="M1.4 6h9M6.6 2.2L10.4 6 6.6 9.8"/></svg>`;
  const tick = '<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2"><path d="M2.4 6.4l2.4 2.4 4.8-5.4"/></svg>';
  const el = (c, h) => { const e = document.createElement('div'); e.className = c; if (h) e.innerHTML = h; return e; };

  /* ── dot glyphs, 9 x 9, after the portal's own dot icons ── */
  const G9 = {
    one: ['.........', '.X.......', 'XX.......', '.X.......', '.X...X.X.', '.X....X..', '.X...X.X.', 'XXX......', '.........'],
    five: ['.........', 'XXXX.....', 'X........', 'XXX......', '...X.X.X.', '...X..X..', 'X..X.X.X.', '.XX......', '.........'],
    heart: ['.XX...XX.', 'X..X.X..X', 'X...X...X', 'X.......X', '.X.....X.', '..X...X..', '...X.X...', '....X....', '.........'],
    portal: ['XXXX.XXXX', 'X..X.X..X', 'X..X.X..X', 'XXXX.XXXX', '.........', 'XXXX.XXXX', 'X..X.X..X', 'X..X.X..X', 'XXXX.XXXX'],
    figma: ['XX.......', 'X.XX.....', '.X..XX...', '.X....XX.', '..X....XX', '..X..XX..', '...X.X...', '...X.X...', '....X....'],
    indesign: ['XXXXXXXXX', 'X...X...X', 'X.X.X.X.X', 'X...X...X', 'X.X.X.X.X', 'X...X...X', 'X.X.X.X.X', 'X...X...X', 'XXXXXXXXX'],
    mac: ['.........', '.XXXXXXX.', '.X.....X.', '.X.....X.', '.X.....X.', '.XXXXXXX.', '.........', 'XXXXXXXXX', '.........'],
    claude: ['....X....', '.X..X..X.', '..X.X.X..', '...XXX...', 'XXXXXXXXX', '...XXX...', '..X.X.X..', '.X..X..X.', '....X....'],
    radio: ['.........', '....X....', '....X..X.', 'X...X..X.', 'X.X.X..X.', 'X.X.X.XX.', 'X.X.X.XXX', 'XXXXXXXXX', '.........'],
    deck: ['XXXXXXXXX', 'X.......X', 'X.......X', 'X.......X', 'XXXXXXXXX', '....X....', '...X.X...', '..X...X..', '.........'],
    page: ['.XXXXX...', '.X...XX..', '.X...XXX.', '.X.....X.', '.X.XXX.X.', '.X.....X.', '.X.XXX.X.', '.X.....X.', '.XXXXXXX.'],
    voice: ['...XXX...', '...X.X...', '...X.X...', '.X.X.X.X.', '.X.XXX.X.', '.X.....X.', '..XXXXX..', '....X....', '...XXX...'],
    two: ['XXXX.XXXX', 'X..X.X..X', 'X..X.X..X', 'X..X.X..X', 'X..X.X..X', 'X..X.X..X', 'X..X.X..X', 'X..X.X..X', 'XXXX.XXXX'],
    check: ['.........', '........X', '.......X.', '......X..', 'X....X...', '.X..X....', '..XX.....', '.........', '.........'],
    intel: ['X........', 'X......X.', 'X.....X.X', 'X....X...', 'X.X.X....', 'XX.X.....', 'X........', 'X........', 'XXXXXXXXX'],
    studio: ['XXXXXXXXX', 'X...X...X', 'X...X...X', 'X...X...X', 'X...XXXXX', 'X...X...X', 'X...X...X', 'X...X...X', 'XXXXXXXXX'],
    hub: ['XXXXXXXXX', 'X.......X', 'X.XX....X', 'X.XX..X.X', 'X....X.XX', 'X.X.X...X', 'XX.X....X', 'X.......X', 'XXXXXXXXX'],
    chat: ['XXXXXXXXX', 'X.......X', 'X.XXXXX.X', 'X.......X', 'X.XXX...X', 'X.......X', 'XXXXXXXXX', '.XX......', '.X.......'],
    reel: ['XXXXXXXXX', 'X.X...X.X', 'XXX...XXX', 'X.X...X.X', 'XXXXXXXXX', 'X.X...X.X', 'XXX...XXX', 'X.X...X.X', 'XXXXXXXXX'],
    team: ['..X...X..', '.X.X.X.X.', '..X...X..', '.........', '.XXX.XXX.', 'X...X...X', 'X...X...X', 'X...X...X', '.........'],
    clock: ['..XXXXX..', '.X.....X.', 'X...X...X', 'X...X...X', 'X...XXX.X', 'X.......X', 'X.......X', '.X.....X.', '..XXXXX..'],
  };
  const glyph = (size, dot, cls) => {
    const g = el('sb-gl ' + (cls || '')); g.style.width = g.style.height = size + 'px'; const p = size / 9, d = p * (dot || 0.68); g.style.setProperty('--p', p + 'px');
    for (let y = 0; y < 9; y++) for (let x = 0; x < 9; x++) { const i = document.createElement('i'); i.style.cssText = `left:${(x + .5) * p - d / 2}px;top:${(y + .5) * p - d / 2}px;width:${d}px;height:${d}px;transition-delay:${(x + y) * 14}ms`; g.appendChild(i); }
    g.set = (n) => { const m = G9[n].join(''); [...g.children].forEach((e, i) => e.classList.toggle('on', m[i] === 'X')); return g; };
    return g;
  };

  const STEPS = [['Team', 'The team', 'sends the brief'], ['Agent', 'The agent', 'asks what’s missing'], ['Team', 'The team', 'fills the gaps'], ['Agent', 'The agent', 'writes the copy'], ['Agent', 'The agent', 'picks products and photos'], ['Agent', 'The agent', 'lays out every asset'], ['Model', 'A second model', 'checks figures, copy and pictures'], ['Team', 'The team', 'approves it'], ['Agent', 'The agent', 'builds it in Figma'], ['Team', 'The team', 'finishes and ships']];
  const PIECES = ['s-home', 's-email', 's-poster', 's-story-c'];
  const PAGES = ['123037b030de', '64d01e11e524', '86e8942e069b', 'd9ba2c0a9b44', 'cf283e388c99', '68a98137025f'];
  const APPS = [['Mood Radio', 'radio', '#DC1E35', '#FFEFDF'], ['PDP Copy Studio', 'page', '#EFC9A0', '#2A0509'], ['Voiceover Studio', 'voice', '#140203', '#FFEFDF'], ['Copy Compare', 'two', '#FBDDE3', '#DC1E35'], ['Deck Studio', 'deck', '#B99C8A', '#2A0509'], ['Meeting Recorder', 'clock', '#5F0A14', '#FFEFDF'], ['Team to-do', 'check', '#FFEFDF', '#2A0509'], ['Sizzle Reel', 'reel', '#5F0A14', '#FFEFDF']];
  const FIND = [['Show me natural curls on a plain background', ['golden-curls-portrait', 'brunette-curls-cream', 'short-curls-denim']], ['Do we have anyone with long blonde waves?', ['blonde-waves-portrait', 'blonde-outdoor-portrait', 'blonde-waver-styling']], ['Something bright and fun for a summer email', ['vivid-purple-curls', 'teal-hair-vanity', 'blue-vivid-curls']], ['A red lip that could work for the holidays', ['curly-updo-red-lip', 'golden-curls-landscape', 'brunette-waves-red-top']], ['The Wella color boxes on white', ['wella-demi-5rr', 'wella-gloss-crimson', 'wella-demi-1n']]];

  /* a card's moving part: returns { on(), off() }; the board starts and stops them */
  const loop = (ms, fn, first) => { let t = 0, i = 0; const step = () => { if (!document.hidden) fn(i++); }; return { on() { if (t || still()) { if (still() && !i) fn(i++); return; } setTimeout(() => { if (t) step(); }, first || 0); t = setInterval(step, ms); }, off() { clearInterval(t); t = 0; } }; };

  /* a part that tells a story once through: play(wait) runs from the top, and stops wherever it is when it is put away */
  const script = (play) => { let k = 0, on = false; return { on() { if (on || still()) return; on = true; const me = ++k; play((ms) => new Promise((ok, no) => { setTimeout(() => (me === k ? ok() : no()), ms); })).catch((e) => { if (e) console.error(e); }); }, off() { on = false; k++; } }; };

  const track = () => `<div class="sb-trk"><s></s>${STEPS.map(([w], i) => `<b class="${w === 'Team' ? '' : 'ag'}" style="--i:${i}"></b>`).join('')}</div>`;
  const pieces = (n) => `<div class="sb-pcs" data-s="0">${PIECES.slice(0, n).map((f, j) => `<div class="sb-pc${j === 0 ? ' w' : ''}" style="--j:${j}"><em style="--l:0"></em><em style="--l:1"></em><em style="--l:2"></em><img src="${C}${f}.webp" alt=""><u></u><b>${tick}</b></div>`).join('')}</div>`;
  const runBrief = (box, ms) => {
    const T = box.querySelector('.sb-st-t'), bs = [...box.querySelectorAll('.sb-trk b')], s = box.querySelector('.sb-trk s'), pc = box.querySelector('.sb-pcs');
    return loop(ms > 0 ? ms : 2100, (i) => {
      const k = i % STEPS.length, [, w, t] = STEPS[k];
      s.style.setProperty('--f', k / 9); if (k === 0) s.style.transition = 'none'; else s.style.transition = '';
      bs.forEach((b, j) => { b.classList.toggle('on', j <= k); b.classList.toggle('me', j === k); }); if (pc) pc.dataset.s = k;
      const o = T.firstElementChild, n = document.createElement('span'); n.className = 'sb-st-w'; n.innerHTML = `${w} <em>${t}</em>`;
      if (o && !still()) { o.style.position = 'absolute'; o.style.bottom = '0'; o.style.width = '100%'; o.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(-10px)' }], { duration: 220, fill: 'forwards' }).finished.then(() => o.remove(), () => o.remove()); } else if (o) o.remove();
      T.appendChild(n); if (o && !still()) n.animate([{ opacity: 0, transform: 'translateY(12px)' }, { opacity: 1, transform: 'none' }], { duration: 420, delay: 140, easing: OUT, fill: 'backwards' });
    });
  };
  const reels = (n, ar) => `<div class="sb-hb-r" style="--ar:${ar}">${Array.from({ length: n }, (_, j) => `<i style="--j:${j}">${FIND.map(([, f], k) => `<span style="transform:translateY(${k * 104}%)" data-k="${k}"><img src="${HUB}${f[j]}-sq.jpg" alt=""></span>`).join('')}</i>`).join('')}</div>`;
  /* the photos leave room for the words, however narrow the card */
  const reelFit = (e, w, h) => { const b = e.querySelector('.sb-hb-r'), n = b.children.length, u = parseFloat(getComputedStyle(e).getPropertyValue('--u')) || 1; const a = Math.min(n > 2 ? .72 : .55, (w - 8 - 16 - 126 * u - 10 - 6 * (n - 1)) / n / (h - 16)); b.style.setProperty('--ar', a.toFixed(3)); e.querySelector('.sb-hb-q').style.width = w - 34 - n * a * (h - 16) - 6 * (n - 1) + 'px'; };
  const runFind = (box, ms) => {
    const w = box.querySelector('.sb-hb-q'); let ty = 0;
    return loop(ms > 0 ? ms : 3400, (i) => { const k = i % FIND.length, t = FIND[k][0]; clearInterval(ty);
      if (i === 0) { w.textContent = t; }
      else { let n = 0; w.textContent = ''; ty = setInterval(() => { w.textContent = t.slice(0, ++n); if (n >= t.length) clearInterval(ty); }, 46); }
      setTimeout(() => box.querySelectorAll('.sb-hb-r span').forEach((s) => { s.style.transform = `translateY(${(+s.dataset.k - k) * 104}%)`; }), i ? 380 : 0); });
  };

  /* ══ Sally Marketing OS ══ */
  const SCREENS = [['os', '', 'Home'], ['intel', 'intel-market', 'Intelligence'], ['plan', '/lab/sos-reel/img/brief-3.webp', 'Briefs'], ['studio', 'campaign-holiday', 'Campaign Studio'], ['hub', 'assets-wall', 'Asset Hub'], ['chat', 'chat-thread', 'Chat'], ['apps', 'apps-grid', 'Apps'], ['team', 'campaign-homepage', 'New campaigns'], ['agent', 'campaign-spectrum', 'The agent']];
  /* the strategy line has no app of its own: it is the agent's job, so it lights and opens the agent */
  const HOST = { plan: 'agent', why: 'os' };
  const NAMES = { os: 'Sally Marketing OS', intel: 'Intelligence', studio: 'Campaign Studio', agent: 'The agent', chat: 'Chat', apps: 'Apps', hub: 'Asset Hub', team: 'The team' };
  /* three sizes, two weights: labels 12.5 demi; copy 15 medium; statements 25 medium (both grow with the window, --u). lead = a statement, note = the same in a narrow card, at copy size */
  const lead = (name, t, g) => `<h4>${name}</h4><div class="sb-ld" data-max="25">${t} <em>${g}</em></div>`;
  const note = (name, t, g) => `<h4>${name}</h4><div class="sb-ld sb-run" data-max="15" data-foot="14">${t} <em>${g}</em></div>`;
  /* a fact set like the copy block: the claim in ink runs straight on into its grey */
  const run = (t, g) => `<div class="sb-ld sb-run" style="top:15px" data-max="15" data-foot="14">${t} <em>${g}</em></div>`;
  const fact = (h, p) => `<div class="sb-fc"><b>${h}</b>${p}</div>`;
  const demo = (file, poster) => `<div class="sb-dm" data-src="${DM}${file}"><img src="${P}${poster}@1320.webp" alt=""></div>`;

  const REST = {
    os: { c: [0, 12, 0, 2], cls: 'sb-os', html: () => `<div class="sb-plate"><img src="/lab/study-bento/p-oak-wide.webp" alt=""></div><div class="sb-word"><span>Sally</span></div>
        <div class="sb-plate"><img class="sb-lid" src="/lab/study-bento/p-oak-wide.webp" alt=""><div class="sb-scr">${SCREENS.map(([, f], i) => `<img src="${f[0] === '/' ? f : (f ? P + f : '/lab/study-bento/s-home') + '@1320.webp'}" alt="" style="transform:translateY(${i ? 101 : 0}%)">`).join('')}</div><div class="sb-notch"></div></div>
        <div class="sb-id">Sally Marketing OS<span>AI strategy, product and engineering</span></div><div class="sb-cap">Home</div>
        <span class="sb-on sp-line">Digital</span><span class="sb-on sp-line">Apps</span><span class="sb-on sp-line">Systems</span><span class="sp-meta"><span class="sp-kk"><span class="sb-on y">2025</span></span></span>`,
      size(e, w, h) {
        /* a phone held short: the word sits higher and the laptop is smaller, so the word still reads */ const low = h < 270, lap = Math.min(h * .955, w * (low ? .5 : .64)), pw = Math.max(lap / .4363, w, h * 1.76), ph = pw * 2933 / 4700, x = w / 2 - pw * .5088, y = h - h * .068 - ph * .8568;
        e.querySelectorAll('.sb-plate').forEach((p) => { p.style.cssText = `left:${x}px;top:${y}px;width:${pw}px;height:${ph}px`; });
        const wd = e.querySelector('.sb-word'), sp = wd.firstElementChild; wd.style.fontSize = '100px'; const f = 100 * (w - 30) / sp.offsetWidth; wd.style.fontSize = f + 'px'; wd.style.left = 15 - f * .03 + 'px'; wd.style.top = Math.max(low ? 14 : 74, h * .163) + 'px';
      },
      run(e, B) { const im = [...e.querySelectorAll('.sb-scr img')], cap = e.querySelector('.sb-cap'); let at = 0;
        B.show = (id) => { const n = SCREENS.findIndex((x) => x[0] === id); if (n < 0 || n === at) return; const a = im[at], b = im[n]; at = n;
          im.forEach((x) => { if (x !== a && x !== b) { x.getAnimations().forEach((q) => q.cancel()); x.style.transform = 'translateY(101%)'; x.style.zIndex = 0; } });
          a.style.zIndex = 1; b.style.zIndex = 2; a.style.transform = 'none'; b.style.transform = 'none'; b.animate([{ transform: 'translateY(101%)' }, { transform: 'none' }], { duration: still() ? 0 : 760, easing: EZ }); a.animate([{ transform: 'none' }, { transform: 'translateY(-26%)' }], { duration: still() ? 0 : 760, easing: EZ });
          setTimeout(() => { cap.textContent = SCREENS[at][2]; }, still() ? 0 : 330); };
        return { on() {}, off() {} }; } },
    intel: { c: [0, 3, 2, 1], html: () => `<h4>Intelligence</h4><div class="sb-hw">${PAGES.map((f, i) => `<i class="${i ? '' : 'on'}"><img src="${INT}${f}.webp" alt=""></i>`).join('')}<u></u></div><div class="sb-ft">Homepage watch<em>Once a week</em></div><div class="sb-dts">${PAGES.map((_, i) => `<b class="${i ? '' : 'on'}"></b>`).join('')}</div>`,
      run(e) { const p = [...e.querySelectorAll('.sb-hw i')], d = [...e.querySelectorAll('.sb-dts b')], u = e.querySelector('.sb-hw u');
        return loop(3100, (i) => { const k = i % p.length, m = p[k].firstElementChild, bx = p[k].getBoundingClientRect().height || 118, far = Math.min(bx * 3.4, Math.max(0, m.offsetHeight - bx)); p.forEach((x, j) => x.classList.toggle('on', j === k)); d.forEach((x, j) => x.classList.toggle('on', j <= k));
          m.animate([{ transform: 'none' }, { transform: `translateY(${-far}px)` }], { duration: 3100, easing: 'cubic-bezier(.45,0,.4,1)', fill: 'forwards' });
          if (i) p[k].animate([{ clipPath: 'inset(0 0 0 100%)' }, { clipPath: 'inset(0)' }], { duration: 380, easing: EZ });
          u.animate([{ top: '22%' }, { top: '78%' }, { top: '22%' }], { duration: 3100, easing: 'ease-in-out' }); }); } },
    studio: { c: [3, 6, 2, 1], cls: 'sb-k', html: () => `<h4>Campaign Studio</h4><div class="sb-st-t"><span class="sb-st-w">The team <em>sends the brief</em></span></div>${pieces(3)}${track()}`, run: runBrief },
    agent: { c: [9, 3, 2, 1], cls: 'sb-r', html: () => '<h4>The agent</h4><div class="sb-ag-g"></div><div class="sb-ft"><span class="sb-ag-t">In the portal</span></div>',
      size(e, w, h) { const b = e.querySelector('.sb-ag-g'), s = Math.min(w - 60, h - 108); b.innerHTML = ''; b.style.cssText = `position:absolute;left:${(w - s) / 2}px;top:${48 + (h - 48 - 44 - s) / 2}px`; e._g = glyph(s, .7); e._g.set(e._n || 'portal'); b.appendChild(e._g); },
      run(e, ms) { const S = [['portal', 'In the portal'], ['figma', 'In Figma'], ['indesign', 'In InDesign'], ['mac', 'On the Mac'], ['claude', 'In Claude']], t = e.querySelector('.sb-ag-t'); return loop(ms > 0 ? ms : 2600, (i) => { const [n, s] = S[i % 5]; e._n = n; e._g.set(n); t.textContent = s; }, 500); } },
    chat: { c: [0, 3, 3, 1], html: () => '<h4>Chat</h4><div class="sb-bb"><span class="on">What’s rising this week?</span><span class="me">Add a blonde section</span><span>What should we lead with?</span></div>',
      run(e) { const s = [...e.querySelectorAll('.sb-bb span')]; return loop(2900, (i) => { const k = i % s.length; s.forEach((x, j) => { x.classList.toggle('on', j === k); x.classList.toggle('off', i > 0 && j === (k + s.length - 1) % s.length); }); }); } },
    apps: { c: [3, 3, 3, 1], html: () => `${APPS.map(([n, , b, f], i) => `<div class="sb-ap" style="--ab:${b};--af:${f};${i ? 'clip-path:inset(100% 0 0 0)' : ''}"><b>${n}</b></div>`).join('')}<h4>Apps</h4>`,
      size(e) { e.querySelectorAll('.sb-ap').forEach((a, i) => { if (!a.querySelector('.sb-gl')) a.appendChild(glyph(25, .74, 'q').set(APPS[i][1])); }); },
      run(e, ms) { const a = [...e.querySelectorAll('.sb-ap')], h = e.querySelector('h4'), c = e.closest('.sb-fa, .sb-c'); return loop(ms > 0 ? ms : 2500, (i) => { const k = i % a.length; if (i) { a.forEach((x, j) => { x.style.zIndex = j === k ? 2 : j === (k + a.length - 1) % a.length ? 1 : 0; }); a[k].style.clipPath = 'none'; a[k].style.visibility = ''; a[k].animate([{ clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0 0 0 0)' }], { duration: 620, easing: EZ }); setTimeout(() => a.forEach((x, j) => { if (j !== k) x.style.visibility = 'hidden'; }), 660); }
        setTimeout(() => { h.style.color = APPS[k][3]; c.style.setProperty('--fg', APPS[k][3]); c.style.setProperty('--bg', APPS[k][2]); }, i ? 430 : 0); }, ms > 0 ? 200 : 900); } },
    hub: { c: [6, 6, 3, 1], html: () => `<h4>Asset Hub</h4><div class="sb-hb-q">${FIND[0][0]}</div>${reels(3, .72)}`, size: reelFit, run: runFind },
  };

  /* the study's own words, one line at a time. The opening line is new (22 Dec 2026, his "is there a way we can talk it up
     more?"); the rest is the copy block the page has today */
  const STORY = [
    /* told as strategy, workflow, execution, result (23 Dec 2026, his "rebuilding a marketing and creative org around AI"; the numbers in the last line are his, 24 Dec) */
    ['os', 'Sally Marketing OS', 'Sally Beauty is rebuilding its marketing and creative org around AI, and this platform makes it possible.', 'I lead the strategy, the build and a team of people and agents.', ''],
    ['why', 'The problem', 'Every channel needed its own version of everything,', 'and a single asset took 20 to 40 hours.', 'wall'],
    ['plan', 'Strategy', 'Planning starts with what past campaigns actually did.', 'The agent drafts the quarter, and the team decides what earns a brief.', 'plan'],
    ['intel', 'Intelligence', 'Our Intelligence tool covers competitor pricing, search demand and creator trends every week.', 'Ideas reach the team while a trend is still climbing.', 'platform'],
    ['chat', 'Workflow', 'The strategy gets worked out in chat, and the same thread produces the campaign.', 'The agent writes the brief and builds the pieces.', 'chat'],
    ['hub', 'Asset Hub', 'The Asset Hub is our own image library, built from scratch around the Sally workflow.', 'It searches by description and generates what hasn’t been shot.', 'asset-hub'],
    ['apps', 'Apps', 'Any task that slows the team down becomes an app.', 'The strategy deck went from half a day to three minutes.', 'utilities-marketplace'],
    ['studio', 'Execution', 'One brief in Campaign Studio produces the full campaign, from email to store signage.', 'December’s came together in about 15 minutes.', 'brand-brain'],
    /* how the jobs changed (25 Dec 2026, from his notes: marketing in the field and on local work, creatives on concepts, AI on the day-to-day and the basic research) */
    ['team', 'The team', 'Marketing is out in the field and creative is concepting new campaigns,', 'while the agent carries production and first-round research.', ''],
    ['agent', 'The result', 'The org produces five times the work and saves more than $1.5 million a year.', 'A campaign is ready to review the day it’s briefed.', 'asset-hub-platform'],
  ];
  const chip = (n) => (n ? `<i class="sb-chip"><img src="${n === 'chat' ? P + 'chat-thread@768.webp' : n === 'wall' ? C + 'wall-3.webp' : n === 'plan' ? '/lab/sos-reel/img/gtm-0.webp' : `/lab/density/thumbs/sally/sally-os-${n}-hero@384.webp`}" alt=""></i>` : '');
  const words = (t, c) => t.split(' ').map((w) => `<span class="w${c}">${w}</span>`).join(' ');
  /* the opening line is the pitch: its claim reads as a headline, the rest sits under it smaller */
  const flows = (ST) => ST.flow || /,$/.test(ST[0][2]);   /* an opening claim that ends on a comma runs into its grey like every other line */
  const lineOf = (ST) => (n) => (n || flows(ST) ? `${words(ST[n][2], '')} ${words(ST[n][3], ' g')}` : `${words(ST[n][2], '')}<span class="sb-sub2">${words(ST[n][3], ' g')}</span>`);
  const COLOR = { os: ['#DC1E35', '#FFEFDF'], why: ['#F6F6F4', '#111'], intel: ['#B99C8A', '#2A0509'], plan: ['#FFEFDF', '#2A0509'], studio: ['rgb(25 25 25)', '#F6F1E9'], hub: ['#EFC9A0', '#2A0509'], chat: ['#FBDDE3', '#2A0509'], apps: ['#5F0A14', '#FFEFDF'], team: ['#EBD8C6', '#2A0509'], agent: ['#DC1E35', '#FFEFDF'] };
  const REST1 = Object.assign({}, REST, { intel: Object.assign({}, REST.intel) });

  /* beside the words: the one part they are about, doing its job */
  const GTM = ['Past results<em>What each campaign did</em>', 'What worked<em>The ones to build on</em>', 'The plan<em>Three bets for the quarter</em>', 'The briefs<em>For the team’s picks</em>'];
  /* who does what now: every job starts out on the team's side, crosses to the agent's, and what the team does with the time comes up in its
     place. Plays once and stays (25 Dec 2026) */
  const JOBS = [['Production', 'New concepts'], ['Daily requests', 'Local marketing'], ['Baseline research', 'Time in the field'], ['First drafts', 'Launches, exclusives']];
  const jobs = (two) => `<div class="sb-jb${two ? ' two' : ''}">${JOBS.map(([a, b]) => `<p class="${still() ? 'on' : ''}"><s>${a}</s><b>${b}</b></p>`).join('')}</div>`;
  const runJobs = (e, gap = 850) => { const p = [...e.querySelectorAll('.sb-jb p')], t = e.querySelector('.sb-ag-t'); return script(async (wait) => { p.forEach((x) => x.classList.remove('on')); if (t) t.textContent = 'Before'; await wait(1500); for (const x of p) { x.classList.add('on'); if (t) t.textContent = 'Now'; await wait(gap); } }); };
  const FACE = {
    os: { html: () => '<h4>The agent</h4><div class="sb-ag-g"></div><div class="sb-ft">One agent<em>That knows Sally inside and out</em></div>', size(e, w, h) { REST.agent.size(e, w, h - 12); e._g.set('heart'); e._g.classList.add('sb-beat'); } },
    why: { html: () => `<h4>Every month</h4><div class="sb-wl">${[0, 3, 5, 7].map((n) => `<i><img src="${C}wall-${n}.webp" alt=""></i>`).join('')}</div><div class="sb-ft">Thousands of assets<em>Email, web, ads, stores</em></div>`,
      run(e) { const m = [...e.querySelectorAll('.sb-wl img')]; return loop(9000, () => m.forEach((x, j) => { const far = Math.max(0, x.offsetHeight - x.parentNode.clientHeight), k = j % 2 ? [{ transform: `translateY(${-far}px)` }, { transform: 'none' }] : [{ transform: 'none' }, { transform: `translateY(${-far}px)` }]; x.animate(k, { duration: 9000, easing: 'cubic-bezier(.3,0,.5,1)', fill: 'forwards' }); })); } },
    intel: { html: () => REST.intel.html().replace('<h4>Intelligence', '<h4>Homepage watch').replace('Homepage watch<em>', 'Six competitors<em>'), run: REST.intel.run },
    /* what past campaigns did, the ones that stand out, the plan they make, the team's picks */
    plan: { html: () => `<h4>Go-to-market</h4><div class="sb-gm" data-s="${still() ? 3 : 0}">${[34, 52, 30, 88, 46, 38, 74, 42, 28, 96, 50, 36].map((h, i) => { const k = [9, 3, 6].indexOf(i); return `<i style="--x:${i};--h:${h}%"${k < 0 ? '' : ` class="up" data-k="${k}"`}>${k < 0 ? '' : `<span>${['Fall blonde', 'Bond repair', 'Gel nails'][k]}</span><b>${tick}</b>`}</i>`; }).join('')}</div><div class="sb-ft">${GTM[still() ? 3 : 0]}</div>`,
      run(e) { const g = e.querySelector('.sb-gm'), f = e.querySelector('.sb-ft'), to = (n) => { g.dataset.s = n; f.innerHTML = GTM[n]; }; return script(async (wait) => { for (;;) { to(0); await wait(1500); to(1); await wait(1250); to(2); await wait(1500); to(3); await wait(4200); } }); } },
    studio: { html: () => `<h4>Step by step</h4><div class="sb-st-t"><span class="sb-st-w">The team <em>sends the brief</em></span></div>${pieces(4)}${track()}`, run: (e) => runBrief(e, 1150) },
    hub: { html: () => `<h4>Search</h4><div class="sb-hb-q">${FIND[0][0]}</div>${reels(3, .72)}`, run: (e) => runFind(e, 2600) },
    chat: { html: () => '<h4>One thread</h4><div class="sb-cv"><p>What should we lead with?</p><p class="ag">Fall blonde, up 1,704%</p><p class="me">Write the brief and email</p></div>',
      size(e, w, h) { const c = e.querySelector('.sb-cv'); let z = 15 * (parseFloat(getComputedStyle(e).getPropertyValue('--ty-px')) || 1); c.style.fontSize = z + 'px'; while (z > 10.5 && (c.offsetHeight > h - 62 || c.firstElementChild.offsetHeight > z * 2.9)) { z -= .25; c.style.fontSize = z + 'px'; } },
      run(e) { const m = [...e.querySelectorAll('.sb-cv p')]; return { on() { if (still()) return; m.forEach((x, i) => { x.getAnimations().forEach((a) => a.cancel()); x.style.visibility = 'visible'; /* Chrome can leave a line it has animated hidden after the card shows again */ x.animate([{ opacity: 0, transform: 'translateY(16px) scale(.96)' }, { opacity: 1, transform: 'none' }], { duration: 480, delay: 480 + i * 950, easing: OUT, fill: 'backwards' }); }); }, off() { m.forEach((x) => { x.style.visibility = ''; }); } }; } },
    apps: { html: () => REST.apps.html().replace('<h4>Apps', '<h4>Another app'), size: REST.apps.size, run: (e) => REST.apps.run(e, 1150) },
    team: { html: () => `<h4>The team’s time</h4>${jobs()}<div class="sb-ft"><span class="sb-ag-t">Now</span></div>`, run: (e) => runJobs(e, 420) },
    /* the output before the OS and now, in the agent's own dots */
    agent: { html: () => '<h4>Output</h4><div class="sb-ag-g"></div><div class="sb-ft"><span class="sb-ag-t">Now</span></div>', size(e, w, h) { e._n = e._n || 'five'; REST.agent.size(e, w, h); },
      run(e) { const t = e.querySelector('.sb-ag-t'); return loop(1300, (i) => { const now = still() || i % 4; e._n = now ? 'five' : 'one'; e._g.set(e._n); t.textContent = now ? 'Now' : 'Before'; }); } },
  };
  const PART = (id, x) => ({ c: [x * 12 / 7, 12 / 7, 3, 1], cls: 'sb-pt', part: true, html: () => `<div class="sb-pt-g"></div><b>${NAMES[id].replace(/^(Campaign|Asset) /, '$1<br>')}</b>`,
    size(e, w) { const b = e.querySelector('.sb-pt-g'), n = w < 96; /* seven to a row are tight on a small laptop */ b.style.left = n ? '10px' : ''; e.querySelector('b').style.cssText = n ? 'left:10px;right:4px;font-size:12px' : ''; if (b.firstChild) return; const [bg, fg] = COLOR[id]; e.parentNode.style.setProperty('--ab', bg === '#F6F6F4' ? '#111' : bg); e.parentNode.style.setProperty('--af', bg === '#F6F6F4' ? '#F6F6F4' : fg); b.appendChild(glyph(Math.min(34, w * .3), .72, 'q').set({ apps: 'portal', agent: 'heart' }[id] || id)); } });
  /* the two cards every story is told in: the words, and beside them the part they are about */
  const sayCard = (ST, line = lineOf(ST)) => ({ c: [0, 8, 2, 1], cls: 'sb-k sb-say', html: () => `<h4>${ST[0][1]}</h4><div class="sb-tx">${line(0)}</div><div class="sb-pg">${ST.map((x, i) => `<button type="button" data-n="${i}" aria-label="${x[1]}"><u></u></button>`).join('')}</div>`,
      size(e, w, h) { const t = e.querySelector('.sb-tx'), m = document.createElement('div'); m.className = 'sb-tx'; m.style.visibility = 'hidden'; e.appendChild(m); const max = 25 * (parseFloat(getComputedStyle(e).getPropertyValue('--ty-px')) || 1); e._z = ST.map((_, i) => { let z = max; m.innerHTML = line(i); m.style.fontSize = z + 'px'; while (z > 14 && m.offsetHeight > h - 48 - 38) { z -= .5; m.style.fontSize = z + 'px'; } return z; }); const z1 = Math.min(...e._z.slice(flows(ST) ? 0 : 1)), u = max / 25; e._z = e._z.map(() => z1); /* the opening line keeps that size; only its smaller half gives way on a short window */
        let s2 = 15 * u; e.style.setProperty('--s2', s2 + 'px'); m.innerHTML = line(0); m.style.fontSize = z1 + 'px'; while (s2 > 12 && m.offsetHeight > h - 42 - 36) { s2 -= .25; e.style.setProperty('--s2', s2 + 'px'); } m.remove(); t.style.fontSize = e._z[0] + 'px'; } });
  const liveCard = (ST, FC, CO) => ({ c: [8, 4, 2, 1], cls: 'sb-live', html: () => ST.map(([id], i) => `<div class="sb-fa" data-f="${id}" style="--bg:${CO[id][0]};--fg:${CO[id][1]};${i ? 'visibility:hidden' : ''}">${FC[id].html()}</div>`).join(''),
      size(e, w, h) { ST.forEach(([id]) => { const f = e.querySelector(`[data-f=${id}]`); f.style.width = w + 'px'; f.style.height = h + 'px'; if (FC[id].size) FC[id].size(f, w, h); }); } });
  const REST2 = {
    os: REST.os,
    say: sayCard(STORY), live: liveCard(STORY, FACE, COLOR),
    intel: PART('intel', 0), chat: PART('chat', 1), hub: PART('hub', 2), apps: PART('apps', 3), studio: PART('studio', 4), team: PART('team', 5), agent: PART('agent', 6),
  };

  /* ── the chat demo (his "a bigger chat demo ... a convo and interaction with @jim", 22 Dec 2026) ──
     one team thread, start to finish: what to lead with, the brief, the email, and the review it goes out for */
  const CHAT = (() => {
    const AT = '<b class="sb-at">@Jim</b>', ASK = ['what should we lead with this fall?', 'write the brief and build the email'];
    const DO = [['Reading last fall’s results', 'Checking this week’s searches'], ['Writing the brief', 'Pulling photos from the Asset Hub', 'Choosing the products', 'Writing the email', 'Checking it against the brand']];
    const li = (t, ok) => `<li class="${ok ? 'ok' : ''}"><i>${tick}</i>${t}</li>`, jim = (h) => `<small><span class="sb-hj"></span>Jim</small>${h}`;
    const M = [
      ['', '<small>Maya</small><p>ColorFest is up. What’s next?</p>'],
      ['me', `<p>${AT} ${ASK[0]}</p>`],
      ['ag', () => jim(`<ul>${DO[0].map((t) => li(t, 1)).join('')}</ul><p>Fall blonde. Searches are up 1,704% over three months, so I’d give it a campaign of its own.</p>`)],
      ['me', `<p>${AT} ${ASK[1]}</p>`],
      ['ag', () => jim(`<ul>${DO[1].map((t) => li(t, 1)).join('')}</ul><p>Both are in Campaign Studio. I’ve sent them to Chris for review.</p><div class="sb-as"><span class="b"><i></i>Brief</span><span class="m"><i><img src="/lab/sally-sizzle/img/blonde@500.webp" alt=""></i>Email</span></div>`)],
      ['', '<small>Chris</small><p>Approved. Let’s send it.</p>'],
    ];
    const msg = ([c, h]) => el('sb-m ' + c, typeof h === 'function' ? h() : h);
    const BRIEF = [['Business problem', 'Shoppers start their fall color at a salon.'], ['Behavior change', 'Get them to try the shade at home.'], ['Target audience', 'Glow Getters'], ['Primary message', 'Blonde for fall starts at Sally.'], ['Channels', 'Email, web, paid media, stores'], ['Success metric', 'First-time color customers']];
    const canvas = (d) => `<div class="sb-cs"><div class="sb-doc${d ? ' back' : ''}"><small>Campaign brief<b>${tick}</b></small><strong>Fall blonde</strong><dl>${BRIEF.map(([a, b]) => `<div class="${d ? 'on' : ''}"><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl></div>
      <div class="sb-ml" data-s="${d ? 6 : 0}"><div class="sb-mh"><i class="a"><img src="${HUB}blonde-outdoor-portrait-sq.jpg" alt=""></i><i class="z"><img src="${HUB}blonde-waves-portrait-sq.jpg" alt=""></i><img class="hero" src="/lab/sally-sizzle/img/blonde@1000.webp" alt=""><img class="lg" src="${DM}assets/Sally-Logo.svg" alt=""><h5><span>Blonde</span> <span>for fall.</span></h5><p>Find your shade and color it at home.</p><u>Shop blonde</u></div>
      <div class="sb-mp"><b>Pick your blonde.</b>${[1, 2, 3].map((n) => `<i style="--j:${n}"><img src="/lab/study-bento/p-shade-${n}.webp" alt=""></i>`).join('')}</div><s></s><em>${tick}</em></div></div>`;
    const hearts = (e) => e.querySelectorAll('.sb-hj:empty').forEach((b) => b.appendChild(glyph(15, .84, 'q').set('heart')));
    return {
      html: (d) => `<div class="sb-cl"><div class="sb-ls"><div></div></div><div class="sb-cp"><p><span>Message the team or @Jim</span></p><i>${arr(-90)}</i></div></div>${canvas(d)}`,
      size(e, w, h) { const L = e.querySelector('.sb-ls > div'), c = e.querySelector('.sb-cl'); if (!L.children.length) (still() ? M : M.slice(0, 1)).forEach((m) => L.appendChild(msg(m))); hearts(e); if (still()) e.classList.add('open'); e.style.setProperty('--cx', (w - c.offsetWidth) / 2 - 16 + 'px'); const near = Math.min(1.24, Math.max(1, (h - 60) / 520)); e.style.setProperty('--cz', near.toFixed(3)); e.style.setProperty('--cy', -(h - 60) * .19 * (near - .72) / .52 + 'px'); },
      run(e) {
        const L = e.querySelector('.sb-ls > div'), box = e.querySelector('.sb-cp p'), send = e.querySelector('.sb-cp i'), idle = box.innerHTML, doc = e.querySelector('.sb-doc'), ml = e.querySelector('.sb-ml');
        /* the thread stands on the composer: anything that makes it taller pushes the rest up */
        const grow = (fn) => { const a = L.offsetHeight; fn(); const d = L.offsetHeight - a; if (d) L.animate([{ transform: `translateY(${d}px)` }, { transform: 'none' }], { duration: 560, easing: OUT }); };
        const rise = (n, x) => n.animate([{ opacity: 0, transform: `translate(${x || 0}px, 14px) scale(.97)` }, { opacity: 1, transform: 'none' }], { duration: 480, easing: OUT });
        const add = (n) => { grow(() => L.appendChild(n)); rise(n); return n; };
        return script(async (wait) => {
          const type = async (t) => { box.innerHTML = '<span class="on"></span>'; const s = box.firstChild; for (let i = 1; i <= 4; i++) { s.textContent = '@Jim'.slice(0, i); await wait(85); } s.innerHTML = AT + ' <span></span>'; const r = s.lastChild; send.classList.add('on');
            for (let i = 1; i <= t.length; i++) { r.textContent = t.slice(0, i); box.scrollLeft = 9999; await wait(t[i - 1] === ' ' ? 58 : 32); } await wait(360); send.animate([{ scale: 1 }, { scale: .8 }, { scale: 1 }], { duration: 260 }); await wait(130); box.innerHTML = idle; box.scrollLeft = 0; send.classList.remove('on'); };
          const say = (m) => add(msg(m));
          const work = () => { const n = el('sb-m ag busy', jim('<ul></ul>')); hearts(n); add(n); return n; };
          const step = (n, t) => { const x = document.createElement('div'); x.innerHTML = li(t); const y = x.firstChild; grow(() => n.querySelector('ul').appendChild(y)); rise(y); return () => y.classList.add('ok'); };
          const tell = (n, from) => { const x = el('sb-m ag', from[1]()), p = [...x.querySelectorAll('ul ~ *')]; n.classList.remove('busy'); grow(() => p.forEach((y) => n.appendChild(y))); p.forEach((y) => rise(y)); };
          for (;;) {
            await wait(900); await type(ASK[0]); say(M[1]); await wait(620);
            let n = work(), ok; await wait(260); for (const t of DO[0]) { ok = step(n, t); await wait(1050); ok(); await wait(180); }
            tell(n, M[2]); await wait(2500);
            await type(ASK[1]); say(M[3]); await wait(520); n = work(); await wait(240);
            /* the brief */
            ok = step(n, DO[1][0]); e.classList.add('open'); await wait(780); for (const d of doc.querySelectorAll('dl > div')) { d.classList.add('on'); await wait(360); } await wait(700); ok(); doc.classList.add('done'); await wait(420);
            /* the email, one part at a time */
            ok = step(n, DO[1][1]); doc.classList.add('back'); await wait(620); ml.dataset.s = 1; await wait(1250); ml.dataset.s = 2; await wait(900); ok(); await wait(160);
            ok = step(n, DO[1][2]); ml.dataset.s = 3; await wait(1150); ok(); await wait(160);
            ok = step(n, DO[1][3]); ml.dataset.s = 4; await wait(1450); ok(); await wait(160);
            ok = step(n, DO[1][4]); ml.dataset.s = 5; await wait(1500); ml.dataset.s = 6; ok(); await wait(520);
            tell(n, M[4]); fly(e, ml, n.querySelector('.sb-as .m i')); await wait(2300);
            say(M[5]); await wait(5200);
            /* and round again */
            [...L.children].slice(1).reverse().forEach((x, i) => x.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 260, delay: i * 40, fill: 'forwards' })); L.firstChild.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 260, fill: 'forwards' }); await wait(420); e.classList.remove('open'); await wait(820);
            L.innerHTML = ''; doc.className = 'sb-doc'; doc.querySelectorAll('.on').forEach((x) => x.classList.remove('on')); ml.dataset.s = 0; say(M[0]);
          }
        });
      },
    };
    /* the finished email drops into the thread as an attachment */
    function fly(e, from, to) { const o = e.getBoundingClientRect(), a = from.getBoundingClientRect(), b = to.getBoundingClientRect(), g = el('sb-fl', '<img src="/lab/sally-sizzle/img/blonde@500.webp" alt="">'); const kf = (r, op, R) => ({ left: r.left - o.left + 'px', top: r.top - o.top + 'px', width: r.width + 'px', height: r.height + 'px', borderRadius: R + 'px', opacity: op });
      e.appendChild(g); g.animate([kf({ left: a.left, top: a.top, width: a.width, height: a.height * .64 }, 0, 12), Object.assign(kf({ left: a.left + a.width * .1, top: a.top + a.height * .06, width: a.width * .8, height: a.height * .52 }, 1, 12), { offset: .22 }), kf(b, 1, 6)], { duration: 860, easing: EZ }).finished.then(() => g.remove(), () => g.remove()); }
  })();

  /* photos one at a time: the next rises over the last, the way the laptop's screens do */
  const rooms = (e) => { const S = [...e.querySelectorAll('.sb-sh')]; let at = 0;
          return loop(6400, (i) => { if (!i) return; const A = S[at], Z = S[at = (at + 1) % S.length], t = { duration: 1150, easing: EZ }; S.forEach((x) => { x.style.zIndex = x === Z ? 2 : 1; x.style.visibility = x === A || x === Z ? 'visible' : 'hidden'; });
            Z.animate([{ clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0 0 0 0)' }], t); Z.firstElementChild.animate([{ translate: '0 22%' }, { translate: '0 0' }], t); A.firstElementChild.animate([{ translate: '0 0' }, { translate: '0 -20%' }], t).finished.then(() => { if (S[at] !== A) A.style.visibility = 'hidden'; }, () => {}); }); };
  /* the opened boards. main = the card the clicked one grows into */
  const nx = (id, N = NAMES) => ({ cls: 'sb-nx sb-go', go: id, html: () => `<h4>Next</h4><div class="sb-nm">${N[id]}</div><div class="sb-ar">${arr(0)}</div>` });
  /* the whole copy block, each sentence a way into its part */
  const copyCard = (c, name, ST, go, ch) => ({ c, cls: 'sb-bk', html: () => `<h4>${name}</h4><div class="sb-tx">${ST.map(([id, , t, g, p]) => `<span class="sb-se"${id === 'os' || !go(id) ? '' : ` data-go="${go(id)}"`}>${p ? `<span class="sb-nb">${ch(p)}${t.split(' ')[0]}</span> ${t.split(' ').slice(1).join(' ')}` : t} <em>${g}</em></span>`).join(' ')}</div>`,
        size(e, w, h) { e.querySelector('.sb-tx').style.fontSize = copySize(e, w, h) + 'px'; } });
  /* one type size for this page in every study, the largest the longest of them can be set at; a shorter one leaves its card open above it
     (his "let's keep them all the same font size - even if it doesnt fill the space. the white space will be fine!", 23 Dec 2026) */
  let sized = '', size1 = 0;
  const copySize = (e, w, h) => { const key = [w, h, document.fonts.status].join(); if (key === sized) return size1;
    const m = document.createElement('div'); m.style.cssText = 'position:absolute;inset:0;visibility:hidden'; e.appendChild(m); size1 = Math.min(48, 34 * (parseFloat(getComputedStyle(e).getPropertyValue('--u')) || 1)); /* never so big it outgrows the pages around it */
    Object.values(BOARDS).map((B) => B.open.os.cells.blk.html()).sort((a, b) => b.replace(/<[^>]*>/g, '').length - a.replace(/<[^>]*>/g, '').length).slice(0, 3).forEach((x) => { m.innerHTML = x; const t = m.querySelector('.sb-tx'); t.style.fontSize = size1 + 'px'; while (size1 > 14 && t.offsetHeight > h - 74) { size1 -= .25; t.style.fontSize = size1 + 'px'; } });
    m.remove(); sized = key; return size1; };
  /* the whole story on one page, the same in every study: words only, the block over two notes and the way on (his "let's do this page like
     sally - only text. we can make it standard for all case studies to keep it clean", 22 Dec 2026) */
  const copyPage = (name, ST, go, ch, [a, b], next) => ({ main: 'blk', cells: { blk: copyCard([0, 12, 0, 3], name, ST, go, ch), did: { c: [0, 4, 3, 1], html: () => run(...a) }, built: { c: [4, 5, 3, 1], html: () => run(...b) }, next: Object.assign({ c: [9, 3, 3, 1] }, next) } });
  /* one picture over the whole page, wrapped around the way on (his "can we mix in a few full frame images into the case study inside the red
     area here?", 22 Dec 2026): any study can put one between two pages. ar = the picture's shape. shots: [x, y, hold ms], x and y the point of
     the picture (0 to 1) the frame is centred on; x may be a function of the share of the picture's width in view, for lettering that has to
     stay inside a narrow window. One shot = the picture holds still, always as wide as the frame shows it and never closer (his "the zoom
     in...i dont know if we need it. sometimes the image isnt high res enough to support it", 23 Dec 2026). More than one slides it across at
     that same size, for a picture too wide for the frame; X.from = where it slides in from. X.under = a smaller copy to show until the picture is in. X.html sits in
     the picture, so lettering moves with it like paint on a wall; X.play(e) brings it in */
  const MOVE = 900, photoPage = (url, alt, ar, shots0, next, X = {}) => { const res = (v) => shots0.map(([x, ...r]) => [typeof x === 'function' ? x(v) : x, ...r]);
    const frames = (at) => { let t = 0; const shots = res(at.v), T = shots.reduce((n, x) => n + x[2] + MOVE, 0), k = []; shots.forEach((s) => { k.push({ transform: at(s), offset: t / T, easing: 'linear' }, { transform: at(s), offset: (t += s[2]) / T, easing: EZ }); t += MOVE; }); k.push({ transform: at(shots[0]), offset: 1 }); return [[{ transform: at(X.from || shots[0]) }, { transform: at(shots[0]) }], k, T]; };
    return { main: 'ph', cells: { next: Object.assign({ c: [9, 3, 3, 1] }, next, { cls: next.cls + ' sb-cor' }), ph: { c: [0, 12, 0, 4], cls: 'sb-fw', html: () => `<div class="sb-mv">${X.under ? `<img src="${X.under}" alt="">` : ''}<img src="${url}" alt="${alt}">${X.html || ''}</div>`,
      size(e, w, h) { const n = e.closest('.sb-b').querySelector('.sb-cor'), m = e.querySelector('.sb-mv'), W = Math.max(w, h * ar), H = W / ar, cl = (v, lo) => Math.min(0, Math.max(lo, v)), at = e._at = ([x, y]) => `translate(${cl(w / 2 - x * W, w - W).toFixed(2)}px, ${cl(h / 2 - y * H, h - H).toFixed(2)}px)`; at.v = w / W;
        m.style.cssText = `--v:${at.v.toFixed(4)};width:${W}px;height:${H}px;transform:${at(res(at.v)[0])}`; if (e._a) { const f = frames(at); e._a.forEach((a, i) => a.effect.setKeyframes(f[i])); }
        const nw = n.offsetWidth, g = (w / 4 - nw) / .75, U = w - nw - g, V = h - n.offsetHeight - g, a = 18, b = a + g, A = (q, x, y, f = 1) => `A${q} ${q} 0 0 ${f} ${x} ${y}`;
        e.style.clipPath = `path("M${a} 0H${w - a}${A(a, w, a)}V${V - a}${A(a, w - a, V)}H${U + b}${A(b, U, V + b, 0)}V${h - a}${A(a, U - a, h)}H${a}${A(a, 0, h - a)}V${a}${A(a, a, 0)}Z")`; },
      run(e) { return { on() { if (still()) return; if (e._on) { (e._a || []).forEach((a) => a.playState === 'paused' && a.play()); return; } e._on = true; if (shots0.length > 1) { const m = e.querySelector('.sb-mv'), [ka, kb, T] = frames(e._at), D = 1300; e._a = [m.animate(ka, { duration: D, delay: 200, easing: EZ, fill: 'backwards' }), m.animate(kb, { duration: T, delay: D + 200, iterations: Infinity })]; } if (X.play) X.play(e); }, off() { (e._a || []).forEach((a) => a.playState === 'running' && a.pause()); } }; } } } }; };
  const S_ = {
    os: copyPage(NAMES.os, [
      ['why', '', 'Sally Beauty markets through more than 2,000 stores and every digital channel.', 'Production set the pace, and personalization was out of reach.', ''],
      ['plan', '', 'My strategy puts AI on the drafting and keeps people on the decisions.', 'That call shaped the workflow, the tools and everyone’s job.', 'plan'],
      ['studio', '', 'I designed and built the platform the org now runs on.', 'One agent carries a campaign from market intelligence to finished creative.', 'brand-brain'],
      ['agent', '', 'Output is up fivefold, production is back <span style="white-space:nowrap">in-house</span>,', 'and the business saves more than $1.5 million a year.', 'asset-hub-platform'],
    ], (id) => (id === 'why' ? '' : HOST[id] || id), chip, [
      ['I run strategy, product, design and engineering,', 'from the board presentation to the code.'],
      ['Hundreds of hours a month', 'have moved from production to concepts, launches and local marketing.']], nx('intel')),
    intel: { main: 'dm', cells: {
      dm: { c: [0, 12, 0, 2], cls: 'sb-inset', html: () => '<h4>Intelligence</h4>' + demo('intel.html?framed=1&fill=1&speed=1.6', 'intel-market') },
      say: { c: [0, 6, 2, 1], html: () => lead('The market', 'A weekly read on the category,', 'down to the homepages competitors are running.') },
      watch: { c: [6, 6, 2, 1], html: () => `<h4>Homepage watch</h4><div class="sb-hs">${PAGES.map((f) => `<i><img src="${INT}${f}.webp" alt=""></i>`).join('')}<u></u></div>`,
        run(e) { const m = [...e.querySelectorAll('.sb-hs img')], u = e.querySelector('.sb-hs > u'); return loop(9000, () => { const h = e.querySelector('.sb-hs').clientHeight; m.forEach((x, j) => { const far = Math.max(0, x.offsetHeight - h); x.animate([{ transform: 'none' }, { transform: `translateY(${-far}px)` }, { transform: 'none' }], { duration: 9000, easing: 'ease-in-out', delay: j * 90 }); }); u.animate([{ top: '0%' }, { top: '100%' }, { top: '0%' }], { duration: 9000, easing: 'ease-in-out' }); }); } },
      f1: { c: [0, 5, 3, 1], html: () => run('Competitor pricing used to live in one person’s spreadsheet,', 'and now the whole team reads it.') },
      f2: { c: [5, 4, 3, 1], html: () => run('Each finding comes with an idea', 'for what Sally should do about it.') },
      next: Object.assign({ c: [9, 3, 3, 1] }, nx('chat')) } },
    studio: { main: 'dm', cells: {
      say: { c: [0, 6, 2, 1], cls: 'sb-k', html: () => `<h4>Step by step</h4><div class="sb-st-t"><span class="sb-st-w">The team <em>sends the brief</em></span></div>${pieces(3)}${track()}`, run: runBrief },
      dm: { c: [0, 12, 0, 2], cls: 'sb-inset', html: () => '<h4>Campaign Studio</h4>' + demo('campaign-holiday.html?framed=1&fill=1&speed=1.6', 'campaign-holiday') },
      f1: { c: [6, 3, 2, 1], html: () => note('Into Figma', 'The brief became 90 layouts in Figma,', 'based on the design team’s own examples.') },
      f2: { c: [9, 3, 2, 1], html: () => note('Every channel', 'The email in your inbox, the homepage and the sign in the store', 'all start here.') },
      f3: { c: [0, 8, 3, 1], html: () => '<div class="sb-ld sb-run" style="top:15px" data-max="15" data-foot="14">The team had the final say on every piece, <em>and each round was saved as its own version.</em></div>' },
      next: Object.assign({ c: [8, 4, 3, 1] }, nx('team')) } },
    team: { main: 'pic', cells: {
      pic: { c: [0, 12, 0, 2], cls: 'sb-os', html: () => [['vanity@2000', '50% 30%'], ['teal@1500', '50% 30%'], ['waves@1500', '50% 40%']].map(([f, o], i) => `<div class="sb-sh"${i ? ' style="visibility:hidden"' : ''}><img class="sb-img" src="/lab/sally-sizzle/img/${f}.webp" alt="" style="object-position:${o}"></div>`).join('') + '<div class="sb-cap">The customer</div>', run: rooms },
      say: { c: [0, 6, 2, 1], html: () => lead('The team', 'The agent took over production,', 'and the team’s week looks very different now.') },
      who: { c: [6, 6, 2, 1], cls: 'sb-k', html: () => `<h4>The agent</h4><h4 class="sb-h2">The team</h4>${jobs(true)}`, size(e, w) { const d = (w - 32) * .46; e.style.setProperty('--jd', d + 'px'); }, run: (e) => runJobs(e) },
      f1: { c: [0, 4, 3, 1], html: () => run('Work we used to send out', 'is back <span style="white-space:nowrap">in-house</span>, concept included.') },
      f2: { c: [4, 4, 3, 1], html: () => run('The digital product team uses it for PDP copy, customer questions and low reviews,', 'and more customers get an answer.') },
      next: Object.assign({ c: [8, 4, 3, 1] }, nx('agent')) } },
    hub: { main: 'pic', cells: {
      pic: { c: [0, 12, 0, 2], cls: 'sb-os', html: () => `<div class="sb-sh"><img class="sb-img" src="${C}p-monitor.webp" alt=""></div><div class="sb-sh" style="visibility:hidden"><img class="sb-img" src="/lab/study-bento/p-chair.webp" alt="" style="object-position:50% 46%"></div>`, size(e, w, h) { crop(e.querySelector('img'), w, h, 3490, 3026, [.2341, .2505, .5284, .343], .565, .365); },
        /* two rooms, one at a time: the next photo rises over the last, the way the laptop's screens do */
        run: rooms },
      find: { c: [0, 6, 2, 1], html: () => `<h4>Search</h4><div class="sb-hb-q">${FIND[0][0]}</div>${reels(2, .55)}`, size: reelFit, run: runFind },
      say: { c: [6, 6, 2, 1], html: () => lead('Asset Hub', 'Describe the picture you need and the Asset Hub finds it,', 'approved and ready to use.') },
      f1: { c: [0, 4, 3, 1], html: () => run('Tagging is automatic on upload', 'and sharpens with every correction.') },
      f2: { c: [4, 4, 3, 1], html: () => run('Image Studio fills the gaps in a shoot,', 'working from real product photography.') },
      next: Object.assign({ c: [8, 4, 3, 1] }, nx('apps')) } },
    chat: { main: 'th', cells: {
      th: { c: [0, 12, 0, 3], cls: 'sb-p sb-ct', html: () => '<h4>Chat</h4>' + CHAT.html(still()), size: CHAT.size, run: CHAT.run },
      say: { c: [0, 5, 3, 1], html: () => run('One thread can run from the first question to an approved email,', 'with one person in it or the whole team.') },
      f1: { c: [5, 4, 3, 1], html: () => run('The agent already knows the brand,', 'the campaign history and the products.') },
      next: Object.assign({ c: [9, 3, 3, 1] }, nx('hub')) } },
    apps: { main: 'pic', cells: {
      pic: { c: [0, 12, 0, 2], cls: 'sb-k', html: () => `<div class="sb-plate"><img src="/lab/study-bento/p-console-wide.webp" alt=""><div class="sb-scr" style="left:28.602%;top:31.372%;width:42.796%;height:38.953%">${demo('apps.html?framed=1&fill=1&speed=1.6', 'apps-grid')}</div><div class="sb-notch" style="left:47.36%;top:31.2%;width:5.45%;height:1.68%"></div></div>`,
        size(e, w, h) { const pw = Math.max(w, Math.min(h * .94, w * .66) / .51527), ph = pw * 2983 / 4000; e.querySelector('.sb-plate').style.cssText = `left:${(w - pw) / 2 - pw * .0095}px;top:${h - ph * .992}px;width:${pw}px;height:${ph}px`; } },
      a1: { c: [0, 3, 2, 1], cls: 'sb-tl', app: 4, html: () => run('WAM', 'plans the weekly meeting, records it and follows every decision until it’s done.') },
      a2: { c: [3, 3, 2, 1], cls: 'sb-tl', app: 1, html: () => run('PDP Copy Studio', 'audits a product page and looks for the angle competitors missed.') },
      a3: { c: [6, 3, 2, 1], cls: 'sb-tl', app: 0, html: () => run('Mood Radio', 'writes the 15-second spots that play in stores.') },
      a4: { c: [9, 3, 2, 1], cls: 'sb-tl', app: 7, html: () => run('Sizzle Reel', 'turns a campaign into a short film without a video shoot.') },
      say: { c: [0, 8, 3, 1], html: () => '<div class="sb-ld sb-run" style="top:15px" data-max="15" data-foot="14">A new tool takes days to build now, <em>where it used to take months.</em></div>' },
      next: Object.assign({ c: [8, 4, 3, 1] }, nx('studio')) } },
    agent: { main: 'dg', cells: {
      dg: { c: [0, 12, 0, 2], cls: 'sb-r', html: () => '<h4>The agent</h4><svg class="sb-dg"></svg><div class="sb-dg-g"></div>', size: diagram,
        run(e) { const S = ['heart', 'portal', 'figma', 'indesign', 'mac', 'claude']; return loop(2600, (i) => { e._n = S[i % 6]; e._g && e._g.set(e._n); }); } },
      say: { c: [0, 6, 2, 1], html: () => lead('How it’s built', 'One agent connects the tools the team already works in,', 'from the portal to Figma and InDesign.') },
      f1: { c: [6, 3, 2, 1], cls: 'sb-k', html: () => note('Governance', 'Automated work answers to the same brand standards', 'as anything made by hand.') },
      f2: { c: [9, 3, 2, 1], html: () => note('Second review', 'A separate model reviews figures, copy and images', 'and sends back corrections.') },
      f3: { c: [0, 6, 3, 1], html: () => run('The platform takes in the team’s feedback weekly', 'and moves to each new model as it’s released.') },
      next: { c: [6, 6, 3, 1], cls: 'sb-nx sb-go sb-wp', study: true } } },
  };
  const ORDER = ['os', 'intel', 'chat', 'hub', 'apps', 'studio', 'team', 'agent'];
  const ONE = q.get('take') === '1';
  const BOARDS = { 'sally-os': { STORY, FACE, HOST, NAMES, cap: SCREENS[0][2], scene: (a) => (a === 'why' ? 'os' : a), rest: ONE ? REST1 : REST2, open: S_, story: ONE ? SCREENS.slice(1).filter(([id]) => REST[id]).map(([id]) => STORY.findIndex((x) => x[0] === id)) : STORY.map((_, i) => i), order: ORDER,
    /* a card's own entries on the left */
    keys: { os: ['Digital', 'Systems', 'Product Design', 'Product Management', '2025'], intel: ['Claude', 'Perplexity', 'AI Strategy'], studio: ['Claude', 'Product Design', 'Systems', 'Design Systems', 'Design System'], agent: ['Claude', 'Claude Code', 'Python', 'Railway', 'AI Strategy', 'AI Integration', 'Engineering (AI-assisted)'], chat: ['Claude', 'Supabase + pgvector', 'Systems', 'AI Integration'], apps: ['Apps', 'OpenAI', 'Next.js', 'Vercel', 'Product Design'], hub: ['Gemini', 'Supabase + pgvector', 'OpenAI', 'Digital'], team: ['AI Strategy', 'AI Integration', 'Creative Direction'] },
    /* and an entry's own card */
    cardOf(f) { const s = ((f.value || '') + ' ' + (f.text || '')).toLowerCase(), v = (f.value || '').toLowerCase();
      if (f.kind === 'tool') { if (/claude code|python|railway|agent sdk/.test(v)) return 'agent'; if (/claude/.test(v)) return 'agent'; if (/perplexity/.test(v)) return 'intel'; if (/gemini|supabase|pgvector/.test(v)) return 'hub'; if (/openai|next|vercel/.test(v)) return 'apps'; if (/figma/.test(v)) return 'studio'; }
      if (/strategy|agent|engineering|full-stack/.test(s)) return 'agent'; if (/design system|campaign|brief|homepage/.test(s)) return 'studio'; if (/asset|photo|image|tag/.test(s)) return 'hub'; if (/market|competitor|trend|intelligence/.test(s)) return 'intel'; if (/thread|chat|conversation/.test(s)) return 'chat'; if (/\bapps?\b|utility|utilities/.test(s)) return 'apps'; return 'os'; } } };

  /* place a tall plate so its device (box, in fractions) is dw of the card wide, its middle at cy of the card's height */
  function crop(im, w, h, W, Hh, b, dw, cy) {
    let pw = w * dw / b[2]; pw = Math.max(pw, w); if (b[3] * pw * Hh / W > h * .9) pw = Math.max(w, h * .9 / (b[3] * Hh / W)); pw = Math.max(pw, h * W / Hh); const ph = pw * Hh / W, x = Math.min(0, Math.max(w - pw, w / 2 - pw * (b[0] + b[2] / 2))), y = Math.min(0, Math.max(h - ph, h * cy - ph * (b[1] + b[3] / 2)));
    im.style.cssText = `position:absolute;left:${x}px;top:${y}px;width:${pw}px;height:${ph}px;max-width:none`;
  }
  /* the agent between the teams and what it works from, drawn with the site's own curved wires */
  function diagram(e, w, h) {
    const T = ['Strategy', 'Briefs', 'Email', 'Web', 'Paid media', 'Stores'], K = ['Past results', 'Market', 'Brand', 'Products', 'Photos', 'Calendar'], s = Math.min(h * .33, 190), cx = w / 2, cy = h * .53, slim = w < 480, fs = (slim ? 12.5 : 15) * (parseFloat(getComputedStyle(e).getPropertyValue('--ty-px')) || 1), y0 = Math.max(78, h * .19), y1 = h - 20, far = (i, n) => slim && i > 0 && i < n - 1 && (i === 1 || i === n - 2), tx = (i, n) => (slim && !i ? 'x="16" text-anchor="start"' : slim && i === n - 1 ? `x="${w - 16}" text-anchor="end"` : `x="${px(n, i)}" text-anchor="middle"`); /* on a phone the words stand in two lines, so none of them touch */
    const px = (n, i) => { const m = w * .088; return m + (w - 2 * m) * i / (n - 1); }; let p = '', t = '', d = '';
    const wire = (x, y, i, n, up, k) => { const tx = cx + (i - (n - 1) / 2) * s * .2, ty = cy + (up ? -1 : 1) * (s / 2 + 12), m = (y + ty) / 2, id = 'w' + k; p += `<path id="${id}" d="M${x.toFixed(1)} ${y.toFixed(1)}C${x.toFixed(1)} ${m.toFixed(1)} ${tx.toFixed(1)} ${m.toFixed(1)} ${tx.toFixed(1)} ${ty.toFixed(1)}"/>`;
      if (!still()) d += `<circle r="3.4"><animateMotion dur="${(3.2 + (k * 7 % 5) * .34).toFixed(2)}s" begin="${(-k * .83).toFixed(2)}s" repeatCount="indefinite" calcMode="spline" keyTimes="0;1" keySplines=".5 0 .4 1" keyPoints="${up ? '1;0' : '0;1'}"><mpath href="#${id}"/></animateMotion></circle>`; };
    T.forEach((n, i) => { const x = px(T.length, i); t += `<text ${tx(i, T.length)} y="${y0 - (far(i, T.length) ? 20 : 0)}" font-size="${fs}">${n}</text>`; wire(x, y0 - (far(i, T.length) ? 20 : 0) + 13, i, T.length, true, i); });
    K.forEach((n, i) => { const x = px(K.length, i); t += `<text ${tx(i, K.length)} y="${y1 - (slim && !far(i, K.length) ? 20 : 0)}" font-size="${fs}">${n}</text>`; wire(x, y1 - (slim && !far(i, K.length) ? 20 : 0) - fs - 6, i, K.length, false, T.length + i); });
    const v = e.querySelector('.sb-dg'); v.setAttribute('viewBox', `0 0 ${w} ${h}`); v.innerHTML = p + d + t;
    const g = e.querySelector('.sb-dg-g'); g.innerHTML = ''; g.style.top = cy + 'px'; e._g = glyph(s, .7); e._g.set(e._n || 'heart'); g.appendChild(e._g);
  }
  /* words as large as their card takes, up to data-max */
  const fit = (box, h) => box.querySelectorAll('.sb-ld').forEach((n) => { const top = parseFloat(n.style.top) || 50, room = h - top - (+n.dataset.foot || 16), u = parseFloat(getComputedStyle(n).getPropertyValue('--ty-px')) || 1; n.style.bottom = (+n.dataset.foot || 16) + 'px'; let s = n.dataset.max * u; n.style.fontSize = s + 'px'; while (s > 12 && n.offsetHeight > room) { s -= .5; n.style.fontSize = s + 'px'; } });
  const fitF = (box, h) => box.querySelectorAll('.sb-fc').forEach((n) => { const free = getComputedStyle(n).top === 'auto' || n.closest('.sb-tl, .sb-tall'); let s = 13.5 * Math.min(1.16, parseFloat(getComputedStyle(n).getPropertyValue('--u')) || 1); n.style.fontSize = s + 'px'; while (s > 11 && (free ? n.offsetTop < 64 : n.scrollHeight > n.clientHeight + 1)) { s -= .25; n.style.fontSize = s + 'px'; } });

  /* how long since the last push of the wheel, by the wheel's own clock and wherever on the page it landed */
  const WH = { t: -1e9, gap: 1e9 }; addEventListener('wheel', (ev) => { WH.gap = ev.timeStamp - WH.t; WH.t = ev.timeStamp; }, { capture: true, passive: true });

  /* the way back (his "you can't go 'back' once you've scrolled to a new case study", 23 Dec 2026): the study each one was reached from, kept
     through a reload and dropped when a study is opened some other way */
  let trail = {}, going = null, first = /#study\//.test(location.hash); try { trail = JSON.parse(sessionStorage.getItem('sb-trail')) || {}; } catch (e) {}
  const keep = () => { try { sessionStorage.setItem('sb-trail', JSON.stringify(trail)); } catch (e) {} };

  let popped = -1e9; addEventListener('popstate', () => { popped = performance.now(); }, true); /* the browser's own back and forward keep the trail */

  const board = (container, k, o) => {
    if (!first && going !== k && performance.now() - popped > 1500) { trail = {}; keep(); } first = false; going = null; const back = trail[k] && BOARDS[trail[k]] && o.onNext ? trail[k] : null;
    const leave = (to) => { if (!to || !o.onNext) return; if (window.SBTX) SBTX.dir = to === back ? -1 : 1; if (to !== back) { trail[to] = k; keep(); } going = to; o.onNext(to); };
    const D = BOARDS[k], STORY = D.STORY, FACE = D.FACE, HOST = D.HOST || {}, NAMES = D.NAMES, line = lineOf(STORY), root = el('sb'), rest = el('sb-b sb-rest'), top = el('sb-x'); let dead = false, at = null, ch = null, from = null, fromAt = null, busy = 0, W = 0, V = 0, X = [], R = null;
    root.dataset.k = k; root.classList.toggle('sb-bck', !!back); container.classList.add('sb-room'); root.append(rest, top); container.appendChild(root); H.classList.add('sb-open');
    const cells = {}, B = { show() {}, now(id) { const N = [id, ...((D.ALSO || {})[id] || [])]; Object.entries(cells).forEach(([n, c]) => c.el.classList.toggle('now', N.includes(n))); } };

    /* the left's own rows when it is at rest, else the same sum it uses */
    const rows = () => {
      const H0 = container.clientHeight; let r = (H0 - 30) / 3.515, l = H0 - 30 - 3 * r; const c0 = container.getBoundingClientRect().top;
      const t = ['lines', 'work', 'capabilities', 'about'].map((g) => document.querySelector(`#bx .tile[data-g="${g}"]`)).filter(Boolean), op = document.querySelector('#bx .tile.open, #bx .fo-obj');
      if (t.length === 4 && !op) { const b = t.map((e) => e.getBoundingClientRect()); if (Math.abs(b[0].top - c0) < 2 && Math.abs(b[3].bottom - c0 - H0) < 3 && Math.abs(b[0].height - b[2].height) < 2) { r = b[0].height; l = b[3].height; } }
      if (l < 108) { l = 108; r = Math.max(172, (H0 - 30 - l) / 3); } return [0, r + 10, 2 * r + 20, 3 * r + 30, 3 * r + 40 + l]; };
    const boxOf = ([c, w, r, h]) => { const u = (W + 10) / 12, y = (n) => { const i = Math.floor(n); return n > i ? R[i] + (R[i + 1] - R[i]) * (n - i) : R[i]; }; return { x: c * u, y: y(r), w: w * u - 10, h: y(r + h) - 10 - y(r) }; };
    const put = (c, b) => { const s = c.el.style; s.left = b.x + 'px'; s.top = b.y + 'px'; s.width = b.w + 'px'; s.height = b.h + 'px'; c.el.classList.toggle('sb-nar', b.w < 172); const n = c.in.style; n.width = b.w + 'px'; n.height = b.h + 'px'; c.box = b; };
    const measure = () => { W = container.clientWidth; V = container.clientHeight; R = rows(); root.style.height = R[4] - 10 + 'px'; root.style.setProperty('--u', Math.max(.92, Math.min(1.24, (R[1] - 10) / 225)).toFixed(3)); };
    const mk = (id, d, host) => { const e = document.createElement('div'); e.className = 'sb-c ' + (d.cls || ''); e.dataset.c = id; const n = el('sb-in'); n.innerHTML = d.html ? d.html() : ''; e.appendChild(n); host.appendChild(e); if (d.app != null) { const a = APPS[d.app]; e.style.setProperty('--ab', a[2]); e.style.setProperty('--af', a[3]); n.appendChild(glyph(34, .74, 'q').set(a[1])); } return { id, d, el: e, in: n }; };
    const lay = (c) => { put(c, boxOf(c.d.c)); if (c.d.size) c.d.size(c.in, c.box.w, c.box.h); fit(c.in, c.box.h); fitF(c.in, c.box.h);
      c.in.querySelectorAll('.sb-dm').forEach((x) => { const f = x.querySelector('iframe'); if (f) frame(f, x); }); };
    /* the short copy cards of a board share one size, the smallest any of them needs */
    const even = (set) => { const a = Object.values(set).map((c) => c.in.querySelector('.sb-run')).filter(Boolean), z = Math.min(...a.map((n) => parseFloat(n.style.fontSize))); a.forEach((n) => { n.style.fontSize = z + 'px'; }); };
    const ways = () => Object.values(cells).forEach((c) => { px[c.id].style.cssText = `left:3px;top:${c.box.y - 5}px;width:${c.box.x + 25}px`; });
    const frame = (f, x) => { const s = x.clientWidth / 1320; f.style.width = '1320px'; f.style.height = x.clientHeight / s + 'px'; f.style.transform = `scale(${s})`; };

    Object.entries(D.rest).forEach(([id, d]) => { const c = (cells[id] = mk(id, d, rest)); c.el.tabIndex = 0; c.el.setAttribute('role', 'button'); c.el.setAttribute('aria-label', 'Open ' + (NAMES[id] || 'the whole story')); if (d.part) return;
      const b = document.createElement('span'); b.className = 'sb-pl'; b.innerHTML = plus; c.in.appendChild(b); });
    /* one line at a time: the words, the laptop, the part beside them and its card below all change together, and nothing
       else moves. Resting on the words holds them; resting on a card below goes to its line and stays there */
    const T = (() => {
      const S = D.story, faces = {}; let n = 0, t = 0, on = false, held = false, face = 'os'; const id = () => STORY[S[n]][0], beat = () => { const x = STORY[S[n]], own = D.beats && D.beats[x[0]]; return own ? own : cells.say ? 1700 + 205 * (x[2] + ' ' + x[3]).split(' ').length : 5200; };
      const solo = () => { const a = id(); if (cells.live) { const f = cells.live.in.querySelector(`[data-f=${a}]`); if (!faces[a]) faces[a] = FACE[a].run ? FACE[a].run(f, B) : { on() {}, off() {} }; Object.entries(faces).forEach(([k, l]) => { if (k !== a) l.off(); }); if (on) faces[a].on(); } else Object.entries(cells).forEach(([k, c]) => { if (!c.d.run || k === 'os') return; if (!c.loop) c.loop = c.d.run(c.in, B); k === a && on ? c.loop.on() : c.loop.off(); }); };
      const bar = (go) => { if (!cells.say) return; cells.say.in.querySelectorAll('.sb-pg button').forEach((b, i) => { const u = b.firstChild; u.getAnimations().forEach((q) => q.cancel()); b.classList.toggle('on', i === n); if (i === n && go && !still()) u.animate([{ transform: 'scaleX(0)' }, { transform: 'none' }], { duration: beat(), fill: 'both' }); }); };
      const next = () => { clearTimeout(t); if (!on || still()) { bar(false); return; } if (held) { bar(false); return; } bar(true); t = setTimeout(() => { if (document.hidden) { next(); return; } set((n + 1) % S.length); }, beat()); };
      const set = (m) => { if (m !== n) { n = m; const a = id(); B.show(D.scene ? D.scene(a) : a); B.now(HOST[a] || a);
          if (cells.say) { const e = cells.say.in, h = e.querySelector('h4'), o = e.querySelector('.sb-tx:not(.out)'), x = o.cloneNode(false); x.innerHTML = line(S[n]); e._n = S[n]; x.style.fontSize = e._z[S[n]] + 'px'; h.textContent = STORY[S[n]][1]; o.classList.add('out'); e.insertBefore(x, o);
            if (still()) o.remove(); else { o.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(-14px)' }], { duration: 230, easing: 'cubic-bezier(.4,0,.8,.6)', fill: 'forwards' }).finished.then(() => o.remove(), () => o.remove());
              [...x.children].forEach((w, i) => w.animate([{ opacity: 0, transform: 'translateY(.5em)' }, { opacity: 1, transform: 'none' }], { duration: 460, delay: 150 + i * 15, easing: OUT, fill: 'backwards' })); } }
          if (cells.live && a !== face) { const L = cells.live.in, A = L.querySelector(`[data-f=${face}]`), Z = L.querySelector(`[data-f=${a}]`), d = still() ? 0 : 760; face = a; L.querySelectorAll('.sb-fa').forEach((f) => { f.getAnimations().forEach((q) => q.cancel()); f.style.visibility = f === A || f === Z ? 'visible' : 'hidden'; f.style.zIndex = f === Z ? 2 : f === A ? 1 : 0; });
            Z.animate([{ transform: 'translateY(101%)' }, { transform: 'none' }], { duration: d, delay: d ? 90 : 0, easing: EZ, fill: 'backwards' }); A.animate([{ transform: 'none' }, { transform: 'translateY(-26%)' }], { duration: d, delay: d ? 90 : 0, easing: EZ }).finished.then(() => { if (face !== A.dataset.f) A.style.visibility = 'hidden'; }, () => {}); } }
        solo(); next(); };
      const of = (a) => S.findIndex((i) => STORY[i][0] === a);
      return { get id() { return HOST[id()] || id(); }, on() { if (on) return; on = true; B.now(HOST[id()] || id()); solo(); next(); }, off() { on = false; clearTimeout(t); Object.values(faces).forEach((l) => l.off()); if (!cells.live) Object.values(cells).forEach((c) => c.loop && c.loop.off()); },
        to(m) { held = false; set(m); }, go(a) { const m = of(a); if (m >= 0 && a !== 'os') set(m); }, hold(a) { const was = held; held = !!a && (a !== 'os'); if (a && a !== 'os' && a !== 'say' && a !== 'live' && of(a) >= 0) set(of(a)); else if (was !== held) next(); } };
    })();
    const cover = cells.os.el, px = {};
    Object.keys(cells).forEach((id) => { const e = (px[id] = document.createElement('i')); e.className = 'sb-px'; e.dataset.for = id; rest.appendChild(e); });

    /* ── the buttons at the top right ── */
    const btn = (n, svg, fn) => { const b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-label', n); b.title = n; b.innerHTML = svg; b.addEventListener('click', (e) => { e.stopPropagation(); fn(); }); return b; };
    const tops = () => { const was = [...top.querySelectorAll('button')].indexOf(document.activeElement); if (was >= 0 && at) setTimeout(() => { const b = top.querySelectorAll('button')[was]; if (b && !dead && document.activeElement === document.body) b.focus({ preventScroll: true }); }, 0); /* the buttons are made again at every page: a reader on the keys stays on theirs */
      top.innerHTML = ''; if (at) top.append(btn('Previous', arr(180), () => step(-1)), btn('Next', arr(0), () => step(1)), btn('Back to the board', cross, home)); else top.append(...(back ? [btn('Back to ' + (BOARDS[back].NAMES.os || 'the last case study'), arr(180), () => leave(back))] : []), btn('Close', cross, () => o.onClose && o.onClose())); };

    const play1 = (on) => { if (!cells.os.loop) cells.os.loop = cells.os.d.run(cells.os.in, B); on ? (cells.os.loop.on(), T.on()) : (T.off(), cells.os.loop.off()); };
    const runs = (set, on) => (set === cells ? play1(on) : 0) || Object.values(set === cells ? {} : set).forEach((c) => { if (!c.d.run) return; if (!c.loop) { if (!on) return; c.loop = c.d.run(c.in, B); } on ? c.loop.on() : c.loop.off(); });
    const dist = (a, b) => Math.hypot(a.x + a.w / 2 - b.x - b.w / 2, a.y + a.h / 2 - b.y - b.h / 2);
    const deal = (set, src, skip, wait) => { if (still()) return; Object.values(set).forEach((c) => { if (c === skip) return; const dl = wait + dist(c.box, src) * .32; c.el.animate([{ opacity: 0, transform: 'translateY(16px)' }, { opacity: 1, transform: 'none' }], { duration: 560, delay: dl, easing: OUT, fill: 'backwards' }); }); };
    const sink = (set, src, skip) => Promise.all(Object.values(set).filter((c) => c !== skip).map((c) => c.el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: still() ? 0 : 240, delay: still() ? 0 : Math.min(90, dist(c.box, src) * .09), easing: 'cubic-bezier(.4,0,.8,.6)', fill: 'forwards' }).finished.catch(() => {})));

    /* one card becomes another: the box itself moves, so neither face is stretched on the way */
    const grow = (c, a, b, ghost, back) => {
      const s = c.el, D0 = still() ? 0 : back ? 520 : 680; s.style.zIndex = 10;
      const kf = (r) => ({ left: r.x + 'px', top: r.y + 'px', width: r.w + 'px', height: r.h + 'px' });
      const face = ghost.cloneNode(true); face.querySelectorAll('iframe').forEach((f) => f.remove()); const g = el('sb-c ' + ghost.className.replace(/\b(sb-c|now|sp-on)\b/g, '')); g.style.cssText = ghost.style.cssText + ';left:0;top:0;width:100%;height:100%;box-shadow:none;z-index:9;visibility:visible'; const gi = face.querySelector('.sb-in'); if (gi) g.appendChild(gi); s.appendChild(g);
      const pl = g.querySelector('.sb-pl'); if (pl) pl.remove();
      if (D0) { g.animate([{ opacity: 1 }, { opacity: 1, offset: back ? .3 : .12 }, { opacity: 0, offset: back ? .8 : .55 }, { opacity: 0 }].map((x) => (back ? { opacity: 1 - x.opacity, offset: x.offset } : x)), { duration: D0, easing: 'linear', fill: 'both' });
        c.in.animate(back ? [{ opacity: 1 }, { opacity: 0, offset: .5 }, { opacity: 0 }] : [{ opacity: 0 }, { opacity: 0, offset: .16 }, { opacity: 1, offset: .62 }, { opacity: 1 }], { duration: D0, fill: 'none' }); }
      return s.animate([kf(a), kf(b)], { duration: D0, easing: EZ, fill: back ? 'forwards' : 'none' }).finished.catch(() => {}).then(() => { g.remove(); s.style.zIndex = ''; });
    };

    const build = (id) => { const d = D.open[id], host = el('sb-b sb-ch'); host.dataset.b = id; root.insertBefore(host, top); const set = {};
      Object.entries(d.cells).forEach(([n, x]) => { if (x.study) { if (!o.next) return; const pic = nextPic(o.next.k); x = Object.assign({}, x, { html: () => `<h4>Next case study</h4><div class="sb-nm">${((BOARDS[o.next.k] || {}).NAMES || {}).os || o.next.t}</div>${pic ? `<div class="sb-pic"><img src="${pic}" alt=""></div>` : ''}<div class="sb-ar">${arr(0)}</div>` }); }
        const c = (set[n] = mk(n, x, host)); if (x.go || x.study) { c.el.tabIndex = 0; c.el.setAttribute('role', 'button'); } });
      Object.values(set).forEach(lay); even(set); return { id, host, set, main: set[d.main] }; };
    const nextPic = (nk) => { const s = window.D && window.D.study(nk), f = s && s.lead; return f ? f.t768 || f.t384 || f.src : null; };
    const live = (c) => { Object.values(c.set).forEach((x) => { const d = x.in.querySelector('.sb-dm'); if (!d || d.querySelector('iframe') || still()) return; const f = document.createElement('iframe'); f.tabIndex = -1; f.title = NAMES[c.id]; f.setAttribute('aria-hidden', 'true'); frame(f, d); f.addEventListener('load', () => { try { const s = f.contentDocument.createElement('style'); s.textContent = '#campaignSheetSummary{display:none!important}'; f.contentDocument.head.appendChild(s); } catch (_) {} setTimeout(() => d.classList.add('live'), 350); }); /* the sheet's own note to its editor stays out of the picture */ f.src = d.dataset.src + (q.get('force') ? '&force=1' : ''); d.appendChild(f); }); };

    /* the sound of it (sound.js): when each card has as good as arrived, from the same numbers that move it */
    const heard = (set, ms, o) => { if (!window.SND || !SND.slide || still()) return; const L = Object.values(set).filter((c) => c.box.w > 20); if (!L.length || !o.clock) return; SND.slide(Object.assign({ cards: L.map((c) => [ms(c), (c.box.x + c.box.w / 2) / W, c.box.w * c.box.h / (W * V)]), left: container.getBoundingClientRect().left, width: W }, o)); };
    /* open a card's board, step between boards, and back */
    const open = async (id, src) => {
      if (dead || at === id) return; const t = ++busy, was = ch; at = id; tint(k, id); hover(null); B.now(null); container.scrollTop = 0;
      if (was) { runs(was.set, false); const n = build(id); ch = n; tops(); const dir = D.order.indexOf(id) > D.order.indexOf(was.id) ? 1 : -1;
        if (!still()) { Object.values(was.set).forEach((c) => { c.el.style.pointerEvents = 'none'; c.el.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: `translateX(${-46 * dir}px)` }], { duration: 260, easing: 'cubic-bezier(.4,0,.8,.6)', fill: 'forwards' }); });
          Object.values(n.set).forEach((c) => c.el.animate([{ opacity: 0, transform: `translateX(${70 * dir}px)` }, { opacity: 1, transform: 'none' }], { duration: 640, delay: 170 + (dir > 0 ? c.box.x : W - c.box.x - c.box.w) * .16 + c.box.y * .1, easing: OUT, fill: 'backwards' }));
          heard(n.set, (c) => 320 + (dir > 0 ? c.box.x : W - c.box.x - c.box.w) * .16 + c.box.y * .1, { dir, clock: n.main.el.getAnimations().pop() }); }
        runs(n.set, true); await wait(still() ? 0 : 620); was.host.remove(); if (t === busy) live(n); return; }
      const c = src || cells[id] || cells[HOST[id]] || cells.os; from = c; fromAt = id; runs(cells, false); const n = build(id); ch = n; tops(); sink(cells, c.box, c); c.el.style.visibility = 'hidden'; deal(n.set, n.main.box, n.main, 250); setTimeout(() => { if (ch === n) runs(n.set, true); }, still() ? 0 : 420);
      const gr = grow(n.main, c.box, n.main.box, c.el); heard(n.set, (x) => (x === n.main ? 420 : 400 + dist(x.box, n.main.box) * .32), { slip: 110, clock: n.main.el.getAnimations().pop() }); await gr; if (t === busy) { rest.hidden = true; live(n); }
    };
    const home = async () => {
      if (!at || dead) return; const keyed = top.contains(document.activeElement) && document.activeElement.matches(':focus-visible'), t = ++busy, was = ch, c = at === fromAt ? from : cells[at] || cells[HOST[at]] || cells.os; T.go(HOST[at] || at); at = null; ch = null; tint(k); tops(); rest.hidden = false; container.scrollTop = 0; runs(was.set, false); was.host.style.pointerEvents = 'none';
      Object.values(cells).forEach((x) => { x.el.getAnimations().forEach((a) => a.cancel()); x.el.style.visibility = ''; }); Object.values(cells).forEach(lay); c.el.style.visibility = 'hidden';
      sink(was.set, c.box, was.main); deal(cells, c.box, c, 200); const gr = grow(was.main, was.main.box, c.box, c.el, true); heard(cells, (x) => (x === c ? 320 : 350 + dist(x.box, c.box) * .32), { slip: 60, dir: -1, v: .8, clock: (Object.values(cells).find((x) => x !== c) || c).el.getAnimations().pop() }); await gr; c.el.style.visibility = ''; if (keyed && t === busy && !dead && document.activeElement === document.body) c.el.focus({ preventScroll: true }); was.host.remove(); if (t === busy) runs(cells, true); else c.el.style.visibility = at ? 'hidden' : '';
    };
    const step = (d) => { const L = D.order, i = at ? L.indexOf(at) + d : d > 0 ? 0 : -1; if (i < 0) { if (at) home(); else leave(back); return; } if (i >= L.length) { leave(o.next && o.next.k); return; } open(L[i]); };
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));

    /* ── clicks, keys, and one swipe for one board ── */
    root.addEventListener('click', (ev) => { const e = ev.target.closest('.sb-c'); if (!e || ev.target.closest('.sb-x')) return; const id = e.dataset.c;
      if (!at) { if (e.parentNode !== rest) return; const pg = ev.target.closest('.sb-pg button'); if (pg) { T.to(+pg.dataset.n); return; } open(id === 'say' ? 'os' : id === 'live' ? T.id : id, cells[id]); return; }
      const se = ev.target.closest('[data-go]'); if (se) { open(se.dataset.go); return; }
      const c = ch && ch.set[id]; if (!c) return; if (c.d.study) { leave(o.next && o.next.k); return; } if (c.d.go) open(c.d.go); });
    const key = (ev) => { if (dead || ev.metaKey || ev.ctrlKey || ev.altKey || /INPUT|TEXTAREA/.test((ev.target || {}).tagName || '')) return;
      if ((ev.key === 'Enter' || ev.key === ' ') && ev.target.closest && ev.target.closest('.sb-c')) { ev.preventDefault(); ev.target.click();
        /* the card the keys were on is put away as its page opens: on to Back to the board */
        setTimeout(() => { const b = top.querySelectorAll('button'); if (!dead && at && b.length && document.activeElement === document.body) b[b.length - 1].focus({ preventScroll: true }); }, 700); return; }
      if (!at && !(back && ev.key === 'ArrowLeft')) return; const f = { Escape: home, ArrowRight: () => step(1), ArrowLeft: () => step(-1) }[ev.key]; if (f) { ev.preventDefault(); ev.stopImmediatePropagation(); f(); } };
    addEventListener('keydown', key, true);
    /* the swipe that left the study before keeps sending for a second or two on a trackpad, and those pushes used to open the first page of this
       one by themselves (23 Dec 2026). Nothing counts until the board is up and the hand has paused */
    let acc = 0, lock = 0, lastA = 0, pa = 0, up = false, held = true;
    const wheel = (ev) => { if (container.scrollHeight > container.clientHeight + 4) { const y = container.scrollTop; if ((ev.deltaY > 0 && y + container.clientHeight < container.scrollHeight - 2) || (ev.deltaY < 0 && y > 2)) return; }
      ev.preventDefault(); if (held) { if (!up || WH.gap < 180) return; held = false; } const n = performance.now(), a = Math.abs(ev.deltaY), quiet = WH.gap > 140, fresh = a > lastA * 1.6 && a > 12,
        /* the end of a swipe can stall and come back: still fading, so still the same swipe */
        tail = lock && n < lock + 1500 && a < 60 && (a < pa || (a === pa && a < 20)); pa = a; lastA = lastA * .6 + a * .4; if (quiet) acc = 0; if (n < lock || (lock && !quiet && !fresh) || tail) return; lock = 0; acc += ev.deltaY;
      if (Math.abs(acc) > 70) { const d = acc > 0 ? 1 : -1; acc = 0; if (!at && d < 0 && !back) return; lock = n + 900; step(d); } };
    container.addEventListener('wheel', wheel, { passive: false });

    /* ── a card and its entries on the left ── */
    let sv = null;
    const hover = (id) => {
      if (sv) { sv.remove(); sv = null; } H.classList.remove('sb-hov'); if (!at) T.hold(id); const XF = window.XREF; if (!id || at || !XF || !XF.ENTRIES || container.style.visibility === 'hidden') return;
      const want = new Set((D.keys[id === 'say' || id === 'live' ? T.id : id] || []).map((x) => x.toLowerCase())), r = cells[id].el.getBoundingClientRect(), sl = container.getBoundingClientRect().left, first = r.left - sl < 4;
      /* a card inside the board is reached down the gutter above it, so no wire crosses another card */
      const to = first ? [r.left - 1, r.top + Math.min(r.height / 2, 120)] : [sl - 1, r.top - 5], end = first ? to : [r.left + 28, r.top]; let p = '';
      const bx = document.getElementById('bx'); if (!bx || !XF.room) return; const L = (bx.closest('#idx') || bx).getBoundingClientRect();
      XF.ENTRIES.forEach((e) => { if (!e.a || !e.a.isConnected) return; const t = String(e.v || (e.line && e.line.name) || (e.key || '').split('/').pop() || '').toLowerCase(); if (!want.has(t)) return; const s = e.a.querySelector('.we') || e.a.querySelector('.t') || e.a, b = s.getClientRects()[0]; if (!b || !b.width || b.right > L.right + 2 || b.top < L.top || b.bottom > L.bottom) return;
        const x = b.right + 4, y = b.top + b.height / 2, d = Math.max(24, Math.min(90, (to[0] - x) * .22)); p += `<path pathLength="1" d="M${x} ${y}C${x + d} ${y} ${to[0] - d * 1.6} ${to[1]} ${to[0]} ${to[1]}"/>`; });
      if (!p) return; sv = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); sv.setAttribute('class', 'sbw'); sv.innerHTML = p + (first ? '' : `<path pathLength="1" class="in" d="M${to[0]} ${to[1]}H${end[0] - 5}Q${end[0]} ${to[1]} ${end[0]} ${end[1] + 1}"/>`) + `<circle cx="${end[0]}" cy="${end[1]}" r="2.6"/>`; document.body.appendChild(sv); H.classList.add('sb-hov'); };
    let ho = null, ht = 0;
    rest.addEventListener('pointerover', (ev) => { const e = ev.target.closest('.sb-c'), id = e && e.dataset.c; if (id === ho) return; ho = id; clearTimeout(ht); ht = setTimeout(() => { if (!dead && !at) hover(ho); }, 90); });
    rest.addEventListener('pointerleave', () => { ho = null; clearTimeout(ht); hover(null); });

    /* ── the left rests while the study is open, and wakes when the pointer goes to it ── */
    const idx = document.getElementById('idx'), was0 = H.classList.contains('still') && !H.classList.contains('sb-calm'), tame = q.get('calm') !== '0'; let ct = 0;
    const calm = (on, ms) => { if (!tame || was0) return; clearTimeout(ct); ct = setTimeout(() => { if (on && (dead || document.querySelector('#bx .tile.open'))) return; H.classList.toggle('still', on); H.classList.toggle('sb-calm', on); }, ms || 0); };
    const wake = () => calm(false), rest0 = () => calm(true, 900);
    if (idx) { idx.addEventListener('pointerenter', wake); idx.addEventListener('pointerleave', rest0); }

    /* ── what the homepage asks of a room ── */
    const FR = new Map(); (window.DENSITY && DENSITY.frags || []).forEach((f) => { if (f.k === k) FR.set(String(f.id), f); });
    const cardEl = (id) => (at ? (id === at && ch.main.box.x < 4 ? ch.main.el : null) : cells[id].box.x < 4 ? cells[id].el : px[id]);
    const find = (id) => { const f = FR.get(String(id)); if (f && (f.kind === 'line' || f.kind === 'pic')) return null; /* an entry lights one card, its own */ return f ? cardEl(D.cardOf(f)) : null; };
    const mark = () => {};
    const relay = () => { if (dead) return; measure(); Object.values(cells).forEach(lay); ways(); if (ch) { Object.values(ch.set).forEach(lay); even(ch.set); } };
    let rt = 0; const ro = new ResizeObserver(() => { cancelAnimationFrame(rt); rt = requestAnimationFrame(() => { if (container.clientWidth !== W || container.clientHeight !== V) relay(); }); });
    measure(); Object.values(cells).forEach(lay); ways(); tops(); ro.observe(container);
    document.fonts && document.fonts.ready.then(() => relay());
    const pics = [...cover.querySelectorAll('.sb-plate img')].slice(0, 2).concat(cover.querySelector('.sb-scr img') || []); Promise.all(pics.map((i) => (i.decode ? i.decode() : Promise.resolve()).catch(() => {}))).then(() => cover.classList.add('in'));
    /* ── the board is its own loader (his "any ideas on changing it to work better with what we are doing here?", 22 Dec 2026) ──
       the cards come up blank and stop where they will stay. The study's name fills with its red as the pictures arrive, the
       heart and the tiles light along with it, and at full the laptop rises in front: nothing has to lift, it is the page */
    let loading = null, done0 = false, hx0 = null;
    const load = () => loading || (loading = (async () => {
      const L = cells.live && cells.live.in.querySelector('[data-f=os]'), lit = [...G9.heart.join('')].map((x, i) => (x === 'X' ? i : -1)).filter((i) => i >= 0).reverse(), tiles = Object.values(cells).filter((c) => c.d.part), hero = cells.os.in, cap = hero.querySelector('.sb-cap'), wd = hero.querySelector('.sb-word');
      const pale = wd.cloneNode(true); pale.classList.add('sb-pale'); wd.after(pale); rest.classList.add('sb-load'); container.style.visibility = ''; let p = 0; const X = window.SBTX, mv = X && X.move({ container, rest, k, W, V, cells: Object.values(cells) }), hx = X && (hx0 = X.load({ rest, hero, wd, pale, cap, cells, k, w: cells.os.box.w, h: cells.os.box.h })), sp = X ? X.spd : 1;
      const paint = () => { rest.style.setProperty('--lv', p.toFixed(4)); cap.textContent = `Loading ${Math.round(p * 100)}%`; const dots = L ? L.querySelectorAll('.sb-gl i') : []; if (dots.length) lit.forEach((n, i) => dots[n].classList.toggle('on', i < p * lit.length)); tiles.forEach((c, i) => c.el.classList.toggle('lit', p >= (i + .6) / tiles.length)); if (hx) hx.paint(p); }; paint();
      if (!mv) { const gd = getComputedStyle(container).backgroundColor; container.animate([{ backgroundColor: 'transparent' }, { backgroundColor: gd }], { duration: 420, delay: 120, fill: 'backwards' });
      Object.values(cells).forEach((c) => c.el.animate([{ transform: `translateY(${V - c.box.y + 24}px)` }, { transform: 'none' }], { duration: 720, delay: c.box.y * .2 + c.box.x * .16, easing: EZ, fill: 'backwards' })); }
      const im = [...rest.querySelectorAll('img')]; let got = 0; im.forEach((i) => (i.decode ? i.decode() : Promise.resolve()).catch(() => {}).then(() => { got++; }));
      const t0 = performance.now() + (mv ? mv.wait / sp : 420), min = (hx ? hx.min : 1050) / sp, ease = (x) => (x < .5 ? 2 * x * x : 1 - (2 - 2 * x) ** 2 / 2);
      await new Promise((ok) => { setTimeout(ok, 6500); const tick = (t) => { if (dead) { ok(); return; } const e = t - t0, real = e > 4500 ? 1 : got / im.length, to = Math.min(ease(Math.min(1, Math.max(0, e / min))), .1 + .9 * real); p = Math.max(p, p + (to - p) * .3); if (to === 1 && p > .992) p = 1; paint(); if (p < 1) requestAnimationFrame(tick); else ok(); }; requestAnimationFrame(tick); });
      p = 1; paint(); if (mv) await mv.done;
    })());
    const arrive = () => { if (done0) return; done0 = true; setTimeout(() => { up = true; }, 500); const hero = cells.os.in, [wall, lap] = hero.querySelectorAll('.sb-plate'), h = cells.os.box.h; hero.querySelectorAll('.sb-pale').forEach((x) => x.remove()); hero.querySelector('.sb-cap').textContent = D.cap || ''; rest.classList.remove('sb-load'); if (hx0) { hx0.arrive(wall, lap); return; }
      lap.animate([{ transform: `translateY(${h * .86}px)` }, { transform: 'none' }], { duration: 980, easing: OUT }); wall.animate([{ opacity: 0 }, { opacity: 0, offset: .55 }, { opacity: 1 }], { duration: 1300 });
      if (cells.say) [...cells.say.in.querySelectorAll('.sb-tx .w')].forEach((w, i) => w.animate([{ opacity: 0, transform: 'translateY(.5em)' }, { opacity: 1, transform: 'none' }], { duration: 480, delay: 240 + i * 16, easing: OUT, fill: 'backwards' }));
      rest.querySelectorAll('.sb-pg, .sb-pl, .sb-fa .sb-ft, .sb-cap').forEach((x) => x.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 420, delay: 420, fill: 'backwards' })); };
    const own = !still() && q.get('loader') !== 'old';
    const play = (p) => { if (own) { load().then(() => { if (dead) return; arrive(); setTimeout(() => { if (!dead && !at) runs(cells, true); }, 1000); }); if (!idx || !idx.matches(':hover')) calm(true, 4200); return; }
      deal(cells, { x: 0, y: 0, w: 0, h: 0 }, null, (p && p.delay) || 0); setTimeout(() => { up = true; if (!dead && !at) runs(cells, true); }, 700); if (!idx || !idx.matches(':hover')) calm(true, ((p && p.delay) || 0) + 3000); };
    if (!o.hold) play({ delay: 40 });
    const vis = () => { if (document.hidden) hover(null); }; document.addEventListener('visibilitychange', vis);
    return { el: root, cover, find, mark, scrollTo: () => true, shown: () => true, play, load: own ? load : null, replay() {}, lenis: null, open, home, step, tell: (n) => T.to(n), next: () => leave(o.next && o.next.k), prev: () => leave(back),
      /* the opening once more, in place: only the lab's transition deck asks for it */
      again() { if (at || dead || !own) return; runs(cells, false); T.to(0); rest.getAnimations({ subtree: true }).forEach((a) => { try { a.finish(); } catch (e) {} }); loading = null; done0 = false; play(); },
      /* the words again, after s-zvoice.js has changed them: only the lab's copy bar asks for it */
      redo() { if (dead) return; if (cells.say) { const e = cells.say.in, n = e._n || 0, t = e.querySelector('.sb-tx:not(.out)'); lay(cells.say); e.querySelector('h4').textContent = STORY[n][1]; t.innerHTML = line(n); t.style.fontSize = e._z[n] + 'px'; } if (at) { const was = ch, id = at; runs(was.set, false); ch = build(id); tops(); was.host.remove(); runs(ch.set, true); live(ch); } }, get at() { return at; },
      destroy() { dead = true; clearTimeout(ct); if (idx) { idx.removeEventListener('pointerenter', wake); idx.removeEventListener('pointerleave', rest0); } hover(null); runs(cells, false); if (ch) runs(ch.set, false); ro.disconnect(); removeEventListener('keydown', key, true); document.removeEventListener('visibilitychange', vis); container.removeEventListener('wheel', wheel); root.remove(); if (!document.querySelector('.sb')) { H.classList.remove('sb-open'); if (tame && !was0) H.classList.remove('still', 'sb-calm'); } } }; /* the next study is already up when the last one goes, so the left keeps resting between them */
  };

  /* ── the left takes the open study's colour (his "can we make this standard for all case studies?", 22 Dec 2026) ──
     one accent a study, from its own palette or its pictures, deep enough for the cream words that sit on it. Studies that
     are black and white themselves go black */
  const ACCENT = {
    'branding-graphics': '#4C6F67', 'neiman-marcus': '#566674', 'nordstrom-personalization': '#615D24', 'jeffrey-ecommerce': '#1A1A1A',
    'ivy-park': '#157CA3', 'nordstrom-framework': '#6B5A4C', 'amber-shockey-co': '#1F4D78', 'loved-by-nordstrom': '#605C66',
    'jeffrey-spring': '#3E5A39', 'capitan-boot-co': '#5A5945', 'nordstrom-beauty': '#9B4A30', 'hill-country-oak': '#C1512F',
    'j-christianson': '#8A5A12', 'cosmo-prof': '#9C5763', 'you-by-sally': '#D3185A', 'fairview-bedroom': '#58635A',
    'big-bend': '#56707D', 'hill-country-kitchen': '#4E5A39', 'hill-country-bath': '#6D655B', 'black-white-type': '#3A3735',
    'hill-country-living': '#8B4F32', 'floor-and-decor': '#56677A', 'fairview-sitting': '#875C33', 'fairview-entry': '#4B4A52',
    'chalet': '#764226', 'arc': '#5F6F43', 'robert-rodriguez': '#C9421F', 'sally-os': '#D01B33',
    'dsc': '#141414', 'sizzle': '#0A7F9A', 'sally-design-system': '#D01B33' };
  /* and inside a study, a page can bring its own (his "what if it changed per page, per case (if needed)?!", 22 Dec 2026):
     [the Say hi card, the words on it, the giant word]. A page that isn't here keeps the study's colour */
  const HUES = { 'sally-os': { intel: ['#5F0A14'], studio: ['#EBD8C6', '#2A0509', '#D01B33'], hub: ['#70503F'], team: ['#8E4F58'], chat: ['#FBDDE3', '#2A0509', '#D01B33'], apps: ['#EFC9A0', '#2A0509', '#5F0A14'] } };
  const tint = (k, id) => { const a = ACCENT[k], p = (id && HUES[k] && HUES[k][id]) || [a], set = (n, v) => H.style.setProperty(n, v); if (!a) return; set('--say', p[0]); set('--say-fg', p[1] || '#F3EDE4'); set('--acc', p[2] || p[0]); };
  let who = 0;
  const dress = (k, r) => { const me = ++who, a = ACCENT[k], d = r && r.destroy; if (a) { tint(k); H.classList.add('sb-acc'); } else H.classList.remove('sb-acc');
    if (d) r.destroy = function () { if (me === who) H.classList.remove('sb-acc'); return d.apply(this, arguments); }; return r; };
  /* the homepage asks its curtain to cover the column while a study is put in place. A study with a board covers it with the
     board; every other study, and a curtain already on its way, keeps the black one. ?loader=old = the black one here too */
  let next0 = null;
  const wrap = () => { const K = window.Curtain; if (!K || !K.cover || K.sb) return; const c0 = K.cover; K.sb = true; K.cover = (...a) => { const r = next0; next0 = null; return r && r.load && !document.querySelector('.pt.ptc.pt-1:not(.pt-3)') ? r.load() : c0(...a); }; };
  SP.render = (c, k, o) => { wrap(); next0 = null; if (H.classList.contains('tab') && BOARDS[k] && window.SB.phone) return window.SB.phone(c, k, o || {}); /* a phone's own layout of the same board (sb-phone.js) */ if (!(BOARDS[k] && innerWidth >= 1240 && !H.classList.contains('tab') && !H.classList.contains('stack'))) return H.classList.contains('tab') || H.classList.contains('stack') ? orig(c, k, o) : dress(k, orig(c, k, o)); return (next0 = dress(k, board(c, k, o || {}))); };
  window.SB = { BOARDS, HUES, ACCENT, kit: { el, glyph, loop, script, still, EZ, OUT, arr, tick, run, note, lead, nx, sayCard, liveCard, copyCard, copyPage, photoPage, H, q, APPS } };
})();
