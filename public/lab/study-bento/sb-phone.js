/* A case study's bento on a phone (30 Dec 2026, his pick: "Rebuild the bento boards for phones"). The desk's board is a set of pages, each one
   screen; a phone gets the same cards on the phone index's own margins and corners. Nothing is written twice: the words, the pictures and the
   parts are the board's own (SB.BOARDS), and this only lays them out. It is a set of slides (30 Dec 2026, his "on desktop it's more like pages
   ... it's almost slide show'ish and stays in frame - can we pull that off in the mobile versions?"): each fills the screen, one swipe is one
   slide, and the one you leave steps back in its place while the next comes up over it. A phone on its side is too short for that and keeps the
   one long column, and so does ?slides=0:
   - the first screen is the desk's: the picture, and the study's lines under it, one at a time. A tap on the words goes to the next line
   - then the story, what the job was and the tech specs, then each page's cards in their order, and the next case study at the end
   - a picture stands at its own shape, so nothing is cut that the desk shows whole; two narrow ones share a row. Words set the height of their card
   - a card is made shortly before it scrolls in, and its moving part runs only while it can be seen
   Loaded on phones only (crossref2.html), after the studies. */
(function () {
  const SB = window.SB; if (!SB || !SB.kit) return;
  const { el, glyph, still, EZ, OUT, arr, H, APPS } = SB.kit, SZ = window.KXP || {}, KXM = window.KXM || {};
  const cross = '<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M2.4 2.4l7.2 7.2M9.6 2.4L2.4 9.6"/></svg>';
  const cap = (v, a, b) => Math.max(a, Math.min(b, v)), GAP = 10, NOMW = 880, NOMR = [0, 235, 470, 705, 830];
  /* 'study/name' of one of the boards' pictures, whatever size of it the desk uses, and its shape */
  const name = (u) => { const m = /\/study-bento\/p\/([^/]+)\/(?:full\/)?([^/.]+)\./.exec(u || ''); return m ? [m[1], m[2]] : u ? ['', u.replace(/@\d+(?=\.)/, '')] : null; };
  const shape = (u) => { const n = name(u), s = n && (SZ[n[0]] || {})[n[1]]; return s ? s[0] / s[1] : 0; };
  const deskShape = ([, w, r, h]) => { const y = (n) => { const i = Math.floor(n); return n > i ? NOMR[i] + (NOMR[i + 1] - NOMR[i]) * (n - i) : NOMR[i]; }; return (w * (NOMW + GAP) / 12 - GAP) / (y(r + h) - y(r) - GAP); };
  /* what a few cards need said about them on a phone. A: the shape the card takes; cap: its caption stands under the picture and not on it;
     still: it stays on its first picture, the one its note is about; cols: a set of tiles in this many columns; own: it keeps its own time.
     hero: the first picture at this shape, where a taller one would cut a name; lt: a picture with lettering across it, never cut to fill a slide; to: a note that goes with another page's; next: the same, where it stands at the end of the study before */
  const FIX = {
    'hill-country-oak': { hero: 1.6, next: 1.45, 'ref/a': { lt: 1 }, 'type/a': { lt: 1 } }, 'you-by-sally': { 'swatch/b': { lt: 1 } }, 'neiman-marcus': { 'type/a': { lt: 1 } }, 'branding-graphics': { 'window/a': { lt: 1 } }, 'black-white-type': { 'step/f1': { to: 'bench' } }, 'jeffrey-ecommerce': { next: 1.3, 'floor/e': { lt: 1 },  'home/a': { A: 1.62 }, 'home/b': { A: 1.62, still: 1 } }, 'sally-design-system': { next: 1.6, 'mail/a': { A: .6, cap: 54 }, 'mail/b': { A: .6, cap: 54 }, 'mail/c': { A: .84, cap: 54 }, 'kit/a': { A: 1.62 } },
    'loved-by-nordstrom': { 'place/b': { A: 2.7 } }, 'capitan-boot-co': { 'type/b': { A: 1.44 } }, 'nordstrom-beauty': { 'hub/c': { lt: 1 }, 'draw/a': { A: 1.37 } }, 'nordstrom-personalization': { 'shop/d': { A: 4.4 } }, 'nordstrom-framework': { 'names/a': { A: 1.9 } }, sizzle: { 'code/b': { A: 1.5 }, 'cuts/a': { A: .78, cols: 3 }, 'photos/a': { A: .6, vw: 430 } }, arc: { 'time/a': { A: 1.02 } }, dsc: { next: 1.4, 'site/b': { lt: 1 }, 'ask/b': { full: 1, lt: 1 }, 'week/a': { own: 1 }, 'ok/b': { A: 900 / 1150, whole: 1 }, 'ask/s': { full: 1 } }, chalet: { 'mix/b': { A: 1.15 } }, 'robert-rodriguez': { 'type/b': { full: 1 } },
  };
  /* what a card is: words, one picture (img), or a part of its own */
  const kind = (html) => { const one = /^<div class="kx-mv"><img src="([^"]+)"[^>]*><\/div>/.exec(html);
    if (/class="sb-mv"/.test(html)) return { k: 'photo' };
    if (one) return { k: 'pic', src: one[1], words: html.length > one[0].length };
    if (/class="sb-(ld|tx|fc)\b/.test(html) && !/<(img|svg|canvas|iframe)\b/.test(html.replace(/<i class="sb-chip">.*?<\/i>/g, ''))) return { k: 'text' };
    const stack = /^<div class="kx-f /.test(html) ? [...html.matchAll(/<img src="([^"]+)"/g)].map((m) => m[1]) : [];
    return { k: 'part', stack: stack.length > 1 ? stack : null }; };

  /* how long since the last push of the wheel, wherever on the page it landed */
  const WH = { t: -1e9, gap: 1e9 }; addEventListener('wheel', (e) => { WH.gap = e.timeStamp - WH.t; WH.t = e.timeStamp; }, { capture: true, passive: true });

  const phone = (container, k, o) => {
    const D = SB.BOARDS[k], ST = D.STORY, root = el('sb sbp'), col = el('sbp-col'), bar = el('sbp-x'); let W = 0, V = 0, dead = false, up = false;
    root.dataset.k = k; container.classList.add('sb-room'); root.append(bar, col); container.appendChild(root);
    const cards = [], x = document.createElement('button'); x.type = 'button'; x.setAttribute('aria-label', 'Close'); x.innerHTML = `<span>${cross}</span>`; x.addEventListener('click', (e) => { e.stopPropagation(); if (o.onClose) o.onClose(); }); bar.appendChild(x);
    const mk = (id, d, host, page) => { const e = document.createElement('div'); e.className = 'sb-c ' + (d.cls || '').replace(/\bsb-cor\b/, ''); e.dataset.c = id; if (page) e.dataset.p = page; const n = el('sb-in'); e.appendChild(n); host.appendChild(e); const c = { id, d, el: e, in: n, page }; cards.push(c); return c; };
    const box = (c, w, h) => { c.w = w; c.h = h; c.el.style.width = w + 'px'; c.el.style.height = h ? h + 'px' : ''; c.in.style.width = w + 'px'; c.in.style.height = h ? h + 'px' : ''; };
    const size = (c) => { if (!c.up || !c.d.size) return; if (c.kind.k === 'photo') return photo(c); const fx = fix(c); if (fx.cap) { c.el.classList.add('sbp-cap'); c.el.style.setProperty('--cap', fx.cap + 'px'); } if (fx.whole) c.el.classList.add('sbp-whole'); if (fx.cols) return tiles(c, fx.cols); try { c.d.size(c.in, c.w, c.h || c.el.offsetHeight); } catch (e) { console.error(k, c.page, c.id, e); }
      if (fx.vw) { const d = c.in.querySelector('.kx-de'); d._f = () => { const f = d.querySelector('iframe'), z = c.w / fx.vw; if (f) f.style.cssText = `width:${fx.vw}px;height:${c.h / z}px;transform:scale(${z});left:0;top:0`; }; d._f(); }
      c.in.querySelectorAll('.sb-ld').forEach((n) => { if (c.kind.k !== 'text') { n.style.fontSize = +n.dataset.max > 20 ? 'var(--sbp-3)' : 'var(--sbp-2)'; } }); };
    const tiles = (c, n) => { const X = [...c.in.children], g = 8, w = (c.w - g * (n - 1)) / n, rows = Math.ceil(X.length / n), h = (c.h - g * (rows - 1)) / rows; X.forEach((x, i) => { x.style.cssText = `left:${(i % n) * (w + g)}px;top:${Math.floor(i / n) * (h + g)}px;width:${w}px;height:${h}px;visibility:${x.style.visibility}`; }); };
    /* a photo page: the whole photo, as wide as the card. One too wide for that keeps its slide */
    const photo = (c) => { const m = c.in.querySelector('.sb-mv'), A = c.A, w = c.w, h = c.h, PW = Math.max(w, h * A), PH = PW / A, cl = (v, lo) => Math.min(0, Math.max(lo, v)), at = c.in._at = ([x, y]) => `translate(${cl(w / 2 - x * PW, w - PW).toFixed(1)}px, ${cl(h / 2 - y * PH, h - PH).toFixed(1)}px)`; at.v = w / PW; m.style.cssText = `--v:${at.v.toFixed(4)};width:${PW}px;height:${PH}px;transform:${at([.5, .5])}`; };

    /* ── the first screen: the picture and the lines ── */
    /* a picture is asked for once its card has a size: the phone copy (scripts/phone-board-pics.mjs) unless the card shows it closer than that */
    const keep = (r) => r.querySelectorAll('img[src]').forEach((i) => { const u = i.getAttribute('src'), n = name(u); if (n && n[0] && (KXM[n[0]] || []).includes(n[1])) { i.dataset.p = u; i.removeAttribute('src'); } });
    const pick = (r) => r.querySelectorAll('img[data-p]').forEach((i) => { const u = i.dataset.p, n = name(u), w = i.offsetWidth * Math.min(3, devicePixelRatio || 1); i.src = w && w <= 1420 ? `/lab/study-bento/p/${n[0]}/m/${n[1]}.avif` : u; i.removeAttribute('data-p'); });
    const B = { show() {}, now() {} }, hero = mk('os', D.rest.os, col), S = D.story, say = mk('say', SB.kit.sayCard(ST), col); hero.kind = { k: 'hero' }; say.kind = { k: 'say' };
    { /* the first picture first; the other lines' pictures wait until it is in */
      const t = document.createElement('template'); t.innerHTML = D.rest.os.html(); t.content.querySelectorAll('.kx-sc:not([data-s="os"]) img, .sb-scr img:not(:first-child)').forEach((i) => { i.dataset.later = i.getAttribute('src'); i.removeAttribute('src'); }); const id = t.content.querySelector('.sb-id'); hero.sub = id && id.querySelector('span') ? id.querySelector('span').textContent : ''; if (id) id.remove(); /* the name stands over the picture, not on it: a phone shows another part of the photo than the one it was placed for */
      hero.hd = el('sbp-hd', `<h3>${D.NAMES.os}</h3>`); hero.el.prepend(hero.hd); t.content.querySelectorAll('.kx-sc[data-s="os"]').forEach(keep); hero.in.appendChild(t.content); hero.up = true; }
    say.in.innerHTML = say.d.html(); say.up = true;
    const wd = (t, c) => (t ? t.split(' ').map((w) => `<span class="w${c}">${w}</span>`).join(' ') : ''), words = (n) => `${wd(ST[n][2], '')} ${wd(ST[n][3], ' g')}`;
    say.in.querySelector('.sb-tx').innerHTML = words(0); const label = (n) => (n ? ST[n][1] : hero.sub || ST[0][1]); say.in.querySelector('h4').textContent = label(0);
    const sayH = () => { const m = el('sb-tx'); m.style.cssText = 'visibility:hidden;position:absolute;left:16px;right:16px;font-size:var(--sbp-3)'; say.in.style.width = W + 'px'; say.in.appendChild(m); const h = Math.max(...S.map((n) => { m.innerHTML = words(n); return m.offsetHeight; })); m.remove(); return Math.ceil(h) + 46 + 40; };
    const T = (() => { let n = 0, t = 0, on = false; const beat = () => 2000 + 215 * (ST[S[n]][2] + ' ' + ST[S[n]][3]).trim().split(' ').length;
      const pg = () => say.in.querySelectorAll('.sb-pg button').forEach((b, i) => { const u = b.firstChild; u.getAnimations().forEach((q) => q.cancel()); b.classList.toggle('on', i === n); if (i === n && on && !still()) u.animate([{ transform: 'scaleX(0)' }, { transform: 'none' }], { duration: beat(), fill: 'both' }); });
      const next = () => { clearTimeout(t); pg(); if (on && !still()) t = setTimeout(() => { if (document.hidden) next(); else set((n + 1) % S.length); }, beat()); };
      const set = (m) => { if (m !== n) { n = m; const a = ST[S[n]][0], e = say.in, p = e.querySelector('.sb-tx:not(.out)'), z = p.cloneNode(false); B.show(D.scene ? D.scene(a) : a); z.innerHTML = words(S[n]); e.querySelector('h4').textContent = label(S[n]); p.classList.add('out'); e.insertBefore(z, p);
          if (still()) p.remove(); else { p.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(-14px)' }], { duration: 230, easing: 'cubic-bezier(.4,0,.8,.6)', fill: 'forwards' }).finished.then(() => p.remove(), () => p.remove()); [...z.children].forEach((w, i) => w.animate([{ opacity: 0, transform: 'translateY(.5em)' }, { opacity: 1, transform: 'none' }], { duration: 460, delay: 150 + i * 15, easing: OUT, fill: 'backwards' })); } } next(); };
      return { on() { if (on) return; on = true; next(); }, off() { on = false; clearTimeout(t); }, step() { set((n + 1) % S.length); }, to: set }; })();
    say.el.addEventListener('click', (e) => { const b = e.target.closest('.sb-pg button'); if (b) T.to(+b.dataset.n); else T.step(); });

    /* ── the rest, in rows ── */
    let grp = 'os'; const rows = [], heroPic = hero.in.querySelector('.kx-sc[data-s="os"] .kx-pic .kx-mv img'), seen = new Set(heroPic ? [(name(heroPic.dataset.p || heroPic.getAttribute('src')) || []).join('/')] : []);
    const row = (list) => { const r = el('sbp-row'); col.appendChild(r); const R = { el: r, pg: grp, c: list.map(([id, d, kn, pg]) => { const c = mk(id, d, r, pg); c.kind = kn; if (kn.k === 'text') { c.el.classList.add('sbp-t'); c.in.innerHTML = d.html().replace('>Click any', '>Tap any'); c.up = true; if (id === 'blk') c.in.querySelector('h4').remove(); if (d.app != null) { const a = APPS[d.app]; c.el.style.setProperty('--ab', a[2]); c.el.style.setProperty('--af', a[3]); c.in.prepend(glyph(34, .74, 'q').set(a[1])); } const hue = big(d) && (SB.HUES[k] || {})[pg]; if (hue && !pale(hue[0])) { c.el.style.setProperty('--bg', hue[0]); c.el.style.setProperty('--fg', hue[1] || '#F3EDE4'); c.el.style.setProperty('--g', `color-mix(in srgb, ${hue[1] || '#F3EDE4'} 68%, transparent)`); } } return c; }) }; rows.push(R); return R; };
    const pale = (c) => { const m = /^#(..)(..)(..)$/.exec(c); return m && m.slice(1).every((x) => Math.abs(parseInt(x, 16) - 229) < 12); }; /* the ground's own gray would leave a card without edges */
    /* a page's own sentence stands in the page's color, the ones the desk gives the left side (HUES) */
    const big = (d) => !d.cls && /data-max="25"/.test(d.html()), O = D.open.os.cells, tx = (d) => ({ ...d, size: null }), KT = { k: 'text' };
    row([['blk', tx(O.blk), KT, 'os']]); row([['did', tx(O.did), KT, 'os'], ...(O.tech ? [['tech', tx(O.tech), KT, 'os']] : O.built ? [['built', tx(O.built), KT, 'os']] : [])]);
    D.order.slice(1).forEach((id) => { const P = D.open[id]; if (!P) return; grp = id; let drop = null, hold = null, small = null; const L = [], flush = () => { if (hold) L.push([hold]); if (small) L.push([small]); hold = small = null; };
      Object.entries(P.cells).filter(([n, d]) => n !== 'next' && !d.study && !d.go).sort(([, a], [, b]) => Math.floor(a.c[2]) - Math.floor(b.c[2]) || a.c[0] - b.c[0]).forEach(([n, d]) => { const html = d.html ? d.html() : '', kn = kind(html);
        if (id === 'spec' && n === 'rows') { flush(); L.push([[n, d, { k: 'spec' }, id]]); return; }
        if (kn.k === 'photo') { const u = /<img src="([^"]+)"/.exec(html)[1]; kn.src = u; kn.A = shape(u) || 1.5; }
        if (kn.k === 'pic') kn.A = shape(kn.src); const key = kn.src && (name(kn.src) || []).join('/'); if (key) { if (seen.has(key)) { drop = drop || [n, d, kn, id]; return; } seen.add(key); }
        /* a set of pictures that take turns has their shape, so none is cut; one that shows only what a set above it shows is left out */
        if (kn.stack) { const all = kn.stack.map((u) => (name(u) || []).join('/')), sh = kn.stack.map(shape).filter(Boolean).sort((a, b) => a - b); if (all.every((u) => seen.has('set:' + u))) { drop = drop || [n, d, kn, id]; return; } all.forEach((u) => seen.add('set:' + u)); kn.A = sh[sh.length >> 1] || 0; }
        const it = [n, d, kn, id];
        /* small parts that stood side by side on the desk still do: the apps, a palette's colors */
        if (d.app != null || (kn.k === 'part' && d.c[1] <= 3 && !/class="(kx-n|kx-de)/.test(html))) { if (small) { L.push([small, it]); small = null; } else { flush(); small = it; } return; }
        if (small) flush(); const thin = kn.k === 'pic' && kn.A && kn.A < 1.2 && !((FIX[k] || {})[id + '/' + n] || {}).full;
        if (thin) { if (hold) { L.push([hold, it]); hold = null; } else hold = it; return; }
        flush(); L.push([it]); }); flush();
      /* a page whose pictures were all seen before keeps one: its note is about it */
      if (drop && L.length && L.every((r) => r[0][2].k === 'text')) L.unshift([drop]);
      /* a page that already has a large picture sets its last narrow one beside its note, unless the note names something of its own to look at */
      const pics = L.filter((r) => r[0][2].k !== 'text'), lone = pics.length > 1 && [...L].reverse().find((r) => r.length === 1 && r[0][2].k === 'pic' && r[0][2].A && r[0][2].A < 1.2 && !((FIX[k] || {})[id + '/' + r[0][0]] || {}).full), f = lone && L.find((r) => r[0][0] === 'f1' && r[0][2].k === 'text' && !/<h4/.test(r[0][1].html()) && r[0][1].html().replace(/<[^>]*>/g, '').length < 78);
      if (f) { lone.push(f[0]); L.splice(L.indexOf(f), 1); }
      /* a note with a heading (Pendants) read as the caption of whatever picture came before it: the page's sentence stands between them */
      const i1 = L.findIndex((r) => r.length === 1 && r[0][0] === 'f1' && r[0][2].k === 'text' && /<h4/.test(r[0][1].html())), is = L.findIndex((r) => r.length === 1 && r[0][0] !== 'f1' && r[0][2].k === 'text' && big(r[0][1])); if (i1 > 0 && is >= 0 && is < i1 - 1 && L[i1 - 1][0][2].k !== 'text') L.splice(i1 - 1, 0, L.splice(is, 1)[0]);
      L.forEach(row); });

    /* ── the next case study ── */
    let nextEl = null; if (o.next) { const nk = o.next.k, s = (window.DENSITY && DENSITY.study ? DENSITY : window.D || {}).study, f = s && s(nk) && s(nk).lead, pic = nk === 'sizzle' ? '/lab/board-thumbs/sizzle/cuts@768.webp' : f && (f.t768 || f.t384 || f.src), e = document.createElement('button'); e.type = 'button'; e.className = 'sb-c sbp-next'; e._big = nk !== 'sizzle' && f && f.src;
      e.innerHTML = `${pic ? `<span class="p"><img src="${pic}" alt="" loading="lazy" decoding="async" onload="const a=this.naturalWidth/this.naturalHeight;this.parentNode.style.aspectRatio=Math.max(1.05,Math.min(1.8,a))"></span>` : ''}<span class="t"><small>Next case study</small><b>${((SB.BOARDS[nk] || {}).NAMES || {}).os || o.next.t}</b></span><span class="a">${arr(0)}</span>`; e.addEventListener('click', () => o.onNext && o.onNext(nk)); col.appendChild(e); nextEl = e; }

    /* ── sizes ── */
    const fix = (c) => (FIX[k] || {})[c.page + '/' + c.id] || {};
    const heightOf = (c, w) => { const kn = c.kind, fx = fix(c); if (fx.A) return w / fx.A; if (kn.stack && kn.A) return w / cap(kn.A, .8, 1.8); const d = deskShape(c.d.c || [0, 12, 0, 2]); if (kn.k === 'text') return 0; if (kn.k === 'spec') return 0;
      if (kn.k === 'photo') { c.A = kn.A; return w / cap(kn.A, .7, 1.9); } if (kn.k === 'pic' && kn.A) return w / (kn.A < .6 ? cap(d, .8, 1.3) : cap(kn.A, .72, 2)); const set = c.set == null ? (c.set = (/class="kx-n"/.test(c.d.html()) ? 2 : /class="kx-(bx|on)|sb-dm/.test(c.d.html()) ? 1 : 0)) : c.set; return w / (set === 2 ? 1.9 : cap(d, .8, set ? 1.6 : 1.25)); };
    const heroSrc = heroPic && (heroPic.dataset.p || heroPic.getAttribute('src'));
    const layC = () => { const cs = getComputedStyle(col); W = Math.round(col.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight)); V = container.clientHeight; if (!W) return;
      const sh = sayH(); say.el.style.height = ''; const A = heroPic ? shape(heroSrc) || 1.5 : 1.5, hh = hero.hd.offsetHeight, room = V - 12 - hh - GAP - sh - 66, HA = (FIX[k] || {}).hero; box(hero, W, Math.round(HA ? W / HA : cap(room, Math.min(W / 1.25, V * (V < 600 ? .45 : .6)), Math.min(W * 1.25, W / Math.min(A, 1) , V * .72)))); hero.in.style.top = hh + 'px'; hero.el.style.height = hh + hero.h + 'px'; box(say, W, sh);
      rows.forEach((R) => { const n = R.c.length; if (n === 1) { const c = R.c[0], h = heightOf(c, W); box(c, W, Math.round(h)); return; }
        if (R.c[0].kind.k === 'text') { const w = (W - GAP) / 2; R.c.forEach((c) => box(c, w, 0)); return; } if (R.c[0].kind.k === 'part') { const w = (W - GAP) / 2; R.c.forEach((c) => box(c, w, Math.round(w / 1.1))); return; }
        if (R.c[1].kind.k === 'text') { const w = (W - GAP) / 2; box(R.c[0], w, Math.round(w / cap(R.c[0].kind.A, .68, 1.2))); box(R.c[1], w, 0); return; }
        const a = R.c.map((c) => cap(c.kind.A, .48, 1.2)), sum = a[0] + a[1], w0 = Math.round((W - GAP) * cap(a[0] / sum, .4, .6)), h = Math.round((W - GAP) / sum); box(R.c[0], w0, h); box(R.c[1], W - GAP - w0, h); });
      cards.forEach((c) => { if (c === hero || c === say) { try { c.d.size && c.d.size(c.in, c.w, c.h); } catch (e) { console.error(k, c.id, e); } } else if (c.kind.k === 'spec') spec(c); else size(c); }); };

    /* ── slides ── a stage that stays in the frame while the page scrolls under it: one step of scroll for each slide, and the browser's own
       snap brings a swipe to rest on one. Every page of the desk becomes one, two or three slides: its pictures and its words are shared out so
       each slide has something to look at and is full, a picture giving or taking a little at its edges, between its own shape and the desk's */
    const G = (() => {
      const stage = el('sbp-st'), rail = el('sbp-rl'), steps = el('sbp-sp'); rail.setAttribute('aria-hidden', 'true'); const S = []; let i = 0, sig = '', room = 0, busy = 0;
      const text = (R) => R.c.every((c) => c.kind.k === 'text');
      const natural = (R, w) => { R.c.forEach((c) => box(c, R.c.length > 1 ? Math.floor((w - GAP) / 2) : w, 0)); return Math.max(...R.c.map((c) => c.el.offsetHeight)); };
      /* how low, how high and how tall by itself a row of pictures or parts can stand */
      const range = (R) => { const r = range0(R), c = R.c[0], fx = fix(c), tight = W > 640 || room < 520; if (tight && !fx.lt && !fx.cap) r[0] = Math.min(r[0], r[1] * (W > 640 ? .55 : fx.whole ? .78 : .68)); return r; };
      const range0 = (R) => { const c = R.c[0], fx = fix(c), kn = c.kind, desk = W / deskShape(c.d.c || [0, 12, 0, 2]);
        if (R.c.length > 1) { let h; if (kn.k === 'part') { h = (W - GAP) / 2 / 1.1; return [h * .8, h, h * 1.4]; } if (R.c[1].kind.k === 'text') { h = (W - GAP) / 2 / cap(kn.A, .68, 1.2); const w = (W - GAP) / 2; box(R.c[1], w, 0); return [Math.max(h * .85, R.c[1].el.offsetHeight), Math.max(h, R.c[1].el.offsetHeight), h * 1.3]; }
          const a = R.c.map((q) => cap(q.kind.A, .48, 1.2)); h = (W - GAP) / (a[0] + a[1]); return [h * .84, h, h * 1.55]; }
        const h = heightOf(c, W); if (fx.lt) return [h * .96, h, h * 1.1]; if (fx.whole || fx.cap) return [h * .97, h, h * 1.04]; if (fx.A) return [h * .93, h, h * 1.12];
        if (kn.k === 'photo' || ((kn.k === 'pic' || kn.stack) && kn.A)) return [Math.min(h, desk) * .88, h, Math.max(h, desk) * 1.45];
        return [h * .84, h, h * 1.4]; };
      /* one slide's heights, and how far they are from what each of its rows would choose */
      const fill = (list) => { const t = list.filter((q) => q.t), v = list.filter((q) => !q.t), side = W > 640 && t.length > 1, th = side ? Math.max(...t.map((q) => q.n2[t.length])) : 0, lines = v.length + (side ? 1 : t.length), space = room - GAP * (lines - 1);
        const T1 = side ? th : t.reduce((a, q) => a + q.n, 0), lo = v.reduce((a, q) => a + q.r[0], 0), I = v.reduce((a, q) => a + q.r[1], 0), hi = v.reduce((a, q) => a + q.r[2], 0), left = space - T1; let cost = .75, spare = 0, h;
        if (lo > left) { if (list.length > 1) return null; return { cost: 3, h: [v.length ? lo : T1], tall: true }; }
        if (left <= I) { const f = I - lo ? (I - left) / (I - lo) : 0; h = v.map((q) => q.r[1] - (q.r[1] - q.r[0]) * f); cost += f * f * .7; }
        else { const f = hi > I ? Math.min(1, (left - I) / (hi - I)) : 0; h = v.map((q) => q.r[1] + (q.r[2] - q.r[1]) * f); spare = Math.max(0, left - hi); cost += f * f * .5; if (spare > 4 && !t.length) { const g = v.filter((q) => q.bleed), gh = v.reduce((a, q, n) => a + (q.bleed ? h[n] : 0), 0); if (g.length && spare < gh * .9) { h = h.map((x, n) => (v[n].bleed ? x * (1 + spare / gh) : x)); cost += .9 * spare / room; spare = 0; } } cost += (spare > 4 ? (t.length ? 1.6 : 5) * spare / room : 0); }
        if (!v.length) cost += 4; if (t.length > 2) cost += .5 * (t.length - 2); if (v.length > 2) cost += .4;
        const x = t.length ? spare / (side ? 1 : t.length) : 0, out = new Map(); v.forEach((q, n) => out.set(q, h[n])); t.forEach((q) => out.set(q, (side ? th : q.n) + x)); return { cost, out, side, gap: t.length ? 0 : spare }; };
      /* every way to share a page's pictures and words over slides, both kept in their order; the cheapest wins */
      const share = (rs) => { const v = rs.filter((q) => !q.t), t = rs.filter((q) => q.t); let best = null; const memo = {}; const f = (a, b, c, d) => { const key = [a, b, c, d].join(); return key in memo ? memo[key] : (memo[key] = fill([...v.slice(a, b), ...t.slice(c, d)])); };
        const go1 = (a, c, cost, acc) => { if (best && cost >= best.cost) return; if (a === v.length && c === t.length) { best = { cost, acc }; return; }
          for (let b = Math.min(v.length, a + 3); b >= a; b--) for (let d = c; d <= t.length; d++) { if (b === a && d === c) continue; const q = f(a, b, c, d); if (q) go1(b, d, cost + q.cost, [...acc, { rows: [...v.slice(a, b), ...t.slice(c, d)], ...q }]); } };
        go1(0, 0, 0, []); return best.acc; };
      const can = () => container.clientHeight >= 500 && !/[?&]slides=0\b/.test(location.search);
      const lay = () => { W = Math.round(container.clientWidth - 24); V = container.clientHeight; if (!W) return; const tb = document.querySelector('#tabs'), tr = tb && tb.getBoundingClientRect(), foot = tr && tr.height && tr.top > innerHeight * .6 ? innerHeight - tr.top + 10 : 66; room = Math.floor(V - 12 - foot); root.classList.toggle('sbp-sm', room < 520);
        /* the first time, everything is measured where it can be: in the column, which is hidden, every note was no height at all, and the slides were shared out twice */
        let first = null; if (!S.length) { first = el('sbp-sl on'); first.append(hero.el, say.el, ...rows.map((R) => R.el)); stage.appendChild(first); }
        const keepAt = i, plan = [{ rows: [], first: true }];
        const groups = []; rows.forEach((R) => { const to = fix(R.c[0]).to, g = to ? groups.find((q) => q[0].R.pg === to) : groups[groups.length - 1]; if (g && (to || g[0].R.pg === R.pg)) g.push({ R }); else groups.push([{ R }]); });
        groups.forEach((g) => { g.forEach((q) => { q.t = text(q.R); if (q.t) { q.R.c.forEach((c) => ['--sbp-2', '--sbp-3'].forEach((v) => c.el.style.removeProperty(v))); q.n = natural(q.R, W); if (W > 640) q.n2 = [0, q.n, 2, 3, 4, 5].map((n, m) => (m < 2 ? q.n : natural(q.R, Math.floor((W - GAP * (m - 1)) / m)))); } else if (q.R.c[0].kind.k === 'spec') q.spec = true; else { q.r = range(q.R); const c = q.R.c[0], fx = fix(c); q.bleed = q.R.c.every((c) => c.kind.k === 'photo' || c.kind.k === 'pic' && c.kind.A) && !fx.A && !fx.whole && !fx.cap && !fx.lt; } });
          if (g[0].R.pg === 'os') { /* the story has a slide to itself, set as large as fits */ const c = g[0].R.c[0], rest = g.slice(1).reduce((a, q) => a + q.n + GAP, 0); let z = W > 640 ? 38 : 29; for (; z > 17; z--) { c.el.style.setProperty('--sbp-3', z + 'px'); if (natural(g[0].R, W) <= room - rest) break; } g[0].n = natural(g[0].R, W); const out = new Map(); g.forEach((q, n) => out.set(q, n ? q.n : Math.max(q.n, room - rest))); plan.push({ rows: g, out }); return; }
          const sp = g.find((q) => q.spec); if (sp) plan.push({ rows: [sp, ...g.filter((q) => q.t)], spec: true }); const rs = g.filter((q) => !q.spec && !(sp && q.t)); if (rs.length) plan.push(...share(rs)); });
        if (nextEl) plan.push({ rows: [], last: true });
        /* the slides themselves are only made again when what is on them has changed */
        const now = plan.map((p) => (p.first ? 'first' : p.last ? 'last' : p.rows.map((q) => rows.indexOf(q.R)).join('.'))).join('|');
        if (now !== sig) { sig = now; S.forEach((q) => q.el.remove()); S.length = 0; rail.textContent = steps.textContent = ''; plan.forEach((p) => { const e = el('sbp-sl'), sp = document.createElement('i'), items = p.first ? [hero.el, say.el] : p.last ? [nextEl] : p.rows.map((q) => q.R.el); items.forEach((n) => e.appendChild(n)); stage.insertBefore(e, rail); steps.appendChild(sp); rail.appendChild(document.createElement('i')); S.push({ el: e, sp, items, rows: p.rows.map((q) => q.R), cards: p.first ? [hero, say] : p.rows.flatMap((q) => q.R.c), extra: 0, y: 0 }); }); }
        if (first) first.remove();
        /* sizes */
        const hh = hero.hd.offsetHeight, sh = sayH(), HA = (FIX[k] || {}).hero, h0 = room - GAP - hh - sh, h1 = Math.round(HA ? Math.min(h0, W / HA) : h0); say.el.style.height = ''; box(hero, W, h1); hero.in.style.top = hh + 'px'; hero.el.style.height = hh + h1 + 'px'; box(say, W, sh + h0 - h1);
        plan.forEach((p, n) => { const s = S[n]; s.spec = p.spec; s.el.style.setProperty('--gap', Math.round((p.gap || 0) / 2) + 'px'); if (!p.rows.length) return; const m = p.rows.filter((q) => q.t).length, tw = p.side ? Math.floor((W - GAP * (m - 1)) / m) : W; let used = 0;
          p.rows.forEach((q, j) => { const R = q.R, w = q.t ? tw : W; if (q.spec) { box(R.c[0], W, 0); return; } let h = p.out ? p.out.get(q) : p.spec ? q.n : p.h[j]; if (q.t && R.c.length === 1) { /* a note with room to spare is set larger */ const e = R.c[0].el; if (R.pg !== 'os') for (const [least, z] of [[2.6, '32px'], [2, '27px'], [1.6, '24px'], [1.3, '21px']]) { if (h < q.n * least) continue; e.style.setProperty('--sbp-2', z); e.style.setProperty('--sbp-3', z); if (natural(R, w) <= h * .8) break; e.style.removeProperty('--sbp-2'); e.style.removeProperty('--sbp-3'); } } h = Math.floor(h); used += h;
            if (R.c.length === 1) { const c = R.c[0]; if (c.kind.k === 'photo') c.A = c.kind.A; box(c, w, h); return; }
            const a = R.c.map((c) => cap(c.kind.A || 1, .48, 1.2)), even = q.t || R.c.some((c) => c.kind.k === 'text' || c.kind.k === 'part'), w0 = even ? Math.floor((w - GAP) / 2) : Math.round((W - GAP) * cap(a[0] / (a[0] + a[1]), .4, .6)); box(R.c[0], w0, h); box(R.c[1], w - GAP - w0, h); }); });
        if (nextEl) { nextEl.style.width = W + 'px'; nextEl.style.height = room + 'px'; const NA = (FIX[o.next.k] || {}).next, P = nextEl.querySelector('.p'); if (P && NA) { nextEl.classList.add('sbp-nx'); P.style.height = Math.min(room - 110, Math.round(W / NA)) + 'px'; } }
        cards.forEach((c) => { if (c === hero || c === say) { try { c.d.size && c.d.size(c.in, c.w, c.h); } catch (e) { console.error(k, c.id, e); } } else if (c.kind.k === 'spec') { if (c.up) spec(c); } else size(c); });
        stage.style.height = V + 'px'; stage.style.marginBottom = -V + 'px'; fit(); i = Math.min(keepAt, S.length - 1); if (S[i]) container.scrollTop = S[i].y; at(); };
      /* a slide taller than the frame (the tech specs, a long note on a small phone) is read down before the next one comes */
      const fit = () => { let y = 0; S.forEach((s) => { const H1 = Math.max(0, ...s.items.map((e) => e.offsetTop + e.offsetHeight)); s.extra = H1 > 12 + room + 2 ? Math.ceil(H1 - 12 - room) : 0; s.y = y; s.sp.style.height = V + s.extra + 'px'; y += V + s.extra; }); };
      const put = (s, v) => { if (s.v !== v) { s.v = v; s.el.style.visibility = v ? 'visible' : ''; s.el.classList.toggle('on', v); s.el.inert = !v; } };
      const at = () => { const y = Math.max(0, container.scrollTop); let n = 0; while (n < S.length - 1 && y >= S[n + 1].y) n++; const s = S[n]; if (!s) return; const d = y - s.y, inr = Math.min(d, s.extra), p = Math.max(0, Math.min(1, (d - s.extra) / V)), calm = still(), z = S[n + 1];
        S.forEach((q) => put(q, q === s || (q === z && p > .001)));
        const go0 = calm ? 0 : Math.max(0, Math.min(1, (p - .3) / .6)); s.el.style.transform = p ? (calm ? `translateY(${-inr - p * V}px)` : `translateY(${(-inr - p * V * .1).toFixed(1)}px) scale(${(1 - p * .07).toFixed(4)})`) : inr ? `translateY(${-inr}px)` : ''; s.el.style.opacity = go0 ? (1 - go0).toFixed(3) : ''; s.items.forEach((e) => { if (e._t) { e._t = 0; e.style.translate = ''; } });
        if (z) { z.el.style.opacity = ''; z.el.style.transform = p ? `translateY(${((1 - p) * V).toFixed(1)}px)` : ''; z.items.forEach((e, j) => { const t = p && !calm ? (1 - p) * j * 54 : 0; if (t || e._t) { e._t = t; e.style.translate = t ? `0 ${t.toFixed(1)}px` : ''; } }); }
        const m = p > .5 ? n + 1 : n; if (m !== i || !rail.querySelector('.on')) { i = m; [...rail.children].forEach((b, j) => b.classList.toggle('on', j === i)); } root.classList.toggle('sbp-lt', !!S[i].spec); clearTimeout(busy); if (p < .02 || p > .98) sync(); else busy = setTimeout(rest, 160); };
      /* no slide is left standing between two: the browser's snap does this for a swipe, and this for whatever it missed */
      let finger = 0; const rest = () => { sync(); const s = S[i]; if (finger || dead || !G.on || !s) return; const y = container.scrollTop; if (y < s.y - 2) go(i); else if (y > s.y + s.extra + 2) container.scrollTo({ top: s.y + s.extra, behavior: still() ? 'auto' : 'smooth' }); };
      const touch = (e) => { finger = e.touches.length; if (!finger) { clearTimeout(busy); busy = setTimeout(rest, 260); } };
      /* the slides near this one are made, and only what is on it runs */
      /* filling a slide, the next study's picture is shown far larger than in the column: the full file comes when the end is near */
      const big = () => { const e = nextEl, m = e && e.querySelector('.p img'), u = e && e._big; if (!u || !m || i < S.length - 3) return; e._big = null; const g = new Image(); g.src = u; g.decode().then(() => { if (!dead && g.naturalWidth > (m.naturalWidth || 0)) { m.loading = 'eager'; m.src = u; } }, () => {}); };
      const sync = () => { if (dead || !G.on) return; big(); S.forEach((s, n) => { const near1 = n >= i - 1 && n <= i + 2; if (near1) s.cards.forEach((c) => { if (!c.up) make(c); }); s.cards.forEach((c) => run(c, up && n === i)); }); };
      const go = (n) => { n = Math.max(0, Math.min(S.length - 1, n)); if (!S[n]) return; container.scrollTo({ top: S[n].y, behavior: still() ? 'auto' : 'smooth' }); };
      /* on from the last slide is the next study, as on the desk: another push of the wheel, or another swipe up. A swipe counts only if it began
         with the last slide at rest, so the one that brings that slide in cannot run on past it. The arrow swells as you pull */
      let gone = 0; const leave = () => { const n = performance.now(); if (dead || !nextEl || !up || n < gone) return; gone = n + 3000; o.onNext && o.onNext(o.next.k); };
      const foot = () => { const s = S[S.length - 1]; return !!s && nextEl && i === S.length - 1 && container.scrollTop >= s.y + s.extra - 2; };
      const step = (d) => { if (d > 0 && foot()) leave(); else go(i + d); };
      let pl = null; const swell = (v) => { const a = nextEl && nextEl.querySelector('.a'); if (a) a.style.scale = v ? (1 + v * .35).toFixed(3) : ''; };
      const pull = (e) => { const t = e.touches[0]; if (e.type === 'touchstart') { pl = e.touches.length === 1 && foot() ? { x: t.clientX, y: t.clientY, t: e.timeStamp, d: 0 } : null; return; } if (!pl) return;
        if (e.type === 'touchmove') { if (e.touches.length > 1) { pl = null; swell(0); return; } pl.d = pl.y - t.clientY; pl.s = Math.abs(t.clientX - pl.x); swell(Math.max(0, Math.min(1, pl.d / 70))); return; }
        const q = pl; pl = null; swell(0); if (e.type === 'touchend' && q.d > q.s * 1.3 && (q.d > 70 || (q.d > 28 && q.d / (e.timeStamp - q.t) > .35))) leave(); };
      const PULL = ['touchstart', 'touchmove', 'touchend', 'touchcancel'];
      /* a wheel or a trackpad, in a narrow window on a desk: one push, one slide, however long the push goes on (as sb.js has it) */
      let acc = 0, lock = 0, last = 0, pa = 0, held = true; const wheel = (e) => { if (e.ctrlKey) return; const s = S[i], y = container.scrollTop - s.y, gap = WH.gap;
        /* what is left of the push that opened this study is not a push on it */
        if (held) { if (!up || gap < 180) { e.preventDefault(); return; } held = false; } if (s.extra && performance.now() > lock && (e.deltaY > 0 ? y < s.extra - 2 : y > 2)) return; e.preventDefault(); const now = performance.now(), a = Math.abs(e.deltaY), quiet = gap > 140, fresh = a > last * 1.6 && a > 12, tail = lock && now < lock + 1500 && a < 60 && (a < pa || (a === pa && a < 20)); pa = a; last = last * .6 + a * .4; if (quiet) acc = 0; if (now < lock || (lock && !quiet && !fresh) || tail) return; lock = 0; acc += e.deltaY; if (Math.abs(acc) > 40) { const d = acc > 0 ? 1 : -1; acc = 0; lock = now + 800; step(d); } };
      const key = (e) => { if (e.metaKey || e.ctrlKey || e.altKey || H.classList.contains('at-index') || !container.offsetWidth || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || e.target.isContentEditable) return; const d = { ArrowDown: 1, PageDown: 1, ArrowUp: -1, PageUp: -1 }[e.key]; if (!d) return; e.preventDefault(); if (!e.repeat || i + d < S.length) step(d); };
      const nx = document.createElement('button'); nx.type = 'button'; nx.className = 'sbp-sr'; nx.textContent = 'Next page'; nx.addEventListener('click', () => step(1));
      const on = () => { if (G.on) return; G.on = true; near.disconnect(); view.disconnect(); root.classList.add('sbp-pg'); container.classList.add('sbp-snap'); root.append(stage, steps, nx); stage.appendChild(rail); container.addEventListener('wheel', wheel, { passive: false }); ['touchstart', 'touchend', 'touchcancel'].forEach((t) => container.addEventListener(t, touch, { passive: true })); PULL.forEach((t) => container.addEventListener(t, pull, { passive: true })); addEventListener('keydown', key); };
      const off = () => { if (!G.on) return; G.on = false; sig = ''; root.classList.remove('sbp-pg', 'sbp-lt', 'sbp-sm'); container.classList.remove('sbp-snap'); container.removeEventListener('wheel', wheel); ['touchstart', 'touchend', 'touchcancel'].forEach((t) => container.removeEventListener(t, touch)); PULL.forEach((t) => container.removeEventListener(t, pull)); pl = null; finger = 0; removeEventListener('keydown', key); clearTimeout(busy); [stage, steps, nx].forEach((e) => e.remove());
        S.forEach((q) => q.el.remove()); S.length = 0; /* made afresh when the phone is upright again: measured in the old ones, hidden, their words came out no height at all */ };
      return { on: false, S, lay, at, go, sync, fit: () => { fit(); at(); }, can, start: on, off, get i() { return i; } }; })();
    const relay = () => { if (G.can()) { G.start(); G.lay(); return; } if (G.on) { G.S.forEach((s) => { s.el.style.cssText = ''; s.items.forEach((e) => { e.style.translate = ''; }); }); G.off(); } [hero.el, say.el, ...rows.map((R) => R.el), nextEl].forEach((e) => { if (e) { if (e === nextEl) e.style.cssText = ''; col.appendChild(e); } }); layC(); cards.forEach((c) => { if (!c.up) near.observe(c.el); if (up) view.observe(c.el); }); };

    /* the tech specs, made for a column (s-zspec.js) */
    const spec = (c) => { if (!c.up) { c.el.style.minHeight = '900px'; return; } const S1 = c.d.spec, on = c.on; if (c.sx) c.sx.stop(); c.el.style.minHeight = ''; c.sx = window.SPEC.mount(c.in, k, S1, { w: c.w, h: 0, px: 1, tall: true }); if (on) c.sx.play(true); if (G.on) G.fit(); };

    /* ── made shortly before they come in, running only while they can be seen ── */
    const make = (c) => { if (c.up || dead) return; c.up = true; if (c.kind.k === 'spec') { spec(c); return; } const t = document.createElement('template'); t.innerHTML = c.d.html ? c.d.html() : '';
      if (c.kind.k === 'photo') { const im = [...t.content.querySelector('.sb-mv').children].filter((e) => e.tagName === 'IMG'); if (im.length > 1) { im[0].alt = im[1].alt; im[1].remove(); } /* the size a phone needs is the one the desk shows first */ }
      keep(t.content); c.in.appendChild(t.content); size(c); pick(c.in); };
    const run = (c, on) => { if (c.on === on) return; c.on = on; if (c === say) { on ? T.on() : T.off(); return; } if (c.kind.k === 'spec') { if (c.sx) c.sx.play(on); return; } if (!c.d.run || c.kind.k === 'text' || fix(c).still) return; if (fix(c).own) own(c, on); if (!c.loop) { if (!on) return; c.loop = c.d.run(c.in, B) || { on() {}, off() {} }; } on ? c.loop.on() : c.loop.off(); };
    /* the month: on a desk it follows the chat beside it; here the chat has scrolled off by the time it is seen, so it tells itself the same steps */
    const own = (c, on) => { clearInterval(c.t); if (c.hush) removeEventListener('message', c.hush, true); c.hush = null; if (!on) return; let q = 0; const tell = () => postMessage({ dscMonth: Math.min(q, 4), own: 1 }, location.origin); c.hush = (e) => { if (e.data && e.data.dscMonth != null && !e.data.own) e.stopImmediatePropagation(); }; addEventListener('message', c.hush, true); setTimeout(tell, 60); if (still()) { q = 4; return; } c.t = setInterval(() => { q = (q + 1) % 7; tell(); }, 1500); };
    const near = new IntersectionObserver((L) => L.forEach((e) => { if (e.isIntersecting) { const c = cards.find((x) => x.el === e.target); near.unobserve(e.target); make(c); } }), { root: container, rootMargin: '900px 0px' });
    const view = new IntersectionObserver((L) => L.forEach((e) => { const c = cards.find((x) => x.el === e.target); if (!c) return; if (e.isIntersecting && !c.up) make(c); run(c, up && e.isIntersecting && (e.intersectionRatio > .3 || e.intersectionRect.height > V * .4)); }), { root: container, threshold: [0, .3, .31, .6] });

    relay(); pick(hero.in);
    let last = 0; const ro = new ResizeObserver(() => { cancelAnimationFrame(last); last = requestAnimationFrame(() => { if (!dead && container.clientWidth && (Math.abs(container.clientWidth - (root._w || 0)) > 1 || (G.on || container.clientHeight >= 500) && Math.abs(container.clientHeight - V) > 1)) { root._w = container.clientWidth; relay(); } }); }); root._w = container.clientWidth; ro.observe(container);
    /* close steps aside while the page is read down, and is back with the first pull up, at the top and at the end */
    let y0 = 0; container.addEventListener('scroll', () => { if (G.on) G.at(); const y = container.scrollTop, end = y + container.clientHeight > container.scrollHeight - 80; if (Math.abs(y - y0) < 6 && !end) return; root.classList.toggle('sbp-dn', y > y0 && y > 40 && !end); y0 = y; }, { passive: true });
    if (document.fonts) document.fonts.ready.then(() => { if (!dead) relay(); });
    const later = () => hero.in.querySelectorAll('img[data-later]').forEach((i) => { const u = i.dataset.later; i.removeAttribute('data-later'); if ((KXM[(name(u) || [])[0]] || []).includes((name(u) || [])[1])) i.dataset.p = u; else i.src = u; }), later1 = () => { later(); pick(hero.in); };
    const firsts = [...hero.in.querySelectorAll('img[src]')]; Promise.all(firsts.map((i) => (i.decode ? i.decode() : Promise.resolve()).catch(() => {}))).then(() => { hero.el.classList.add('in'); hero.in.classList.add('in'); setTimeout(later1, 500); });
    root.addEventListener('click', (e) => { const c = e.target.closest('.zs-t'); if (!c) return; const s = cards.find((x) => x.kind.k === 'spec'); if (s && G.on) G.go(G.S.findIndex((q) => q.rows.some((R) => R.c.includes(s)))); else if (s) container.scrollTo({ top: s.el.getBoundingClientRect().top - container.getBoundingClientRect().top + container.scrollTop - 12, behavior: still() ? 'auto' : 'smooth' }); });
    const play = (p) => { if (up) return; setTimeout(() => { if (dead) return; up = true; if (G.on) G.sync(); else cards.forEach((c) => view.observe(c.el)); }, (p && p.delay) || 0); };
    if (!o.hold) play();
    /* the first slide as the 3D move needs it (fly/fly.js): its cards, and where each stands in the frame */
    const board = () => (G.on && container.scrollTop < 2 && G.S[0] ? { root, W: container.clientWidth, V: container.clientHeight, cards: G.S[0].cards.map((c) => ({ el: c.el, in: c.in, x: c.el.offsetLeft, y: c.el.offsetTop, w: c.el.offsetWidth, h: c.el.offsetHeight })) } : null);
    return { el: root, board, cover: hero.in, find: () => null, mark() {}, scrollTo: () => true, shown: () => true, play, load: null, replay() {}, lenis: null, open() {}, home() {}, step() {}, tell: (n) => T.to(n), next: () => o.next && o.onNext && o.onNext(o.next.k), prev() {}, again() {}, redo() {}, at: null,
      destroy() { dead = true; G.off(); T.off(); near.disconnect(); view.disconnect(); ro.disconnect(); cards.forEach((c) => { if (c.t) own(c, false); if (c.sx) c.sx.stop(); if (c.loop && c.on) c.loop.off(); }); root.remove(); } };
  };
  SB.phone = phone;
})();
