/* Six passes on the opened bento cards (25 Dec 2026), his "can we take 5-6 passes on the card designs once they're
   opened? ... a minimal clean up of what we have now all the way to new ways to display the info - even the info itself
   changing ... dieter rams bento style ... with a slight editorial lean".

   LAB ONLY. This file swaps the inside of an opened card (its .body) for one of six layouts; the closed cards, the turn,
   the rendered backs and the right side stay the site's own. 0 puts today's back.

     1 Tidy             the same information, less on it: one grid, three type sizes, no knobs, no word behind
     2 Catalogue        every card a table, read across, with one picture that follows the row you are on
     3 Magazine         one thing leads each card, large; the rest is set small around it
     4 Instrument       one thing at a time, chosen with a dial, keys, a tuner or a switch
     5 Drawn to scale   each card is one drawing, made from the site's own dates and counts
     6 Straight answers each card is a question a visitor would ask, and its answer

   Every fact is the site's: toc-data.js, entry-lines.js and the About text in board-house.json. The passes are in
   op-1to3.js and op-4to6.js, their styles in op.css. ?op=<n> opens on a pass, ?card=<name> with that card open. */
(function () {
  const T = window.TOC, OP = (window.OP = { P: {}, cur: 0 }), Q = new URLSearchParams(location.search);
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const ALL = new Map(); ['lines', 'figures', 'work', 'years', 'capabilities', 'tools', 'credits', 'about'].forEach((g) => T[g].forEach((e) => ALL.set(e.key, e)));
  const S = (k) => T.studies[k], E = (k) => ALL.get(k), sm = (p) => (p ? p.replace('@768', '@384') : '');
  const YR = Object.values(T.studies).sort((a, b) => a.year - b.year); // every project, oldest first
  const span = (ks) => { const y = ks.filter((k) => S(k)).map((k) => S(k).year); if (!y.length) return ''; const a = Math.min(...y), b = Math.max(...y); return a === b ? String(a) : `${a} to ${b}`; };
  const name = (k) => ({ arc: 'A.R.C.', 'hill-country-kitchen': 'Hill Country kitchen', 'hill-country-bath': 'Hill Country bath', 'hill-country-living': 'Hill Country living room', 'fairview-entry': 'The Fairview, foyer',
    'fairview-sitting': 'The Fairview, sitting room', 'nordstrom-personalization': 'Nordstrom personalization' })[k] || S(k).title;
  // an entry of the index: hover draws its wires, click opens it on the right
  const en = (key, cls, inner, attr = '') => `<span class="en ${cls || ''}" data-key="${esc(key)}"${attr}>${inner != null ? inner : esc(E(key).label)}</span>`;
  const st = (k, cls, inner, attr = '') => en('study/' + k, cls, inner != null ? inner : esc(name(k)), attr);
  const img = (k, cls = '', big) => `<img class="${cls}" alt="" loading="lazy" src="${esc(big ? S(k).pic2 || S(k).pic : sm(S(k).pic))}">`;
  const line = (k) => { const L = (window.ENTRY_LINES || {})[k]; return typeof L === 'string' ? L : ''; };
  const first = (s) => { const m = /^.*?[a-z0-9%)][.](?=\s+[A-Z])/.exec(s); return m ? m[0] : s; }; // the first sentence (A.R.C. is not an end)

  /* what the figures are, one plain line each, from entry-lines.js and the About text */
  const FIG = [
    ['fig/95', '95%', 'of the collection sold within days', 'ivy-park'],
    ['fig/3m', '$3M', 'saved over four years by a new CMS', 'nordstrom-personalization', 'Nordstrom'],
    ['fig/three-minutes', '3 minutes', 'for a deck that used to take half a day', 'sally-os'],
    ['fig/8-hours', 'Under 8 hours', 'to catalog a home of 1,168 items', 'arc'],
    ['fig/22', '22%', 'more engagement with the content', 'nordstrom-framework'],
    ['fig/35', '35%', 'less time from an idea to a live page', 'nordstrom-personalization', 'Nordstrom'],
    ['fig/27', '27%', 'more efficient with creative teams in-house', 'sally-os', 'Sally Beauty and Cosmo Prof'],
    ['fig/30', '30%', 'more creative output', null, 'PetSmart'],
    ['fig/six-weeks', '6 weeks', 'from concept to live', 'ivy-park'],
    ['fig/ten-weeks', '10 weeks', 'from concept to a live product', 'arc'],
    ['fig/four-setups', '4 setups', 'in one studio day, for a whole campaign', 'robert-rodriguez'],
    ['fig/two-years', '2 years', 'of other launches built from its components', 'ivy-park'],
    ['fig/4-8kb', '4.8KB', 'for the whole player', 'sizzle'],
    ['fig/2-000-stores', '2,000+ stores', 'whose campaigns run on the platform', 'sally-os'],
    ['fig/400-square-feet', '400 sq ft', 'of bath in three marbles', 'hill-country-bath'],
    ['fig/16-feet', '16 feet', 'of glass doors onto the trees', 'chalet'],
  ].map(([key, v, say, k, who]) => ({ key, v, say, k, who: who || (k ? name(k) : ''), y: k && !who ? S(k).year : '' })).filter((f) => ALL.has(f.key));

  const TOOLS = [
    ['Design', ['photoshop', 'illustrator', 'indesign', 'adobe-creative-suite', 'figma', 'sketch', 'invision', 'satoshi']],
    ['Spaces', ['autocad', 'sketchup', 'hand-rendering']],
    ['Camera', ['camera', 'studio-photography', 'capture-one', 'fuji-x-t30-35mm-prime', 'photography-licensing']],
    ['Build', ['claude-code', 'html-css-js', 'css', 'react', 'next-js', 'typescript', 'python', 'streamlit', 'custom-components', 'vercel', 'railway', 'supabase', 'supabase-pgvector', 'oauth-2-0', 'playwright']],
    ['AI models', ['claude', 'claude-chatgpt', 'gemini', 'openai', 'perplexity', 'perceptron-mk1', 'model-context-protocol']],
    ['Systems', ['nordstrom-cms', 'editorial-systems', 'asset-library']],
  ].map(([n, ks]) => [n, ks.map((k) => E('tool/' + k)).filter(Boolean).sort((a, b) => b.count - a.count || a.label.localeCompare(b.label))]);
  const CAPS = [
    ['Brand and type', /^(graphic-design|brand-design|typography|brand-system|logo-design|brand-identity|typography-design|brand-development|logo-system|naming|poster-design|pattern-design|apparel-graphics|album-art)$/],
    ['Digital and product', /^(digital-design|visual-design|design-systems|web-design|email-web-templates|ux-design|experience-design|ux-architecture|product-applications|email-design|homepage-design|ecommerce-design|product-design)$/],
    ['Campaigns and photo', /^(art-direction|creative-direction|photo-direction|photography-direction|campaign-design|campaign-direction|colorway-development|product-photography-direction|story-development|retail-signage|photo-compositing|photography)$/],
    ['Spaces', /^(interior-design|art-selection|construction-documentation|finish-coordination|finish-selection|fixture-selection|fixture-sourcing|furniture-curation|material-selection|material-specification|space-planning|exterior-direction)$/],
    ['Content and strategy', /^(ai-strategy|copywriting|content-strategy|digital-strategy|editorial-design|editorial-templates|go-to-market-strategy|product-management)$/],
    ['Build', /^(ai-integration|engineering|engineering-ai-assisted|full-stack-engineering)$/],
  ].map(([n, re]) => [n, T.capabilities.filter((e) => re.test(e.key.slice(4))).sort((a, b) => b.count - a.count || a.label.localeCompare(b.label))]);
  const CLIENTS = ['credit/nordstrom', 'credit/neiman-marcus', 'credit/ivy-park-by-beyonc'];
  const cr = (re) => T.credits.filter(re);
  const ABOUT = { // board-house.json, the text each About page opens on
    about: ['I spent eight years at Nordstrom, where I worked with engineering to roll out a new CMS and led the redesign of the digital experience, from marketing down to the product page.',
      'I’ve taken a new app from idea through brand and code, and made the marketing platform that a 2,000-store retailer now runs on daily.',
      'I’m a tinkerer. My degree is in management information systems, and my first job was at a six-person startup, where I ran all the digital and print marketing and wrote the front end for a custom CMS.'],
    design: ['I’ve worked for Neiman Marcus, JCPenney, Nordstrom, At Home, PetSmart and Sally Beauty. At Nordstrom I directed a team of 27 across site, email and apps.',
      'Somewhere in there I spent a couple of years deep in custom homes, leading interior design and selections on $1-3M builds. Floor & Decor named me Designer of the Quarter in 2023.'],
    process: ['At Nordstrom the new CMS saved $3M over four years, and redesigning the UI and templates cut concept-to-web time 35%.', 'At Sally Beauty and CosmoProf I built the in-house creative teams and a new operating model that raised execution efficiency 27%.'],
    ai: ['A.R.C. is an iPhone app for home inventory that I designed and coded end to end. For Dallas Sport Collective I made a scheduling system where athletes and trainers book by talking to an AI.', 'Claude Code is this site’s CMS, design tool and build environment at once.'],
  };
  Object.assign(OP, { T, esc, S, E, sm, YR, span, name, en, st, img, line, first, FIG, TOOLS, CAPS, CLIENTS, cr, ABOUT,
    lead: (a, b) => `<p class="op-lead rw"><b>${a}</b>${b ? ` <span>${b}</span>` : ''}</p>` });

  /* ── swapping a card's inside ─────────────────────────── */
  const NAMES = [['Today', 'What’s on the site now.'], ['Tidy', 'The same information with less on it. One grid, three type sizes, and every number says what it is.'],
    ['Catalogue', 'Every card is a table you read across. One picture follows the row you’re on.'], ['Magazine', 'One thing leads each card, large. The rest is set small around it.'],
    ['Instrument', 'One thing at a time, picked with a dial, keys, a tuner or a switch. The card works like the device on its back.'],
    ['Drawn to scale', 'Each card is one drawing, made from the real dates and counts.'], ['Straight answers', 'Each card is a question a visitor would ask, then the answer.']];
  const CARDS = [['lines', 'What I Make'], ['figures', 'Figures'], ['work', 'Work'], ['capabilities', 'Range'], ['tools', 'Tools'], ['credits', 'Worked With'], ['about', 'About']];
  let stops = [];
  OP.onclose = (f) => stops.push(f);
  const start = () => {
    const BX = window.BX, old = new Map(), tiles = BX.tiles.filter((t) => CARDS.some(([g]) => g === t.dataset.g));
    tiles.forEach((t) => old.set(t, [...t.querySelector('.body').childNodes]));
    const alive = new Set();
    const wake = (t) => { const P = OP.P[OP.cur], g = t.dataset.g, on = BX.isOpen(t); if (!P) return;
      const r = t.querySelector('.op'); if (r && !r.classList.contains('op' + OP.cur)) return; // mid-swap: set() wakes it once its new inside is in
      if (on && !alive.has(t)) { alive.add(t); if (r && P.live && P.live[g]) P.live[g](r, t); } else if (!on && alive.has(t)) { alive.delete(t); (t._stop || []).forEach((f) => f()); t._stop = []; } };
    OP.timer = (t, f, ms) => { const i = setInterval(() => { if (!document.hidden) f(); }, ms); (t._stop = t._stop || []).push(() => clearInterval(i)); return i; };
    tiles.forEach((t) => new MutationObserver(() => wake(t)).observe(t, { attributes: true, attributeFilter: ['class'] }));
    // a control can change how tall its card is: the bento settles again when it does
    let due = 0; const grow = new ResizeObserver(() => { clearTimeout(due); due = setTimeout(() => { if (tiles.some(BX.isOpen)) BX.layout(); }, 60); });
    const fill = (t) => { const P = OP.P[OP.cur], b = t.querySelector('.body'), g = t.dataset.g;
      if (!P) b.replaceChildren(...old.get(t)); else b.innerHTML = `<div class="op op${OP.cur} op-${g}">${P[g]()}</div>`; const o = b.querySelector('.op'); if (o) grow.observe(o); };
    OP.set = async (n) => {
      OP.cur = n; document.documentElement.dataset.op = n; const open = tiles.filter(BX.isOpen);
      MO.flush(); (window.FO && document.querySelector('.fo-layer .fo-obj')) || 0;
      open.forEach((t) => t.classList.remove('open')); await 0; await new Promise((r) => setTimeout(r, 0)); // each card's own life stops first
      alive.clear(); tiles.forEach(fill); open.forEach((t) => t.classList.add('open'));
      BX.layout(); await new Promise((r) => setTimeout(r, 0)); tiles.filter(BX.isOpen).forEach(wake); setTimeout(() => { BX.layout(); }, 60); sync();
      open.forEach((t) => t.querySelectorAll('.op .rw').forEach((r, i) => r.animate({ opacity: [0, 1], transform: ['translateY(8px)', 'none'] }, { duration: 340, delay: Math.min(i, 14) * 18, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' })));
    };
    // the card as the switcher opens it: at once, without the turn, so a pass can be flipped through quickly
    OP.open = (g) => { const t = tiles.find((x) => x.dataset.g === g), was = window.FO && FO.st.move, idx = document.getElementById('idx');
      if (window.FO) FO.st.move = 'off';
      tiles.filter((x) => BX.isOpen(x) && x !== t).forEach((x) => { BX.toggle(x, false); MO.flush(); }); if (!BX.isOpen(t)) { BX.toggle(t, true); MO.flush(); }
      if (window.FO) FO.st.move = was;
      const go = () => { const y = t.getBoundingClientRect().top - idx.getBoundingClientRect().top + idx.scrollTop - 20; if (idx._lenis) idx._lenis.scrollTo(Math.max(0, y), { immediate: true, force: true }); else idx.scrollTop = Math.max(0, y); };
      go(); setTimeout(go, 160); sync(); };
    /* the switcher: the passes, and the seven cards */
    const bar = document.createElement('div'); bar.className = 'op-bar'; bar.setAttribute('role', 'group'); bar.setAttribute('aria-label', 'Opened card designs');
    bar.innerHTML = `<div class="op-ps">${NAMES.map(([n, d], i) => `<button data-p="${i}"><i>${i || ''}</i><span>${esc(n)}<em>${esc(d)}</em></span></button>`).join('')}</div><div class="op-cs">${CARDS.map(([g, n]) => `<button data-c="${g}">${n}</button>`).join('')}</div>`;
    document.body.appendChild(bar);
    const sync = () => { bar.querySelectorAll('[data-p]').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.p === OP.cur)));
      bar.querySelectorAll('[data-c]').forEach((b) => b.setAttribute('aria-pressed', String(BX.isOpen(tiles.find((t) => t.dataset.g === b.dataset.c))))); };
    const pick = async (n) => { await OP.set(n); if (!tiles.some(BX.isOpen)) OP.open('figures'); };
    const step = (d) => { const i = CARDS.findIndex(([g]) => BX.isOpen(tiles.find((t) => t.dataset.g === g))); OP.open(CARDS[(i + d + CARDS.length) % CARDS.length][0]); };
    bar.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; e.stopPropagation(); if (b.dataset.p) pick(+b.dataset.p); else OP.open(b.dataset.c); });
    addEventListener('keydown', (e) => { if (e.metaKey || e.ctrlKey || e.altKey || (e.target.closest && e.target.closest('textarea, input:not([type=range])'))) return;
      if (/^[0-6]$/.test(e.key)) pick(+e.key); else if (e.key === ']' || e.key === '[') step(e.key === ']' ? 1 : -1); });
    tiles.forEach((t) => new MutationObserver(sync).observe(t, { attributes: true, attributeFilter: ['class'] }));
    OP.set(Q.has('op') ? +Q.get('op') : 1).then(() => { if (Q.get('card') !== 'none') OP.open(Q.get('card') || 'work'); OP.ready = true; });
  };
  let n = 0; const wait = setInterval(() => { if ((window.BX && BX.tiles && document.documentElement.classList.contains('ready') && OP.P[6]) || ++n > 200) { clearInterval(wait); start(); } }, 60);
})();
