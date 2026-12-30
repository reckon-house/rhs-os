/* THE FLIP BURST (17 Dec 2026; live on the homepage since 17 Dec 2026, loaded before fo.js). Replaced the engine room (pit.js).

   His 17 Dec notes on the engine room: "it's still just too heavy on the page load and it happens so fast probably not
   worth it. maybe there's something with the animation we talked about earlier that's more simple...light rays quickly
   bursting out? what could be cool is a particle/dust/cloud storm that shoots outs on the sides...almost like steam or
   smoke maybe?"

   So nothing is loaded or built until a card turns. Then, under the turning object (so it all comes from behind it):
   - light: a warm core and rays that burst out as the card goes edge-on and fade as it comes round;
   - steam: soft puffs blown out of the card's two sides as it turns (the air it pushes), billowing, rising a little
     and thinning out;
   - dust: fine specks thrown out faster and further, catching the light.
   Each element gets one short Web Animation on transform and opacity only (compositor work, no paint per frame), and
   all of it goes when the object does. Same interface as pit.js (FOPIT.make / prime / linger), so fo3.js is unchanged.
   Flags: ?fpit=0 off. The bench's Burst (E) toggles it. */
(function () {
  const q = new URLSearchParams(location.search);
  const rnd = (seed) => { let s = (seed >>> 0) || 1; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); };
  const f1 = (n) => (+n).toFixed(1);
  let on = q.get('fpit') !== '0';
  try { const m = localStorage.getItem('fo-fx'); if (m != null && !q.get('fpit')) on = m === '1'; } catch (e) {}
  let seed = 1;
  /* the light: 'spark' (his 17 Dec "maybe instead of warm sun it feels like an electric burst? what makes sense with the
     teenage eng. concept?": a little device shorting out, a white-hot flash at the card's edge, crackling arcs, orange
     sparks that fly and fall) or 'sun' (the warm rays and dust of the first try). ?flight=sun|spark */
  /* 'prism' (his 17 Dec references: fibre-optic strands with rainbow fringes, hyperspace streaks; "i know it wont feel
     quite the same on white but is there something we can do?"): the lights go down round the card for a beat, then
     prism-edged strands of light shoot out of the edge and a few coloured dashes fly past. ?flight=prism|spark|sun
     'sparkle' (his 17 Dec "lean into the steam and add some sparkle to it and remove the bolts ... something interesting
     we can do that's sparkler like?"): more steam, sparkler fizz at the card's sides (tiny gold sparks that fork at the
     tip, fired in quick bursts) and glints that ride out with the steam and twinkle. The default. */
  let LIGHT = q.get('flight') || 'sparkle';
  try { const m = localStorage.getItem('fo-fx-light'); if (m && !q.get('flight')) LIGHT = m; } catch (e) {}

  const make = (o, ctx) => {
    if (!on) return null;
    const { c, card, axis } = ctx;
    const L = o.ground.parentNode, box = document.createElement('div'); box.className = 'fx'; box.setAttribute('aria-hidden', 'true');
    /* the steam gets a window-wide layer of its own just under the card's (19 Dec 2026): the card's layer is clipped to
       the index's rounded window (live-skin.css), and his "can we check the steam/smoke still is on top of the mask?"
       wants the burst to spill past it as before. Same box as .fo-layer, so its coordinates don't change */
    let FL = document.querySelector('body > .fo-fxlayer');
    if (!FL) { FL = document.createElement('div'); FL.className = 'fo-fxlayer'; FL.setAttribute('aria-hidden', 'true'); FL.style.cssText = 'position:fixed;inset:0;z-index:59;pointer-events:none'; document.body.appendChild(FL); }
    FL.appendChild(box); void L;
    let anims = [];
    const rm = o.remove; o.remove = () => { anims.forEach((a) => a.cancel()); box.remove(); rm(); };
    const play = (at, o2) => {
      const D = o2.duration, d0 = o2.delay || 0, sx = axis === 'x' ? 'rx' : 'ry';
      // when the card leaves its face, when it is edge-on, when it is round: read off the object's own poses
      let tLift = -1, tEdge = -1, tRound = -1, prev = 0;
      for (let i = 0; i <= 200; i++) {
        const p = i / 200, s = at(p), ang = ((Math.abs(s[sx]) % 360) + 360) % 360, w = ang <= 180 ? ang / 180 : (360 - ang) / 180;
        const g = Math.abs(w - prev) > 0 ? 1 : 0; prev = w;
        if (tLift < 0 && w > 0.08 && w < 0.92) tLift = p * D;
        if (tEdge < 0 && tLift >= 0 && Math.abs(w - 0.5) < 0.03) tEdge = p * D;
        if (tEdge >= 0 && tRound < 0 && (w > 0.92 || w < 0.08)) tRound = p * D;
        void g;
      }
      if (tLift < 0) return [];
      if (tEdge < 0) tEdge = tLift + 200; if (tRound < 0) tRound = tEdge + 250;
      const r = rnd(c.no * 131 + seed++), cx = card.left + card.width / 2, cy = card.top + Math.min(card.height, 700) / 2;
      const W = card.width, H = Math.min(card.height, 700), left = card.left, top = card.top, end = D;
      const add = (el, kf, opt) => { box.appendChild(el); anims.push(el.animate(kf, Object.assign({ fill: 'both', delay: d0 }, opt, { delay: d0 + (opt.delay || 0) }))); };
      const el = (cls, css) => { const e = document.createElement('i'); e.className = cls; e.style.cssText = css; return e; };
      // a point on the card's edge as it really is at time t (his 17 Dec "it seems to come out of the top 1/4th of the card"):
      // the object lifts and grows to the opened size, so read its box off the pose, foreshortened by the turn with the
      // object's own perspective (1800px), and spread k over the part of it that is on screen
      const edgeP = (t, sg, k) => { const s = at(Math.min(1, Math.max(0, t / D))) || {}, b = s.b || card, z0 = s.z || 0, PR = 1800, ccx = b.left + b.width / 2, ccy = b.top + b.height / 2;
        if (axis === 'x') { const ph = (s.rx || 0) * Math.PI / 180, y = sg * b.height / 2, f = PR / (PR - (y * Math.sin(ph) + z0)), l0 = Math.max(b.left, 0), r0 = Math.min(b.left + b.width, innerWidth);
          return [l0 + (r0 - l0) * k, ccy + y * Math.cos(ph) * f]; }
        const th = (s.ry || 0) * Math.PI / 180, x = sg * b.width / 2, f = PR / (PR - (-x * Math.sin(th) + z0)), t0 = Math.max(b.top, 0), b0 = Math.min(b.top + b.height, innerHeight);
        return [ccx + x * Math.cos(th) * f, t0 + (b0 - t0) * k]; };

      if (LIGHT === 'sparkle') {
        // his 17 Dec "it's running pretty choppy now ... make the sparkle just mixed into the steam, smaller and blended in
        // like tiny sparks": no SVG, no filters; tiny glowing specks (a gradient dot, transform and opacity only) carried
        // out of the sides on the steam's own paths, a little faster, twinkling as they go
        const horiz = axis === 'x', s0 = tLift + (tEdge - tLift) * 0.35, sSpan = Math.max(260, tRound - s0);
        for (let i = 0; i < 44; i++) {
          const sg = i % 2 ? 1 : -1, k = 0.06 + 0.88 * r(), st = s0 + r() * sSpan * 0.85, life = Math.min(end - st, 500 + r() * 600);
          if (life < 220) continue;
          let x0, y0, dx, dy;
          [x0, y0] = edgeP(st, sg, k);
          if (!horiz) { dx = sg * (140 + r() * 320); dy = -30 - r() * 120 + (k - 0.5) * 70; }
          else { dy = sg * (110 + r() * 240) - 30; dx = (k - 0.5) * 160; }
          const sz = 2 + r() * 3.5, kf = [];
          for (let m = 0; m <= 7; m++) { const u = m / 7, e = 1 - Math.pow(1 - u, 2.4), o = m === 0 || m === 7 ? 0 : (m % 2 ? 0.7 + r() * 0.3 : 0.15 + r() * 0.35);
            kf.push({ offset: u, opacity: o.toFixed(2), translate: `${f1(dx * e)}px ${f1(dy * e - u * u * 25)}px`, scale: (m === 0 ? 0.4 : 0.6 + o * 0.6).toFixed(2) }); }
          add(el('fx-tiny' + (r() < 0.3 ? ' o' : r() < 0.3 ? ' w' : ''), `left:${f1(x0 - sz / 2)}px;top:${f1(y0 - sz / 2)}px;width:${f1(sz)}px;height:${f1(sz)}px`), kf, { duration: life, delay: st, easing: 'linear' });
        }
      } else if (LIGHT === 'prism') {
        const ns = 'http://www.w3.org/2000/svg';
        const eb = (at(tEdge / D) || {}).b || card, ecx = eb.left + eb.width / 2, eT = eb.top, eH = Math.min(eb.height, 760), eL = eb.left, eW = eb.width, ecy = eT + eH / 2;
        const vertical = axis !== 'x';
        const pt = (k) => (vertical ? [ecx, eT + eH * (0.06 + 0.88 * k)] : [eL + eW * (0.06 + 0.88 * k), ecy]);
        // lights down: a soft dark pool round the card, in just before edge-on, out as it comes round
        const PW = (vertical ? eW * 0.9 : eW * 1.2) + 760, PH = (vertical ? eH * 1.15 : eH * 0.9) + 520;
        // his 17 Dec "i dont love the dark - it sorta kills the teenage vibe": off unless ?fpool=1
        if (q.get('fpool') === '1') add(el('fx-pool', `left:${f1(ecx - PW / 2)}px;top:${f1(ecy - PH / 2)}px;width:${f1(PW)}px;height:${f1(PH)}px`),
          [{ opacity: 0, scale: 0.85 }, { opacity: 1, scale: 1, offset: 0.24 }, { opacity: 1, scale: 1.02, offset: 0.52 }, { opacity: 0, scale: 1.06 }],
          { duration: 860, delay: Math.max(0, tEdge - 210), easing: 'cubic-bezier(.3,.6,.4,1)' });
        // the slit of white light at the edge
        const fw = 120;
        add(el('fx-flash', vertical ? `left:${f1(ecx - fw / 2)}px;top:${f1(eT - 30)}px;width:${fw}px;height:${f1(eH + 60)}px` : `left:${f1(eL - 30)}px;top:${f1(ecy - fw / 2)}px;width:${f1(eW + 60)}px;height:${fw}px`),
          [{ opacity: 0, scale: vertical ? '.2 .9' : '.9 .2' }, { opacity: 1, scale: '1 1', offset: 0.3 }, { opacity: 0, scale: vertical ? '1.8 1' : '1 1.8' }],
          { duration: 340, delay: Math.max(0, tEdge - 100), easing: 'cubic-bezier(.2,.8,.3,1)' });
        // strands: curved fibres of light out of both sides, a white core with a red and a blue fringe either side,
        // a bright run travelling root to tip along each one
        const svg = document.createElementNS(ns, 'svg'); svg.setAttribute('class', 'fx-prism'); box.appendChild(svg);
        const NST = 22;
        for (let i = 0; i < NST; i++) {
          const sg = i % 2 ? 1 : -1, [x0, y0] = pt(0.05 + 0.9 * r()), L = 160 + r() * 260, a = (-0.95 + r() * 1.25), bend = (r() - 0.3) * 0.9;
          // direction out of the sliver, fanning mostly up and out (like light thrown off the edge)
          const dir = vertical ? [sg * Math.cos(a), Math.sin(a)] : [Math.sin(a) * 0.9, sg * Math.cos(a)], per = [-dir[1], dir[0]];
          const P = (u, b) => [x0 + dir[0] * L * u + per[0] * L * b, y0 + dir[1] * L * u + per[1] * L * b];
          const c1 = P(0.35, 0), c2 = P(0.7, bend * 0.5), e = P(1, bend);
          const d = `M${f1(x0)} ${f1(y0)}C${f1(c1[0])} ${f1(c1[1])} ${f1(c2[0])} ${f1(c2[1])} ${f1(e[0])} ${f1(e[1])}`;
          const off = 0.9 + r() * 0.8, ox = f1(per[0] * off), oy = f1(per[1] * off), warm = r() < 0.4, wd = 1 + r() * 1.8;
          const g = document.createElementNS(ns, 'g'); g.setAttribute('class', 'st' + (warm ? ' w' : ''));
          const gid = `fxg${c.no}_${seed}_${i}`;
          g.innerHTML = `<linearGradient id="${gid}" gradientUnits="userSpaceOnUse" x1="${f1(x0)}" y1="${f1(y0)}" x2="${f1(e[0])}" y2="${f1(e[1])}"><stop offset="0" stop-color="#fff"/><stop offset=".55" stop-color="${warm ? '#ffd9b8' : '#fff7ee'}" stop-opacity=".85"/><stop offset="1" stop-color="#fff" stop-opacity=".1"/></linearGradient>`
            + `<path pathLength="1" class="gl" d="${d}" style="stroke-width:${f1(wd * 6)}"/>`
            + `<path pathLength="1" class="r" d="${d}" style="stroke-width:${f1(wd + 1.2)};translate:${ox}px ${oy}px"/>`
            + `<path pathLength="1" class="b" d="${d}" style="stroke-width:${f1(wd + 1.2)};translate:${-ox}px ${-oy}px"/>`
            + `<path pathLength="1" class="c" d="${d}" style="stroke-width:${f1(wd)};stroke:url(#${gid})"/>`;
          svg.appendChild(g);
          const st0 = Math.max(0, tEdge - 120 + r() * 200), life = Math.min(end - st0, 380 + r() * 360), run = 0.18 + r() * 0.24;
          if (life < 160) continue;
          g.querySelectorAll('path').forEach((pp) => { pp.style.strokeDasharray = `${run} 2`;
            anims.push(pp.animate([{ strokeDashoffset: run }, { strokeDashoffset: -1 }], { duration: life, delay: d0 + st0, fill: 'both', easing: 'cubic-bezier(.25,.6,.35,1)' })); });
          anims.push(g.animate([{ opacity: 0 }, { opacity: 1, offset: 0.12 }, { opacity: 0.8, offset: 0.6 }, { opacity: 0 }], { duration: life, delay: d0 + st0, fill: 'both' }));
        }
        // dashes: short glowing pills flying out past the edge, a few colours off the device palette
        const COL = ['#fff6e8', '#fff6e8', '#fff6e8', '#ff8a4c', '#ffc27a', '#8fd0ff'];
        for (let i = 0; i < 18; i++) {
          const sg = i % 2 ? 1 : -1, [x0, y0] = pt(r()), st0 = Math.max(0, tEdge - 60 + r() * 220), life = Math.min(end - st0, 260 + r() * 300);
          if (life < 140) continue;
          const a = (r() - 0.55) * 1.4, dist = 260 + r() * 520, dx = vertical ? sg * dist * Math.cos(a) : dist * Math.sin(a), dy = vertical ? dist * Math.sin(a) : sg * dist * Math.cos(a);
          const len = 18 + r() * 36, hh = 1.4 + r() * 1.4, ang = Math.atan2(dy, dx) * 180 / Math.PI, col = COL[Math.floor(r() * COL.length)];
          add(el('fx-dash', `left:${f1(x0)}px;top:${f1(y0 - hh / 2)}px;width:${f1(len)}px;height:${f1(hh)}px;margin-left:${f1(-len / 2)}px;--c:${col};rotate:${f1(ang)}deg`),
            [{ opacity: 0, translate: '0 0', scale: '.3 1' }, { opacity: 1, scale: '1.6 1', offset: 0.2, translate: `${f1(dx * 0.2)}px ${f1(dy * 0.2)}px` }, { opacity: 0, scale: '.6 .7', translate: `${f1(dx)}px ${f1(dy)}px` }],
            { duration: life, delay: st0, easing: 'cubic-bezier(.15,.7,.35,1)' });
        }
      } else if (LIGHT === 'spark') {
        const ns = 'http://www.w3.org/2000/svg', svg = document.createElementNS(ns, 'svg'); svg.setAttribute('class', 'fx-arcs');
        box.appendChild(svg);
        // where the card actually is when it goes edge-on: it has lifted and grown by then, so read its box off the pose
        const eb = (at(tEdge / D) || {}).b || card, ecx = eb.left + eb.width / 2, eT = eb.top, eH = Math.min(eb.height, 760), eL = eb.left, eW = eb.width, ecy = eT + eH / 2;
        const vertical = axis !== 'x'; // a turn about y leaves a vertical sliver at the card's middle; a roll, a horizontal one
        const pt = (k) => (vertical ? [ecx, eT + eH * (0.06 + 0.88 * k)] : [eL + eW * (0.06 + 0.88 * k), ecy]);
        // the flash: white-hot along the sliver, with a cooler bloom round it, over in a quarter of a second
        const fw = 150, fl = el('fx-flash', vertical ? `left:${f1(ecx - fw / 2)}px;top:${f1(eT - 40)}px;width:${fw}px;height:${f1(eH + 80)}px` : `left:${f1(eL - 40)}px;top:${f1(ecy - fw / 2)}px;width:${f1(eW + 80)}px;height:${fw}px`);
        add(fl, [{ opacity: 0, scale: vertical ? '.2 .9' : '.9 .2' }, { opacity: 1, scale: '1 1', offset: 0.3 }, { opacity: 0.35, scale: vertical ? '1.5 1' : '1 1.5', offset: 0.55 }, { opacity: 0, scale: vertical ? '2 1.02' : '1.02 2' }],
          { duration: 300, delay: Math.max(0, tEdge - 110), easing: 'cubic-bezier(.2,.8,.3,1)' });
        const B = Math.max(eW, eH) * 0.6 + 160;
        add(el('fx-bloom', `left:${f1(ecx - B)}px;top:${f1(ecy - B)}px;width:${f1(2 * B)}px;height:${f1(2 * B)}px`),
          [{ opacity: 0, scale: 0.7 }, { opacity: 1, scale: 1, offset: 0.25 }, { opacity: 0, scale: 1.12 }], { duration: 520, delay: Math.max(0, tEdge - 120), easing: 'ease-out' });
        // arcs: jagged bolts out of the sliver, each crackling on and off for a moment, a couple with a branch
        const NA = 11;
        for (let a = 0; a < NA; a++) {
          const sg = a % 2 ? 1 : -1, [x0, y0] = pt(r()); let x = x0 + sg * 3, y = y0, d = `M${f1(x)} ${f1(y)}`, br = '';
          const steps = 9 + Math.floor(r() * 8);
          for (let k = 0; k < steps; k++) {
            if (vertical) { x += sg * (5 + r() * 13); y += (r() - 0.5) * 22; } else { y += sg * (5 + r() * 13); x += (r() - 0.5) * 22; }
            d += `L${f1(x)} ${f1(y)}`;
            if ((k === 3 || k === 6) && r() < 0.55) { let bx = x, by = y; br += `M${f1(bx)} ${f1(by)}`; for (let m = 0; m < 3; m++) { if (vertical) { bx += sg * (8 + r() * 14); by += (r() - 0.3) * 26; } else { by += sg * (8 + r() * 14); bx += (r() - 0.3) * 26; } br += `L${f1(bx)} ${f1(by)}`; } }
          }
          const g = document.createElementNS(ns, 'g');
          g.innerHTML = `<path d="${d}${br}" class="h"/><path d="${d}${br}" class="c"/>`;
          svg.appendChild(g);
          const dur = 150 + r() * 140, fk = [0, 1, 0.15, 1, 0.5, 0.9, 0].map((o, n, A) => ({ opacity: o, offset: n / (A.length - 1) }));
          anims.push(g.animate(fk, { duration: dur, delay: d0 + Math.max(0, tEdge - 90 + (r() - 0.3) * 200), fill: 'both', easing: 'linear' }));
        }
        // light streaks (his 17 Dec reference: light leaking off a device's sides, "not the solid part but you see the light
        // and how it's not completely solid"): long tapered beams from the sliver, white-hot at the root, amber further out,
        // thinning to a glint. Each one shoots out, holds a beat with a flicker, then thins and goes.
        const NB = 14;
        for (let i = 0; i < NB; i++) {
          const sg = i % 2 ? 1 : -1, [x0, y0] = pt(0.04 + 0.92 * r()), st0 = Math.max(0, tEdge - 90 + r() * 150), life = Math.min(end - st0, 280 + r() * 260);
          if (life < 160) continue;
          const len = 150 + r() * 330, h = 9 + r() * 10, ang = (vertical ? (sg > 0 ? 0 : 180) : (sg > 0 ? 90 : -90)) + (r() - 0.5) * 38;
          add(el('fx-beam', `left:${f1(x0)}px;top:${f1(y0 - h / 2)}px;width:${f1(len)}px;height:${f1(h)}px;rotate:${f1(ang)}deg`),
            [{ opacity: 0, scale: '.05 .5' }, { opacity: 1, scale: '.85 1', offset: 0.22 }, { opacity: 0.55, scale: '.95 .8', offset: 0.36 }, { opacity: 0.95, scale: '1 .9', offset: 0.5 },
              { opacity: 0.5, scale: '1.06 .5', offset: 0.78 }, { opacity: 0, scale: '1.1 .2' }],
            { duration: life, delay: st0, easing: 'cubic-bezier(.2,.7,.3,1)' });
        }
        // a few hot flecks thrown off with them, arcing and falling
        const NS = 18, G = 1100;
        for (let i = 0; i < NS; i++) {
          const sg = i % 2 ? 1 : -1, [x0, y0] = pt(r()), st0 = Math.max(0, tEdge - 70 + r() * 180), life = Math.min(end - st0, 450 + r() * 550);
          if (life < 160) continue;
          const sp = 260 + r() * 520, an = (r() - 0.65) * 1.3, vx = vertical ? sg * sp * Math.cos(an) : sp * Math.sin(an) * 0.8, vy = vertical ? sp * Math.sin(an) : sg * sp * Math.cos(an);
          const len = 9 + r() * 14, kf = [];
          for (let n = 0; n <= 6; n++) { const tt = (n / 6) * life / 1000, px = vx * tt, py = vy * tt + 0.5 * G * tt * tt, ang = Math.atan2(vy + G * tt, vx) * 180 / Math.PI;
            kf.push({ offset: n / 6, translate: `${f1(px)}px ${f1(py)}px`, rotate: `${f1(ang)}deg`, opacity: n === 0 ? 0 : n === 6 ? 0 : n > 3 ? 0.6 : 1 }); }
          add(el('fx-spark', `left:${f1(x0)}px;top:${f1(y0 - 1)}px;width:${f1(len)}px;height:2.5px;margin-left:${f1(-len / 2)}px`), kf, { duration: life, delay: st0, easing: 'linear' });
        }
      } else {
      // light: rays and a core from behind the card, quick in at edge-on, quick out
        const R = Math.max(W, H) * 1.25 + 260, rIn = Math.max(0, tEdge - 240), rLen = Math.min(end - rIn, tRound - rIn + 380);
        add(el('fx-rays', `left:${f1(cx - R)}px;top:${f1(cy - R)}px;width:${f1(2 * R)}px;height:${f1(2 * R)}px`),
          [{ opacity: 0, scale: 0.55, rotate: '-6deg' }, { opacity: 1, scale: 1, rotate: '0deg', offset: 0.34 }, { opacity: 0.55, scale: 1.1, rotate: '4deg', offset: 0.6 }, { opacity: 0, scale: 1.18, rotate: '7deg' }],
          { duration: rLen, delay: rIn, easing: 'cubic-bezier(.2,.7,.3,1)' });
        const C = Math.max(W, H) * 0.75 + 120;
        add(el('fx-core', `left:${f1(cx - C)}px;top:${f1(cy - C)}px;width:${f1(2 * C)}px;height:${f1(2 * C)}px`),
          [{ opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, offset: 0.32 }, { opacity: 0, scale: 1.15 }], { duration: rLen * 0.9, delay: rIn + 40, easing: 'ease-out' });

      }
      // steam: puffs out of both sides (the turn pushes air out sideways), some above and below on a roll
      const sides = axis === 'x' ? ['t', 'b'] : ['l', 'r'], NP = 36, pIn = tLift + (tEdge - tLift) * 0.35, pSpan = Math.max(260, tRound - pIn);
      for (let i = 0; i < NP; i++) {
        const sd = sides[i % 2], k = r(), size = 90 + r() * 150, life = Math.min(end - pIn, 900 + r() * 700), delay = Math.min(pSpan * 0.7, (i / NP) * pSpan * 0.8 + r() * 80);
        let x0, y0, dx, dy;
        [x0, y0] = edgeP(pIn + delay, sd === 'l' || sd === 't' ? -1 : 1, 0.08 + 0.84 * k);
        if (sd === 'l' || sd === 'r') { const sg = sd === 'l' ? -1 : 1; dx = sg * (110 + r() * 260); dy = -20 - r() * 90 + (k - 0.5) * 60; }
        else { const sg = sd === 't' ? -1 : 1; dy = sg * (90 + r() * 200) - 30; dx = (k - 0.5) * 120; }
        if (life < 200) continue;
        const rot0 = sides[0] === 't' ? 90 : 0;
        const rot = (r() - 0.5) * 40, tone = r() < 0.5 ? 'a' : 'b', g2 = r() * 0.6, st = (v) => v.toFixed(2);
        add(el('fx-puff ' + tone, `left:${f1(x0 - size / 2)}px;top:${f1(y0 - size / 2)}px;width:${f1(size)}px;height:${f1(size)}px`),
          [{ opacity: 0, translate: '0 0', scale: '.3 .2', rotate: `${rot0}deg` },
            { opacity: 1, translate: `${f1(dx * 0.35)}px ${f1(dy * 0.3)}px`, scale: `${st(1.1)} ${st(0.7)}`, rotate: `${f1(rot0 + rot * 0.3)}deg`, offset: 0.16 },
            { opacity: 0.6, translate: `${f1(dx * 0.8)}px ${f1(dy * 0.75)}px`, scale: `${st(1.7)} ${st(1.35)}`, rotate: `${f1(rot0 + rot * 0.75)}deg`, offset: 0.55 },
            { opacity: 0, translate: `${f1(dx)}px ${f1(dy - 30)}px`, scale: `${st(2.3 + g2)} ${st(2 + g2)}`, rotate: `${f1(rot0 + rot)}deg` }],
          { duration: life, delay: pIn + delay, easing: 'cubic-bezier(.12,.75,.35,1)' });
      }
      if (LIGHT === 'sun') {
      // dust: fine specks thrown out further and faster, catching the light
      const ND = 40;
      for (let i = 0; i < ND; i++) {
        const sd = sides[i % 2], k = r(), sz = 1.5 + r() * 3, life = Math.min(end - pIn, 600 + r() * 600), delay = r() * pSpan * 0.6;
        if (life < 200) continue;
        let x0, y0, dx, dy;
        if (sd === 'l' || sd === 'r') { const sg = sd === 'l' ? -1 : 1; x0 = sd === 'l' ? left : left + W; y0 = top + H * (0.05 + 0.9 * k); dx = sg * (200 + r() * 380); dy = (r() - 0.6) * 160; }
        else { const sg = sd === 't' ? -1 : 1; y0 = sd === 't' ? top : top + H; x0 = left + W * (0.05 + 0.9 * k); dy = sg * (160 + r() * 300); dx = (r() - 0.5) * 200; }
        add(el('fx-dust', `left:${f1(x0)}px;top:${f1(y0)}px;width:${f1(sz)}px;height:${f1(sz)}px`),
          [{ opacity: 0, translate: '0 0' }, { opacity: 1, translate: `${f1(dx * 0.3)}px ${f1(dy * 0.3)}px`, offset: 0.12 }, { opacity: 0, translate: `${f1(dx)}px ${f1(dy + 40)}px` }],
          { duration: life, delay: pIn + delay, easing: 'cubic-bezier(.1,.8,.3,1)' });
      }
      }
      return anims;
    };
    return { play, move: (tr) => { box.style.translate = tr; } };
  };
  window.FOPIT = { setLight: (m) => { LIGHT = m; try { localStorage.setItem('fo-fx-light', m); } catch (e) {} }, make, prime: () => {}, linger: (M) => M, get on() { return on; }, set on(v) { on = !!v; try { localStorage.setItem('fo-fx', on ? '1' : '0'); } catch (e) {} }, ready: Promise.resolve() };
})();
