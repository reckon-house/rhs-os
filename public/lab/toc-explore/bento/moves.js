/* The eight ways a tile opens (14 Nov 2026, round fourteen).

   Each concept is an open and a close built from Web Animations, so the
   motion deck can slow and scrub all of it. They share the tiles, the
   data and the hover (bento.js); what differs is how the opened tile
   arrives and what the others do around it.

     grid    Grid: the tile spreads across the grid and the others slide
             into the gaps it leaves, nearest first.
     dock    Dock: the tile takes the whole index and the other seven
             shrink into a row of small tiles along the top, so the bento
             becomes its own tab bar; a small tile swaps in for the open one.
     wallet  Wallet: the sections are cards in a stack; the one you pick
             slides up and opens, the others drop into a pile at the foot.
     count   Count out: tiles sized by how much they hold; opening counts
             the number up from zero and each entry lands as the count
             reaches it, pushing the others down as it grows.
     turn    Turn: the tile turns over as it grows, the dense side on its
             back; the others lift and settle.
     fold    Fold: the tile is folded like a map; it spreads to full width,
             then each panel swings down from the one above.
     spring  Springs: everything moves on springs; the tile swells and the
             others are pushed out in a ripple from where you pressed.
     dive    Dive: the camera dives into the tile until it is the whole
             index and its picture is a cover, like opening a study. */
(function () {
  const { tiles, toc, bx } = BX;
  const html = document.documentElement;
  const OUT = 'cubic-bezier(.16,1,.3,1)', INOUT = 'cubic-bezier(.7,0,.2,1)';
  const num = (t) => t.querySelector('.num');
  const R = (el) => el.getBoundingClientRect();
  const set = (t, on) => () => { t.classList.toggle('open', on); BX.show(t, on); };
  const rad = (t) => BX.rad(t);
  const inset = (L, V, r) => `inset(0px ${Math.max(0, L.width - V.width)}px ${Math.max(0, L.height - V.height)}px 0px round ${r}px)`;

  // a cubic-bezier as a function, and its inverse (progress -> time)
  const bez = (x1, y1, x2, y2) => {
    const c = (a, b, t) => 3 * a * t * (1 - t) * (1 - t) + 3 * b * t * t * (1 - t) + t * t * t;
    return { x: (t) => c(x1, x2, t), y: (t) => c(y1, y2, t),
      inv(p) { let lo = 0, hi = 1; for (let i = 0; i < 30; i++) { const m = (lo + hi) / 2; if (c(y1, y2, m) < p) lo = m; else hi = m; } return c(x1, x2, (lo + hi) / 2); } };
  };

  /* ── 01 Grid ─────────────────────────────────────────── */
  const grid = {
    open(t) { this.go(t, true); },
    close(t) { this.go(t, false); },
    go(t, on) {
      const n = num(t);
      BX.go(set(t, on), {
        track: [n], lift: t, hide: [t, '.num'],
        scroll: on ? () => BX.into(t) : null,
        spec: (el, f, l, ctx) => (el === t ? { dur: 780 } : { dur: 720, delay: 30 + Math.min(150, BX.dist(f, ctx.F.get(t)) * 0.15) }),
        after: (ctx) => {
          BX.shared(n, ctx.F.get(n), ctx.L.get(n), ctx.F.get(t), ctx.L.get(t), { dur: 780, ease: OUT });
          if (on) BX.reveal(t, { delay: 230 });
          BX.turnIcon(t, on, { dur: 640 });
        },
      });
    },
    closeAll(list) { if (list.length === 1) return this.close(list[0]); BX.go(() => list.forEach((t) => set(t, false)()), { spec: () => ({ dur: 720 }) }); },
  };

  /* ── 02 Dock ─────────────────────────────────────────── */
  const dock = {
    open(t) {
      const was = tiles.find((x) => BX.isOpen(x)), sp = BX.spring({ k: 200, c: 25 });
      BX.go(() => {
        html.classList.add('docked');
        tiles.forEach((x) => { const on = x === t; x.classList.toggle('open', on); x.classList.toggle('mini', !on); BX.show(x, on); });
        toc.scrollTop = 0;
      }, {
        spec: (el, f, l) => {
          if (el === BX.top) return { dur: 600 };
          if (el === t) return { dur: sp.dur + 120, ease: sp.ease, delay: was ? 40 : 0 };
          return { dur: sp.dur, ease: sp.ease, delay: 40 + Math.max(0, l.left - R(bx).left) / 728 * 160 };
        },
        after: () => { BX.reveal(t, { delay: was ? 200 : 260 }); },
      });
    },
    close() {
      const sp = BX.spring({ k: 190, c: 24 });
      BX.go(() => {
        html.classList.remove('docked');
        tiles.forEach((x) => { x.classList.remove('open', 'mini'); BX.show(x, false); });
      }, { spec: (el, f, l) => ({ dur: sp.dur, ease: sp.ease, delay: Math.min(140, Math.max(0, l.top - R(bx).top) * 0.18) }) });
    },
  };

  /* ── 03 Wallet ───────────────────────────────────────── */
  const W_ORDER = ['lines', 'work', 'figures', 'capabilities', 'tools', 'years', 'credits', 'about'];
  const wallet = {
    init() { this.place(null); },
    // rest: a stack with an 80px band of each card showing; picked: the
    // card first, the others a pile of 14px edges stuck to the foot
    place(open) {
      html.classList.toggle('picked', !!open);
      let k = 0;
      W_ORDER.forEach((g, i) => {
        const t = tiles.find((x) => x.dataset.g === g);
        t.style.order = t === open ? -1 : i;
        t.style.zIndex = t === open ? 0 : i + 1;
        t.classList.toggle('pile', !!open && t !== open);
        if (!open) t.style.setProperty('--mt', i ? '-156px' : '0px');
        else if (t === open) t.style.setProperty('--mt', '0px');
        else { t.style.setProperty('--mt', k ? '-26px' : '22px'); t.style.setProperty('--k', k); k++; }
      });
      tiles.forEach((x) => { if (x.classList.contains('pile')) x.style.setProperty('--sb', ((k - 1 - (+x.style.getPropertyValue('--k'))) * 14 + 12) + 'px'); });
    },
    open(t) {
      const sp = BX.spring({ k: 190, c: 22 });
      BX.go(() => { tiles.forEach((x) => { x.classList.toggle('open', x === t); BX.show(x, x === t); }); this.place(t); toc.scrollTop = 0; }, {
        spec: (el, f, l) => {
          if (el === BX.top) return { dur: 500 };
          if (el === t) return { dur: sp.dur + 60, ease: sp.ease, extra: (e) => e.animate({ zIndex: [20, 20] }, { duration: sp.dur * 0.7, fill: 'backwards' }) };
          const k = +el.style.getPropertyValue('--k') || 0;
          return { dur: 760, ease: OUT, delay: 60 + k * 34, fade: [0.2, 0.75],
            extra: (e) => e.animate({ transform: ['rotate(0deg)', `rotate(${k % 2 ? -1.8 : 1.5}deg)`, 'rotate(0deg)'] }, { duration: 760, delay: 60 + k * 34, easing: 'ease-in-out', composite: 'add' }) };
        },
        after: () => BX.reveal(t, { delay: 300 }),
      });
    },
    close(t) {
      const sp = BX.spring({ k: 180, c: 22 });
      BX.go(() => { tiles.forEach((x) => { x.classList.remove('open'); BX.show(x, false); }); this.place(null); }, {
        spec: (el, f, l) => (el === BX.top ? { dur: 500 } : { dur: sp.dur, ease: sp.ease, delay: Math.max(0, W_ORDER.indexOf(el.dataset.g)) * 26, fade: [0.15, 0.6] }),
      });
    },
  };

  /* ── 04 Count out ────────────────────────────────────── */
  const count = {
    open(t) {
      const n = num(t), N = BX.G[t.dataset.g].list.length;
      const D = Math.round(Math.min(1900, 520 + N * 21)), E = [0.42, 0, 0.18, 1], ease = `cubic-bezier(${E.join(',')})`, B = bez(...E);
      BX.go(set(t, true), {
        track: [n], lift: t, hide: [t, '.num'], scroll: () => BX.into(t),
        base: { dur: D, ease },
        spec: (el, f, l, ctx) => (el === t ? { fade: [0.02, 0.2] } : { delay: 0 }),
        after: (ctx) => {
          BX.shared(n, ctx.F.get(n), ctx.L.get(n), ctx.F.get(t), ctx.L.get(t), { dur: D, ease });
          BX.turnIcon(t, true, { dur: 560 });
          // each entry lands as the growing tile reaches it, and the count is the entries in
          const top = R(t).top, H = ctx.L.get(t).height;
          const items = [...t.querySelectorAll('.body .rw, .body .long')].map((r) => {
            const y = Math.min(1, Math.max(0, (R(r).top + Math.min(R(r).height, 40) - top) / H));
            return { r, at: D * B.inv(y), k: r.matches('[data-key]') ? 1 : r.querySelectorAll('[data-key]').length };
          });
          // the numeral flies up through the body to the head; an entry under its path waits until it has passed
          const Fe = ctx.F.get(n), Le = ctx.L.get(n), Ft = ctx.F.get(t), Lt = ctx.L.get(t);
          if (Fe && Le && Le.height) {
            const t0 = Fe.top - Ft.top, t1 = Le.top - Lt.top, s0 = Fe.height / Le.height, x1 = Math.max(Fe.right - Ft.left, Le.right - Lt.left);
            const foot = (e) => t1 + (t0 - t1) * (1 - e) + Le.height * (s0 + (1 - s0) * e);
            const left = R(t).left;
            items.forEach((it) => {
              const rr = R(it.r), y = rr.top - top;
              if (rr.left - left > x1) return;
              let e = 0; while (e < 1 && foot(e) > y - 6) e += 0.02;
              it.at = Math.max(it.at, D * B.inv(Math.min(1, e)));
            });
          }
          items.forEach(({ r, at }) => r.animate([{ opacity: 0, transform: 'translateY(10px) scale(.92)' }, { opacity: 1, transform: 'none' }],
            { duration: 300, easing: OUT, delay: Math.max(0, at - 120), fill: 'backwards' }));
          const kf = [{ '--n': 0, offset: 0 }]; let acc = 0;
          items.slice().sort((a, b) => a.at - b.at).forEach(({ at, k }) => { if (!k) return; acc += k; kf.push({ '--n': acc, offset: Math.min(1, at / D) }); });
          kf.push({ '--n': N, offset: 1 });
          n.querySelector('.n').animate(kf, { duration: D, fill: 'backwards' });
        },
      });
    },
    close(t) {
      const n = num(t);
      BX.go(set(t, false), {
        track: [n], lift: t, hide: [t, '.num'], base: { dur: 760 },
        after: (ctx) => { BX.shared(n, ctx.F.get(n), ctx.L.get(n), ctx.F.get(t), ctx.L.get(t), { dur: 760, ease: OUT }); BX.turnIcon(t, false, { dur: 600 }); },
      });
    },
  };

  /* ── 05 Turn ─────────────────────────────────────────── */
  const turn = {
    open(t) { this.go(t, true); },
    close(t) { this.go(t, false); },
    go(t, on) {
      const D = 1080, E = 'cubic-bezier(.62,0,.18,1)';
      BX.go(set(t, on), {
        scroll: on ? () => BX.into(t) : null,
        spec: (el, f, l, ctx) => {
          if (el === t) return { skip: true };
          const d = 80 + Math.min(180, BX.dist(f, ctx.F.get(t)) * 0.18);
          return { dur: 820, delay: d, ease: OUT, extra: (e) => e.animate({ transform: ['scale(1)', 'scale(.955)', 'scale(1)'] }, { duration: 820, delay: d, easing: 'ease-in-out', composite: 'add' }) };
        },
        after: (ctx) => {
          const F = ctx.F.get(t), L = ctx.L.get(t), r = rad(t), s = on ? 1 : -1;
          const g = BX.place(ctx.old.get(t), F);
          t.style.backfaceVisibility = g.style.backfaceVisibility = 'hidden';
          MO.then(() => { t.style.backfaceVisibility = ''; });
          const o0 = `${F.width / 2}px ${F.height / 2}px`, o1 = `${L.width / 2}px ${L.height / 2}px`;
          t.animate({ transform: [`translate(${F.left - L.left}px,${F.top - L.top}px) perspective(2200px) rotateY(${-180 * s}deg)`, 'translate(0px,0px) perspective(2200px) rotateY(0deg)'],
            transformOrigin: [o0, o1], clipPath: [inset(L, F, r), inset(L, L, r)] }, { duration: D, easing: E, fill: 'backwards' });
          g.animate({ transform: ['translate(0px,0px) perspective(2200px) rotateY(0deg)', `translate(${L.left - F.left}px,${L.top - F.top}px) perspective(2200px) rotateY(${180 * s}deg)`],
            transformOrigin: [o0, o1], clipPath: [inset(F, F, r), inset(F, L, r)] }, { duration: D, easing: E, fill: 'both' });
          if (on) BX.reveal(t, { delay: D * 0.55, dur: 520 });
          BX.turnIcon(t, on, { dur: D, ease: E });
        },
      });
    },
  };

  /* ── 06 Fold ─────────────────────────────────────────── */
  const fold = {
    open(t) { this.go(t, true); },
    close(t) { this.go(t, false); },
    go(t, on) {
      const PH = 164, D0 = 520, DP = 560, GAP = 125, EP = 'cubic-bezier(.3,1.32,.5,1)';
      BX.go(set(t, on), {
        scroll: on ? () => BX.into(t) : null,
        spec: (el, f, l, ctx) => {
          if (el === t) return { skip: true };
          const big = on ? ctx.L.get(t) : ctx.F.get(t), k = Math.max(1, Math.ceil((big.height - Math.min(ctx.F.get(t).height, ctx.L.get(t).height)) / PH));
          return { dur: D0 * 0.6 + k * GAP + DP * 0.6, ease: INOUT, delay: on ? 60 : 0 };
        },
        after: (ctx) => {
          const F = ctx.F.get(t), L = ctx.L.get(t), r = rad(t);
          const big = on ? L : F, small = on ? F : L, head = Math.min(small.height, big.height);
          const k = Math.max(1, Math.ceil((big.height - head) / PH)), ph = (big.height - head) / k;
          const look = on ? BX.clone(t) : ctx.old.get(t);
          const total = D0 + (k - 1) * GAP + DP;
          // the live tile appears when the map is flat (open) or when the head has settled (closed)
          t.animate([{ opacity: 0 }, { opacity: 0, offset: on ? 0.985 : 0.82 }, { opacity: 1 }], { duration: total, fill: 'backwards' });
          // the head band: from the closed tile to the top of the open one
          const hb = BX.place(look.cloneNode(true), big), H = { left: big.left, top: big.top, width: big.width, height: head };
          const a = on ? small : H, b = on ? H : small;
          hb.animate({ transform: [`translate(${a.left - big.left}px,${a.top - big.top}px)`, `translate(${b.left - big.left}px,${b.top - big.top}px)`],
            clipPath: [inset(big, a, r), inset(big, b, r)] }, { duration: D0, easing: OUT, delay: on ? 0 : (k - 1) * GAP + DP * 0.75, fill: 'both' });
          hb.animate([{ opacity: 1 }, { opacity: 1, offset: 0.985 }, { opacity: 0 }], { duration: total, fill: 'both' });
          if (on) { const g = BX.place(ctx.old.get(t), F); g.animate({ opacity: [1, 0] }, { duration: D0 * 0.4, fill: 'both', easing: 'linear' }); }
          // the panels swing down one after another (and back up, last first)
          for (let i = 0; i < k; i++) {
            const y0 = head + i * ph, y1 = head + (i + 1) * ph, last = i === k - 1;
            const p = BX.place(look.cloneNode(true), big);
            p.style.clipPath = `inset(${y0 - 0.5}px 0px ${big.height - y1}px 0px round ${last ? `0px 0px ${r}px ${r}px` : '0px'})`;
            p.style.transformOrigin = `50% ${y0}px`;
            const kf = [{ transform: 'perspective(1600px) rotateX(-90deg)', filter: 'brightness(.5)' }, { transform: 'perspective(1600px) rotateX(0deg)', filter: 'brightness(1)' }];
            const at = on ? D0 * 0.62 + i * GAP : (k - 1 - i) * GAP;
            p.animate(on ? kf : kf.slice().reverse(), { duration: on ? DP : DP * 0.8, easing: on ? EP : 'cubic-bezier(.6,0,.8,.4)', delay: at, fill: 'both' });
            p.animate([{ opacity: 1 }, { opacity: 1, offset: 0.985 }, { opacity: on ? 0 : 0 }], { duration: total, fill: 'both' });
          }
          BX.turnIcon(t, on, { dur: D0 });
        },
      });
    },
  };

  /* ── 07 Springs ──────────────────────────────────────── */
  const spring = {
    init() { bx.addEventListener('pointerdown', (e) => { const t = e.target.closest('.tile'); if (t && !BX.isOpen(t)) this.press = { x: e.clientX, y: e.clientY }; }); },
    open(t) { this.go(t, true); },
    close(t) { this.go(t, false); },
    go(t, on) {
      const n = num(t), me = BX.spring({ k: 210, c: 17 });
      const at = this.press; this.press = null;
      BX.go(set(t, on), {
        track: [n], lift: t, hide: [t, '.num'],
        scroll: on ? () => BX.into(t) : null,
        spec: (el, f, l, ctx) => {
          if (el === t) return { dur: me.dur, ease: me.ease };
          const o = at ? { left: at.x, top: at.y, width: 0, height: 0 } : ctx.F.get(t), d = BX.dist(f, o);
          const s = BX.spring({ k: 260 - Math.min(110, d * 0.16), c: 15 + Math.min(6, d * 0.01) }), dl = Math.min(260, d * 0.24);
          return { dur: s.dur, ease: s.ease, delay: dl, extra: (e) => e.animate({ transform: ['scale(1)', 'scale(.965)', 'scale(1.008)', 'scale(1)'] }, { duration: s.dur * 0.8, delay: dl, easing: 'ease-out', composite: 'add' }) };
        },
        after: (ctx) => {
          const L = ctx.L.get(t);
          BX.shared(n, ctx.F.get(n), ctx.L.get(n), ctx.F.get(t), L, { dur: me.dur, ease: me.ease });
          // the swell, once the box has arrived
          t.animate([{ transform: 'scale(1)' }, { transform: `scale(${1 + 10 / L.width})` }, { transform: 'scale(1)' }],
            { duration: 520, delay: me.dur * 0.32, easing: 'ease-in-out', composite: 'add' });
          if (on) { const s2 = BX.spring({ k: 240, c: 18 }); BX.reveal(t, { delay: 180, dur: s2.dur, ease: s2.ease, from: 'translateY(30px) scale(.97)', stagger: 20 }); }
          BX.turnIcon(t, on, { dur: me.dur, ease: me.ease });
        },
      });
    },
    closeAll(list) { list.forEach((t) => this.close(t)); },
  };

  /* ── 08 Dive ─────────────────────────────────────────── */
  const DIVE = { lines: ['robert-rodriguez', 2], work: ['ivy-park', 1], figures: ['sally-os', 2], years: ['big-bend', 2], capabilities: ['capitan-boot-co', 2],
    tools: ['arc', 2], credits: ['hill-country-kitchen', 2], about: ['you-by-sally', 2] };
  const dive = {
    init() {
      tiles.forEach((t) => { const [k, w] = DIVE[t.dataset.g], s = BX.T.studies[k];
        t.insertAdjacentHTML('afterbegin', `<img class="pv" alt="" data-study="${k}" src="${BX.esc(w === 2 && s.pic2 ? s.pic2 : s.pic)}">`); });
    },
    open(t) {
      const D = 1150, E = 'cubic-bezier(.76,0,.2,1)';
      const S0 = R(bx), Ft = R(t);
      const scene = BX.place(this.scene(), S0);
      html.classList.add('dove'); set(t, true)(); toc.scrollTop = 0; BX.layout();
      const L = R(t), s = L.width / Ft.width;
      const tx = L.left - S0.left - s * (Ft.left - S0.left), ty = L.top - S0.top - s * (Ft.top - S0.top);
      scene.style.transformOrigin = '0 0';
      scene.animate([{ transform: 'translate(0px,0px) scale(1)', opacity: 1 }, { opacity: 1, offset: 0.52 }, { opacity: 0, offset: 0.78 }, { transform: `translate(${tx}px,${ty}px) scale(${s})`, opacity: 0 }],
        { duration: D, easing: E, fill: 'both' });
      t.animate([{ transform: `translate(${Ft.left - L.left}px,${Ft.top - L.top}px) scale(${1 / s})`, transformOrigin: '0 0', opacity: 0 }, { opacity: 0, offset: 0.44 },
        { opacity: 1, offset: 0.72 }, { transform: 'translate(0px,0px) scale(1)', transformOrigin: '0 0', opacity: 1 }], { duration: D, easing: E, fill: 'backwards' });
      BX.top.animate({ opacity: [1, 0.3, 1] }, { duration: D, easing: 'ease-in-out' });
      BX.reveal(t, { delay: D * 0.62, dur: 560 });
    },
    close(t) {
      const D = 980, E = 'cubic-bezier(.6,0,.24,1)';
      const Lo = R(t), inside = BX.place(BX.clone(t), Lo);
      html.classList.remove('dove'); set(t, false)(); BX.layout();
      const S0 = R(bx), Ft = R(t), s = Lo.width / Ft.width;
      const tx = Lo.left - S0.left - s * (Ft.left - S0.left), ty = Lo.top - S0.top - s * (Ft.top - S0.top);
      bx.animate([{ transform: `translate(${tx}px,${ty}px) scale(${s})`, transformOrigin: '0 0', opacity: 0 }, { opacity: 0, offset: 0.18 }, { opacity: 1, offset: 0.5 },
        { transform: 'translate(0px,0px) scale(1)', transformOrigin: '0 0', opacity: 1 }], { duration: D, easing: E, fill: 'backwards' });
      inside.style.transformOrigin = '0 0';
      inside.animate([{ transform: 'translate(0px,0px) scale(1)', opacity: 1 }, { opacity: 1, offset: 0.2 }, { opacity: 0, offset: 0.48 },
        { transform: `translate(${Ft.left - Lo.left}px,${Ft.top - Lo.top}px) scale(${1 / s})`, opacity: 0 }], { duration: D, easing: E, fill: 'both' });
    },
    // a still of the grid as it is, for the camera to fly into
    scene() {
      const c = bx.cloneNode(true); c.removeAttribute('id'); c.classList.add('scene');
      c.querySelectorAll('[data-key]').forEach((x) => x.removeAttribute('data-key'));
      c.setAttribute('aria-hidden', 'true');
      return c;
    },
  };

  window.MOVES = { grid, dock, wallet, count, turn, fold, spring, dive };
  const M = MOVES[BX.V];
  if (M && M.init) M.init();
  BX.start();
})();
