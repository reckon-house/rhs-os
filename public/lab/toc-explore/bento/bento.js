/* Bento (14 Nov 2026, round fourteen): the index as a grid of tiles.

   Every section of the index is a tile. At rest a tile shows its section
   the way a dashboard tile shows a figure: a label in an outlined pill,
   the count, and a few of its entries drawn as a chart or a short list.
   Open a tile and it becomes the whole section, dense, while the other
   tiles move to make room. How they move is the concept (moves.js); this
   file builds the tiles from the site's own data (../kit/toc-data.js) and
   gives the concepts their tools: measure, ghost, morph, move, reveal.

   All 233 entries are here once each. At rest the face of a tile shows
   some of them (the six disciplines, the six featured studies, the four
   lead figures in turn, the fourteen years, the five lead capabilities,
   Claude Code and the four tool bars, the thirteen credits, the five About
   sections); the rest are in the tile's body, shown when it opens. Every
   one is a [data-key] hover target when shown, lit by kit/xref.js and
   wired to the right side by kit/stage.js. Nothing dims: lit entries get
   a box, the one you rest on is set in reverse, and every tile recounts
   its own share of what you rest on (12/63) with a bar along its foot.

   Address: ?v=<concept> (grid dock wallet count turn fold spring dive),
   ?pal=<palette> (paper field night wallet greys mono soft; P cycles),
   ?open=<section> opens one at load, ?flip=1 as the room hands it on.

   Round fifteen adds ?look=<look> (looks/): the same Grid with each card
   drawn in its own design and alive at rest. A look supplies the faces;
   the heads, bodies and motion stay as they are here. Round sixteen lets a
   look supply the bodies too (the opened cards), so they carry its theme. */
(function () {
  const T = window.TOC, Q = new URLSearchParams(location.search);
  const html = document.documentElement;
  const V = Q.get('v') || 'grid';
  const PAL = { grid: 'paper', dock: 'night', wallet: 'wallet', count: 'greys', turn: 'mono', fold: 'field', spring: 'soft', dive: 'mono' };
  const PALS = ['paper', 'field', 'night', 'wallet', 'greys', 'mono', 'soft'];
  const PALN = { paper: 'Paper', field: 'Field', night: 'Night', wallet: 'Wallet', greys: 'Greys', mono: 'Mono', soft: 'Soft' };
  html.dataset.v = V;
  html.dataset.pal = PALS.includes(Q.get('pal')) ? Q.get('pal') : PAL[V] || 'paper';
  const LQ = Q.get('look') || html.dataset.bentoLook; // the homepage sets its default look without touching the address
  const LOOK = window.LOOKS && LOOKS.defs[LQ] ? LQ : null;
  if (LOOK) { html.dataset.look = LOOK; html.dataset.pal = 'look'; }

  const toc = document.getElementById('toc'), bx = document.getElementById('bx'), fx = document.getElementById('fx');
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const sm = (p) => (p ? p.replace('@768', '@384') : '');
  const S = (k) => T.studies[k];
  const W = new Map(T.work.map((w) => [w.k, w]));
  const label = (k) => (W.get(k) ? W.get(k).label : S(k) ? S(k).title : k);
  const X = (k) => XR.entry(k);

  const G = {
    lines: { name: 'What I Make', list: T.lines },
    figures: { name: 'Figures', list: T.figures },
    work: { name: 'Work', list: T.work },
    years: { name: 'Years', list: T.years },
    capabilities: { name: 'Range', list: T.capabilities }, // Range since 15 Nov 2026 (his pick; was Capabilities)
    tools: { name: 'Tools', list: T.tools },
    credits: { name: 'Credits', list: T.credits }  /* the long name dropped from the opened card (3 Dec 2026, his "we repeat ourselves a lot here"); the lead-in says it once */,
    about: { name: 'About', list: T.about },
  };
  const ORDER = ['lines', 'figures', 'work', 'years', 'capabilities', 'tools', 'credits', 'about'];

  /* ── the words and pictures ─────────────────────────────── */
  const en = (e, cls, inner, attr = '') => `<span class="en ${cls || ''}" data-key="${e.key}"${attr}>${inner != null ? inner : esc(e.label)}</span>`;
  const sup = (n) => `<sup>${n}</sup>`;
  /* an opened card's thumbnails; on a phone (?m=bento) they wait until the cards are first shown (m/m.js), since the
     phone opens on the cover. A desk is as it was */
  const ML = window.BENTO_M ? ' loading="lazy" data-ml' : '';
  const th = (k, cls = 'th') => `<img class="${cls}" data-study="${k}" alt=""${ML} src="${esc(sm(S(k).pic))}">`;
  const split = (s) => { const i = s.indexOf(' '); return i < 0 ? [s, ''] : [s.slice(0, i), s.slice(i + 1)]; };
  const figure = (e) => { const [a, b] = split(e.label); return `<b>${esc(a)}</b>${b ? ` <em>${esc(b)}</em>` : ''}`; };
  const meter = (p) => `<i class="meter"><b style="--p:${Math.min(1, p).toFixed(3)}"></b></i>`;
  const YMAX = Math.max(...T.years.map((y) => y.count));

  const FACE = {
    lines: () => `<div class="f-lines">${T.lines.map((e) => `<div class="fl">${en(e, 'w', esc(e.label) + sup(e.count))}${meter(e.count / 16)}</div>`).join('')}</div>`,
    figures: () => `<div class="f-fig">${T.figureLeads.map((e, i) => `<div class="ff${i ? '' : ' on'}">${en(e, 'big', figure(e))}<p class="sen">${esc(e.text)}</p></div>`).join('')}</div>`,
    work: () => `<div class="f-work"><div class="fw-pics">${T.work.filter((w) => w.featured).map((w) => en(w, 'pic', `<img alt="" src="${esc(sm(S(w.k).pic))}">`, ` data-n="${esc(w.label)}"`)).join('')}</div>
      <div class="fw-sw">${T.work.map((w) => `<i data-study="${w.k}" style="--c:${S(w.k).fill}"></i>`).join('')}</div></div>`,
    years: () => `<div class="f-years">${[...T.years].reverse().map((e) => en(e, 'yb', `<i style="--p:${(e.count / YMAX).toFixed(3)}"></i>`, ` data-n="${e.label}"`)).join('')}</div>
      <div class="f-ya"><span>${T.years[T.years.length - 1].label}</span><span>${T.years[0].label}</span></div>`,
    capabilities: () => `<div class="f-caps">${T.capabilityLeads.list.map((k) => { const e = X(k); return `<div class="fc">${en(e, 'r')}<span class="ct">${e.count}</span>${meter(e.count / 18)}</div>`; }).join('')}</div>`,
    tools: () => { const c = X(T.toolLeads.cards[0].key); return `<div class="f-tools">${en(c, 'lead', esc(c.label) + sup(c.count))}
      <div class="ft-bars">${T.toolLeads.bars.map((k) => { const e = X(k); return `<div class="fb">${en(e, 'r')}<span class="ct">${e.count}</span></div>`; }).join('')}</div></div>`; },
    credits: () => `<div class="f-cred">${T.credits.map((e) => en(e, 'av', `<img alt="" src="${esc(sm(S(e.studies[0]).pic))}">`, ` data-n="${esc(e.label)}"`)).join('')}</div>`,
    about: () => `<div class="f-about">${T.about.map((e) => en(e, 'w', esc(e.label) + sup(e.count))).join('')}</div>`,
  };

  const BODY = {
    lines: () => `<div class="b-lines">${T.lines.map((e) => { const s = S(e.lead); return `<div class="bl rw">${th(s.k, 'bl-pic')}<div class="bl-t">${en(e, 'w', esc(e.label) + sup(e.count))}<p class="sen">${esc(e.sentence)}</p><div class="sq">${e.studies.map((k) => th(k)).join('')}</div></div></div>`; }).join('')}</div>`,
    work: () => `<div class="b-feat">${T.work.filter((w) => w.featured).map((w) => { const s = S(w.k); return `<div class="wf rw">${th(s.k, 'wf-pic')}${en(w, 't')}<span class="meta">${esc(s.kind)}</span></div>`; }).join('')}</div>
      <div class="b-list">${T.work.filter((w) => !w.featured).map((w) => { const s = S(w.k); return `<div class="wl rw">${th(w.k)}<span class="wl-t">${en(w, 't')}<span class="meta">${esc(s.kind)}</span></span><span class="wy">${s.year}</span></div>`; }).join('')}</div>`,
    figures: () => { const lead = new Set(T.figureLeads.map((e) => e.key));
      return `<div class="b-figl">${T.figureLeads.map((e) => `<div class="fg rw">${en(e, 'big', figure(e))}<p class="sen">${esc(e.text)}</p></div>`).join('')}</div>
      <div class="b-chips">${T.figures.filter((e) => !lead.has(e.key)).map((e) => en(e, 'chip rw', esc(e.label) + (e.count > 1 ? sup(e.count) : ''))).join('')}</div>`; },
    capabilities: () => { const cards = T.capabilityLeads.cards, ck = new Set(cards.map((c) => c.key));
      const list = T.capabilities.filter((e) => !ck.has(e.key)).sort((a, b) => b.count - a.count || a.label.localeCompare(b.label));
      return `<div class="b-cards">${cards.map((c) => { const e = X(c.key); return `<div class="cc rw">${en(e, 'w', esc(e.label) + sup(e.count))}<p class="sen">${esc(c.text)}</p></div>`; }).join('')}</div>
      <div class="b-meters">${list.map((e) => `<div class="cm rw">${en(e, 'r')}<span class="ct">${e.count}</span>${meter(e.count / 18)}</div>`).join('')}</div>`; },
    tools: () => { const c = T.toolLeads.cards[0], ce = X(c.key), skip = new Set([c.key, ...T.toolLeads.bars]);
      const keys = T.tools.filter((e) => !skip.has(e.key)).sort((a, b) => b.count - a.count || a.label.localeCompare(b.label));
      return `<div class="b-tlead"><div class="tc rw">${en(ce, 'w', esc(ce.label) + sup(ce.count))}<p class="sen">${esc(c.text)}</p></div>
        <div class="tb rw">${T.toolLeads.bars.map((k) => { const e = X(k); return `<div class="fb">${en(e, 'r')}<span class="ct">${e.count}</span>${meter(e.count / 4)}</div>`; }).join('')}</div></div>
      <div class="b-keys">${keys.map((e) => en(e, 'ky rw', `<span class="kl">${esc(e.label)}</span><span class="kn">${e.count}</span>`)).join('')}</div>`; },
    years: () => `<div class="b-years">${[...T.years].reverse().map((e) => `<div class="yc rw">${en(e, 'yl', `<span class="stk">${e.studies.map((k) => `<i data-study="${k}" style="--c:${S(k).fill}"></i>`).join('')}</span><span class="yn">${e.label}</span>`)}</div>`).join('')}</div>
      <div class="b-ylist">${T.years.map((e) => `<div class="yr rw"><span class="y">${e.label}</span><span class="ys">${e.studies.map((k) => `<span data-study="${k}">${esc(label(k))}</span>`).join('')}</span></div>`).join('')}</div>`,
    about: () => `<div class="b-about">${T.about.map((e) => `<div class="ab rw">${en(e, 'w', esc(e.label) + sup(e.count))}<p class="sen">${esc(e.lede)}</p></div>`).join('')}</div>`,
    credits: () => `<div class="b-cred">${T.credits.map((e) => `<div class="cr rw">${th(e.studies[0], 'cr-av')}<span class="cr-t">${en(e, 'w', esc(e.label) + (e.count > 1 ? sup(e.count) : ''))}<span class="meta">${e.studies.map((k) => esc(label(k))).join(', ')}</span></span></div>`).join('')}</div>`,
  };

  // what a look's faces are built with
  const H = { T, G, esc, sm, S, W, label, X, en, sup, th, split, figure, meter, YMAX, featured: T.work.filter((w) => w.featured) };
  const lookOf = (g) => (LOOK ? LOOKS.of(LOOK, g) : null);

  const PLUS = '<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M8 2.75v10.5M2.75 8h10.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>';
  bx.innerHTML = ORDER.map((g, i) => { const d = G[g], lk = lookOf(g); return `<section class="tile" data-g="${g}"${lk ? ` data-lk="${lk.id}"` : ''} style="--i:${i}">
    <header class="hd"><span class="pill">${esc(d.name)}</span><span class="num"><span class="n" style="--n:${d.list.length}"></span><span class="of">/${d.list.length}</span></span>
    <button class="tg" type="button" aria-expanded="false" aria-label="Open ${esc(d.name)}">${PLUS}</button></header>
    <div class="face">${lk ? lk.f.html(H) : FACE[g]()}</div>
    <div class="body" hidden>${d.long ? `<p class="long">${esc(d.long)}</p>` : ''}${LOOK && LOOKS.body(LOOK, g) ? LOOKS.body(LOOK, g)(H) : BODY[g]()}</div>
    <i class="share"><b></b></i></section>`; }).join('');
  const tiles = [...bx.querySelectorAll('.tile')];
  /* the lockup (15 Nov 2026, his "we lost the Reckon*House lockup ... does it need to sit outside of a card? maybe it
     simply replaces 'what i make'?"): ?mark=card, the default, sets Reckon*House in the What I Make card's head at rest
     (opened, the card is What I Make again) and drops the band above the cards, so the bento starts on the same line as
     the right side; ?mark=top keeps the band with the lockup in it */
  const MARK = Q.get('mark') === 'top' ? 'top' : 'card'; html.dataset.mark = MARK;
  if (MARK === 'card') { const h = bx.querySelector('.tile[data-g="lines"] .hd'); if (h) h.insertAdjacentHTML('afterbegin', '<span class="mk">Reckon*House</span>'); }

  /* ── the tools the concepts use ─────────────────────────── */
  const BX = (window.BX = { V, T, G, toc, bx, fx, tiles, esc, label });
  const R = (el) => el.getBoundingClientRect();
  BX.top = document.querySelector('.top');
  BX.isOpen = (t) => t.classList.contains('open');
  BX.show = (t, on) => {
    t.querySelector('.face').hidden = !!on; t.querySelector('.body').hidden = !on;
    const b = t.querySelector('.tg'); b.setAttribute('aria-expanded', on ? 'true' : 'false');
    b.setAttribute('aria-label', (on ? 'Close ' : 'Open ') + G[t.dataset.g].name);
  };
  BX.vars = () => { const cs = getComputedStyle(bx); return { cols: parseInt(cs.getPropertyValue('--cols')) || 4, g: parseFloat(cs.getPropertyValue('--g')) || 10, grid: cs.display === 'grid' }; };
  // place every tile on the grid of 1px rows: --c columns wide, --h tall,
  // an open tile across the grid at its own height
  BX.layout = () => {
    const { cols, g, grid } = BX.vars();
    tiles.forEach((t) => {
      if (!grid) { t.style.gridColumn = t.style.gridRow = t.style.height = ''; return; }
      const cs = getComputedStyle(t);
      if (BX.isOpen(t) && cs.getPropertyValue('--auto').trim() !== '0') {
        Object.assign(t.style, { gridColumn: '1 / -1', gridRow: 'span 1', height: 'auto', alignSelf: 'start' });
        const h = Math.ceil(R(t).height);
        Object.assign(t.style, { alignSelf: '', height: h + 'px', gridRow: 'span ' + Math.round(h + g) });
      } else {
        const c = Math.min(cols, parseInt(cs.getPropertyValue('--c')) || 1), h = parseFloat(cs.getPropertyValue('--h')) || 200;
        Object.assign(t.style, { gridColumn: 'span ' + c, height: h + 'px', gridRow: 'span ' + Math.round(h + g) });
      }
    });
  };
  BX.measure = (els) => new Map(els.filter(Boolean).map((e) => [e, R(e)]));
  // a still copy of a tile as it looks now, with no hover targets in it
  BX.clone = (t) => {
    const c = t.cloneNode(true); c.classList.add('ghost');
    c.removeAttribute('style'); c.style.cssText = t.style.cssText;
    c.querySelectorAll('[data-key]').forEach((n) => n.removeAttribute('data-key'));
    c.querySelectorAll('button').forEach((n) => n.setAttribute('tabindex', '-1'));
    c.setAttribute('aria-hidden', 'true');
    return c;
  };
  BX.fxRect = () => { const r = R(toc); Object.assign(fx.style, { left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px' }); return r; };
  // put a ghost in the overlay at a rectangle of the screen; it goes when the motion is done
  BX.place = (c, r) => {
    const f = R(fx);
    Object.assign(c.style, { position: 'absolute', left: (r.left - f.left) + 'px', top: (r.top - f.top) + 'px', width: r.width + 'px',
      height: r.height + 'px', margin: '0', transform: 'none', gridColumn: '', gridRow: '' });
    fx.appendChild(c); MO.then(() => c.remove()); return c;
  };
  const radOf = (el) => parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0;
  BX.rad = radOf;
  // the box goes from F to L: the live tile sits at L and is clipped to the
  // box, the ghost (the old look) rides the same box and fades
  BX.morph = (t, F, L, o) => {
    const rad = o.rad != null ? o.rad : radOf(t);
    const opt = { duration: o.dur, easing: o.ease, delay: o.delay || 0, fill: 'backwards' };
    t.animate({ transform: [`translate(${F.left - L.left}px,${F.top - L.top}px)`, 'translate(0px,0px)'],
      clipPath: [`inset(0px ${Math.max(0, L.width - F.width)}px ${Math.max(0, L.height - F.height)}px 0px round ${rad}px)`, `inset(0px 0px 0px 0px round ${rad}px)`] }, opt);
    if (o.ghost) {
      const g = o.ghost, grow = L.width * L.height >= F.width * F.height, gopt = Object.assign({}, opt, { fill: 'both' });
      g.animate({ transform: ['translate(0px,0px)', `translate(${L.left - F.left}px,${L.top - F.top}px)`],
        clipPath: [`inset(0px 0px 0px 0px round ${rad}px)`, `inset(0px ${Math.max(0, F.width - L.width)}px ${Math.max(0, F.height - L.height)}px 0px round ${rad}px)`] }, gopt);
      const fade = o.fade || (grow ? [0.04, 0.38] : [0.45, 0.9]);
      g.animate([{ opacity: 1 }, { opacity: 1, offset: fade[0] }, { opacity: 0, offset: fade[1] }, { opacity: 0 }], Object.assign({}, gopt, { easing: 'linear', duration: o.dur }));
    }
  };
  BX.move = (el, F, L, o) => {
    const dx = F.left - L.left, dy = F.top - L.top;
    if (Math.abs(dx) < 0.5 && Math.abs(dy) < 0.5) return null;
    return el.animate({ transform: [`translate(${dx}px,${dy}px)`, 'translate(0px,0px)'] }, { duration: o.dur, easing: o.ease, delay: o.delay || 0, fill: 'backwards' });
  };
  // an element inside a moving tile flies from where it was (its tile flies too)
  BX.shared = (el, Fe, Le, Ft, Lt, o) => {
    if (!Fe || !Le || !Fe.width || !Le.width) return;
    // one scale from the heights (the font size), so a numeral never stretches when its spacing or digits change
    const sy = Fe.height / Le.height, sx = sy;
    const dx = (Fe.left - Le.left) - (Ft.left - Lt.left), dy = (Fe.top - Le.top) - (Ft.top - Lt.top);
    el.animate({ transform: [`translate(${dx}px,${dy}px) scale(${sx},${sy})`, 'translate(0px,0px) scale(1,1)'] },
      { duration: o.dur, easing: o.ease, delay: o.delay || 0, fill: 'backwards' });
  };
  // the body's rows arrive one after another
  BX.reveal = (t, o = {}) => {
    const rows = [...t.querySelectorAll('.body .rw, .body .long')];
    rows.forEach((r, i) => r.animate([{ opacity: 0, transform: o.from || 'translateY(14px)' }, { opacity: 1, transform: 'none' }],
      { duration: o.dur || 440, easing: o.ease || 'cubic-bezier(.2,.8,.2,1)', delay: (o.delay || 0) + Math.min(i, o.max || 36) * (o.stagger != null ? o.stagger : 14), fill: 'backwards' }));
    return rows;
  };
  // scroll so an opened tile's head is in view (the motion covers the jump)
  BX.into = (t, pad = 72) => {
    const tr = R(toc), r = R(t), top = r.top - tr.top;
    if (top < pad - 4 || top > tr.height * 0.55) toc.scrollTop = Math.max(0, toc.scrollTop + top - pad);
  };
  // run a change of layout and animate every tile from where it was
  BX.go = (change, o = {}) => {
    const els = [BX.top, ...tiles].concat(o.track || []);
    const F = BX.measure(els);
    const old = new Map(tiles.map((t) => [t, BX.clone(t)]));
    if (o.hide) { const c = old.get(o.hide[0]); if (c) c.querySelectorAll(o.hide[1]).forEach((n) => (n.style.visibility = 'hidden')); }
    change();
    BX.layout();
    if (o.scroll) o.scroll();
    const L = BX.measure(els);
    const ctx = { F, L, old, ghosts: new Map() };
    [BX.top, ...tiles].forEach((el, i) => {
      const f = F.get(el), l = L.get(el); if (!f || !l) return;
      if (!f.width && !l.width) return;
      const spec = (o.spec && o.spec(el, f, l, ctx, i)) || {};
      if (spec.skip) return;
      const d = Object.assign({ dur: 640, ease: 'cubic-bezier(.16,1,.3,1)' }, o.base || {}, spec);
      if (!f.width) { el.animate([{ opacity: 0, transform: 'scale(.94)' }, { opacity: 1, transform: 'none' }], { duration: d.dur, easing: d.ease, delay: d.delay || 0, fill: 'backwards' }); return; }
      if (!l.width) { const g = BX.place(old.get(el), f); ctx.ghosts.set(el, g); g.animate([{ opacity: 1 }, { opacity: 0, transform: 'scale(.94)' }], { duration: d.dur * 0.6, easing: d.ease, delay: d.delay || 0, fill: 'both' }); return; }
      const resized = el !== BX.top && (Math.abs(f.width - l.width) > 1 || Math.abs(f.height - l.height) > 1);
      if (resized && !spec.noMorph) { const g = BX.place(old.get(el), f); ctx.ghosts.set(el, g); BX.morph(el, f, l, Object.assign({}, d, { ghost: g })); }
      else BX.move(el, f, l, d);
      if (spec.extra) spec.extra(el, f, l, ctx);
      ctx.end = Math.max(ctx.end || 0, d.dur + (d.delay || 0));
    });
    // the tile that opens or closes stays above the ones moving round it
    if (o.lift) o.lift.animate({ zIndex: [3, 3] }, { duration: ctx.end || 800 });
    if (o.after) o.after(ctx);
    return ctx;
  };
  // the + turns to a cross as part of the motion
  BX.turnIcon = (t, on, o) => {
    const svg = t.querySelector('.tg svg');
    svg.animate({ transform: [`rotate(${on ? 0 : 45}deg)`, `rotate(${on ? 45 : 0}deg)`] }, { duration: o.dur || 500, easing: o.ease || 'cubic-bezier(.16,1,.3,1)', delay: o.delay || 0, fill: 'backwards' });
  };
  BX.dist = (a, b) => { const x = (a.left + a.width / 2) - (b.left + b.width / 2), y = (a.top + a.height / 2) - (b.top + b.height / 2); return Math.hypot(x, y); };

  /* ── springs, as CSS linear() easing ─────────────────────── */
  BX.spring = ({ k = 170, c = 18, m = 1, v = 0 } = {}) => {
    const w0 = Math.sqrt(k / m), z = c / (2 * Math.sqrt(k * m));
    const x = (t) => {
      if (z < 1) { const wd = w0 * Math.sqrt(1 - z * z); return 1 - Math.exp(-z * w0 * t) * (Math.cos(wd * t) + ((z * w0 - v) / wd) * Math.sin(wd * t)); }
      return 1 - Math.exp(-w0 * t) * (1 + (w0 - v) * t);
    };
    let end = 0.25; for (let t = 0; t < 5; t += 1 / 120) if (Math.abs(x(t) - 1) > 0.0015) end = t;
    end = Math.min(5, end + 1 / 60);
    const n = Math.min(90, Math.max(24, Math.round(end * 40))), pts = [];
    for (let i = 0; i <= n; i++) pts.push(i === n ? 1 : +x((end * i) / n).toFixed(4));
    return { ease: `linear(${pts.join(',')})`, dur: Math.round(end * 1000) };
  };

  /* ── the cross-reference: lit, never dimmed, and recounted ─ */
  XR.init({ root: toc, wires: false, dimDefault: false, delay: 40 });
  STAGE.init({ toc, cover: document.querySelector('.cover') });
  const studyMarks = () => toc.querySelectorAll('.tile:not(.ghost) [data-study]');
  toc.addEventListener('xr:show', (ev) => {
    const key = ev.detail.key, mine = new Set(XR.studiesOf(key));
    studyMarks().forEach((n) => n.classList.toggle('st-on', mine.has(n.dataset.study)));
    tiles.forEach((t) => {
      const L = G[t.dataset.g].list;
      const n = L.filter((e) => e.key === key || XR.studiesOf(e.key).some((k) => mine.has(k))).length;
      t.classList.add('rc'); t.classList.toggle('rc0', !n);
      t.querySelector('.n').style.setProperty('--n', n);
      t.style.setProperty('--sh', (n / L.length).toFixed(3));
    });
  });
  toc.addEventListener('xr:clear', () => {
    toc.querySelectorAll('.st-on').forEach((n) => n.classList.remove('st-on'));
    tiles.forEach((t) => { t.classList.remove('rc', 'rc0'); t.querySelector('.n').style.setProperty('--n', G[t.dataset.g].list.length); t.style.setProperty('--sh', 0); });
  });

  /* ── the four lead figures take turns at rest ───────────── */
  const ff = [...bx.querySelectorAll('.tile[data-g=figures] .face .ff')];
  let fi = 0;
  if (ff.length) setInterval(() => {
    const t = ff[0].closest('.tile');
    if (BX.isOpen(t) || MO.scrub || MO.busy() || t.matches(':hover') || document.hidden) return;
    const a = ff[fi], b = ff[(fi = (fi + 1) % ff.length)];
    a.classList.remove('on'); b.classList.add('on');
    const e = { duration: 620, easing: 'cubic-bezier(.16,1,.3,1)' };
    b.querySelector('.en').animate({ transform: ['translateY(40%)', 'none'], opacity: [0, 1] }, e);
    b.querySelector('.sen').animate({ opacity: [0, 1] }, Object.assign({}, e, { delay: 120, fill: 'backwards' }));
  }, 4800);

  /* ── open and close ─────────────────────────────────────── */
  BX.toggle = (t, how) => {
    const M = window.MOVES && MOVES[V]; if (!M) return;
    const open = how != null ? how : !BX.isOpen(t);
    if (!open && !BX.isOpen(t)) return;
    MO.setLoop && how == null && MO.loop && MO.setLoop(false);
    MO.begin();
    BX.fxRect();
    if (open) M.open(t); else M.close(t);
    MO.end();
    BX.last = t;
  };
  BX.closeAll = () => { const o = tiles.filter(BX.isOpen); if (!o.length) return; const M = MOVES[V]; MO.begin(); BX.fxRect(); (M.closeAll ? M.closeAll(o) : M.close(o[0])); MO.end(); };
  bx.addEventListener('click', (e) => {
    const t = e.target.closest('.tile'); if (!t || t.classList.contains('ghost')) return;
    if (e.target.closest('.tg') || !BX.isOpen(t) || t.classList.contains('mini')) BX.toggle(t);
  });
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && !e.defaultPrevented) BX.closeAll(); });
  MO.replay = () => {
    const t = BX.last || tiles[1];
    if (BX.isOpen(t)) { BX.toggle(t, false); MO.flush(); }
    BX.toggle(t, true);
  };
  MO.cycle = () => {
    const t = BX.last || tiles[1];
    BX.toggle(t, !BX.isOpen(t));
    return (MO.T / MO.rate) + (BX.isOpen(t) ? 1400 : 900);
  };
  MO.palName = () => PALN[html.dataset.pal];
  MO.palette = () => { html.dataset.pal = PALS[(PALS.indexOf(html.dataset.pal) + 1) % PALS.length]; MO.setRate(MO.rate); };
  // with a look, the deck's last button names the look and P goes to the next one
  if (LOOK) {
    MO.palName = () => LOOKS.defs[LOOK].name;
    MO.palette = () => { const L = LOOKS.order, q = new URLSearchParams(location.search); q.set('look', L[(L.indexOf(LOOK) + 1) % L.length]); location.search = q.toString(); };
  }

  addEventListener('resize', () => { MO.flush(); BX.layout(); BX.fxRect();
    requestAnimationFrame(() => { BX.layout(); BX.fxRect(); }); }); // and once more when the grid has its new columns: a window snapped from four to two kept an open card at its old height
  BX.start = () => {
    BX.layout(); BX.fxRect();
    const want = Q.get('open'); const t = want && tiles.find((x) => x.dataset.g === want);
    if (t) { BX.toggle(t, true); MO.flush(); }
    if (document.fonts) document.fonts.ready.then(() => { BX.layout(); STAGE.redraw && STAGE.redraw(); });
    html.classList.add('ready');
  };
  if (LOOK) LOOKS.start(BX, LOOK, H);
})();
