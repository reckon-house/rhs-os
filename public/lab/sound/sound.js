/* ── sound.js, the site's sounds (31 Dec 2026) ──
   His "thoughts on sound fx? the site feels like the obvious choice for some nice sound", then "let's try some, yes!".
   Off until the rocker on the About card is pressed: it is the Power switch from that card's own back. The choice lasts for the
   visit (sessionStorage), so nobody comes back next week, in a meeting, to a site that makes noise.

   There are no audio files. Every sound is worked out here, once, the first time the switch goes on: a contact (a few ms of noise),
   the part it hits (a handful of damped modes) and the case behind it (a low thump). Dry, short and low; nothing rings.
   Several takes of each, and a little pitch either way, so a run of keys never sounds like one key.

   What makes a sound: a card turning over and back, the Tools keys, the Figures keys and their receipt, the 3D move, and a button
   as it is pressed. Never hover, never scrolling, never reading.

   Who calls it: fo.js (a turn), acts.js (what a device does; the times come from the act, so they move with the picture) and
   study-bento/fly/fly.js (the 3D move). Each hands over the clock its picture runs on. ?snd=lab adds the bar in sound-lab.js.
   The first part, MAKE, touches nothing in the page, so node can run it (tools: /mnt/project-files/sound/). */
(function (root) {
  const P2 = Math.PI * 2, clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a, b, k) => a + (b - a) * k;
  const dice = (seed) => { let s = (seed * 2654435761) >>> 0 || 1; return () => { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; };

  /* the three characters he can compare. dark: where the top is rolled off · ring: how long the parts sing · low: the case behind them */
  const KITS = { felt: { dark: 1700, ring: 0.8, low: 1.25, tick: 0.45 }, dry: { dark: 3600, ring: 1, low: 1, tick: 1 }, metal: { dark: 8200, ring: 1.9, low: 0.8, tick: 1.5 } };

  function MAKE(sr, kit) {
    const K = KITS[kit] || KITS.dry, N = (ms) => Math.ceil(ms / 1000 * sr), out = {};
    const buf = (ms) => new Float32Array(N(ms));
    // each part is made on its own and set to a peak of 1 first, so how loud it is in a sound is the number beside it and nothing else
    const lay = (b, at, amp, ms, f) => { const n = Math.min(b.length - N(at), N(ms)), p = new Float32Array(Math.max(1, n)); f(p); let m = 0; for (const v of p) m = Math.max(m, Math.abs(v)); const n0 = N(at); for (let i = 0; i < n; i++) b[n0 + i] += p[i] * amp / (m || 1); };
    // noise through a band, dying away: the contact
    const hit = (b, at, amp, T, f, q, R) => lay(b, at, amp, T * 7, (o) => { let l = 0, p = 0; const g = 2 * Math.sin(Math.PI * Math.min(f, sr / 7) / sr), d = 1 / q; for (let i = 0; i < o.length; i++) { const t = i / sr * 1000, h = (R() * 2 - 1) * Math.exp(-t / T) * Math.min(1, t / 0.25) - l - d * p; p += g * h; l += g * p; o[i] = p; } });
    // the part: damped modes, [Hz, ms, how loud]
    const modes = (b, at, amp, list, R, soft = 0.5) => lay(b, at, amp, Math.max(...list.map((q) => q[1])) * K.ring * 7, (o) => list.forEach(([f, T, a]) => { const Tr = T * K.ring, f1 = f * (1 + (R() - 0.5) * 0.03), roll = 1 / Math.sqrt(1 + Math.pow(f1 / K.dark, 2)); for (let i = 0; i < o.length; i++) { const t = i / sr * 1000; o[i] += a * roll * Math.exp(-t / Tr) * (1 - Math.exp(-t / soft)) * Math.sin(P2 * f1 * t / 1000); } }));
    // the case: low, and it falls a little as it dies
    const thump = (b, at, amp, f, T) => lay(b, at, amp * K.low, T * 7, (o) => { let ph = 0; for (let i = 0; i < o.length; i++) { const t = i / sr * 1000; ph += P2 * f * (1 + 0.35 * Math.exp(-t / (T * 0.4))) / sr; o[i] = Math.exp(-t / T) * (1 - Math.exp(-t / 1.2)) * Math.sin(ph); } });
    // roll the top off, take out any offset, end on nothing, and set the peak
    const done = (b, peak, dark = K.dark) => { const a = 1 - Math.exp(-P2 * dark * 1.6 / sr), h = Math.exp(-P2 * 38 / sr); let y = 0, x1 = 0, z = 0, m = 0; for (let i = 0; i < b.length; i++) { y += a * (b[i] - y); z = h * (z + y - x1); x1 = y; b[i] = z; } const fd = Math.min(b.length, N(8)); for (let i = 0; i < fd; i++) b[b.length - 1 - i] *= i / fd; for (const v of b) m = Math.max(m, Math.abs(v)); for (let i = 0; i < b.length; i++) b[i] *= peak / (m || 1); return b; };
    const takes = (name, n, f) => { out[name] = []; for (let i = 0; i < n; i++) out[name].push([f(dice(name.length * 97 + i * 31 + 7), i)]); };

    /* a key on the Tools pad: the switch gives, then the cap lands on the plate; and its way back up, lighter */
    takes('key', 5, (R) => { const b = buf(130), f = 390 + R() * 60, d = 6 + R() * 2.5; hit(b, 0, 0.34 * K.tick, 1.2, 3400, 1.2, R); hit(b, d, 1, 2.2, 2300, 0.7, R); modes(b, d, 0.85, [[f, 13, 0.55], [f * 2.3, 9, 0.8], [f * 3.85, 6.5, 0.6], [f * 6.6, 4, 0.35]], R); thump(b, d, 0.32, 135, 13); return done(b, 0.2); });
    takes('keyup', 4, (R) => { const b = buf(70), f = 640 + R() * 90; hit(b, 0, 1, 1.4, 2700, 1, R); modes(b, 0.6, 0.5, [[f, 8, 0.7], [f * 2.4, 5, 0.5], [f * 4.3, 3, 0.25]], R); return done(b, 0.062); });
    // the wide one, Vercel: lower, with the wire that keeps it level
    takes('bigkey', 2, (R) => { const b = buf(190), f = 262 + R() * 16, d = 9; hit(b, 0, 0.32 * K.tick, 1.4, 2800, 1.2, R); hit(b, d, 0.75, 3, 1500, 0.7, R); modes(b, d, 1, [[f, 22, 0.8], [f * 2.2, 14, 0.8], [f * 3.6, 9, 0.5], [f * 6.2, 5, 0.25]], R); hit(b, d + 13, 0.2, 1.4, 2900, 2.2, R); thump(b, d, 0.5, 100, 22); return done(b, 0.26); });
    // a key falling out from under its cap, on the way out: only the soft end of it
    takes('drop', 6, (R) => { const b = buf(70), f = 430 + R() * 240; hit(b, 0, 0.8, 1.8, 1500, 0.8, R); modes(b, 0.4, 0.8, [[f, 10, 0.8], [f * 2.1, 6, 0.35]], R, 0.9); return done(b, 0.05, Math.min(K.dark, 2600)); });

    /* a calculator key: a small round cap on rubber. Softer, higher, over sooner */
    takes('calc', 5, (R) => { const b = buf(100), f = 540 + R() * 90, d = 11 + R() * 3; hit(b, 0, 0.25 * K.tick, 1.5, 2300, 1.1, R); hit(b, d, 0.9, 2, 1800, 0.7, R); modes(b, d, 0.8, [[f, 9, 0.9], [f * 2.15, 6.5, 0.6], [f * 3.7, 4.5, 0.3]], R, 0.8); thump(b, d, 0.25, 170, 9); return done(b, 0.15); });
    takes('equals', 2, (R) => { const b = buf(140), f = 400 + R() * 20, d = 12; hit(b, 0, 0.28 * K.tick, 1.5, 2200, 1.1, R); hit(b, d, 0.75, 2.5, 1300, 0.7, R); modes(b, d, 0.95, [[f, 14, 0.9], [f * 2.2, 9, 0.6], [f * 3.6, 6, 0.3]], R, 0.8); thump(b, d, 0.4, 128, 16); return done(b, 0.2); });
    /* one line of the receipt: a small stepper pulls the paper up, each step knocks on the case, and the paper slides over the bar */
    takes('print', 5, (R) => { const T = 60, b = buf(T + 26), n = N(T), e = (t) => clamp(t / 5) * clamp((T - t) / 13), st = buf(T + 26); let ph = 0, l = 0, p = 0; const rate = 590 + R() * 50; for (let i = 0; i < n; i++) { const t = i / sr * 1000, r = rate * lerp(0.78, 1, clamp(t / 14)) * lerp(1, 0.86, clamp((t - 44) / 16)), was = ph; ph += r / sr; if (Math.floor(ph) !== Math.floor(was)) st[i] = 1.6 * (0.75 + 0.5 * R()) * e(t); }
      for (const [f, d, a] of [[1240, 0.14, 0.9], [2380, 0.12, 0.65], [3650, 0.14, 0.3]]) { const g = 2 * Math.sin(Math.PI * f / sr); l = p = 0; for (let i = 0; i < b.length; i++) { const h = st[i] - l - d * p; p += g * h; l += g * p; b[i] += a * p; } }
      l = p = 0; const g = 2 * Math.sin(Math.PI * 4300 / sr); for (let i = 0; i < n; i++) { const h = (R() * 2 - 1) * e(i / sr * 1000) - l - 1.1 * p; p += g * h; l += g * p; b[i] += 0.16 * p; } return done(b, 0.1, Math.min(6500, K.dark * 1.5)); });
    // a display set down in the opened card
    takes('set', 4, (R) => { const b = buf(110), f = 540 + R() * 120; hit(b, 0, 0.8, 1.5, 1700, 1, R); modes(b, 0.4, 0.9, [[f, 13, 0.8], [f * 2.7, 8, 0.4], [f * 5.1, 4, 0.16]], R); thump(b, 0, 0.35, 165, 11); return done(b, 0.085); });

    /* the rocker: the spring lets go, then the other end lands. Off is the same two, lower and closer */
    takes('on', 1, (R) => { const b = buf(170); hit(b, 0, 0.4, 1.3, 2600, 1.1, R); modes(b, 0, 0.25, [[860, 7, 0.8], [2100, 4, 0.5]], R); const d = 24; hit(b, d, 0.9, 2.2, 2100, 0.8, R); modes(b, d, 1, [[520, 16, 0.7], [1140, 11, 0.8], [2050, 7, 0.6], [3350, 4.5, 0.35]], R); thump(b, d, 0.4, 145, 15); return done(b, 0.27); });
    takes('off', 1, (R) => { const b = buf(170); hit(b, 0, 0.35, 1.4, 2000, 1.1, R); modes(b, 0, 0.22, [[700, 7, 0.8]], R); const d = 19; hit(b, d, 0.8, 2.4, 1600, 0.8, R); modes(b, d, 1, [[410, 17, 0.8], [900, 11, 0.7], [1620, 7, 0.45]], R); thump(b, d, 0.45, 125, 16); return done(b, 0.23); });
    // a button under a finger
    takes('press', 4, (R) => { const b = buf(60), f = 640 + R() * 90; hit(b, 0, 0.8, 1.5, 1900, 1.2, R); modes(b, 0.3, 0.7, [[f, 8, 0.8], [f * 2.35, 5, 0.35]], R); thump(b, 0, 0.25, 190, 7); return done(b, 0.075); });

    /* a card lands on its back: the case, then the shell on it, then the edge that was still up. Its size is in how low it is */
    takes('land', 3, (R) => { const b = buf(330); hit(b, 0, 0.7, 4, 950, 0.6, R); modes(b, 0.4, 0.95, [[208 + R() * 12, 30, 0.8], [452, 20, 0.8], [815, 13, 0.55], [1420, 8, 0.3]], R, 1); thump(b, 0, 0.6, 82, 38); const d = 88 + R() * 8; hit(b, d, 0.22, 2.6, 1300, 0.7, R); modes(b, d, 0.26, [[290, 18, 0.8], [690, 11, 0.6]], R, 0.8); return done(b, 0.3, Math.min(K.dark, 3000)); });
    takes('back', 3, (R) => { const b = buf(230); hit(b, 0, 0.7, 3.2, 1100, 0.6, R); modes(b, 0.4, 0.9, [[290 + R() * 16, 21, 0.8], [640, 14, 0.7], [1180, 9, 0.4]], R, 0.9); thump(b, 0, 0.45, 112, 25); return done(b, 0.19, Math.min(K.dark, 3200)); });
    takes('lift', 3, (R) => { const b = buf(80); hit(b, 0, 0.8, 2.4, 1000, 0.9, R); modes(b, 0.3, 0.5, [[300 + R() * 30, 12, 0.8], [720, 7, 0.4]], R, 0.9); return done(b, 0.07, Math.min(K.dark, 2600)); });

    /* air: noise in a band that opens and lifts with the speed of what moves through it, a different one in each ear */
    const air = (ms, speed, lo, hi, peak, R) => { const L = [0, 1].map(() => { const b = buf(ms); let a = 0, c = 0, d = 0, e = 0, pk = 0; for (let i = 0; i < b.length; i++) { const v = speed(i / b.length); const f = lerp(lo, hi, v), g = 2 * Math.sin(Math.PI * f / sr), w = R() * 2 - 1; pk = 0.97 * pk + 0.03 * w; const x = pk * 5 + w * 0.12, h = x - a - 0.95 * c; c += g * h; a += g * c; const h2 = c - d - 1.15 * e; e += g * h2; d += g * e; b[i] = (e + 0.5 * d) * Math.pow(v, 1.5); } return b; }); let m = 0; L.forEach((b) => b.forEach((v) => { m = Math.max(m, Math.abs(v)); })); L.forEach((b) => { for (let i = 0; i < b.length; i++) b[i] *= peak / m; }); return L; };
    const bell = (x, c, w) => Math.exp(-Math.pow((x - c) / w, 2)), edge = (x) => clamp(x / 0.04) * clamp((1 - x) / 0.08);
    out.air = [air(860, (x) => bell(x, 0.5, 0.24) * edge(x), 180, 620, 0.045, dice(5))]; // the half turn: fastest edge-on
    /* the 3D move, 1.6 s: up and away, across the city, down onto the next one. The same trip both ways, so one is enough */
    out.fly = [air(1700, (x) => (0.85 * bell(x, 0.24, 0.13) + 0.5 * bell(x, 0.47, 0.17) + 1.0 * bell(x, 0.7, 0.13)) * edge(x), 95, 430, 0.1, dice(11))];
    { const under = buf(1700); let ph = 0; for (let i = 0; i < under.length; i++) { const x = i / under.length; ph += P2 * lerp(46, 66, bell(x, 0.68, 0.25)) / sr; under[i] = 0.016 * K.low * bell(x, 0.7, 0.17) * Math.sin(ph) * edge(x); } out.fly[0].forEach((b) => b.forEach((v, i) => { b[i] = v + under[i]; })); }
    takes('ground', 2, (R) => { const b = buf(420); hit(b, 0, 0.8, 8, 380, 0.7, R); modes(b, 0.5, 0.5, [[158, 42, 0.8], [318, 28, 0.7], [590, 17, 0.4]], R, 1.6); thump(b, 0, 0.8, 64, 58); return done(b, 0.21, 1900); });
    takes('block', 6, (R) => { const b = buf(140), f = 330 + R() * 200; hit(b, 0, 0.65, 2.4, 1250, 0.7, R); modes(b, 0.4, 0.9, [[f, 16, 0.9], [f * 2.4, 10, 0.6], [f * 4.2, 6, 0.28]], R, 0.8); thump(b, 0, 0.25, 140, 13); return done(b, 0.085, Math.min(K.dark, 3000)); });
    /* the desk it all sits on: 40 ms of early reflections, dark. Heard as "in a room", not as an echo */
    { const R = dice(77); out.room = [[0, 1].map(() => { const b = buf(46); let y = 0; for (let i = N(3); i < b.length; i++) { const t = i / sr * 1000; y += 0.22 * ((R() < 0.045 ? (R() * 2 - 1) * 3 : (R() * 2 - 1) * 0.25) * Math.exp(-t / 11) - y); b[i] = y; } return b; })]; }
    return out;
  }
  if (typeof module !== 'undefined' && module.exports) { module.exports = { MAKE, KITS }; return; }

  /* ── the page ───────────────────────────────────────────── */
  const H = document.documentElement, Q = new URLSearchParams(location.search), LAB = Q.get('snd') === 'lab';
  if (Q.get('snd') === '0' || !root.BENTO_HOME || H.classList.contains('tab') || !(root.AudioContext) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const KEY = 'rh-sound', mem = { get: () => { try { return sessionStorage.getItem(KEY); } catch (e) { return null; } }, set: (v) => { try { sessionStorage.setItem(KEY, v); } catch (e) {} } };
  let on = mem.get() === '1', kit = KITS[Q.get('kit')] ? Q.get('kit') : 'dry', C = null, master, dry, wet, bank = null, bankKit = '', idle = 0, vol = 1, // vol: the bar's
    LEVEL = 0.6, groups = new Set();

  // straight through, with the desk under it. No limiter: a browser's own adds 4 dB back and the peaks here are set where they are made
  const graph = (ctx) => { const m = ctx.createGain(), d = ctx.createGain(), w = ctx.createConvolver(), wg = ctx.createGain(); wg.gain.value = 0.3; w.normalize = false; d.connect(m); d.connect(w); w.connect(wg); wg.connect(m); m.connect(ctx.destination); return { m, d, w }; };
  const toBank = (ctx, raw) => Object.fromEntries(Object.entries(raw).map(([k, L]) => [k, L.map((ch) => { const b = ctx.createBuffer(ch.length, ch[0].length, ctx.sampleRate); ch.forEach((c, i) => b.copyToChannel(c, i)); return b; })]));
  const ready = () => { if (!C) { C = new AudioContext({ latencyHint: 'interactive' }); const g = graph(C); master = g.m; dry = g.d; wet = g.w; master.gain.value = on ? vol * LEVEL : 0; } if (bankKit !== kit) { bank = toBank(C, MAKE(C.sampleRate, kit)); bankKit = kit; wet.buffer = bank.room[0]; } };
  // the sound card is only kept awake while there is something to hear; a press comes well before the click that starts anything
  const wake = () => { if (!on) return; ready(); if (C.state !== 'running') C.resume().catch(() => {}); clearTimeout(idle); idle = setTimeout(function nap() { if (groups.size) { idle = setTimeout(nap, 4000); return; } C.suspend().catch(() => {}); }, 20000); };

  const last = {};
  const voice = (ctx, to, B, name, when, o = {}) => { const L = B[name]; if (!L) return null; let i = o.take != null ? o.take % L.length : Math.floor(Math.random() * L.length); if (L.length > 1 && i === last[name]) i = (i + 1) % L.length; last[name] = i; const s = ctx.createBufferSource(), g = ctx.createGain(), p = ctx.createStereoPanner(); s.buffer = L[i]; s.playbackRate.value = (o.rate || 1) * (o.dead ? 1 : 1 + (Math.random() - 0.5) * 0.05); g.gain.value = (o.v == null ? 1 : o.v) * (o.dead ? 1 : 0.9 + Math.random() * 0.2); p.pan.value = clamp(o.pan || 0, -1, 1); s.connect(g); g.connect(p); p.connect(to); s.start(when, o.from || 0); return s; };
  const now = (name, o) => { if (!on) return; wake(); voice(C, dry, bank, name, C.currentTime, o); };

  /* a run of sounds on somebody else's clock. zero: when, on the page's own time (performance.now), its 0 was. What is heard is late by
     what the speakers take, so it is sent that much sooner. gone(): the picture went away before it was over, so the rest is dropped */
  const run = (list, zero, gone) => { if (!on || !list.length) return; ready(); const over = zero + Math.max(...list.map((q) => q[1])), lag = Math.min(0.25, C.outputLatency || C.baseLatency || 0), t = C.currentTime, p = performance.now(), v = [];
    list.forEach(([name, at, o]) => { const w = t + (zero + at - p) / 1000 - lag; if (w < t - 0.12 && !(o && o.long)) return; const late = Math.max(0, t - w); const s = voice(C, dry, bank, name, Math.max(t, w), o && o.long ? { ...o, from: late } : o); if (s) v.push(s); });
    const G = { stop() { v.forEach((s) => { try { s.stop(); } catch (e) {} }); G.end(); }, end() { clearInterval(iv); groups.delete(G); } }, iv = setInterval(() => { if (gone && performance.now() < over && gone()) G.stop(); else if (performance.now() > over) G.end(); }, 60); groups.add(G); return G; };
  // an animation's clock; it starts on the frame it is first drawn, not when it is asked for
  const onClock = (a, f) => { if (!on) return; wake(); a.ready.then(() => { if (a.startTime == null) return; f(performance.now() - (document.timeline.currentTime - a.startTime)); }).catch(() => {}); };
  const panOf = (e) => { const r = e.getBoundingClientRect(); return clamp(((r.left + r.width / 2) / innerWidth * 2 - 1) * 0.45, -0.45, 0.45); };

  root.SND = {
    get on() { return on; },
    /* a card's turn (fo.js). It leaves the wall, is edge-on half way, touches down at nine tenths and settles. Closing, the opened card breaks up first */
    turn({ tile, opening, land, dur, clock }) { const pan = panOf(tile); onClock(clock, (z) => { const t0 = opening ? 0 : dur - land; run([['lift', t0 + 30, { pan, v: opening ? 1 : 0.7 }], ['air', t0 + land * 0.5 - 430, { pan, long: 1 }], [opening ? 'land' : 'back', t0 + land * 0.9 - 6, { pan }]], z, () => !clock.effect.target.isConnected); }); },
    /* what a device does once it has landed (acts.js): its own list, [sound, ms since landing, { x across the card 0 to 1, v how loud }] */
    act({ tile, cues, t0, clock }) { const r = tile.getBoundingClientRect(); onClock(clock, (z) => run(cues.map(([n, at, o = {}]) => [n, t0 + at, { ...o, pan: clamp(((r.left + r.width * (o.x == null ? 0.5 : o.x)) / innerWidth * 2 - 1) * 0.5, -0.5, 0.5) }]), z, () => !clock.effect.target.isConnected)); },
    /* the 3D move (fly.js), timed off the clip itself. up and down: [ms, 0 to 1 across the board, its share of the board] for each card */
    fly({ video, up, down, left, width }) { if (!on) return null; wake(); let G = null, off = false; const at = (x) => clamp(((left + width * x) / innerWidth * 2 - 1) * 0.6, -0.6, 0.6), few = (L, n) => L.slice().sort((a, b) => b[2] - a[2]).slice(0, n);
      const go = (zero) => { if (off) return; const last = Math.max(...down.map((q) => q[0])); G = run([['fly', 0, { pan: at(0.5) * 0.4, long: 1, dead: 1 }], ...few(up, 5).map(([t, x, s]) => ['block', t, { pan: at(x), v: 0.42, rate: 1.18 - Math.min(0.35, s) }]), ...few(down, 8).map(([t, x, s]) => ['block', t, { pan: at(x), v: 0.62 + s, rate: 1.1 - Math.min(0.4, s) }]), ['ground', last, { pan: at(0.5) * 0.5 }]], zero); };
      const first = () => go(performance.now() - video.currentTime * 1000 / (video.playbackRate || 1)); if (video.requestVideoFrameCallback) video.requestVideoFrameCallback((_, m) => go((m.expectedDisplayTime || performance.now()) - m.mediaTime * 1000 / (video.playbackRate || 1))); else video.addEventListener('playing', first, { once: true }); return { stop() { off = true; if (G) G.stop(); } }; },
    set(v) { if (v === on) return; if (v) { on = true; wake(); master.gain.cancelScheduledValues(0); master.gain.setTargetAtTime(vol * LEVEL, C.currentTime, 0.004); now('on', { dead: 1, pan: panOf(sw || document.body) }); } else { now('off', { dead: 1, pan: panOf(sw || document.body) }); on = false; groups.forEach((g) => g.stop()); master.gain.setTargetAtTime(0, C.currentTime + 0.17, 0.02); clearTimeout(idle); idle = setTimeout(() => C.suspend().catch(() => {}), 600); } mem.set(on ? '1' : '0'); show(); },
    /* for the bar and the checks */
    lab: { KITS, MAKE, graph, toBank, voice, LEVEL, play: now, get kit() { return kit; }, set kit(k) { kit = k; if (on) ready(); }, get vol() { return vol; }, set vol(v) { vol = v; if (C && on) master.gain.value = v * LEVEL; }, get ctx() { return C; }, log: null },
  };

  /* ── the switch ── on the front of the About card, left of its button: the rocker from that card's back, the same two pictures */
  let sw = null; const show = () => { if (!sw) return; sw.classList.toggle('on', on); sw.setAttribute('aria-checked', on); };
  const place = () => { const t = root.BX && BX.tiles && BX.tiles.find && BX.tiles.find((e) => e.dataset.g === 'about'); if (!t) return false; if (sw && sw.parentNode === t) return true; sw = document.createElement('button'); sw.type = 'button'; sw.className = 'snd-sw'; sw.setAttribute('role', 'switch'); sw.setAttribute('aria-label', 'Sound effects'); sw.innerHTML = '<span aria-hidden="true">Sound</span><i aria-hidden="true"></i>'; t.appendChild(sw); show(); return true; };
  let tries = 0; const boot = () => { if (!place() && ++tries < 200) setTimeout(boot, 100); }; boot(); addEventListener('resize', () => setTimeout(place, 500));
  // before the card's own click (live-bridge.js), or the card would open
  addEventListener('click', (e) => { const s = e.target.closest && e.target.closest('.snd-sw'); if (!s) return; e.preventDefault(); e.stopImmediatePropagation(); if (s === sw) SND.set(!on); }, true);
  // a button gives under the finger. A card that is about to turn has its own sound
  addEventListener('pointerdown', (e) => { if (!on || e.button) return; wake(); const b = e.target.closest && e.target.closest('button, a[href], [role=button], summary'); if (b && !b.closest('.snd-sw, .snd-lab') && !b.disabled) now('press', { pan: panOf(b) }); }, { capture: true, passive: true });
  addEventListener('keydown', (e) => { if (on && !e.repeat) wake(); }, { capture: true, passive: true });
  document.addEventListener('visibilitychange', () => { if (document.hidden && C) { groups.forEach((g) => g.stop()); C.suspend().catch(() => {}); } });
  if (on) (root.requestIdleCallback || ((f) => setTimeout(f, 800)))(() => { if (on) ready(); }, { timeout: 5000 });
  if (LAB) { const s = document.createElement('script'); s.src = '/lab/sound/sound-lab.js'; document.head.appendChild(s); }
})(typeof window !== 'undefined' ? window : globalThis);
