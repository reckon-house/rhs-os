/* From one case to the next through the reel's city (his "how cool would it be to utilize 3d like we're doing with the reel", 27 Dec 2026).
   The city is drawn once in Blender (cross.py) with two empty lots. The page's own cards, live, stand up in the lot we leave and lie down
   flat in the lot we land in, so no study has to hold still for this: any board, any order. Going back plays the same trip the other way.
   The standard move since 27 Dec 2026 (his pick). tx.js keeps the Shuffle flip for when the clips aren't in yet, the window is another
   shape, or the browser won't play them. ?fly=0 turns this off, ?fly=1 adds a bar to play it, slow it and compare it with the flip.
   Since 30 Dec 2026 it also carries every click into a study ("any click going into a study or from study to study would get that treatment"):
   whatever the right side shows, a project's picture, a shelf or the cover film, is cut along the lines of the board it opens (cut()).
   path() and the numbers under it are the same sums as cross.py: change both together. */
(() => {
  const X = window.SBTX, SB = window.SB; if (!X || !SB || SB.kit.still()) return;
  const Q = new URLSearchParams(location.search), DIR = '/lab/study-bento/fly/', FRAMES = Q.get('flyframes');
  const NF = 96, FPS = 60, FOV = 17, ASP = 1430 / 1200, S = .01, PW = 710, HP = 520, LW = 1380, LH = 1520, REF = 240, SLAB = 70, DIST = 100, PITCH = 34, YAW = [-13, 11];
  const lot = (c) => [(c[0] + .5) * PW, (c[1] + 1) * HP], LA = lot([0, 0]), LB = lot([2, 4]), rad = Math.PI / 180, TAN = Math.tan(FOV / 2 * rad);
  const lerp = (a, b, k) => a + (b - a) * k, ease = (x, p) => { x = Math.min(Math.max(x, 0), 1); return x ** p / (x ** p + (1 - x) ** p); };
  const path = (u) => { const wd = ease(u / .46, 2.5) * (1 - ease((u - .52) / .48, 2.7)), mv = ease((u - .10) / .78, 1.7), d0 = LW * S / 2 / TAN;
    return { wd, dist: d0 * (DIST / d0) ** wd, pitch: lerp(90, PITCH, wd), yaw: lerp(YAW[0], YAW[1], ease(u, 1.5)) * wd, x: lerp(LA[0], LB[0], mv), y: lerp(LA[1], LB[1], mv) + 420 * wd }; };
  const rise = (u, da, db, r) => ease((u - .03 - .045 * da - .05 * r) / .32, 2.2) * (1 - ease((u - .60 - .04 * (3 - db) - .04 * r) / .30, 2.2));

  /* ── the clips: one there, one back, 1.4 MB each. Fetched whole once a study has opened and settled, never with the homepage.
     Each is played for a moment out of sight first: a browser that refuses is found out then, and the flip stays. Safari refuses a Mac that
     is hot or saving power until something on the page is clicked or a key is pressed, so that asks once more ── */
  const clip = () => { const v = document.createElement('video'); v.muted = true; v.playsInline = true; v.preload = 'auto'; v.ok = false; return v; };
  const there = clip(), back = clip(), both = [there, back], saver = navigator.connection && navigator.connection.saveData;
  const get = async (v, n) => { const r = await fetch(DIR + n, { priority: 'low' }); if (!r.ok) throw 0; v.src = URL.createObjectURL(new Blob([await r.arrayBuffer()], { type: 'video/mp4' })); };
  const rehearse = (v) => { if (v.ok || !v.src) return; v.play().then(() => { v.pause(); v.currentTime = 0; v.ok = true; }).catch(() => {}); };
  const again = () => { both.forEach(rehearse); if (both.every((v) => v.ok)) ['pointerup', 'keydown'].forEach((t) => removeEventListener(t, again, true)); };
  /* the way in is fetched once this file is here (crossref2.html brings it when the homepage has loaded and gone quiet), the way back once a study has opened */
  const asked = new Set(), load = (v, n, ms) => { if (asked.has(v) || FRAMES || saver) return; asked.add(v); setTimeout(() => get(v, n).then(() => rehearse(v)).catch(() => {}), ms); };
  if (!saver && !FRAMES) ['pointerup', 'keydown'].forEach((t) => addEventListener(t, again, true)); if (innerWidth >= 1240) load(there, 'there.mp4', 600);
  const good = (W, V) => V / W > .8 && V / W < 1.17 && innerWidth >= 1240;

  /* one board as blocks. Each card keeps its own live face; its body is drawn on a small canvas under it, and cards go back to front,
     so a tall one covers what stands behind it. The light is the city's: from the back left, soft */
  const SUN = [-.74, .67], CUT = 58, LINE = 5, R = 18;
  /* the colour a card shows: its own, or that of whatever inside covers it */
  const skin = (e, c) => { let col = getComputedStyle(e).backgroundColor; for (const n of [...e.querySelectorAll('*')].slice(0, 60)) { if (n.offsetWidth < c.w * .97 || n.offsetHeight < c.h * .97) continue; const s = getComputedStyle(n), b = s.backgroundColor; if (s.visibility !== 'hidden' && +s.opacity > .5 && !/, 0\)$|transparent/.test(b)) col = b; } return col; };
  const stand = (cards, L, near, paper) => {
    const undo = [], set = (e, o) => { const was = {}; Object.keys(o).forEach((k) => { was[k] = e.style.getPropertyValue(k); e.style.setProperty(k, o[k]); }); undo.push(() => Object.keys(o).forEach((k) => { was[k] ? e.style.setProperty(k, was[k]) : e.style.removeProperty(k); })); };
    let W = 0, V = 0, k = 1, f = 1, floors = [], plinth = [], B = []; const dpr = Math.min(2, devicePixelRatio || 1), add = (host, tag, css) => { const e = document.createElement(tag); e.className = 'fly-f'; e.style.cssText = css; host.appendChild(e); undo.push(() => e.remove()); return e; };
    const init = (w, v, room, root) => { W = w; V = v; k = LW / W; f = W / 2 / TAN;
      set(room, { 'pointer-events': 'none', background: 'transparent', overflow: 'hidden', 'z-index': near ? '8' : '7', 'border-radius': '18px' }); const x = root.querySelector(':scope > .sb-x'); if (x) set(x, { opacity: '0' });
      new Set(cards.map((c) => c.el.parentNode)).forEach((p) => floors.push(add(p, 'i', `left:0;top:0;width:${W}px;height:${V}px;border-radius:18px;background:var(--ground, #E6E6E4);transform-origin:0 0;z-index:0`))); if (paper) floors.forEach((e) => { e.style.overflow = 'hidden'; e.appendChild(paper); });
      /* a window whose board is shorter than the lot: the plinth shows round it */
      const spare = LH / k - V; if (spare > 24) new Set(cards.map((c) => c.el.parentNode)).forEach((p) => { const e = add(p, 'i', `left:0;top:${-spare / 2}px;width:${W}px;height:${LH / k}px;border-radius:20px;background:#a8a7a2;overflow:hidden;transform-origin:0 0;z-index:0`); e.innerHTML = `<i style="position:absolute;left:0;top:${spare / 2 + 6}px;width:100%;height:${V}px;background:#151514;box-shadow:0 0 16px 6px rgba(21,21,20,.5)"></i>`; plinth.push([e, -spare / 2]); });
      B = cards.map((c, i) => { const e = c.el; undo.push(() => { e.style.transform = ''; e.style.zIndex = ''; }); const pic = [...e.querySelectorAll('img, video, iframe, canvas')].some((n) => { const q = n.getBoundingClientRect(); return q.width > c.w * .85 && q.height > c.h * .85; }), m = (skin(e, c).match(/[\d.]+/g) || [0, 0, 0]).map(Number), rgb = pic || m[3] === 0 ? [32, 32, 31] : m.slice(0, 3);
        set(e, { 'will-change': 'transform', 'transform-origin': '0 0', 'box-shadow': 'none', transition: 'none' });
        const cv = add(e.parentNode, 'canvas', 'left:0;top:0;transform-origin:0 0'), rim = []; [[c.w - R, c.h - R, 0], [R, c.h - R, 1], [R, R, 2], [c.w - R, R, 3]].forEach(([x, y, q]) => { for (let j = 0; j <= 5; j++) { const t = (q + j / 5) * Math.PI / 2; rim.push([c.x + x + Math.cos(t) * R, c.y + y + Math.sin(t) * R]); } });
        return { c, cv, g: cv.getContext('2d'), rgb, rim, h: 165 + 210 * (1 - (c.y + c.h / 2) / V) + 105 * ((i * .618) % 1), da: Math.hypot((c.x + c.w / 2) / W - .5, (c.y + c.h / 2) / V - .5), r: (i * .382) % 1, sh: [] }; });
      /* who can throw a shadow on whom: a neighbour behind or to the left */
      B.forEach((b) => B.forEach((a) => { if (a === b) return; const gx = b.c.x - (a.c.x + a.c.w), gy = b.c.y - (a.c.y + a.c.h), nx = Math.min(a.c.x + a.c.w, b.c.x + b.c.w) - Math.max(a.c.x, b.c.x), ny = Math.min(a.c.y + a.c.h, b.c.y + b.c.h) - Math.max(a.c.y, b.c.y);
        if ((gx > -2 && gx < 30 && ny > 4) || (gy > -2 && gy < 30 && nx > 4)) b.sh.push([a, add(b.c.el, 'i', `left:${a.c.x - b.c.x}px;top:${a.c.y - b.c.y}px;width:${a.c.w}px;height:${a.c.h}px;border-radius:18px;background:rgba(18,17,15,.34);box-shadow:0 0 7px rgba(18,17,15,.34);z-index:9;opacity:0`)]); })); };
    const pose = (u, P) => { const a = P.yaw * rad, p = P.pitch * rad, ca = Math.cos(a), sa = Math.sin(a), cp = Math.cos(p), sp = Math.sin(p), z = [sa * cp, -ca * cp, sp], x = [ca, sa, 0], y = [z[1] * x[2] - z[2] * x[1], z[2] * x[0] - z[0] * x[2], z[0] * x[1] - z[1] * x[0]], D = P.dist / S / k;
      const o = [(L[0] - P.x) / k - W / 2 - z[0] * D, (L[1] - P.y) / k + V / 2 - z[1] * D, -z[2] * D], dot = (q) => q[0] * o[0] + q[1] * o[1] + q[2] * o[2], T = [dot(x), dot(y), dot(z)];
      /* a point of the board (its own px, w above the flat wall) on the glass, and the same as a css matrix, its last number 1 */
      const at = (X0, Y0, w) => { const c = x[0] * X0 - x[1] * Y0 + x[2] * w + T[0], d = y[0] * X0 - y[1] * Y0 + y[2] * w + T[1], q = -f / (z[0] * X0 - z[1] * Y0 + z[2] * w + T[2]); return [W / 2 + c * q, V / 2 - d * q]; };
      const mat = (X0, Y0, w, ox, oy) => { const H = [-z[0] / f, z[1] / f, -(z[0] * X0 - z[1] * Y0 + z[2] * w + T[2]) / f], cx = W / 2 - ox, cy = V / 2 - oy, c0 = x[0] * X0 - x[1] * Y0 + x[2] * w + T[0], d0 = y[0] * X0 - y[1] * Y0 + y[2] * w + T[1];
        return `matrix3d(${[x[0] + cx * H[0], -y[0] + cy * H[0], 0, H[0], -x[1] + cx * H[1], y[1] + cy * H[1], 0, H[1], 0, 0, 1, 0, c0 + cx * H[2], -d0 + cy * H[2], 0, H[2]].map((n) => +(n / H[2]).toFixed(10)).join()})`; };
      const flat = Math.min(1, P.wd * 5), eye = [P.x + z[0] * P.dist / S, P.y + z[1] * P.dist / S], low = (SLAB - REF) / k * flat;
      floors.forEach((e) => { e.style.transform = mat(0, 0, low - .6, 0, 0); e.style.opacity = Math.max(0, 1 - P.wd * 9).toFixed(3); });
      plinth.forEach(([e, y0]) => { e.style.transform = mat(0, y0, low - .8, 0, y0); e.style.opacity = Math.min(1, P.wd * 12).toFixed(3); });
      B.forEach((b) => { b.t = (b.h - REF) * (L === LA ? rise(u, b.da * .7, 3, b.r) : rise(u, 2, b.da * .7, b.r)) / k; });
      /* back to front, as the lens sees them */
      const ex = (eye[0] - L[0]) / k + W / 2, todo = B.slice(), out = [], hides = (m, n) => (m.c.y >= n.c.y + n.c.h - 1 ? true : n.c.y >= m.c.y + m.c.h - 1 ? false : m.c.x >= n.c.x + n.c.w - 1 ? ex > m.c.x : n.c.x >= m.c.x + m.c.w - 1 ? ex < m.c.x + m.c.w : false);
      while (todo.length) { let i = todo.findIndex((n) => todo.every((m) => m === n || !hides(n, m))); if (i < 0) i = 0; out.push(todo.splice(i, 1)[0]); }
      out.forEach((b, i) => { const { c, g, cv } = b; c.el.style.transform = mat(c.x, c.y, b.t, c.x, c.y); c.el.style.zIndex = 2 * i + 2; cv.style.zIndex = 2 * i + 1;
        b.sh.forEach(([s, e]) => { const dh = s.t - b.t; e.style.opacity = dh > .5 ? Math.min(1, dh * k / 24).toFixed(2) : 0; if (dh > .5) e.style.transform = `translate(${(dh * .62).toFixed(1)}px, ${(dh * .56).toFixed(1)}px)`; });
        const top = b.rim.map((q) => at(q[0], q[1], b.t)), foot = b.rim.map((q) => at(q[0], q[1], Math.min(low, b.t))); let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; [...top, ...foot].forEach(([X1, Y1]) => { x0 = Math.min(x0, X1); y0 = Math.min(y0, Y1); x1 = Math.max(x1, X1); y1 = Math.max(y1, Y1); });
        x0 = Math.floor(Math.max(x0 - 2, -4)); y0 = Math.floor(Math.max(y0 - 2, -4)); x1 = Math.min(x1 + 2, W + 4); y1 = Math.min(y1 + 2, V + 4); const show = x1 - x0 > 1 && y1 - y0 > 1 && P.wd > .0005; cv.style.visibility = show ? '' : 'hidden'; if (!show) return;
        const w = Math.ceil((x1 - x0) / 96) * 96, h = Math.ceil((y1 - y0) / 96) * 96; if (cv._w !== w || cv._h !== h) { cv._w = w; cv._h = h; cv.width = w * dpr; cv.height = h * dpr; cv.style.width = w + 'px'; cv.style.height = h + 'px'; } cv.style.transform = `translate(${x0}px, ${y0}px)`;
        g.setTransform(dpr, 0, 0, dpr, -x0 * dpr, -y0 * dpr); g.clearRect(x0, y0, w, h); const n = b.rim.length, high = b.t - Math.min(low, b.t), ink = (m) => `rgb(${b.rgb.map((v) => Math.round(Math.min(255, v * m)))})`;
        for (let j = 0; j < n; j++) { const j1 = (j + 1) % n, A = top[j], C = top[j1], E = foot[j1], F = foot[j]; if ((C[0] - A[0]) * (F[1] - A[1]) - (C[1] - A[1]) * (F[0] - A[0]) >= 0) continue; /* turned away */
          const nx = b.rim[j1][1] - b.rim[j][1], ny = b.rim[j1][0] - b.rim[j][0], nl = Math.hypot(nx, ny) || 1, lit = .68 + .2 * Math.max(0, (nx * SUN[0] + ny * SUN[1]) / nl) - .05 * Math.max(0, nx / nl), mx = (A[0] + C[0]) / 2, my = (A[1] + C[1]) / 2, gr = g.createLinearGradient(mx, my, (E[0] + F[0]) / 2, (E[1] + F[1]) / 2), hc = high * k;
          const quad = (p0, p1, q1, q0, st) => { g.fillStyle = g.strokeStyle = st; g.lineWidth = .7; g.beginPath(); g.moveTo(p0[0], p0[1]); g.lineTo(p1[0], p1[1]); g.lineTo(q1[0], q1[1]); g.lineTo(q0[0], q0[1]); g.closePath(); g.fill(); g.stroke(); };
          gr.addColorStop(0, ink(lit * 1.04)); gr.addColorStop(1, ink(lit * .74)); quad(A, C, E, F, gr); if (hc < 8) continue;
          /* the turned edge at the top, and the parting line, as on every block in the city */
          const p = b.rim[j], r = b.rim[j1], band = (v0, v1, st) => quad(at(p[0], p[1], b.t - v0 / k), at(r[0], r[1], b.t - v0 / k), at(r[0], r[1], b.t - v1 / k), at(p[0], p[1], b.t - v1 / k), st); band(0, 4, ink(lit * 1.2)); if (hc > CUT + LINE + 6) band(CUT, CUT + LINE, ink(lit * .6)); } }); };
    return { init, pose, clear: () => undo.reverse().forEach((q) => q()) };
  };

  /* ── the way in from anything that isn't a board. The right side as it stands is copied, cut along the lines of the board it opens, and each piece
     is a card like any other from there. The whole of it lies under the pieces too, so on the first frame nothing has changed; it goes as they rise ── */
  const shown = (e) => { const c = getComputedStyle(e); return c.visibility !== 'hidden' && c.display !== 'none' && +c.opacity > .05; };
  const view = (host, room) => { const s = [...host.children].filter((e) => e !== room && !e.matches('.fly, .fly-cut') && shown(e) && e.offsetWidth > 20).pop(); if (s) return [s]; const f = document.getElementById('focus'), film = document.getElementById('field'); return f && shown(f) && f.querySelector(':scope > .layer') ? [film && shown(film) && film.classList.contains('on') && film, f].filter(Boolean) : null; }; /* the home is two layers: the film, and the words over it */
  const HOLD = 'position,left,top,right,bottom,width,height,margin,display,object-fit,object-position,opacity,transform,transform-origin,filter,border-radius,z-index,mix-blend-mode,clip-path'.split(',');
  /* one frame of a film for all the pieces, and the film holds there */
  const frame = (e, shots) => { if (!shots.has(e)) { const v = document.createElement('canvas'), w = e.videoWidth || e.width, h = e.videoHeight || e.height; if (w && h) { v.width = w; v.height = h; try { v.getContext('2d').drawImage(e, 0, 0); } catch (x) {} } if (e.tagName === 'VIDEO' && !e.paused) { e.pause(); v.film = e; } shots.set(e, v); } return shots.get(e); };
  const copy = (src, at, box, shots) => { /* the part of src that shows in box, both in window px, as a still */
    const a = [src, ...src.querySelectorAll('*')], c0 = src.cloneNode(true), b = [c0, ...c0.querySelectorAll('*')], pics = [], live = new Set(src.getAnimations({ subtree: true }).map((m) => m.effect && !m.effect.pseudoElement && m.effect.target)), roll = [];
    a.forEach((e, i) => { const n = b[i]; if (i) n.removeAttribute('id'); if (e.scrollTop || e.scrollLeft) roll.push([n, e.scrollLeft, e.scrollTop]);
      if (live.has(e)) { const s = getComputedStyle(e); ['opacity', 'transform', 'clip-path', 'translate', 'scale', 'rotate', 'visibility'].forEach((k) => n.style.setProperty(k, s.getPropertyValue(k), 'important')); }
      if (i && getComputedStyle(e).position === 'fixed') { let q = e.parentNode; while (q !== src && getComputedStyle(q).position === 'static') q = q.parentNode; const r = e.getBoundingClientRect(), o = q.getBoundingClientRect(); Object.entries({ position: 'absolute', left: r.left - o.left + 'px', top: r.top - o.top + 'px', right: 'auto', bottom: 'auto', width: r.width + 'px', height: r.height + 'px', margin: '0' }).forEach(([k, v]) => n.style.setProperty(k, v, 'important')); } /* fixed is to the window, and a turning card is its own window */
      if (i && !e.firstElementChild) { const r = e.getBoundingClientRect(); if (r.right <= box.left || r.left >= box.right || r.bottom <= box.top || r.top >= box.bottom) n.style.setProperty('visibility', 'hidden', 'important'); } /* keeps its place, costs nothing to draw */
      const t = e.tagName; if (t === 'IFRAME' || t === 'SCRIPT' || t === 'SOURCE') { n.remove(); return; } if (t !== 'IMG' && t !== 'VIDEO' && t !== 'CANVAS') return;
      const r = e.getBoundingClientRect(), off = r.right <= box.left || r.left >= box.right || r.bottom <= box.top || r.top >= box.bottom || !r.width, s = getComputedStyle(e);
      if (t === 'IMG' && !off) { n.removeAttribute('srcset'); n.removeAttribute('sizes'); n.loading = 'eager'; n.src = e.currentSrc || e.src; pics.push(n); return; }
      const v = document.createElement('canvas'); v.className = n.className; HOLD.forEach((k) => v.style.setProperty(k, s.getPropertyValue(k))); if (!off) { const f = frame(e, shots); if (f.width && t === 'VIDEO' && s.position === 'absolute' && s.objectFit === 'cover') { /* only the piece's own part of the film: nine whole frames were a quarter second to put up */
        const o = e.offsetParent.getBoundingClientRect(), x0 = Math.max(r.left, box.left), y0 = Math.max(r.top, box.top), x1 = Math.min(r.right, box.right), y1 = Math.min(r.bottom, box.bottom), z = Math.max(r.width / f.width, r.height / f.height), dx = r.left + (r.width - f.width * z) / 2, dy = r.top + (r.height - f.height * z) / 2, k = Math.min(1 / z, devicePixelRatio || 1);
        v.width = Math.round((x1 - x0) * k); v.height = Math.round((y1 - y0) * k); v.getContext('2d').drawImage(f, (x0 - dx) / z, (y0 - dy) / z, (x1 - x0) / z, (y1 - y0) / z, 0, 0, v.width, v.height); Object.entries({ left: x0 - o.left, top: y0 - o.top, width: x1 - x0, height: y1 - y0 }).forEach(([k, n]) => v.style.setProperty(k, n + 'px')); v.style.right = v.style.bottom = 'auto'; v.style.objectFit = 'fill'; }
      else if (f.width) { v.width = f.width; v.height = f.height; v.getContext('2d').drawImage(f, 0, 0); } } n.replaceWith(v); });
    const r = src.getBoundingClientRect(); c0.setAttribute('inert', ''); c0.classList.add('fly-copy'); Object.entries({ position: 'absolute', left: r.left - at.left + 'px', top: r.top - at.top + 'px', right: 'auto', bottom: 'auto', width: r.width + 'px', height: r.height + 'px', margin: '0', visibility: 'visible', 'z-index': '0' }).forEach(([k, v]) => c0.style.setProperty(k, v, 'important'));
    return { el: c0, pics, set: () => roll.forEach(([n, x, y]) => { n.scrollLeft = x; n.scrollTop = y; }) }; };
  const cut = (N) => { const host = N.room.parentNode, src = view(host, N.room); if (!src) return null; const at = N.room.getBoundingClientRect(), bg = getComputedStyle(N.room).backgroundColor, room = document.createElement('div'), root = document.createElement('div'); room.className = 'fly-cut'; room.style.left = Math.round(at.left) - at.left + 'px'; room.style.top = Math.round(at.top) - at.top + 'px'; room.appendChild(root); const all = [], shots = new Map();
    const cards = N.cards.map((q) => { const e = document.createElement('div'), x = Math.round(q.x), y = Math.round(q.y), c = { x, y, w: Math.round(q.x + q.w) - x, h: Math.round(q.y + q.h) - y }; /* whole px, or a piece's words sit half a one off the page's */ e.className = 'fly-pc'; e.style.cssText = `left:${c.x}px;top:${c.y}px;width:${c.w}px;height:${c.h}px;background:${bg}`; const o = { left: at.left + c.x, top: at.top + c.y, right: at.left + c.x + c.w, bottom: at.top + c.y + c.h }, ks = src.map((v) => copy(v, o, o, shots)); ks.forEach((k) => e.appendChild(k.el)); root.appendChild(e); all.push(...ks); return { el: e, in: e.firstElementChild, ...c }; });
    const whole = src.map((v) => copy(v, at, at, shots)), paper = document.createElement('div'); paper.style.cssText = `position:absolute;inset:0;font-style:normal;background:${bg}`; whole.forEach((k) => paper.appendChild(k.el)); all.push(...whole); room.style.visibility = 'hidden'; host.appendChild(room);
    /* the wires from the left would point at a picture that has gone */
    const off = [...src, ...['wires', 'wiresBack', 'field'].map((i) => document.getElementById(i))].filter((e, i, a) => e && a.indexOf(e) === i), was = off.map((e) => e.style.visibility);
    return { room, root, cards, paper, in: () => { all.forEach((k) => k.set()); }, ready: Promise.race([Promise.all(all.flatMap((k) => k.pics).map((i) => i.decode().catch(() => {}))), new Promise((ok) => setTimeout(ok, 500))]),
      go: () => { room.style.visibility = ''; off.forEach((e) => { e.style.visibility = 'hidden'; }); }, end: () => { room.remove(); off.forEach((e, i) => { e.style.visibility = was[i]; }); shots.forEach((v) => { if (v.film) v.film.play().catch(() => {}); }); } }; };

  let last = null, flying = false;
  /* a card still opening or closing in the study we leave has no place in the lot yet: that once, the flip */
  const moving = (e) => e.getAnimations().filter((a) => a.playState === 'running' && !(a instanceof CSSTransition));
  const settled = (O) => { const n = O.root.querySelectorAll(':scope > .sb-ch'); return !n.length || (n.length === 1 && O.cards.every((c) => n[0].contains(c.el) && !moving(c.el).some((a) => a.effect.getComputedTiming().progress < .97))); };
  /* the arrows wait for the landing, or the study still in the air is sent off again */
  addEventListener('keydown', (e) => { if (flying && /^Arrow(Left|Right)$/.test(e.key)) { e.preventDefault(); e.stopImmediatePropagation(); } }, true);
  X.fly = { n: 'Fly', clips: both, cut, ready: (N, O, d) => (O ? settled(O) : !!view(N.room.parentNode, N.room)) && good(N.W, N.V) && (FRAMES || (d > 0 ? there : back).ok),
    f(N, O, d) {
      const W = N.W, V = N.V, host = N.room.parentNode, H = Math.round(W * ASP), cv = document.createElement('canvas'), g = cv.getContext('2d'); cv.className = 'fly-c'; cv.width = 1200; cv.height = 1430;
      const box = document.createElement('div'); box.className = 'fly'; box.style.cssText = `width:${W}px;height:${V}px`; cv.style.cssText = `width:${W}px;height:${H}px;top:${(V - H) / 2}px`; box.appendChild(cv); host.appendChild(box);
      O.cards.forEach((c) => moving(c.el).forEach((m) => { try { m.finish(); } catch (e) {} })); const a = stand(O.cards, d > 0 ? LA : LB, d > 0, O.paper), b = stand(N.cards, d > 0 ? LB : LA, d < 0); a.init(W, V, O.room, O.root); if (O.in) O.in(); b.init(W, V, N.room, N.rest.parentNode);
      const pose = (u) => { const P = path(u); a.pose(u, P); b.pose(u, P); box.style.opacity = Math.min(1, P.wd * 14).toFixed(3); };
      flying = true; let over = false, ok; X.fly.done = new Promise((r) => { ok = r; }); const end = () => { if (over) return; over = true; flying = false; O.room.style.visibility = 'hidden'; b.clear(); a.clear(); O.room.style.visibility = 'hidden'; if (O.end) O.end(); box.remove(); last = null; X.fly.land = null; ok(); }; X.fly.land = end; /* another move before this one is over: tx.js sets it down first */
      pose(d > 0 ? 0 : 1); const ms = NF / FPS * 1000; /* at full speed: tx.js and sb.js divide by the deck's speed themselves */
      if (FRAMES) { if (O.ready) O.ready.then(O.go); last = { end, show: async (i) => { const im = new Image(); im.src = `${FRAMES}/x_${String(i).padStart(3, '0')}.jpg`; await im.decode().catch(() => {}); g.drawImage(im, 0, 0, 1200, 1430); pose(i / (NF - 1)); } }; X.fly.last = last; return ms; }
      const v = d > 0 ? there : back; v.playbackRate = X.spd; v.currentTime = 0;
      let seen = performance.now(), idle = 0; const show = (t) => { seen = performance.now(); idle = 0; const i = Math.min(NF - 1, Math.round(t * FPS)), u = i / (NF - 1); g.drawImage(v, 0, 0, 1200, 1430); pose(d > 0 ? u : 1 - u); };
      if (v.requestVideoFrameCallback) { const step = (_, m) => { if (over) return; show(m.mediaTime); v.requestVideoFrameCallback(step); }; v.requestVideoFrameCallback(step); } else { const step = () => { if (over) return; show(v.currentTime); requestAnimationFrame(step); }; requestAnimationFrame(step); }
      v.onended = () => { pose(d > 0 ? 1 : 0); requestAnimationFrame(end); }; /* a heavy board takes a breath to build: the clip starts once it has, so no part of the trip is lost to it */ let n = 0; const go = () => { if (over) return; if (++n < 4) { requestAnimationFrame(go); return; } v.play().catch(end); };
      /* a clip that stops arriving never holds the page: the next study is simply there */ const guard = () => { if (over) return; if (!N.room.isConnected) { end(); return; } /* closed on the way */ if (++idle > 12 && performance.now() - seen > 900) { end(); return; } requestAnimationFrame(guard); };
      const off = () => { if (over) return; seen = performance.now(); requestAnimationFrame(go); requestAnimationFrame(guard); }; if (O.ready) O.ready.then(() => { if (!over) O.go(); off(); }); else off(); setTimeout(end, ms / X.spd * 2 + 2000);
      return ms; } };
  /* the study on stage, for the lab's own buttons and checks */
  const SP = window.StudyPanel, r0 = SP.render; SP.render = function (c, k) { const r = r0.apply(this, arguments); X.fly.room = r; X.fly.k = k; load(there, 'there.mp4', 1200); load(back, 'back.mp4', 2400); return r; };
  /* the lamps light the next study's photo on the way in; Safari has less to spare, so there they start as it lands */
  const SAFARI = 'GestureEvent' in window; X.fly.wait = (ms) => (FRAMES && X.spd === 1 ? 200 : ms * (SAFARI ? .9 : .3));
  /* ── the lab's bar: play it on demand, slow it, compare it with today's flip. Only with ?fly=1; ?flydeck=0 hides it ── */
  if (Q.get('fly') === '1' && Q.get('flydeck') !== '0') { let on = true, busy = false; const ready = X.fly.ready; X.fly.ready = (N, O, d) => on && ready(N, O, d);
    const bar = document.createElement('div'); bar.className = 'fly-bar'; bar.innerHTML = '<button data-a="next">Next study</button><button data-a="back">Back</button><i></i><button data-s="1" class="on">Full speed</button><button data-s=".5">Half</button><button data-s=".25">Quarter</button><i></i><button data-m="1" class="on">3D</button><button data-m="0">Today\u2019s flip</button>';
    bar.addEventListener('click', async (ev) => { const b = ev.target.closest('button'); if (!b) return; ev.stopPropagation(); const one = (a) => bar.querySelectorAll(`[data-${a}]`).forEach((x) => x.classList.toggle('on', x === b));
      if (b.dataset.s) { X.spd = +b.dataset.s; one('s'); return; } if (b.dataset.m) { on = b.dataset.m === '1'; one('m'); return; }
      const r = X.fly.room; if (!r || busy) return; busy = true; setTimeout(() => { busy = false; }, 1200); if (b.dataset.a === 'back') { r.at ? r.home() : r.prev(); return; }
      const L = SB.BOARDS[X.fly.k].order, end = L[L.length - 1]; if (r.at !== end) { r.open(end); await new Promise((ok) => setTimeout(ok, 1150)); } r.next(); });
    const up = () => document.body.appendChild(bar); document.body ? up() : addEventListener('DOMContentLoaded', up); }
  const st = document.createElement('style'); st.textContent = '.fly{position:absolute;left:0;top:0;overflow:hidden;border-radius:18px;z-index:6;pointer-events:none}.fly-c{position:absolute;left:0}.fly-cut,.fly-cut>div{position:absolute;inset:0}.fly-pc{position:absolute;overflow:hidden;border-radius:18px}.fly-copy{opacity:1!important;overflow:hidden!important}.fly-copy,.fly-copy *{will-change:auto!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}.fly-copy .sh-bar{background:var(--paper)!important}.fly-copy,.fly-copy *,.fly-copy *::before,.fly-copy *::after{animation-delay:-100s!important;animation-play-state:paused!important;transition:none!important}.fly-f{position:absolute;display:block;pointer-events:none}.fly-bar{position:fixed;left:25vw;bottom:14px;transform:translateX(-50%);z-index:9999;display:flex;gap:4px;align-items:center;padding:5px;border-radius:99px;background:rgba(17,17,17,.94);box-shadow:0 8px 24px rgba(0,0,0,.25)}.fly-bar button{all:unset;cursor:pointer;padding:7px 12px;border-radius:99px;font-size:12.5px;font-weight:600;color:#f3ede4;white-space:nowrap}.fly-bar button.on{background:#f3ede4;color:#111}.fly-bar button:focus-visible{outline:2px solid #f3ede4}.fly-bar i{width:1px;height:16px;background:rgba(255,255,255,.22);margin:0 4px}'; document.head.appendChild(st);
})();
