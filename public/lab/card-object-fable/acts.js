/* ── acts.js, what six of the devices do before they open (29 Dec 2026) ──
   His "can we make some of the others feel a little more 'realistic'?", card by card, after the camera got its lens and its burn:
     What I Make   "the speaker rings dont quite feel natural": no drawn rings. The knob turns, the needle follows and settles, and the
                   sound moves through the grille's own holes. On the last beat the holes run out over the whole card and open on it.
     Figures       "the number just sort of blinks": an adding machine. Nine keys go down, each adds what it says and prints its line,
                   then equals. "the whole device seems to zoom" (the first way out): now it stays put, and its display deals out
                   into the four displays on the opened card.
     Range         "a little stiff ... then they just stop, pause, then the circle mask": one wave of lamps that never stops. It passes,
                   and the next one carries on between the jacks and swells into the card, the way the project pictures do (tx.js, Lamps).
     Tools         "the buttons themselves all turn orange": five keys are typed, Figma to Vercel, lit from underneath as they go down.
                   Vercel is the big one: its light runs under the whole board and the keys drop out behind it.
     Worked With   "two quick beats then a slight pause and BOOM": the cone really travels (two renders of it, in and out); it draws in
                   on the pause, then the cap comes at you.
     About         the switch is thrown, the posts light, the fan spins up and its blades sweep the card away.
   Before this they all ended the same way: a circle of flat colour, a hold, a cut. Now each device is its own way out.

   Everything is drawn on one canvas laid over the landed back, in the picture's own pixels (670 wide), from the time since landing
   and nothing else, so the motion deck and tools/flash.cjs can stop it at any millisecond. The parts that move are crops of the
   same Blender scene with one thing changed: backs/real/p-*.webp, made by bl/parts.py. The camera has its own act in backs.js. */
(function () {
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), seg = (t, a, b) => clamp((t - a) / (b - a)), lerp = (a, b, k) => a + (b - a) * k;
  const io = (k) => k * k * (3 - 2 * k), out = (k) => 1 - Math.pow(1 - k, 3), inn = (k) => k * k * k, P2 = Math.PI * 2;
  const dice = (i, j = 0) => Math.abs(Math.sin(i * 12.9898 + j * 78.233) * 43758.5453) % 1;
  const mix = (a, b, k) => a.map((v, i) => Math.round(lerp(v, b[i], k))), rgb = (c, a = 1) => `rgb(${c[0]} ${c[1]} ${c[2]} / ${a})`;
  const hat = (t, up, hold, down) => (t < 0 ? 0 : t < up ? t / up : t < up + hold ? 1 : Math.pow(1 - clamp((t - up - hold) / down), 1.6)); // a light coming on and going off
  const ring = (t, T, f) => (t < 0 ? 0 : Math.exp(-t / T) * Math.cos(t * f)); // something that was struck
  const sheet = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };

  /* what an act is given: g the drawing, in picture pixels · t ms since it landed · S its pictures · H the card's height · paper the opened card's colour */
  const still = (c) => { const { g, S, H, body } = c; g.fillStyle = rgb(body); g.fillRect(0, 0, 670, H); g.drawImage(S.I, 0, 0, 670, 1000); if (H > 960 && S.foot) g.drawImage(S.foot, 0, 960, 670, 600); else if (H > 960) { const f = g.createLinearGradient(0, 960, 0, 1000); f.addColorStop(0, rgb(body, 0)); f.addColorStop(1, rgb(body)); g.fillStyle = f; g.fillRect(0, 960, 670, 41); } };
  // the same place in the picture, drawn moved, turned or scaled about (x, y); inside a circle when r is given
  const part = (g, I, x, y, w, h, o = {}) => { const q = I.width / 670, cx = o.cx != null ? o.cx : x + w / 2, cy = o.cy != null ? o.cy : y + h / 2; g.save(); g.translate(cx + (o.dx || 0), cy + (o.dy || 0)); if (o.rot) g.rotate(o.rot); if (o.s) g.scale(o.s, o.s); if (o.a != null) g.globalAlpha = o.a; if (o.r) { g.beginPath(); g.arc(0, 0, o.r, 0, P2); g.clip(); } g.drawImage(I, x * q, y * q, w * q, h * q, x - cx, y - cy, w, h); g.restore(); };
  const about = (g, x, y, s, dx = 0, dy = 0) => { g.translate(x + dx, y + dy); g.scale(s, s); g.translate(-x, -y); };
  const far = (x, y, H) => Math.max(Math.hypot(x, y), Math.hypot(670 - x, y), Math.hypot(x, H - y), Math.hypot(670 - x, H - y));
  const cut = (g, f) => { g.globalCompositeOperation = 'destination-out'; g.globalAlpha = 1; g.fillStyle = '#000'; f(); g.globalCompositeOperation = 'source-over'; };

  const A = {};

  /* ── What I Make: the radio ─────────────────────────────── */
  A.lines = { act: 900, cut: 640, jolt: [[900, 2.5]],
    cues(H) { // the knob's detents as it is turned (unio undoes its easing), the band going by, two beats, then the last one and the holes opening ring after ring
      const unio = (y) => 0.5 - Math.sin(Math.asin(1 - 2 * y) / 3), L = [['tune', 10, { x: 0.3 }], ['pump', 330, { x: 0.7 }], ['pump', 610, { x: 0.7 }], ['pump', 900, { x: 0.7, v: 1.25 }]], F = far(474, 238, H) * 1.32;
      for (let i = 1; i < 8; i++) L.push(['dial', 270 * unio(i / 8), { x: 0.12, v: 0.75 + 0.25 * dice(i) }]);
      for (let r = 50, i = 0; r < Math.min(F, 1000); r += 46, i++) L.push(['hole', 900 + 620 * Math.pow(r / F, 1 / 1.35), { x: clamp((474 + (i % 2 ? 1 : -1) * r * 0.7) / 670), v: Math.max(0.3, 1 - r / 1100) }]);
      return L;
    },
    draw(c) {
    const { g, t, H } = c, X = 474, Y = 238, PX = 12.4, PY = PX * Math.sqrt(3) / 2, HR = 3.7, beats = [330, 610], z = t - this.act;
    // the knob is turned; the needle is on a cord, so it follows late and overshoots
    const tune = lerp(0, 74, io(seg(t, 0, 270))), ne = 74 * io(seg(t, 25, 290)) + 9 * ring(t - 290, 60, 0.042) * (t > 290 ? Math.sin((t - 290) * 0.042) * 1.2 : 0);
    const kick = beats.reduce((s, b) => s + (t > b ? Math.exp(-(t - b) / 70) : 0), 0) + (z > 0 ? 1.7 * Math.exp(-z / 90) : 0);
    g.save(); about(g, X, Y, 1 + 0.0045 * kick, 0, 0.7 * kick);
    still(c); part(g, c.S.I, 80 - 41, 368 - 41, 82, 82, { r: 41, rot: tune / 74 * 0.95 });
    g.fillStyle = 'rgb(204 99 36 / .22)'; g.fillRect(137.5 + ne, 130, 5.6, 76); g.fillStyle = '#cc6324'; g.fillRect(139 + ne, 130, 2.6, 76);
    // the sound, in the holes: each one opens as the push goes past it. The wave starts at the middle, dies off outwards and leaves a shiver behind
    const push = (r) => { let a = 0; for (const b of beats) { const q = t - b - r / 0.95; if (q > -26) a += (q < 0 ? 1 + q / 26 : Math.exp(-q / 62) * Math.cos(q * 0.05)) * (1 - r / 330); } return a; };
    const R = z > 0 ? far(X, Y, H) * 1.32 * Math.pow(seg(z, 0, this.cut * 0.97), 1.35) : 0, band = 210 + R * 0.12, Hs = [];
    g.fillStyle = '#060504'; g.beginPath();
    const n = z > 0 ? Math.ceil(Math.min(R + 20, 1100) / PY) + 1 : 16, jT = Math.max(-n, Math.floor(-Y / PY) - 1), jB = Math.min(n, Math.ceil((H - Y) / PY) + 1), iL = Math.floor(-X / PX) - 1, iR = Math.ceil((670 - X) / PX) + 1;
    for (let j = jT; j <= jB; j++) for (let i = z > 0 ? iL : -14; i <= (z > 0 ? iR : 14); i++) {
      const dx = (i + (Math.abs(j) % 2) / 2) * PX, dy = j * PY, r = Math.hypot(dx, dy), grid = r < 154.7;
      if (z > 0) { const u = clamp((R - r) / band); if (u >= 1) continue; if (u > 0) { Hs.push([X + dx, Y + dy, u, grid]); continue; } }
      if (grid) { const a = push(r); if (a > 0.03) { const q = HR * (1 + 0.5 * Math.min(1.1, a)); g.moveTo(X + dx + q, Y + dy); g.arc(X + dx, Y + dy, q, 0, P2); } }
    }
    g.fill();
    if (z > 0) {
      const size = (h) => lerp(h[3] ? HR * 1.3 : 0, PX * 0.6, Math.pow(h[2], 1.25));
      // the plate has a thickness: a shaded wall on the side the light comes from
      g.fillStyle = 'rgb(58 52 44 / .5)'; g.beginPath(); for (const h of Hs) { const q = size(h) + 0.9 * Math.min(1, h[2] * 5); g.moveTo(h[0] + q - 0.5, h[1] - 0.6); g.arc(h[0] - 0.5, h[1] - 0.6, q, 0, P2); } g.fill();
      cut(g, () => { g.beginPath(); for (const h of Hs) { const q = size(h); g.moveTo(h[0] + q, h[1]); g.arc(h[0], h[1], q, 0, P2); } g.fill(); if (R > band) { g.beginPath(); g.arc(X, Y, R - band + 9, 0, P2); g.fill(); } });
    }
    g.restore();
  } };

  /* ── Figures: the adding machine ────────────────────────── */
  const SEG = { 0: 'abcdef', 1: 'bc', 2: 'abged', 3: 'abgcd', 4: 'fgbc', 5: 'afgcd', 6: 'afgedc', 7: 'abc', 8: 'abcdefg', 9: 'abcdfg' };
  const seg7 = (() => { // the display's own bars, as the render draws them (flat2.py, seg7), pushed back to where the lens sees them
    const h = 74, w = h * 0.54, k = h * 0.115 + 2, L = { a: [0, 0, 1, 0], b: [1, 0, 1, 0.5], c: [1, 0.5, 1, 1], d: [0, 1, 1, 1], e: [0, 0.5, 0, 1], f: [0, 0, 0, 0.5], g: [0, 0.5, 1, 0.5] }, F = 1800 / 1812.6;
    return (g, slot, s) => { const x = 214 + slot * w * 1.62; for (const q of SEG[s]) { const [a, b, c, d] = L[q], X0 = x + a * w, X1 = x + c * w, Y0 = 50 + b * h, Y1 = 50 + d * h, e = b === d ? [[X0 - 1, Y0], [X0 + k / 2, Y0 - k / 2], [X1 - k / 2, Y0 - k / 2], [X1 + 1, Y0], [X1 - k / 2, Y0 + k / 2], [X0 + k / 2, Y0 + k / 2]] : [[X0, Y0 - 1], [X0 + k / 2, Y0 + k / 2], [X0 + k / 2, Y1 - k / 2], [X0, Y1 + 1], [X0 - k / 2, Y1 - k / 2], [X0 - k / 2, Y0 + k / 2]];
      e.forEach(([px, py], i) => { const sx = px + (50 + h - py) * 0.09, qx = 335 + (sx - 335) * F, qy = 330 + (py - 330) * F; i ? g.lineTo(qx, qy) : g.moveTo(qx, qy); }); g.closePath(); } };
  })();
  // nine keys are pressed, each adds what it says, and they come a little quicker as they go; then equals. 8 + 4 + 9 + 6 + 7 + 5 + 9 + 6 + 8 is 62
  const ADDS = [8, 4, 9, 6, 7, 5, 9, 6, 8], AT = [50, 158, 260, 356, 446, 530, 610, 686, 758], EQ = 910, SUMS = ADDS.reduce((l, v) => [...l, l[l.length - 1] + v], [0]);
  const KEYX = [66, 146, 226, 306], keyAt = (d) => [KEYX[(d - 1) % 3], 204 + (2 - Math.floor((d - 1) / 3)) * 76]; // 7 8 9 on top, as on the pad
  A.figures = { act: 1130, cut: 780,
    cues() { // what it sounds like (sound.js): the key, its line on the receipt, equals, and the four displays set down one after the other
      const x = (d) => keyAt(d)[0] / 670; return [...ADDS.flatMap((d, i) => [['calc', AT[i], { x: x(d) }], ['print', AT[i] + 24, { x: 0.76 }]]), ['equals', EQ, { x: 306 / 670 }], ['lift', 1130 + 30, { x: 0.28 }], ...[0, 1, 2, 3].map((j) => ['set', 1130 + j * 42 + 395, { x: 0.12 + j * 0.25, take: j }])];
    },
    draw(c) {
    const { g, t, S, H, paper } = c, z = t - this.act, k = clamp(z / this.cut), n = AT.filter((v) => t >= v + 18).length, land = t - EQ - 45;
    still(c);
    // a key goes down fast, bottoms out, and its spring brings it back
    const press = (x, y, q) => { const d = q < 0 ? 0 : q < 26 ? io(q / 26) : q < 48 ? 1 : 1 - io(clamp((q - 48) / 95)); if (d <= 0) return; g.fillStyle = '#100f0e'; g.beginPath(); g.arc(x, y, 30.5, 0, P2); g.fill();
      part(g, S.I, x - 29.5, y - 29.5, 59, 59, { r: 29.5, s: 1 - 0.065 * d, dy: 1.8 * d }); g.fillStyle = `rgb(8 5 2 / ${(0.19 * d).toFixed(3)})`; g.beginPath(); g.arc(x, y + 1.8 * d, 29.5 * (1 - 0.065 * d), 0, P2); g.fill(); };
    const down = {}; ADDS.forEach((d, i) => { if (t >= AT[i]) down[d] = t - AT[i]; }); for (const d in down) press(...keyAt(+d), down[d]); press(306, 432, t - EQ);
    // the display adds with each key. Equals blanks it for a blink, and the total comes back brighter
    const off = land > -45 && land < 12;
    if (t > 20) {
      const q = String(SUMS[n]).padStart(2, ' '); g.drawImage(S.off, 26, 26, 320, 124);
      if (!off) { g.save(); g.beginPath(); [...q].forEach((d, i) => d !== ' ' && seg7(g, i, d)); g.clip(); g.drawImage(S.all, 26, 26, 320, 124); g.restore(); }
      const gl = off ? 0 : land > 0 ? 0.6 * Math.exp(-land / 170) + 0.12 : 0.1; g.save(); g.globalCompositeOperation = 'lighter'; const f = g.createRadialGradient(270, 88, 4, 270, 88, 92); f.addColorStop(0, `rgb(236 211 162 / ${(0.5 * gl).toFixed(3)})`); f.addColorStop(1, 'rgb(236 211 162 / 0)'); g.fillStyle = f; g.beginPath(); g.roundRect(33, 33, 306, 110, 9); g.clip(); g.fillRect(170, 26, 180, 124); g.restore();
    }
    // the tape: every key prints its line, and the paper shakes a little each time
    const LT = (i) => AT[i] + 22, i = n ? n - 1 : -1, age = i < 0 ? 0 : t - LT(i), feed = i < 0 ? 0 : (i + out(clamp(age / 52))) * (332 / 9), sh = i < 0 ? 0 : Math.exp(-Math.max(0, age) / 26) * (i % 2 ? 1 : -1) * 0.7;
    if (feed > 0) { g.save(); g.translate(sh, 0); g.drawImage(S.blank, 371, 56, 270, 420); g.beginPath(); g.rect(386, 95, 240, 349); g.clip(); g.globalCompositeOperation = 'multiply'; for (const o of [feed, feed - 332]) g.drawImage(S.print, 371, 56 + o, 270, 420); g.restore(); }
    if (z <= 0) return;
    // the way out: the machine stays where it is. Its display comes off and deals out into the four on the opened card, and the light goes down behind them
    const dim = 0.78 * io(seg(z, 0, 240)); g.fillStyle = `rgb(12 11 10 / ${dim.toFixed(3)})`; g.fillRect(0, 0, 670, H);
    g.fillStyle = '#0b0a09'; g.beginPath(); g.roundRect(27, 26, 318, 124, 14); g.fill(); // what it leaves in the case
    const B = 230, e = lerp(-B, Math.min(H, 1000) + 10, Math.pow(seg(z, 70, this.cut * 0.86), 1.1)), f = g.createLinearGradient(0, e, 0, e + B); f.addColorStop(0, '#000'); f.addColorStop(0.35, 'rgb(0 0 0 / .8)'); f.addColorStop(1, 'rgb(0 0 0 / 0)');
    cut(g, () => { g.fillStyle = f; g.fillRect(0, 0, 670, H); });
    const to = c.find('.od-cv').slice(0, 4).map((r) => [r[0] - 9.5, r[1] - 9.5, r[2] + 19, r[3] + 19]);
    const seen = (y) => { const v = (y - e) / B; return v <= 0 ? 1 : v < 0.35 ? 1 - v / 0.35 * 0.2 : Math.max(0, 0.8 * (1 - v) / 0.65); };
    to.forEach(([x, y, w, h], j) => { if (z < j * 42 + 430) { g.fillStyle = rgb(paper, seen(y + h / 2).toFixed(3)); g.fillRect(x - 5, y - 5, w + 10, h + 16); } }); // no display on the card before the one that is on its way there
    for (let j = to.length - 1; j >= 0; j--) {
      const q = clamp((z - j * 42) / 440), m = q < 0.5 ? 4 * q * q * q : 1 - Math.pow(-2 * q + 2, 3) / 2, a = 1 - io(seg(z, j * 42 + 420, j * 42 + 560)), [x, y, w, h] = [23, 22, 326, 132].map((v, i) => lerp(v, to[j][i], m)); if (a <= 0) continue;
      const u = Math.sin(Math.PI * m), b = lerp(11, 8, m), sc = h / 132, X = x + w / 2, Y = y + h / 2; g.save(); g.globalAlpha = a;
      g.save(); g.shadowColor = `rgb(0 0 0 / ${(0.35 + 0.3 * u).toFixed(2)})`; g.shadowBlur = c.px * (8 + 20 * u); g.shadowOffsetY = c.px * (4 + 12 * u); g.fillStyle = rgb(mix([58, 56, 50], [42, 40, 35], m)); g.beginPath(); g.roundRect(x, y, w, h, lerp(18, 12, m)); g.fill(); g.restore();
      g.fillStyle = '#050403'; g.beginPath(); g.roundRect(x + b - 1.5, y + b - 1.5, w - 2 * b + 3, h - 2 * b + 3, 6); g.fill();
      const gl = g.createLinearGradient(x, y, x + w * 0.7, y + h); gl.addColorStop(0, '#5a5956'); gl.addColorStop(0.5, '#3a3937'); gl.addColorStop(1, '#31302e'); g.fillStyle = gl; g.beginPath(); g.roundRect(x + b, y + b, w - 2 * b, h - 2 * b, 5); g.fill();
      if (m < 0.2) { g.save(); g.beginPath(); g.roundRect(x, y, w, h, 18); g.clip(); g.globalAlpha = a * (1 - m / 0.2); g.drawImage(S.I, 22 * S.I.width / 670, 21 * S.I.width / 670, 328 * S.I.width / 670, 134 * S.I.width / 670, x - 1, y - 1, w + 2, h + 2); g.drawImage(S.off, x + w * 0.0092, y + h * 0.03, w * 0.9816, h * 0.94); g.restore(); }
      // the number goes with it, and starts to run
      const N = m < 0.16 ? '62' : String(10 + Math.floor(dice(Math.floor(z / 46), j + 3) * 89)); g.globalAlpha = a * lerp(1, 0.5, m) * (1 - seg(z, j * 42 + 400, j * 42 + 450)); g.translate(X, Y); g.scale(sc, sc); g.translate(-lerp(186, 270, io(clamp((m - 0.16) * 1.5))), -88); g.fillStyle = '#ecd3a2'; g.beginPath(); [...N].forEach((d, i) => seg7(g, i, d)); g.fill(); g.restore();
    }
  } };

  /* ── Range: the patch bay ───────────────────────────────── */
  const JX = (i) => 66 + i * 67.25, JY = (j) => 134 + j * 106;
  A.capabilities = { act: 820, cut: 760,
    cues(H) { // a relay behind the lamps as each wave reaches them (every third, then every fourth and softer), and the dots as they fill, all on the slant they are drawn on
      const L = [], d = (i, j) => JX(i) / 670 * 0.6 + JY(j) / H * 0.4 + (dice(i, j) - 0.5) * 0.07;
      for (let j = 0; j < 7 && JY(j) < H; j++) for (let i = 0; i < 9; i++) { const x = JX(i) / 670, v = 0.7 + 0.5 * dice(j, i); if ((i + j * 2) % 3 === 0) L.push(['relay', 50 + d(i, j) * 560, { x, v }]); if ((i * 2 + j) % 4 === 1) L.push(['relay', 550 + d(i, j) * 560, { x, v: v * 0.45, rate: 0.86 }]); }
      for (let n = 0; n < 16; n++) { const q = (n + 0.5) / 16; L.push(['hole', 660 + 920 * (q * 0.5 + 0.2 + dice(n) * 0.03), { x: clamp(q + (dice(n, 2) - 0.5) * 0.5), v: 0.75 - 0.35 * q, rate: 0.9 }]); }
      return L;
    },
    ready(S) { // the lamps on their own: every jack cut out of the lit render with a soft edge; and the colour under every dot of the last wave
      const q = S.I.width / 670, m = (S.lamps = sheet(S.lit.width, S.lit.height)), g = m.getContext('2d'), k = S.lit.width / 670; g.scale(k, k);
      for (let i = 0; i < 9; i++) for (let j = 0; j < 7; j++) { const f = g.createRadialGradient(JX(i), JY(j), 10, JX(i), JY(j), 33); f.addColorStop(0, '#000'); f.addColorStop(0.45, 'rgb(0 0 0 / .8)'); f.addColorStop(1, 'rgb(0 0 0 / 0)'); g.fillStyle = f; g.fillRect(JX(i) - 33, JY(j) - 33, 66, 66); }
      g.globalCompositeOperation = 'source-in'; g.drawImage(S.lit, 0, 0, 670, 1000);
      const s = sheet(67, 100), h = s.getContext('2d', { willReadFrequently: true }); h.drawImage(S.I, 0, 0, 67, 100); S.px = h.getImageData(0, 0, 67, 100).data;
    },
    draw(c) {
      const { g, t, S, H, paper } = c, z = t - this.act, jy = Math.max(1, (H - 134) / 106);
      still(c);
      const at = (x, y) => x / 670 * 0.6 + y / H * 0.4; // the same slant the project pictures take
      const lamp = (i, j) => { const d = at(JX(i), JY(j)) + (dice(i, j) - 0.5) * 0.07, a = t - 20 - d * 560, b = t - 500 - d * 560;
        return Math.max(a < 0 ? 0 : a < 110 ? io(a / 110) : 0.2 + 0.8 * Math.exp(-(a - 110) / 170), b < 0 ? 0 : io(clamp(b / 150))); };
      for (let j = 0; j < 7 && JY(j) < H + 30; j++) for (let i = 0; i < 9; i++) { const a = lamp(i, j); if (a < 0.02) continue; const x = JX(i), y = JY(j), k = S.lamps.width / 670;
        g.globalAlpha = Math.min(1, a); g.drawImage(S.lamps, (x - 33) * k, (y - 33) * k, 66 * k, 66 * k, x - 33, y - 33, 66, 66);
        g.globalCompositeOperation = 'lighter'; g.globalAlpha = 0.5 * a * a; const f = g.createRadialGradient(x, y, 2, x, y, 30); f.addColorStop(0, 'rgb(255 190 110 / .8)'); f.addColorStop(1, 'rgb(255 140 50 / 0)'); g.fillStyle = f; g.fillRect(x - 30, y - 30, 60, 60); g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; }
      if (z <= -160) return;
      // the wave goes on between the jacks: small lamps, then they swell in the colours under them, then the card is behind them
      const dx = 67.25 / 3, dy = 106 / 5, p = (z + 160) / (this.cut + 160), Hs = [], i0 = -3, i1 = 28, j0 = -7, j1 = Math.ceil((H - 134) / dy) + 1;
      for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
        const x = 66 + i * dx, y = 134 + j * dy, u = clamp((p - at(x, y) * 0.5 - dice(i, j) * 0.045) / 0.45); if (u <= 0) continue;
        const a = clamp(u * 1.75), b = clamp((u - 0.34) / 0.66); if (b >= 1) { Hs.push([x, y, dx * 0.78]); continue; }
        const o = (clamp(Math.round(y / 10), 0, 99) * 67 + clamp(Math.round(x / 10), 0, 66)) * 4, px = [S.px[o], S.px[o + 1], S.px[o + 2]], warm = mix(px, [255, 178, 92], 0.72 * (1 - a) + 0.1), col = mix(warm, paper, io(a) * 0.45);
        g.globalAlpha = clamp(u * 9); g.fillStyle = rgb(col); g.beginPath(); g.arc(x, y, lerp(dx * 0.1, dx * 0.76, io(a)), 0, P2); g.fill(); g.globalAlpha = 1;
        if (b > 0) Hs.push([x, y, dx * 0.78 * b * (2 - b)]);
      }
      cut(g, () => { g.beginPath(); for (const h of Hs) { g.moveTo(h[0] + h[2], h[1]); g.arc(h[0], h[1], h[2], 0, P2); } g.fill(); });
    } };

  /* ── Tools: the key pad ─────────────────────────────────── */
  const K = 100.8, KX = 29.8, KY = 229; // the first key's cell
  const TYPED = [[11, 'Figma', 30], [7, 'Claude Code', 200], [31, 'React', 330], [20, 'Next.js', 490], [39, 'Vercel', 700]], BARS = [3, 6, 5, 8, 9, 6, 4, 7, 5];
  A.tools = { act: 860, cut: 720,
    cues(H) { // the keys down and up again (they come up as their light starts to go); then every key that shows drops, out from Vercel, as it is drawn below
      const VX = KX + 5 * K, VY = KY + 6.5 * K, R = far(VX, VY, H), L = TYPED.flatMap(([n, , at]) => (n === 39 ? [['bigkey', at, { x: VX / 670 }]] : [['key', at, { x: (KX + (n % 6 + 0.5) * K) / 670 }], ['keyup', at + 104, { x: (KX + (n % 6 + 0.5) * K) / 670 }]]));
      for (let n = 0; n < 40; n++) { const w = n > 37 ? 2 : 1, i = n > 37 ? 2 + (n - 38) * 2 : n % 6, j = Math.floor(Math.min(n, 38) / 6), x = KX + (i + w / 2) * K, y = KY + (j + 0.5) * K, d = Math.hypot(x - VX, y - VY) / R; L.push(['drop', 860 + 720 * (d * 0.52 + dice(i, j) * 0.05 + 0.1), { x: x / 670, v: 1 - 0.6 * d }]); }
      return L;
    },
    draw(c) {
    const { g, t, S, H } = c, cell = (n) => (n > 37 ? [2 + (n - 38) * 2, 6, 2] : [n % 6, Math.floor(n / 6), 1]), VX = KX + 5 * K, VY = KY + 6.5 * K, ve = t - 700, z = t - this.act;
    const k = S.lit.width / 670, lit = (x, y, w, h, a) => { if (a <= 0.01) return; g.globalAlpha = Math.min(1, a); g.drawImage(S.lit, x * k, y * k, w * k, h * k, x, y, w, h); g.globalAlpha = 1; };
    still(c);
    // the lamp under the board: it runs out from Vercel once that goes down
    const run = (x, y) => (ve < 40 ? 0 : clamp((ve - 40 - Math.hypot(x - VX, y - VY) / 2.35) / 85));
    const on = {}; TYPED.forEach(([n, , at]) => { on[n] = Math.max(on[n] || 0, n === 39 ? clamp((t - at) / 40) : hat(t - at, 34, 62, 260)); });
    for (let n = 0; n < 40; n++) { const [cx, cy, w] = cell(n), x = KX + cx * K, y = KY + cy * K; if (y > H) continue; const a = on[n] || 0, b = run(x + K * w / 2, y + K / 2); if (b >= a) lit(x, y, K * w, K, b); else { g.save(); g.beginPath(); g.roundRect(x - 4.4, y - 4.4, K * w + 8.8, K + 8.8, 17); g.clip(); lit(x - 4.4, y - 4.4, K * w + 8.8, K + 8.8, a); g.restore(); } }
    // what leaks round a typed key onto its neighbours
    TYPED.forEach(([n]) => { const a = on[n]; if (!(a > 0.02)) return; const [cx, cy, w] = cell(n), x = KX + (cx + w / 2) * K, y = KY + (cy + 0.5) * K, r = 88 + 40 * (w - 1), f = g.createRadialGradient(x, y, 40 * w, x, y, r); f.addColorStop(0, 'rgb(255 150 70 / .34)'); f.addColorStop(1, 'rgb(255 130 50 / 0)'); g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = a; g.fillStyle = f; g.beginPath(); g.rect(28, 224, 614, 716); g.rect(x - K * w / 2 + 3, y - K / 2 + 3, K * w - 6, K - 6); g.clip('evenodd'); g.fillRect(x - r, y - r, 2 * r, 2 * r); g.restore(); });
    // the display says what was typed, and its level jumps with each key
    if (t > 20) {
      lit(43, 43, 406, 138, 1); let cur = null; TYPED.forEach((q) => { if (t > q[2] + 20) cur = q; }); const age = cur ? t - cur[2] - 20 : 900;
      g.fillStyle = rgb(mix([255, 236, 208], [150, 147, 139], seg(age, 40, 300))); g.font = '500 24px "Avenir Next", Avenir, "Helvetica Neue", Arial, sans-serif'; g.textBaseline = 'alphabetic'; g.fillText(cur ? cur[1] : 'Claude Code', 165.4, 126.6);
      const lv = 0.3 + 0.7 * Math.exp(-age / 190); BARS.forEach((b, i) => { const m = Math.max(1, Math.round(b * lv * (0.8 + 0.4 * dice(i, cur ? cur[0] : 1)))), h = Math.min(9, m) * 7.2; g.fillStyle = i < 6 || lv > 0.6 ? '#dcc190' : '#6d614b'; g.fillRect(331.4 + i * 10.95, 153 - h, 7, h); });
    }
    // the way out: a cell at a time, out from Vercel, the key sinks and what is under the board is the card
    if (z > 0) {
      const R = far(VX, VY, H), Hs = [], c0 = -1, c1 = 7, r0 = -3, r1 = Math.ceil((H - KY) / K);
      for (let j = r0; j < r1; j++) for (let i = c0; i < c1; i++) {
        if (j === 6 && (i === 3 || i === 5)) continue; const w = j === 6 && (i === 2 || i === 4) ? 2 : 1, x = KX + i * K, y = KY + j * K, d = Math.hypot(x + K * w / 2 - VX, y + K / 2 - VY) / R, u = clamp((z / this.cut - d * 0.52 - dice(i, j) * 0.05) / 0.43); if (u <= 0) continue;
        const key = i >= 0 && i < 6 && j >= 0 && j < 7, s = clamp(u / 0.5), b = clamp((u - 0.22) / 0.78);
        if (key && s < 1.01) { g.fillStyle = '#0d0c0b'; g.fillRect(x, y, K * w, K); const q = 1 - 0.16 * io(s); g.save(); about(g, x + K * w / 2, y + K / 2, q); lit(x, y, K * w, K, 1); g.fillStyle = `rgb(10 9 8 / ${(0.75 * io(s)).toFixed(3)})`; g.fillRect(x, y, K * w, K); g.restore(); }
        if (b > 0) { const e = b * (2 - b), hw = (K * w / 2 + 1) * e, hh = (K / 2 + 1) * e; Hs.push([x + K * w / 2 - hw, y + K / 2 - hh, hw * 2, hh * 2, 14 * (1 - b) * Math.min(1, e * 3)]); }
      }
      cut(g, () => { g.beginPath(); for (const h of Hs) g.roundRect(...h); g.fill(); });
    }
  } };

  /* ── Worked With: the woofer ────────────────────────────── */
  A.credits = { act: 720, cut: 460, beats: [30, 225], jolt: [[30, 1.6], [225, 1.6], [720, 7]],
    cues() { // two beats, the breath in, the big one, and the cards around it knocked and settling (jolt)
      return [['pump', 30], ['pump', 225, { v: 1.1 }], ['draw', 405, { long: 1, dead: 1 }], ['boom', 720], ...[[34, 0.1], [52, 0.95], [71, 0.3], [96, 0.8], [128, 0.02]].map(([ms, x], i) => ['hole', 720 + ms, { x, v: 1 - i * 0.14, rate: 0.85 }])];
    },
    draw(c) {
    const { g, t, S, H, paper } = c, X = 335, Y = 316, z = t - this.act;
    // where the cone is: 1 is all the way out. A hit is instant and rings down; the pause is a slow breath in
    let e = 0; for (const b of this.beats) { const q = t - b; if (q > 0) e += 0.95 * (q < 26 ? io(q / 26) : ring(q - 26, 62, 0.047)); }
    if (z < 0) e -= 0.95 * io(seg(t, 400, this.act - 20)); const bo = z > 0 ? (z < 40 ? io(z / 40) * 2 - 0.95 : 1.05) : 0; if (z > 0) e = bo;
    const hit = this.beats.reduce((s, b) => s + (t > b ? Math.exp(-(t - b) / 55) : 0), 0) * 0.6 + (z > 0 ? 3 * Math.exp(-z / 110) : 0);
    g.save(); about(g, X, Y, 1 + 0.005 * hit, 1.5 * hit * Math.sin(t * 0.31), 1.3 * hit * Math.cos(t * 0.27));
    still(c);
    const a = clamp(Math.abs(e), 0, 1), I = e > 0 ? S.out : S.in, s = 1 + (e > 0 ? 0.034 : 0.022) * e;
    if (a > 0.01) { g.save(); g.beginPath(); g.arc(X, Y, 249, 0, P2); g.clip(); about(g, X, Y, s); g.globalAlpha = a; g.drawImage(I, 85, 66, 500, 500); g.restore(); }
    // the small one below has no motor: the same air moves it the other way, a moment late
    let e2 = 0; for (const b of [...this.beats, this.act]) { const q = t - b - 18; if (q > 0) e2 -= (q < 30 ? io(q / 30) : ring(q - 30, 75, 0.04)); } if (Math.abs(e2) > 0.01) { g.save(); g.beginPath(); g.arc(X, 800, 98, 0, P2); g.clip(); part(g, S.I, X - 98, 702, 196, 196, { s: 1 + 0.035 * e2 }); if (e2 < 0) { g.fillStyle = `rgb(0 0 0 / ${(-0.2 * e2).toFixed(3)})`; g.fillRect(X - 98, 702, 196, 196); } g.restore(); }
    g.restore();
    if (z > 18) { // the cap leaves the cone and goes past you; the card is what it uncovers
      const k = clamp((z - 18) / (this.cut - 18)), r = 78 * Math.pow(far(X, Y, H) * 1.12 / 78, Math.pow(k, 0.55)), q = r / 78, see = io(seg(k, 0.16, 0.62));
      const sh = g.createRadialGradient(X, Y, r * 0.9, X, Y, r * 1.22); sh.addColorStop(0, 'rgb(0 0 0 / .5)'); sh.addColorStop(1, 'rgb(0 0 0 / 0)'); g.fillStyle = sh; g.beginPath(); g.arc(X, Y, r * 1.22, 0, P2); g.fill();
      cut(g, () => { g.beginPath(); g.arc(X, Y, r - 0.5, 0, P2); g.fill(); });
      if (see < 1) { g.save(); g.globalAlpha = 1 - see; g.fillStyle = rgb(paper); g.beginPath(); g.arc(X, Y, r, 0, P2); g.fill(); g.globalAlpha = (1 - see) * (1 - 0.5 * see); const m = S.out.width / 500; g.beginPath(); g.arc(X, Y, r, 0, P2); g.clip(); g.drawImage(S.out, (250 - 78.6) * m, (250 - 78.6) * m, 157.2 * m, 157.2 * m, X - r, Y - r, 2 * r, 2 * r); g.restore(); }
      if (k < 0.9) { g.strokeStyle = `rgb(90 84 74 / ${(0.35 * (1 - k)).toFixed(3)})`; g.lineWidth = 1 + q * 0.6; g.beginPath(); g.arc(X, Y, r - g.lineWidth / 2, 0, P2); g.stroke(); }
    }
  } };

  /* ── About: the power unit ──────────────────────────────── */
  const FX = 170, FY = 268, FR = 111;
  // how far the fan has turned (degrees) and how fast it goes: it takes a second to come up, like the real thing
  const turn = (t) => { const T = 1150, V = 1.05, q = clamp(t / T); return V * T * (q * q * q * (1 - q / 2) * 1.0) + Math.max(0, t - T) * V; }, rate = (t) => (turn(t + 8) - turn(t - 8)) / 16;
  A.about = { act: 1180, cut: 760,
    cues() { // the switch is the site's own sound switch; a relay for each post as it lights; and the fan, which sound.js turns with the same turn()
      return [['on', 88, { x: 0.86, dead: 1, v: 0.95 }], ...[0, 1, 2, 3, 4].map((i) => ['relay', 278 + i * 85, { x: (73 + i * 124.5) / 670, v: 1.05, take: i }]), ['fan', 150, { x: 0.32, long: 1, dead: 1 }]];
    },
    draw(c) {
    const { g, t, S, H } = c, z = t - this.act, on = t - 90, kn = on > 0 ? Math.exp(-on / 45) : 0;
    g.save(); if (kn > 0.01) g.translate(0.5 * kn, 0.9 * kn);
    still(c);
    const pw = (x, y, w, h, a) => { if (a <= 0.01) return; const k = S.on.width / 670; g.globalAlpha = a; g.drawImage(S.on, x * k, (y - 140) * k, w * k, h * k, x, y, w, h); g.globalAlpha = 1; };
    if (on > 0) { // the switch goes over, and its lamp catches on the second try
      const la = on < 40 ? 0.75 : on < 75 ? 0.35 : 1; pw(541, 163, 78, 102, on < 24 ? on / 24 : 1); if (la < 1) { g.fillStyle = `rgb(20 8 0 / ${(0.5 * (1 - la)).toFixed(3)})`; g.fillRect(552, 174, 56, 80); }
      g.save(); g.globalCompositeOperation = 'lighter'; const f = g.createRadialGradient(580, 214, 20, 580, 214, 96); f.addColorStop(0, `rgb(255 130 50 / ${(0.26 * la).toFixed(3)})`); f.addColorStop(1, 'rgb(255 110 40 / 0)'); g.fillStyle = f; g.fillRect(484, 118, 186, 192); g.restore();
      for (let i = 0; i < 5; i++) { const a = clamp((on - 150 - i * 85) / 70); pw(36 + i * 124.5, 424, 74, 70, a * a); }
    }
    // the fan: real frames of it until the eye loses the blades, then the blur
    const ft = t - 150; if (ft > 0) { const v = rate(ft), th = turn(ft), blur = clamp((v - 0.3) / 0.45), F = S.fan.width / 7, n = ((th / 51.43 * 6) % 6 + 6) % 6, i = Math.floor(n), cr = (j, a) => { g.globalAlpha = a; g.drawImage(S.fan, j * F, 0, F, F, 48, 146, 244, 244); };
      g.save(); g.beginPath(); g.arc(FX, FY, FR + 2, 0, P2); g.clip(); cr(i, 1); cr((i + 1) % 6, n - i); if (blur > 0) cr(6, blur * 0.9); g.restore(); g.globalAlpha = 1; }
    if (z > 0) { // and it comes off the wall: seven blades as wide as the card, thinning until there is nothing between you and it
      const k = clamp(z / this.cut), mv = io(clamp(k * 1.25)), x = lerp(FX, 335, mv), y = lerp(FY, H * 0.46, mv), R = lerp(FR, far(335, H * 0.46, H) * 1.08, Math.pow(clamp(k * 1.3), 1.7)), th = -(turn(ft) - turn(this.act - 150)) * 0.62 * Math.PI / 180, w = Math.PI / 7 * 0.98 * Math.pow(1 - io(seg(k, 0.1, 1)), 0.9), tw = 0.62;
      const sh = g.createRadialGradient(x, y, R * 0.97, x, y, R * 1.13); sh.addColorStop(0, 'rgb(0 0 0 / .6)'); sh.addColorStop(1, 'rgb(0 0 0 / 0)'); g.fillStyle = sh; g.beginPath(); g.arc(x, y, R * 1.13, 0, P2); g.fill();
      cut(g, () => { g.beginPath(); g.arc(x, y, R, 0, P2); g.fill(); });
      if (w > 0.004) { g.save(); g.beginPath(); g.arc(x, y, R, 0, P2); g.clip(); const hub = R * 0.3 * (1 - io(seg(k, 0.05, 0.7)));
        for (let b = 0; b < 7; b++) { const a0 = th + b * P2 / 7; g.beginPath(); for (let s = 0; s <= 14; s++) { const q = s / 14, r = lerp(hub * 0.9, R * 1.02, q), a = a0 - w + tw * q; g.lineTo(x + r * Math.cos(a), y + r * Math.sin(a)); } for (let s = 14; s >= 0; s--) { const q = s / 14, r = lerp(hub * 0.9, R * 1.02, q), a = a0 + w * (0.75 + 0.25 * q) + tw * q; g.lineTo(x + r * Math.cos(a), y + r * Math.sin(a)); } g.closePath();
          const m = a0 + tw * 0.6, lx = x + R * 0.6 * Math.cos(m), ly = y + R * 0.6 * Math.sin(m), nx = -Math.sin(m) * R * 0.6 * Math.max(w, 0.05), ny = Math.cos(m) * R * 0.6 * Math.max(w, 0.05), top = 0.5 + 0.5 * Math.cos(m + 2.36), f = g.createLinearGradient(lx - nx, ly - ny, lx + nx, ly + ny); f.addColorStop(0, rgb(mix([24, 23, 22], [92, 88, 80], top))); f.addColorStop(0.35, rgb(mix([20, 19, 18], [54, 51, 47], top))); f.addColorStop(1, '#0c0b0b'); g.fillStyle = f; g.fill(); }
        if (hub > 2) { g.fillStyle = '#1d1c1a'; g.beginPath(); g.arc(x, y, hub, 0, P2); g.fill(); } g.restore(); }
      const gd = 1 - seg(k, 0, 0.2); if (gd > 0) { const F = S.fan.width / 7, q = R / FR * (1 + 0.5 * (1 - gd)); g.save(); g.globalAlpha = gd; g.beginPath(); g.arc(x, y, (FR + 2) * q, 0, P2); g.clip(); g.drawImage(S.fan, 6 * F, 0, F, F, x - 122 * q, y - 122 * q, 244 * q, 244 * q); g.restore(); } // the wire guard comes off first
    }
    g.restore();
  } };

  /* ── the canvas and its clock ─────────────────────────────
     The opened card can be five screens tall; the canvas only covers what can be seen (T).
     An empty animation on the canvas keeps the time, so it runs, slows and stops with everything else in the turn. */
  // a thump is felt by the cards around it: they are pushed off and settle
  const jolt = (a, tile, t0) => { if (!a.jolt || !window.BX) return; const c = tile.getBoundingClientRect(), X = c.left + c.width / 2, Y = c.top + c.height / 2;
    BX.tiles.forEach((e) => { if (e === tile || e.classList.contains('ghost')) return; const r = e.getBoundingClientRect(); if (!r.width || r.bottom < 0 || r.top > innerHeight) return; const dx = r.left + r.width / 2 - X, dy = r.top + r.height / 2 - Y, d = Math.hypot(dx, dy) || 1;
      a.jolt.forEach(([at, px]) => { const m = px * Math.max(0.35, 1 - d / 1600), p = (k) => `${(dx / d * m * k).toFixed(2)}px ${(dy / d * m * k).toFixed(2)}px`; e.animate([{ translate: '0 0' }, { translate: p(1), offset: 0.12 }, { translate: p(-0.35), offset: 0.42 }, { translate: p(0.1), offset: 0.7 }, { translate: '0 0' }], { duration: 300, delay: t0 + at + d / 9, composite: 'add' }); }); }); };
  window.FOACT = {
    // the extra pictures each act needs, beside the card's own
    parts: { lines: {}, figures: { off: 'p-display-off', all: 'p-display-all', blank: 'p-tape', print: 'p-print' }, capabilities: { lit: 'p-jacks' }, tools: { lit: 'p-keys' }, credits: { in: 'p-cone-in', out: 'p-cone-out' }, about: { on: 'p-power', fan: 'p-fan' } },
    time: (g) => (A[g] ? { act: A[g].act, cut: A[g].cut } : null),
    play({ g: name, S, tile, obj, rig, W, H, t0, dur, body, paper, radius }) {
      const a = A[name], k = W / 670, q = Math.min(2, devicePixelRatio || 1), T = Math.min(H, Math.max(innerHeight * 1.4, W * 1.6)), cv = sheet(Math.round(W * q), Math.round(T * q)), g = cv.getContext('2d'); if (a.ready && !S.ready) { a.ready(S); S.ready = 1; }
      const find = (sel) => { const o = tile.getBoundingClientRect(); return [...tile.querySelectorAll(sel)].map((e) => { const r = e.getBoundingClientRect(); return [(r.left - o.left) / k, (r.top - o.top) / k, r.width / k, r.height / k]; }); }; // where things sit on the opened card, in picture pixels
      cv.className = 'fo-cv'; cv.style.cssText = `position:absolute;left:0;top:0;width:100%;height:${T}px;border-radius:${radius}`; obj.appendChild(cv); g.imageSmoothingQuality = q < 1.5 ? 'medium' : 'low'; // 'high' cost 60 ms a frame on an M1
      const ck = cv.animate({ opacity: [1, 1] }, { duration: dur, fill: 'both' }), end = a.act + a.cut; let last = null;
      rig.animate({ visibility: ['hidden', 'hidden'] }, { duration: Math.max(1, dur - t0), delay: t0, fill: 'forwards' }); // from the landing on, the canvas is the back
      const step = () => { if (!cv.isConnected) return; const now = +ck.currentTime || 0; if (now !== last) { last = now; const t = now - t0; g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.clearRect(0, 0, cv.width, cv.height); if (t >= 0 && t < end) { g.setTransform(q * k, 0, 0, q * k, 0, 0); a.draw({ g, t, S, H: H / k, body, paper, find, px: q * k }); } } requestAnimationFrame(step); };
      step(); jolt(a, tile, t0); if (window.SND && a.cues) SND.act({ tile, cues: a.cues(H / k), t0, clock: ck }); // sound.js
    },
  };
})();
