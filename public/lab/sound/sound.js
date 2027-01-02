/* ── sound.js, the site's sounds (31 Dec 2026) ──
   His "thoughts on sound fx? the site feels like the obvious choice for some nice sound", then "let's try some, yes!".
   On when the site opens ("since there isnt like 'music' i wonder if we open with the sound on", 31 Dec). A browser lets no page make a sound
   before it is touched, so what a visitor hears first is the answer to their own click. The rocker on the first card and the About card, the
   Power switch from About's own back, turns it off, and off is kept for every later visit (localStorage).

   There are no audio files. Every sound is worked out here, once, in a worker while the page is idle: the contacts (a few ms of
   noise each) and the case under them. Muted, like a laptop's keys or a Braun calculator's; nothing rings and nothing has a note.
   Several takes of each, and a little pitch either way, so a run of keys never sounds like one key.

   What makes a sound: a card turning over and back (the flip, then the sparkle), what each device does once it has landed, the 3D
   move, a case study's slides, the right side when it changes, the dots its hero loads in, and a button as it is pressed. Never hover, never scrolling, never reading.

   On a phone (31 Dec, his "let's push desktop like you suggested then do the phone") it is the same set, made again for a speaker with no
   low end (KITS.phone); a case study's slides are heard as the finger brings them, and a press is heard when the tap is over.

   Who calls it: fo.js (a turn), acts.js and backs.js (what a device does; the times come from the act, so they move with the picture) and
   study-bento/fly/fly.js (the 3D move), sb.js and sb-phone.js (a slide), tx.js (the hero's dots) and density/crossref2.js (a shelf). Each hands over the clock its picture runs on. ?snd=lab adds the bar in sound-lab.js.
   The first part, MAKE, touches nothing in the page, so node can run it (tools: /mnt/project-files/sound/). */
(function (root) {
  const P2 = Math.PI * 2, clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a, b, k) => a + (b - a) * k;
  const dice = (seed) => { let s = (seed * 2654435761) >>> 0 || 1; return () => { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; };

  /* three characters; Braun is his pick ("i like braun the most i think!", 31 Dec) and what a visitor gets. dark: where the top is rolled off · click: the hard edge of a contact · body: the case under it */
  const KITS = { laptop: { dark: 4200, click: 1, body: 1 }, braun: { dark: 5800, click: 1.6, body: 0.8 }, muted: { dark: 1900, click: 0.55, body: 1.2 },
    /* Braun again, for the speaker in a phone: it plays next to nothing under 500 Hz, which is where the dull half of these sounds is. So that half is taken out before the peak is set, and what is left, the contact, comes up */
    phone: { dark: 7200, click: 1.5, body: 1, floor: 420, lift: 1.35 } };

  /* The first set was built on damped tones, and he heard it: "a little too much like an instrument/drum sound ... more muted clicks like a
     laptop keyboard ... dieter rams audio". So there is not one tone in here now: no sine, nothing that falls in pitch, nothing under
     about 110 Hz, nothing that rings. Every sound is noise that stops almost at once, through a band too wide to have a note. */
  function MAKE(sr, kit, reel) {
    const K = KITS[kit] || KITS.braun, N = (ms) => Math.ceil(ms / 1000 * sr), out = {};
    const buf = (ms) => new Float32Array(N(ms));
    // each part is made on its own and set to a peak of 1 first, so how loud it is in a sound is the number beside it and nothing else
    const lay = (b, at, amp, ms, f) => { const n0 = N(at), n = Math.min(b.length - n0, N(ms)); if (n < 2) return; const p = new Float32Array(n); f(p); let m = 0; for (const v of p) m = Math.max(m, Math.abs(v)); for (let i = 0; i < n; i++) b[n0 + i] += p[i] * amp / (m || 1); };
    // one contact: noise through a wide band, gone in a few T (ms)
    const hit = (b, at, amp, T, f, q, R) => lay(b, at, amp, T * 7 + 3, (o) => { let l = 0, p = 0; const g = 2 * Math.sin(Math.PI * Math.min(f, sr / 7) / sr), d = 1 / q; for (let i = 0; i < o.length; i++) { const t = i / sr * 1000, h = (R() * 2 - 1) * Math.exp(-t / T) * Math.min(1, t / 0.3) - l - d * p; p += g * h; l += g * p; o[i] = p; } });
    // two flat things meeting: never one contact but three or four, corner after corner, inside a few ms. This is what says plastic
    const clack = (b, at, amp, f, R, n = 3, wide = 1) => { let t = at; for (let j = 0; j < n; j++) { hit(b, t, amp * K.click * Math.pow(0.58, j) * (0.8 + 0.4 * R()), 0.7 + 0.5 * R(), f * (0.78 + 0.5 * R()), 0.8, R); t += (0.7 + 1.5 * R()) * wide; } };
    // the case under it: the same noise, low and wide, one dull push
    const body = (b, at, amp, f, T, R) => hit(b, at, amp * K.body, T, f, 0.62, R);
    // roll the top off, clear the bottom out, end on nothing, and set the peak
    const done = (b, peak, dark = K.dark, floor = 110) => { dark *= K.lift || 1; floor = Math.max(floor, K.floor || 0); const a = 1 - Math.exp(-P2 * dark / sr), h = Math.exp(-P2 * floor / sr); let y = 0, y2 = 0, x1 = 0, z = 0, m = 0; for (let i = 0; i < b.length; i++) { y += a * (b[i] - y); y2 += Math.min(1, a * 1.6) * (y - y2); z = h * (z + y2 - x1); x1 = y2; b[i] = z; } const fd = Math.min(b.length, N(8)); for (let i = 0; i < fd; i++) b[b.length - 1 - i] *= i / fd; for (const v of b) m = Math.max(m, Math.abs(v)); for (let i = 0; i < b.length; i++) b[i] *= peak / (m || 1); return b; };
    const takes = (name, n, f) => { out[name] = []; for (let i = 0; i < n; i++) out[name].push([f(dice(name.length * 97 + i * 31 + 7), i)]); };
    /* "they dont all have to sound the same - just similar!" (him, same day): one material, a different part for each device. Tools is a
       laptop's keys, Figures a calculator's snap domes, a card is a lid coming down on its catch, the 3D move is tiles laid on a table,
       the rocker is a slide switch, a button is a trackpad */
    /* a key, any key. size 1 is a letter on a laptop: the dome gives, and 5 ms later the cap is down on the plate */
    const key = (R, peak, size = 1, dome = 0.2, dark) => { const b = buf(46 + 14 * size), d = 4.5 + 2.5 * R(), z = Math.sqrt(size); hit(b, 0, dome * K.click, 0.9, 2300 / z, 0.9, R); clack(b, d, 0.55, 2500 / z, R, 3, z); hit(b, d, 0.6, 1.9 * z, 1050 / z, 0.75, R); body(b, d + 0.3, 0.75, 400 / size, 3.6 * size, R); return done(b, peak, dark); };

    /* the Tools pad: a key down, and its way back up, lighter and thinner */
    takes('key', 7, (R) => key(R, 0.3));
    takes('keyup', 6, (R) => { const b = buf(36); clack(b, 0, 0.7, 2700, R, 2); hit(b, 0.3, 0.5, 1.3, 1300, 0.8, R); return done(b, 0.085); });
    // the wide one, Vercel: a space bar
    takes('bigkey', 3, (R) => key(R, 0.34, 1.6));
    // a key falling out from under its cap, on the way out: only the soft end of it
    takes('drop', 6, (R) => { const b = buf(36); hit(b, 0, 0.7, 1.3, 1400, 0.8, R); body(b, 0.2, 0.6, 480, 2.6, R); return done(b, 0.07, Math.min(K.dark, 2400)); });
    /* the calculator: a metal dome under a small round cap. It snaps, once and high, and there is hardly any case behind it; equals is the big one */
    const snap = (R, peak, z) => { const b = buf(44), d = 2.2 + 0.8 * R(); hit(b, 0, 0.6 * K.click, 0.6, 2900 / z, 1, R); hit(b, d, 0.7, 0.95, 2050 / z, 0.9, R); hit(b, d + 0.2, 0.5, 1.6, 1200 / z, 0.8, R); body(b, d + 0.4, 0.28 * z, 600 / z, 2.2 * z, R); return done(b, peak, K.dark); };
    takes('calc', 7, (R) => snap(R, 0.24, 1)); takes('equals', 3, (R) => snap(R, 0.32, 1.45));
    /* one line of the receipt: paper drawn over the bar. The steps that pull it are uneven, so they are a texture and not a note */
    takes('print', 5, (R) => { const T = 58, b = buf(T + 14), n = N(T); let l = 0, p = 0, e = 0, next = 0; const g = 2 * Math.sin(Math.PI * 2500 / sr); for (let i = 0; i < b.length; i++) { const t = i / sr * 1000; if (i < n && t >= next) { e = 0.55 + 0.45 * R(); next = t + 3.2 + 3.4 * R(); } e *= Math.exp(-1 / (sr * 0.0017)); const env = i < n ? clamp(t / 6) * clamp((T - t) / 16) : 0, h = (R() * 2 - 1) * (e + 0.16) * env - l - 1.25 * p; p += g * h; l += g * p; b[i] = p; } return done(b, 0.085, Math.min(4600, K.dark * 1.1), 300); });
    // a display slotted into the opened card: it slides a little, then seats
    takes('set', 5, (R) => { const b = buf(60); hit(b, 0, 0.16, 3.2, 1900, 0.7, R); hit(b, 11, 0.6, 1.5, 1500, 0.8, R); body(b, 11.3, 0.6, 520, 3, R); return done(b, 0.13, Math.min(K.dark, 3400)); });

    /* the rocker: the spring lets go, then the other end lands. Off is the same two, closer and duller */
    const rock = (R, gap, size, peak) => { const b = buf(80), z = Math.sqrt(size); hit(b, 2, 0.13, 7, 2600 / z, 0.7, R); clack(b, 0, 0.34, 2600 / z, R, 2); clack(b, gap, 0.75, 2300 / z, R, 3); hit(b, gap, 0.6, 2.1, 980 / z, 0.75, R); body(b, gap + 0.3, 0.7, 360 / size, 4.4 * size, R); return done(b, peak); };
    takes('on', 1, (R) => rock(R, 21, 1, 0.25)); takes('off', 1, (R) => rock(R, 16, 1.35, 0.21));
    // a button under a finger: a trackpad's click
    takes('press', 5, (R) => { const b = buf(34); clack(b, 0, 0.5, 2100, R, 2); hit(b, 0.2, 0.7, 1.4, 1000, 0.8, R); body(b, 0.3, 0.45, 480, 2.4, R); return done(b, 0.12); });

    /* a card lands: a lid coming down. The dull shut of it, lower and longer than a key, then the small catch */
    const put = (R, peak, size, T, latch) => { const b = buf(110); clack(b, 0, 0.18, 1300, R, 3, 1.5); hit(b, 0, 0.55, 2.6, 600 / Math.sqrt(size), 0.7, R); body(b, 0.4, 0.9, 260 / size, T, R); if (latch) { const d = 24 + 4 * R(); clack(b, d, 0.24, 2400, R, 2); hit(b, d, 0.16, 1.2, 1200, 0.8, R); } return done(b, peak, Math.min(K.dark, 2600), 95); };
    takes('land', 4, (R) => put(R, 0.36, 1, 7, 1)); takes('back', 4, (R) => put(R, 0.24, 0.8, 5.5, 0));
    takes('lift', 4, (R) => { const b = buf(36); hit(b, 0, 0.7, 1.6, 1000, 0.8, R); body(b, 0.2, 0.5, 420, 3, R); return done(b, 0.07, Math.min(K.dark, 2200)); });

    /* air: noise in a band that opens and lifts with the speed of what moves through it, a different one in each ear. Barely there */
    const air = (ms, speed, lo, hi, peak, R) => { const L = [0, 1].map(() => { const b = buf(ms); let a = 0, c = 0, d = 0, e = 0, pk = 0; for (let i = 0; i < b.length; i++) { const v = speed(i / b.length); const f = lerp(lo, hi, v), g = 2 * Math.sin(Math.PI * f / sr), w = R() * 2 - 1; pk = 0.97 * pk + 0.03 * w; const x = pk * 1.5 + w * 0.4, h = x - a - 1.3 * c; c += g * h; a += g * c; const h2 = c - d - 1.4 * e; e += g * h2; d += g * e; b[i] = (e + 0.5 * d) * Math.pow(v, 1.5); } return b; }); let m = 0; L.forEach((b) => b.forEach((v) => { m = Math.max(m, Math.abs(v)); })); L.forEach((b) => { for (let i = 0; i < b.length; i++) b[i] *= peak / m; }); return L; };
    /* the homepage reel's own (reel.js), made only if it is asked for. First its two long ones: a picture leaves for the city, the lens goes over the
       roofs and comes down on the next one, 1.8 s; and the long way, up over the whole of it, 2.73 s. The 3D move's air, its swells where the lens is fastest.
       Then what its clicks are paired with and its groove is played on (1 Jan 2027, his "just richer ... a sound or two paired with it to really bring it
       to life"). Mallets and wood came first and were "instrument/childlike": now it is "more structural dieter rams meets teenage eng with some
       rythymn": housings, a latch, a motor, a hat. They are the reel's only: the site's clicks stay as they are */
    if (reel) { const bell = (x, c, w) => Math.exp(-Math.pow((x - c) / w, 2)), edge = (x) => clamp(x / 0.04) * clamp((1 - x) / 0.06), set = (n, f) => { out[n] = f; };
      // a small warm room round it, different in each ear: what makes one dry hit sit beside another
      const roomy = (b, ms, wet, peak, dark, floor, seed) => [0, 1].map((c) => { const R = dice(seed * 2 + c), o = new Float32Array(b.length + N(ms)); let y = 0; for (let j = 0; j < 26; j++) { const x = (j + R()) / 26, d = N(7 + (ms - 8) * x), g = (R() < 0.5 ? -1 : 1) * Math.exp(-3.4 * x) * 0.36; for (let i = 0; i < b.length; i++) o[i + d] += b[i] * g; } for (let i = 0; i < o.length; i++) { y += 0.3 * (o[i] - y); o[i] = y * wet + (b[i] || 0); } return done(o, peak, dark, floor); });
      set('rush', [air(1800, (x) => (0.9 * bell(x, 0.23, 0.1) + 0.5 * bell(x, 0.49, 0.18) + bell(x, 0.75, 0.1)) * edge(x), 170, 560, 0.06, dice(211))]);
      set('rush2', [air(2730, (x) => (0.9 * bell(x, 0.165, 0.08) + 0.5 * bell(x, 0.38, 0.17) + 0.85 * bell(x, 0.62, 0.13)) * edge(x), 160, 520, 0.06, dice(212))]);
      /* His notes, sound by sound (1 Jan 2027): the housing "like someone beating on a congo drum", the shell "a kids xylophone", the latch "a kids toy", the blip "a
         little sci fi", and "let's try and make them not sound like instruments across the board". Measured: each of those held one pitch (0.9 and up of a pure
         note) where the clicks he likes hold none (0.3 to 0.67). So nothing in here rings and nothing falls in pitch: it is all contacts, like the rest of the set */
      const T6 = [0, 1, 2, 3, 4, 5], few = (n, seed, f) => set(n, T6.map((k) => roomy(f(dice(seed + k)), ...ROOM[n], seed + 40 + k))), ROOM = { case: [60, 0.25, 0.32, 3000, 130], shell: [40, 0.2, 0.22, 9000, 420], latch: [60, 0.25, 0.2, 9000, 260], catch: [50, 0.25, 0.14, 5200, 260], wheel: [40, 0.2, 0.12, 7000, 400] };
      // the housing: two halves of a case pushed shut, one edge and then the other
      few('case', 221, (R) => { const b = buf(44), d = 3 + 2.5 * R(); hit(b, 0, 0.5, 1.1, 1300, 0.7, R); body(b, 0.2, 0.55, 520, 2.4, R); hit(b, d, 0.7, 1.5, 850, 0.65, R); body(b, d + 0.2, 0.8, 360, 3, R); return b; });
      // the shell: a small cap pressed home, hardly there
      few('shell', 241, (R) => { const b = buf(24); clack(b, 0, 0.6, 3100, R, 3, 0.8); hit(b, 0.3, 0.45, 0.9, 1700, 0.75, R); return b; });
      // the latch: it rides up, grates over the edge, and is in
      few('latch', 261, (R) => { const b = buf(60), d = 15 + 5 * R(); hit(b, 0, 0.3, 0.6, 2600, 0.8, R); hit(b, 2, 0.1, d / 3, 3000, 0.6, R); clack(b, d, 0.6, 3000, R, 3, 1.2); hit(b, d + 0.2, 0.55, 1.2, 1400, 0.7, R); body(b, d + 0.4, 0.3, 600, 2, R); return b; });
      // the groove's own: a switch under felt, one push and the small stop behind it
      few('catch', 481, (R) => { const b = buf(50), d = 9 + 3 * R(); hit(b, 0, 0.6, 1.6, 1100, 0.65, R); hit(b, 1, 0.14, 4, 2400, 0.6, R); hit(b, d, 0.45, 0.9, 2000, 0.7, R); return b; });
      // a counter's wheel going on by one: two teeth, 21 ms apart
      few('wheel', 501, (R) => { const b = buf(42), d = 19 + 4 * R(); hit(b, 0, 0.5, 0.5, 2900, 0.8, R); hit(b, d, 0.8, 0.6, 2400, 0.8, R); hit(b, d + 0.3, 0.3, 1.1, 1300, 0.7, R); return b; });
      // weight, and no drum: the low end of a push, a different one each time. Under a hit; under the city; and the groove's own, with a switch on the front of it
      const push = (ms, f, T, peak, front, seed, n = 5) => T6.slice(0, n).map((k) => { const R = dice(seed + k), b = buf(ms); hit(b, 0, 1, T, f, 0.55, R); hit(b, T * 0.5, 0.7, T * 0.8, f * 1.5, 0.55, R); hit(b, 0, front, 0.9, 1500, 0.7, R); return [done(b, peak, 2600, 48)]; });
      set('thump', push(60, 210, 6, 0.28, 0.16, 521)); set('boomy', push(170, 130, 17, 0.38, 0.12, 531, 3));
      // a card the size of the screen set down flat: its edge, its face and its weight in the same millisecond, over in 80 ms. All contacts, none of them long enough to ring
      set('slam', [1, 9, 13].map((k) => roomy((() => { const R = dice(571 + k), b = buf(110); hit(b, 0, 1, 13, 130, 0.55, R); hit(b, 0, 1, 9, 260, 0.55, R); hit(b, 0.2, 0.6, 4, 560, 0.6, R); hit(b, 0, 0.35, 1.2, 1500, 0.7, R); clack(b, 0, 0.22, 3000, R, 3, 0.5); return b; })(), 45, 0.15, 0.62, 6000, 55, 575 + k))); set('kick', push(80, 165, 8, 0.34, 0.3, 541));
      // the machine under it: a small motor given a moment of current. Its brushes, and only a little of its hum; the same for longer, for the end
      const turn = (ms, soft, peak, seed) => { const b = buf(ms), R = dice(seed); let l = 0, p = 0, l2 = 0, p2 = 0; const g = 2 * Math.sin(Math.PI * 190 / sr), g2 = 2 * Math.sin(Math.PI * 900 / sr); for (let i = 0; i < b.length; i++) { const t = i / sr * 1000, e = clamp(t / 4) * Math.pow(clamp((ms - t) / soft), 1.3), w = R() * 2 - 1, h = w - l - 1.1 * p, h2 = w - l2 - 1.3 * p2; p += g * h; l += g * p; p2 += g2 * h2; l2 += g2 * p2; b[i] = (l * 3.2 + l2 * 0.35 * (0.55 + 0.45 * Math.sin(P2 * 47 * i / sr)) + 0.1 * Math.sin(P2 * 87.3 * i / sr)) * e; } return [done(b, peak, 2400, 60)]; };
      set('pulse', T6.map((k) => turn(118, 70, 0.3, 551 + k))); set('pulse2', [turn(620, 520, 0.3, 561)]);
      // the motor, one turn of it held: mains hum and its bearing, for the city. In and out by itself
      set('motor', [[0, 1].map((c) => { const b = buf(2200), R = dice(281 + c); let l = 0, p = 0; const g = 2 * Math.sin(Math.PI * 640 / sr); for (let i = 0; i < b.length; i++) { const x = i / b.length, t = i / sr, h = (R() * 2 - 1) - l - 0.5 * p; p += g * h; l += g * p; b[i] = (Math.sin(P2 * 87.307 * t) + 0.5 * Math.sin(P2 * 174.614 * t + c) + 0.22 * Math.sin(P2 * 349.228 * t + 2 * c) + 0.35 * p * (0.6 + 0.4 * Math.sin(P2 * 15.9 * t))) * clamp(x / 0.25) * clamp((1 - x) / 0.06); } return done(b, 0.07, 2200, 60); })]);
      // the back beat: a plate let go, noise cut off square at 58 ms; and a hat, the smallest switch there is
      set('gate', T6.slice(0, 4).map((k) => [0, 1].map((c) => { const R = dice(291 + k * 2 + c), Z = dice(299 + k), b = buf(95); hit(b, 0, 1, 2.2, 800, 0.6, Z); clack(b, 0, 0.5, 2200, Z, 3, 1.4); hit(b, 1, 0.5, 5, 480, 0.6, Z); let l = 0, p = 0; const g = 2 * Math.sin(Math.PI * 2900 / sr); for (let i = 0; i < b.length; i++) { const t = i / sr * 1000, h = (R() * 2 - 1) * (t < 58 ? Math.exp(-t / 60) : Math.exp(-58 / 60 - (t - 58) / 3)) - l - 1.1 * p; p += g * h; l += g * p; b[i] += 0.45 * p; } return done(b, 0.2, 9000, 160); })));
      set('hat', [0, 1, 2].map((k) => [0, 1].map((c) => { const R = dice(341 + k * 2 + c), b = buf(40); let l = 0, p = 0; const g = 2 * Math.sin(Math.PI * 6600 / sr); for (let i = 0; i < b.length; i++) { const t = i / sr * 1000, h = (R() * 2 - 1) * Math.exp(-t / (4 + 2 * k)) * Math.min(1, t / 0.2) - l - 0.9 * p; p += g * h; l += g * p; b[i] = p; } return done(b, 0.08, 14000, 3000); })));
      // cards run under a thumb, for a picture that is pushed through: nine edges, quicker and quicker
      set('riffle', [0, 1, 2].map((k) => [0, 1].map((c) => { const R = dice(301 + k), b = buf(260); for (let j = 0; j < 11; j++) { const x = j / 10, q = (c ? x : 1 - x) * 0.5 + 0.5; hit(b, 4 + 205 * Math.pow(x, 0.8), (0.3 + 0.7 * x) * (0.8 + 0.3 * R()) * q, 0.9, 3400 + 1600 * x + 500 * R(), 0.8, R); } return done(b, 0.12, 13000, 600); })));
      // the top edge of a click, which the site's own set leaves off on purpose: four specks of it, a little different in each ear
      set('crisp', [0, 1, 2, 3, 4, 5].map((k) => [0, 1].map((c) => { const R = dice(311 + k), Z = dice(321 + k * 2 + c), b = buf(46); [0, 2.2, 5.5, 13 + 9 * R()].forEach((t, q) => hit(b, t + 0.5 * Z(), [1, 0.6, 0.45, 0.3][q] * (0.7 + 0.5 * Z()), [0.9, 1.2, 2, 1.5][q], 4200 + 2200 * R(), 0.9, Z)); return done(b, 0.3, 14000, 1500); })));
      return Object.fromEntries(['crisp', 'rush', 'rush2', 'case', 'shell', 'latch', 'catch', 'wheel', 'pulse', 'pulse2', 'motor', 'kick', 'thump', 'boomy', 'slam', 'gate', 'hat', 'riffle'].map((n) => [n, out[n]])); }
    /* the flip was one long breath of this, and he heard "windy in the trees": he asked for two sounds, a tighter flip, "then when the
       sparkle steam blows out that could be a second, subtle sound as well". So: a flick, a quarter of a second, no gusts in it, and it hardly rises, or it is a whip; */
    out.flick = [[0, 1].map((c) => { const R = dice(41 + c), T = 230, b = buf(T); let l = 0, p = 0, l2 = 0, p2 = 0; for (let i = 0; i < b.length; i++) { const x = i / b.length, v = x < 0.44 ? Math.pow(x / 0.44, 2.2) : Math.pow(1 - (x - 0.44) / 0.56, 2.6), g = 2 * Math.sin(Math.PI * lerp(420, 980, v) / sr), h = (R() * 2 - 1) - l - 1.1 * p; p += g * h; l += g * p; const h2 = p - l2 - 1.3 * p2; p2 += g * h2; l2 += g * p2; b[i] = (p2 + 0.3 * l2) * v; } return done(b, 0.062, 3600, 160); })];
    /* and what blows out with the steam. It was a hiss, and he heard a whip that tailed off too long: "it doesnt have to try and be steam -
       maybe a super quick sparkle?" So no air in it at all: sixteen specks, each a third of a millisecond, thinning out as they
       go and all gone in under 200 ms, a different scatter in each ear */
    out.sparkle = [0, 1, 2, 3].map((n) => [0, 1].map((c) => { const R = dice(61 + n * 2 + c), b = buf(200); for (let j = 0; j < 16; j++) { const x = (j + R()) / 16, t = 2 + 172 * Math.pow(x, 1.35); hit(b, t, (0.45 + 0.55 * R()) * Math.pow(1 - x, 0.4), 0.38, 3600 + 3000 * R(), 2.4, R); } return done(b, 0.07, 9500, 1400); }));

    /* ── the other five devices ── */
    // the radio's knob: a detent under the thumb; and the band going by between two stations, more grit than hiss
    takes('dial', 6, (R) => { const b = buf(26); hit(b, 0, 0.8, 0.6, 2500, 1, R); hit(b, 0.6, 0.6, 1.1, 1300, 0.8, R); return done(b, 0.1); });
    takes('tune', 2, (R) => { const T = 300, b = buf(T); let l = 0, p = 0, e = 0; const g = 2 * Math.sin(Math.PI * 1900 / sr); for (let i = 0; i < b.length; i++) { const x = i / b.length; if (R() < 260 / sr) e = 0.3 + 0.7 * R(); e *= Math.exp(-1 / (sr * 0.0012)); const v = clamp(x / 0.08) * clamp((1 - x) / 0.25) * (0.35 + 0.65 * Math.pow(Math.sin(x * Math.PI * 2.5), 2)), h = (R() * 2 - 1) * (e + 0.05) * v - l - 1.2 * p; p += g * h; l += g * p; b[i] = p; } return done(b, 0.05, 3400, 300); });
    // a cone that moves: a push of air through cloth, no pitch to it. The grille's holes, opening one ring after the other
    const pump = (R, peak, f, T) => { const b = buf(30 + T * 8); hit(b, 0, 0.18 * K.click, 1, 1400, 0.8, R); hit(b, 0.4, 0.4, T * 0.5, f * 2.3, 0.65, R); body(b, 0.6, 1, f, T, R); return done(b, peak, Math.min(K.dark, 1800), 90); };
    takes('pump', 4, (R) => pump(R, 0.24, 270, 6.5)); takes('boom', 2, (R) => pump(R, 0.46, 185, 12));
    takes('hole', 8, (R) => { const b = buf(22); hit(b, 0, 0.8, 0.7, 1800 + 500 * R(), 0.9, R); hit(b, 0.3, 0.5, 1.4, 800, 0.8, R); return done(b, 0.075, Math.min(K.dark, 3200)); });
    // the cone drawing back before the big one
    out.draw = [[0, 1].map((c) => { const R = dice(91 + c), b = buf(290); let l = 0, p = 0; for (let i = 0; i < b.length; i++) { const x = i / b.length, v = x * x * clamp((1 - x) / 0.06), g = 2 * Math.sin(Math.PI * lerp(260, 620, x) / sr), h = (R() * 2 - 1) - l - 1.4 * p; p += g * h; l += g * p; b[i] = p * v; } return done(b, 0.03, 1600, 140); })];
    // the patch bay: one small relay behind every lamp
    takes('relay', 9, (R) => { const b = buf(26), d = 1.4 + 1.2 * R(); hit(b, 0, 0.5 * K.click, 0.45, 3000, 1.1, R); hit(b, d, 0.7, 0.7, 2200 + 500 * R(), 1, R); hit(b, d + 0.2, 0.35, 1.3, 1000, 0.8, R); return done(b, 0.1); });
    // the camera: the leaves of the lens over each other, fourteen steps as it is drawn, then they meet; the flash is a dull pop; and what it leaves cools
    const leaves = (R, T, n, peak) => { const b = buf(T + 30); for (let j = 0; j < n; j++) hit(b, j * T / n + 3 * R(), 0.35 + 0.4 * R(), 1, 3000 + 700 * R(), 1, R); clack(b, T, 0.6, 2500, R, 2); hit(b, T, 0.5, 1.4, 1150, 0.8, R); body(b, T + 0.3, 0.3, 480, 2.4, R); return done(b, peak); };
    takes('shut', 1, (R) => leaves(R, 392, 14, 0.15)); takes('open', 1, (R) => leaves(R, 184, 9, 0.12));
    takes('flash', 2, (R) => { const b = buf(150); clack(b, 0, 0.5, 2600, R, 2); hit(b, 0, 0.7, 2.4, 950, 0.7, R); body(b, 0.4, 0.8, 300, 6, R); hit(b, 4, 0.12, 26, 3200, 0.7, R); return done(b, 0.32); });
    out.cool = [[0, 1].map((c) => { const R = dice(121 + c), b = buf(1050); let l = 0, p = 0; for (let i = 0; i < b.length; i++) { const x = i / b.length, v = clamp(x / 0.05) * (x < 0.24 ? 1 : Math.pow(1 - (x - 0.24) / 0.76, 2)), g = 2 * Math.sin(Math.PI * lerp(900, 2600, v) / sr), h = (R() * 2 - 1) - l - 1.5 * p; p += g * h; l += g * p; b[i] = p * v; } return done(b, 0.016, 3600, 400); })];
    /* the fan: it is the picture's own fan. The same turn() as acts.js, seven blades, so every pass that is drawn is a pass that is heard; after
       1030 ms (act 1180 less the 150 it starts at) it comes at you: nearer, lower, and thinning out as its blades do */
    out.fan = [[0, 1].map((c) => { const R = dice(151 + c), ms = 1790, b = buf(ms), V = 1.05, U = 1150, tn = (t) => { const q = clamp(t / U); return V * U * (q * q * q * (1 - q / 2)) + Math.max(0, t - U) * V; }; let l = 0, p = 0, l2 = 0, p2 = 0; const at0 = tn(1030);
      for (let i = 0; i < b.length; i++) { const t = i / sr * 1000, near = clamp((t - 1030) / 760), a = t < 1030 ? tn(t) : at0 + (tn(t) - at0) * 0.62, sp = clamp((tn(t + 4) - tn(t - 4)) / 8 / V), pass = Math.pow(0.5 + 0.5 * Math.cos(P2 * (a / 360 * 7 + c * 0.12)), 1.6), v = Math.pow(sp, 1.4) * (0.4 + 0.6 * pass) * (1 + 1.3 * Math.sin(Math.PI * Math.min(1, near * 1.6)) * (near < 0.625 ? 1 : 0)) * Math.pow(1 - near, 1.3), g = 2 * Math.sin(Math.PI * lerp(lerp(260, 820, sp), 380, Math.min(1, near * 1.5)) / sr), h = (R() * 2 - 1) - l - 1.2 * p; p += g * h; l += g * p; const h2 = p - l2 - 1.3 * p2; p2 += g * h2; l2 += g * p2; b[i] = (p2 + 0.4 * l2) * v; } return done(b, 0.085, 2400, 130); })];

    const bell = (x, c, w) => Math.exp(-Math.pow((x - c) / w, 2)), edge = (x) => clamp(x / 0.04) * clamp((1 - x) / 0.08);
    /* the 3D move, 1.6 s: up and away, across the city, down onto the next one. The same trip both ways, so one is enough */
    out.fly = [air(1700, (x) => (0.85 * bell(x, 0.24, 0.13) + 0.5 * bell(x, 0.47, 0.17) + 1.0 * bell(x, 0.7, 0.13)) * edge(x), 170, 560, 0.05, dice(11))];
    takes('ground', 3, (R) => put(R, 0.3, 1.35, 9, 0));
    // one card of the board: a flat tile laid on a table, one edge a hair before the other
    takes('block', 8, (R) => { const b = buf(60), d = 5 + 5 * R(); hit(b, 0, 0.4, 1.3, 1250, 0.8, R); hit(b, d, 0.5, 1.7, 820, 0.75, R); body(b, d + 0.3, 0.8, 330, 4.5, R); return done(b, 0.15, Math.min(K.dark, 2400)); });
    /* a case study, slide by slide ("it might be fun as a user goes slide per slide"). A slide projector's tray, the quiet Braun kind: one
       slide is drawn off the one under it, the small cards tick down, and the big one seats. It is heard ten times in a minute, so it
       is the quietest set here. slip is a rub, not air: it stays in one place in the band */
    const rub = (R, T, f, peak, soft) => { const b = buf(T + 10), n = N(T); let l = 0, p = 0, e = 0, next = 0; const g = 2 * Math.sin(Math.PI * f / sr); for (let i = 0; i < b.length; i++) { const t = i / sr * 1000; if (i < n && t >= next) { e = 0.4 + 0.6 * R(); next = t + 1.6 + 3.4 * R(); } e *= Math.exp(-1 / (sr * 0.0014)); const v = i < n ? clamp(t / soft) * Math.pow(1 - t / T, 1.4) : 0, h = (R() * 2 - 1) * (e + 0.12) * v - l - 1.3 * p; p += g * h; l += g * p; b[i] = p; } return done(b, peak, Math.min(3200, K.dark), 260); };
    takes('slip', 5, (R) => rub(R, 120, 1500 + 300 * R(), 0.055, 9));
    /* the right side of the homepage when a name on the left is clicked ("it comes in on the right and should probably have a sound to the
       transtion in there", 31 Dec): one big sheet drawn up over the last. The same rub, longer and duller, for a larger thing */
    takes('sheet', 4, (R) => rub(R, 210, 1050 + 200 * R(), 0.06, 16));
    takes('tick', 8, (R) => { const b = buf(34); hit(b, 0, 0.5, 0.8, 2000 + 500 * R(), 0.9, R); hit(b, 0.5, 0.6, 1.4, 1000, 0.8, R); body(b, 0.7, 0.35, 520, 2.2, R); return done(b, 0.07, Math.min(K.dark, 3600)); });
    takes('seat', 6, (R) => { const b = buf(64), d = 9 + 4 * R(); hit(b, 0, 0.3, 1, 1700, 0.8, R); clack(b, d, 0.32, 1900, R, 2); hit(b, d, 0.6, 1.8, 900, 0.75, R); body(b, d + 0.3, 0.7, 380, 3.8, R); return done(b, 0.15, Math.min(K.dark, 3200)); });
    /* a study's hero loads as a board of lamps that swell into the photo ("the lights/dots running across the hero and more of the sparkle/smoke -
       i think it should also pickup a little sound as well", 31 Dec). A flip-dot board heard from across a room: lamp is a few discs as one
       column lights, ripple is all of them going over, left to right, in the same 600 ms as the picture. The sparkle ends it */
    takes('lamp', 8, (R) => { const b = buf(44); for (let j = 0; j < 4; j++) hit(b, 1 + 30 * (j + R()) / 4, 0.35 + 0.65 * R(), 0.5, 2100 + 1100 * R(), 1, R); return done(b, 0.04, Math.min(K.dark, 4600), 500); });
    out.ripple = [0, 1, 2].map((n) => { const R = dice(181 + n), L = [buf(620), buf(620)], m = 84; for (let j = 0; j < m; j++) { const x = (j + R()) / m, a = (0.3 + 0.7 * R()) * Math.pow(Math.sin(Math.PI * clamp(0.06 + 0.9 * x)), 0.7), f = 1500 + 1300 * R() + 500 * x, r = clamp(x + 0.3 * (R() - 0.5)), q = n * 977 + j; /* the same disc in both ears, louder in the one it is nearer */ [1 - 0.75 * r, 0.25 + 0.75 * r].forEach((g, c) => hit(L[c], 4 + 560 * x, a * g, 0.6, f, 0.9, dice(q))); } const h = Math.max(...L.map((b) => b.reduce((u, v) => Math.max(u, Math.abs(v)), 0))); return L.map((b) => { const k = b.reduce((u, v) => Math.max(u, Math.abs(v)), 0) / h; return done(b, 0.05 * k, Math.min(K.dark, 4200), 400); }); });
    /* the desk it all sits on: 30 ms of early reflections, dark. Heard as "on a desk", not as a room */
    { const R = dice(77); out.room = [[0, 1].map(() => { const b = buf(30); let y = 0; for (let i = N(3); i < b.length; i++) { const t = i / sr * 1000; y += 0.22 * ((R() < 0.045 ? (R() * 2 - 1) * 3 : (R() * 2 - 1) * 0.25) * Math.exp(-t / 7) - y); b[i] = y; } return b; })]; }
    return out;
  }
  if (typeof module !== 'undefined' && module.exports) { module.exports = { MAKE, KITS }; return; }
  // the same file as a worker: 200 ms of sums that would otherwise stop the page's first film
  if (typeof document === 'undefined') { root.onmessage = (e) => { const o = MAKE(e.data.sr, e.data.kit, e.data.reel); root.postMessage(o, [...new Set(Object.values(o).flat(2).map((c) => c.buffer))]); }; return; }

  /* ── the page ───────────────────────────────────────────── */
  const H = document.documentElement, Q = new URLSearchParams(location.search), LAB = Q.get('snd') === 'lab', PH = H.classList.contains('bento-m');
  if (Q.get('snd') === '0' || !root.BENTO_HOME || (H.classList.contains('tab') && !PH) || !(root.AudioContext) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const ME = document.currentScript && document.currentScript.src, KEY = 'rh-sound', mem = { off: () => { try { return localStorage.getItem(KEY) === '0'; } catch (e) { return false; } }, set: (v) => { try { if (v) localStorage.removeItem(KEY); else localStorage.setItem(KEY, '0'); } catch (e) {} } };
  let on = !mem.off(), kit = KITS[Q.get('kit')] ? Q.get('kit') : PH ? 'phone' : 'braun', C = null, master, dry, wet, bank = null, making = null, idle = 0, vol = 1, // vol: the bar's
    LEVEL = PH ? 1.25 : 0.85, groups = new Set(); let SL = null, sn = 0, solo = false; // the slide being heard, and which one it is; solo: the reel was asked for, and is heard whatever the switch says

  // straight through, with the desk under it. No limiter: a browser's own adds 4 dB back and the peaks here are set where they are made
  const graph = (ctx) => { const m = ctx.createGain(), d = ctx.createGain(), w = ctx.createConvolver(), wg = ctx.createGain(); wg.gain.value = 0.12; w.normalize = false; d.connect(m); d.connect(w); w.connect(wg); wg.connect(m); m.connect(ctx.destination); return { m, d, w }; };
  const SR = 48000, toBank = (ctx, raw) => Object.fromEntries(Object.entries(raw).map(([k, L]) => [k, L.map((ch) => { const b = new AudioBuffer({ numberOfChannels: ch.length, length: ch[0].length, sampleRate: ctx ? ctx.sampleRate : SR }); ch.forEach((c, i) => b.copyToChannel(c, i)); return b; })]));
  /* the set is made once and kept; the sound card itself is opened at the first touch of the page, because the browser holds it shut until then */
  const touched = () => !navigator.userActivation || navigator.userActivation.hasBeenActive;
  const work = (reel) => new Promise((ok) => { const here = () => ok(MAKE(SR, kit, reel)); try { const w = new Worker(ME); w.onmessage = (e) => { w.terminate(); ok(e.data); }; w.onerror = () => { w.terminate(); here(); }; w.postMessage({ sr: SR, kit, reel }); } catch (e) { here(); } });
  const make = () => making || (making = work().then((raw) => { bank = toBank(null, raw); if (C) desk(); }));
  let more = null; const makeReel = () => more || (more = work(1).then((raw) => toBank(null, raw)));
  // the desk has to be at the card's own rate. It is 30 ms of noise, so its samples do as they are
  const desk = () => { const r = bank.room[0], b = new AudioBuffer({ numberOfChannels: 2, length: r.length, sampleRate: C.sampleRate }); for (let i = 0; i < 2; i++) b.copyToChannel(r.getChannelData(i), i); wet.buffer = b; };
  const ready = () => { make(); if (!touched()) return false; if (!C) { C = new AudioContext({ latencyHint: 'interactive' }); try { if (PH && navigator.audioSession) navigator.audioSession.type = 'ambient'; } catch (e) {} /* an iPhone: under whatever music is playing, and silent when its switch says so */ const g = graph(C); master = g.m; dry = g.d; wet = g.w; master.gain.value = on || solo ? vol * LEVEL : 0; if (bank) desk(); } return !!bank; };
  // the sound card is only kept awake while there is something to hear; a press comes well before the click that starts anything
  const wake = () => { if (!on && !solo) return; ready(); if (!C) return; if (C.state !== 'running') C.resume().catch(() => {}); clearTimeout(idle); idle = setTimeout(function nap() { if (groups.size) { idle = setTimeout(nap, 4000); return; } C.suspend().catch(() => {}); }, PH ? 45000 : 20000); };

  const last = {};
  // the switch's own waves go out with each sound (never closer than 90 ms): what is dropped before it is heard is not shown either
  let beat = 0; const kick = (s, ms, v) => { const k = setTimeout(() => { const t = performance.now(); if (!(on || solo) || t - beat < 90) return; beat = t; (solo ? [...SW, solo] : SW).forEach((e) => e.classList.contains('on') && e.querySelectorAll('.sw-w').forEach((w, i) => w.animate({ transform: ['scale(.72)', `scale(${1.1 + 0.16 * Math.min(1, v)})`, 'none'], opacity: [0.3, 1, 1], offset: [0, 0.35, 1] }, { duration: 320, delay: i * 45, easing: 'ease-out' }))); }, Math.max(0, ms)); s.addEventListener('ended', () => clearTimeout(k)); };
  const voice = (ctx, to, B, name, when, o = {}) => { const L = B[name]; if (!L) return null; let i = o.take != null ? o.take % L.length : Math.floor(Math.random() * L.length); if (L.length > 1 && i === last[name]) i = (i + 1) % L.length; last[name] = i; const s = ctx.createBufferSource(), g = ctx.createGain(), p = ctx.createStereoPanner(); s.buffer = L[i]; s.playbackRate.value = (o.rate || 1) * (o.dead ? 1 : 1 + (Math.random() - 0.5) * 0.05); g.gain.value = (o.v == null ? 1 : o.v) * (o.dead ? 1 : 0.9 + Math.random() * 0.2); p.pan.value = clamp(o.pan || 0, -1, 1); if (o.to != null) { p.pan.setValueAtTime(clamp(o.pan || 0, -1, 1), when); p.pan.linearRampToValueAtTime(clamp(o.to, -1, 1), when + s.buffer.duration); } s.connect(g); g.connect(p); p.connect(to); s.g = g; s.start(when, o.from || 0); if (ctx === C) kick(s, (when - ctx.currentTime) * 1000, o.v == null ? 1 : o.v); return s; };
  const now = (name, o) => { if (!on) return; wake(); if (!C || !bank) return; voice(C, dry, bank, name, C.currentTime, o); };

  /* a run of sounds on somebody else's clock. zero: when, on the page's own time (performance.now), its 0 was. What is heard is late by
     what the speakers take, so it is sent that much sooner. gone(): the picture went away before it was over, so the rest is dropped */
  const run = (list, zero, gone) => { if (!on || !list.length || !ready()) return; const over = zero + Math.max(...list.map((q) => q[1])), lag = Math.min(0.25, C.outputLatency || C.baseLatency || 0), t = C.currentTime, p = performance.now(), v = [];
    list.forEach(([name, at, o]) => { const w = t + (zero + at - p) / 1000 - lag; if (w < t - (o && o.must ? 0.25 : 0.12) && !(o && o.long)) return; /* must: what opens a run is worth having late, behind a board that took a breath to build */ const late = Math.max(0, t - w); const s = voice(C, dry, bank, name, Math.max(t, w), o && o.long ? { ...o, from: late } : o); if (s) { s.at = Math.max(t, w); v.push(s); } });
    const G = { /* what has not been heard yet is dropped, what has begun is let finish */ drop() { v.forEach((s) => { if (s.at > C.currentTime) try { s.stop(); } catch (e) {} }); G.end(); }, stop() { v.forEach((s) => { try { s.stop(); } catch (e) {} }); G.end(); }, end() { clearInterval(iv); groups.delete(G); } }, iv = setInterval(() => { if (gone && performance.now() < over && gone()) G.stop(); else if (performance.now() > over) G.end(); }, 60); groups.add(G); return G; };
  // an animation's clock; it starts on the frame it is first drawn, not when it is asked for
  const onClock = (a, f) => { if (!on) return; wake(); a.ready.then(() => { if (a.startTime == null) return; f(performance.now() - (document.timeline.currentTime - a.startTime)); }).catch(() => {}); };
  const panOf = (e) => { const r = e.getBoundingClientRect(); return clamp(((r.left + r.width / 2) / innerWidth * 2 - 1) * 0.45, -0.45, 0.45); };

  root.SND = {
    get on() { return on; },
    /* a card's turn (fo.js). It leaves the wall, is edge-on at 0.43 of the way (0.57 going back), touches down at nine tenths and settles. The
       steam (fx.js) shows from just after edge-on. Closing, the opened card breaks up first */
    turn({ tile, opening, land, dur, clock, steam }) { const pan = panOf(tile); onClock(clock, (z) => { const t0 = opening ? 0 : dur - land; run([['lift', t0 + 30, { pan, v: opening ? 1 : 0.7 }], ['flick', t0 + land * (opening ? 0.43 : 0.57) - 101, { pan, dead: 1, v: opening ? 1 : 0.85 }], ...(steam ? [['sparkle', t0 + land * (opening ? 0.43 : 0.57) + 35, { pan: pan * 0.6, dead: 1, v: opening ? 1 : 0.75 }]] : []), [opening ? 'land' : 'back', t0 + land * 0.9 - 6, { pan }]], z, () => !clock.effect.target.isConnected); }); },
    /* what a device does once it has landed (acts.js): its own list, [sound, ms since landing, { x across the card 0 to 1, v how loud }] */
    act({ tile, cues, t0, clock }) { const r = tile.getBoundingClientRect(); onClock(clock, (z) => run(cues.map(([n, at, o = {}]) => [n, t0 + at, { ...o, pan: clamp(((r.left + r.width * (o.x == null ? 0.5 : o.x)) / innerWidth * 2 - 1) * 0.5, -0.5, 0.5) }]), z, () => !clock.effect.target.isConnected)); },
    /* the 3D move (fly.js), timed off the clip itself. up and down: [ms, 0 to 1 across the board, its share of the board] for each card */
    fly({ video, up, down, left, width }) { if (!on) return null; wake(); let G = null, off = false; const at = (x) => clamp(((left + width * x) / innerWidth * 2 - 1) * 0.6, -0.6, 0.6), few = (L, n) => L.slice().sort((a, b) => b[2] - a[2]).slice(0, n);
      const go = (zero) => { if (off) return; const last = Math.max(...down.map((q) => q[0])); G = run([['fly', 0, { pan: at(0.5) * 0.4, long: 1, dead: 1 }], ...few(up, 5).map(([t, x, s]) => ['block', t, { pan: at(x), v: 0.42, rate: 1.06 - Math.min(0.14, s * 0.5) }]), ...few(down, 8).map(([t, x, s]) => ['block', t, { pan: at(x), v: 0.62 + s, rate: 1.04 - Math.min(0.16, s * 0.5) }]), ['ground', last, { pan: at(0.5) * 0.5 }]], zero); };
      const first = () => go(performance.now() - video.currentTime * 1000 / (video.playbackRate || 1)); if (video.requestVideoFrameCallback) video.requestVideoFrameCallback((_, m) => go((m.expectedDisplayTime || performance.now()) - m.mediaTime * 1000 / (video.playbackRate || 1))); else video.addEventListener('playing', first, { once: true }); return { stop() { off = true; if (G) G.stop(); } }; },
    /* a slide of a case study (sb.js): from one to the next, out of the front board or back to it. cards: [ms it has as good as arrived, 0 to 1
       across the board, its share of the board]; the biggest seats, three of the rest tick. slip: when the old one goes; dir: which way it all
       moves. On to the next before this one is down: what is left of it is dropped */
    slide({ cards, slip = 0, dir = 1, left, width, clock, v = 1 }) { if (!cards.length) return; const n = ++sn; if (SL) { SL.drop(); SL = null; } const at = (x) => clamp(((left + width * x) / innerWidth * 2 - 1) * 0.5, -0.5, 0.5), L = cards.slice().sort((a, b) => b[2] - a[2]), big = L[0], T = []; 
      L.slice(1).sort((a, b) => a[0] - b[0]).forEach((q) => { if (T.length < 3 && T.concat([big]).every((r) => Math.abs(r[0] - q[0]) > 34)) T.push(q); });
      onClock(clock, (z) => { if (n !== sn) return; SL = run([['slip', slip, { pan: at(0.5 + 0.35 * dir), to: at(0.5 - 0.35 * dir), v, must: 1 }], ...T.map(([ms, x, s]) => ['tick', ms, { pan: at(x), v: v * (0.7 + Math.min(0.3, s * 2)), rate: 1.08 - Math.min(0.16, s) }]), ['seat', big[0], { pan: at(big[1]), v, rate: dir > 0 ? 1 : 0.94 }]], z, () => !clock.effect.target.isConnected); }); },
    /* a swipe on a phone (sb-phone.js), one sound at a time as the slide passes: slip, tick, seat. A sound card still waking says nothing, or the whole swipe would be heard at once */
    swipe(name, { dir = 1, x = 0.5, v = 1 } = {}) { if (!on) return; wake(); if (!C || C.state !== 'running') return; now(name, { pan: (x - 0.5) * 0.6, v, rate: (name === 'slip' ? 1.05 : 1) * (dir > 0 ? 1 : 0.94) }); },
    /* a phone's strip going over from the index to the glass or back (phone-tab.js): the same sheet, sideways, and it seats. Let go of by a finger it
       is already moving and is there sooner (the two curves are phone-tab.css's) */
    across({ dir, flung }) { if (!on) return; ++sn; if (SL) { SL.drop(); SL = null; } wake(); const z = performance.now(); SL = run([['sheet', flung ? 0 : 95, { pan: 0.4 * dir, to: -0.4 * dir, v: 0.85, must: 1 }], ['seat', flung ? 235 : 430, { v: 0.75, rate: dir > 0 ? 0.96 : 0.9 }]], z); },
    /* the right side of the homepage (crossref2.js). up: a shelf's paper rises, seats, and its pictures tick in (pics, as cards above); else it
       lowers again. lit: a hover had already put it there, so the click only seats it */
    sheet({ up, lit, pics = [], left, width, clock }) { if (!on) return; const n = ++sn, mid = clamp(((left + width / 2) / innerWidth * 2 - 1) * 0.5, -0.5, 0.5), at = (x) => clamp(((left + width * x) / innerWidth * 2 - 1) * 0.5, -0.5, 0.5); if (SL) { SL.drop(); SL = null; } const T = [];
      pics.sort((a, b) => a[0] - b[0]).forEach((q) => { if (T.length < 3 && T.every((r) => q[0] - r[0] > 34)) T.push(q); });
      const L = lit ? [['seat', 50, { pan: mid, v: 0.7 }]] : up ? [['sheet', 0, { pan: mid, must: 1 }], ['seat', 235, { pan: mid, rate: 0.94 }], ...T.map(([ms, x, s]) => ['tick', Math.max(280, ms), { pan: at(x), rate: 1.08 - Math.min(0.16, s) }])] : [['sheet', 50, { pan: mid, v: 0.7, rate: 0.95 }], ['seat', 350, { pan: mid, v: 0.6, rate: 0.88 }]];
      if (clock) onClock(clock, (z) => { if (n === sn) SL = run(L, z); }); else { wake(); SL = run(L, performance.now()); } },
    /* a study's hero as it loads (tx.js, the lamps). to(p): how far it has loaded, 0 to 1, which is how far across the lamps are lit; over(ms): they
       swell into the photo in that time, and the last ones go out in a little poof */
    hero(el) { let n = 0; const pan = (x) => { const r = el.getBoundingClientRect(); return clamp(((r.left + r.width * x) / innerWidth * 2 - 1) * 0.5, -0.5, 0.5); }; return {
      to(p) { const k = Math.floor(p * 15); if (k <= n) return; n = k; if (on && p < 1) now('lamp', { pan: pan(k / 15), v: 0.7 + 0.3 * p }); },
      over(ms) { if (on) { wake(); run([['ripple', 0, { pan: pan(0.5), dead: 1, rate: 600 / ms, must: 1 }], ['sparkle', ms * 0.88, { pan: pan(0.85), dead: 1, v: 0.85 }]], performance.now(), () => !el.isConnected); } } }; },
    set(v) { if (v === on) return; if (v) { on = true; wake(); if (!C) { mem.set(on); show(); return; } master.gain.cancelScheduledValues(0); master.gain.setTargetAtTime(vol * LEVEL, C.currentTime, 0.004); make().then(() => now('on', { dead: 1, pan: panOf(sw || document.body) })); } else if (!C) on = false; else { now('off', { dead: 1, pan: panOf(sw || document.body) }); on = false; groups.forEach((g) => g.stop()); master.gain.setTargetAtTime(0, C.currentTime + 0.17, 0.02); clearTimeout(idle); idle = setTimeout(() => C.suspend().catch(() => {}), 600); } mem.set(on); show(); },
    /* the homepage's reel (reel.js), the one thing that is heard because it was asked for: on its own button, also with the site's sounds off.
       at(): one sound at a time on the page's clock, so the caller can follow a film that stalls. over(): something else ended it */
    solo({ button, over }) { const v = []; let G = null, B = null, live = true, tune = null; solo = button; clearTimeout(idle); wake(); if (C && !on) { master.gain.cancelScheduledValues(0); master.gain.setTargetAtTime(vol * LEVEL, C.currentTime, 0.004); }
      Promise.all([make(), makeReel()]).then(([, b]) => { B = { ...bank, ...b }; });
      const pan = () => { const r = button.parentNode.getBoundingClientRect(); return (x) => clamp(((r.left + r.width * x) / innerWidth * 2 - 1) * 0.6, -0.6, 0.6); }; const at = pan();
      const quiet = (q) => { if (!tune) return; const t = C.currentTime, g = tune.g.gain; g.cancelAndHoldAtTime ? g.cancelAndHoldAtTime(t) : g.cancelScheduledValues(t); g.setTargetAtTime(0, t, q); tune.stop(t + q * 7); tune = null; };
      const hush = () => { const t = C ? C.currentTime : 0; quiet(0.03); v.splice(0).forEach((q) => { try { if (q.at > t) q.stop(); else if (q.long) { const g = q.g.gain; g.cancelAndHoldAtTime ? g.cancelAndHoldAtTime(t) : g.cancelScheduledValues(t); g.setTargetAtTime(0, t, 0.05); q.stop(t + 0.3); } } catch (e) {} }); };
      G = { stop() { if (live) { G.end(); over(); } }, end() { if (!live) return; live = false; hush(); groups.delete(G); if (solo === button) solo = false; if (!on && C) { master.gain.setTargetAtTime(0, C.currentTime + 0.35, 0.03); clearTimeout(idle); idle = setTimeout(() => { if (!on && !solo) C.suspend().catch(() => {}); }, 900); } },
        /* the finished song, laid under the film: zero, when the film's first frame was (performance.now); from, where the song begins in the file. Called on every frame:
           it starts the first time, and is only moved if it is a good way off for several frames running, which is a film that stopped for the network */
        sing(buf, zero, from) { if (!live || !C || !master) return; const z = C.currentTime + (zero - performance.now() - G.lag) / 1000; if (tune) { tune.off = Math.abs(z - tune.z) > 0.04 ? (tune.off || 0) + 1 : 0; if (tune.off < 8) return; quiet(0.004); }
          const s = C.createBufferSource(), g = C.createGain(), w = Math.max(C.currentTime + 0.02, z); if (w - z > buf.duration - from) return; s.buffer = buf; g.gain.setValueAtTime(0, w); g.gain.linearRampToValueAtTime(1 / LEVEL, w + 0.008); s.connect(g); g.connect(master); s.start(w, from + w - z); s.g = g; s.z = z; tune = s; },
        beat(ms, x) { kick({ addEventListener() {} }, ms - performance.now(), x); }, // the speaker on the button moves with it
        get ready() { return !!(B && C && C.state === 'running'); }, get lag() { return C ? Math.min(0.25, C.outputLatency || C.baseLatency || 0) * 1000 : 0; }, hush,
        at(name, ms, { x = 0.5, to, v: vol1 = 1, rate = 1, long, dead, len, pull } = {}) { if (!live || !B || !C) return; const w = C.currentTime + (ms - performance.now() - G.lag) / 1000, late = C.currentTime - w; if (late > 0.06 && !long) return; const s = voice(C, dry, B, name, Math.max(C.currentTime, w), { pan: long && !dead ? at(x) * 0.4 : at(x), to: to == null ? null : at(to), v: vol1, rate, dead: long || dead ? 1 : 0, from: long ? Math.max(0, late) : 0 }); if (s) { s.at = Math.max(C.currentTime, w); s.long = !!long; if (len) { const q = s.g.gain, z = Math.max(w + len, s.at + 0.02), f = q.value; if (pull) { q.setValueAtTime(f * 0.7, s.at); q.linearRampToValueAtTime(f * 1.5, z - 0.008); } else q.setValueAtTime(f, z - 0.008); q.linearRampToValueAtTime(0, z); s.stop(z + 0.01); } v.push(s); if (v.length > 160) v.splice(0, 60); } } };
      groups.add(G); return G; },
    makeReel: () => make().then(makeReel),
    /* for the bar and the checks */
    get icon() { return ICON; }, lab: { KITS, MAKE, graph, toBank, voice, LEVEL, play: now, get kit() { return kit; }, set kit(k) { if (k === kit && bank) return; kit = k; bank = toBank(null, MAKE(SR, k)); making = Promise.resolve(); if (C) desk(); }, get vol() { return vol; }, set vol(v) { vol = v; if (C && on) master.gain.value = v * LEVEL; }, get ctx() { return C; }, log: null },
  };

  /* ── the switch ── on the front of the first card and of the About card ("i say we put a sound toggle in the very first card too"), left of
     the card's button and round like it (/lab/switches.css). One setting, so both always show the same */
  const ICON = '<svg viewBox="0 0 16 16" aria-hidden="true"><path class="sw-s" d="M1.7 6.3h2.1L7 3.7v8.6L3.8 9.7H1.7z"/><path class="sw-w" d="M9.7 6a2.9 2.9 0 0 1 0 4"/><path class="sw-w sw-w2" d="M11.9 3.9a5.9 5.9 0 0 1 0 8.2"/><path class="sw-no sw-u" d="M2.7 2.7l10.6 10.6"/><path class="sw-no" d="M2.7 2.7l10.6 10.6"/></svg>';
  const SW = []; let sw = null; // sw: the one last pressed, which is where the click is heard
  const show = () => SW.forEach((e) => { e.classList.toggle('on', on); e.setAttribute('aria-checked', on); });
  const place = () => { const T = (root.BX && BX.tiles && BX.tiles.filter && BX.tiles.filter((e) => /^(lines|about)$/.test(e.dataset.g))) || []; if (T.length < 2) return false;
    T.forEach((t) => { if (SW.some((e) => e.parentNode === t)) return; const e = document.createElement('button'); e.type = 'button'; e.className = 'snd-sw'; e.title = 'Sound'; e.setAttribute('role', 'switch'); e.setAttribute('aria-label', 'Sound effects'); e.innerHTML = ICON; t.appendChild(e); SW.push(e); }); show(); return true; };
  let tries = 0; const boot = () => { if (!place() && ++tries < 200) setTimeout(boot, 100); }; boot(); addEventListener('resize', () => setTimeout(place, 500));
  // before the card's own click (live-bridge.js), or the card would open
  addEventListener('click', (e) => { const s = e.target.closest && e.target.closest('.snd-sw'); if (!s || s.classList.contains('cvr-sw')) return; e.preventDefault(); e.stopImmediatePropagation(); if (SW.includes(s)) { sw = s; SND.set(!on); } }, true);
  // a button gives under the finger. A card that is about to turn has its own sound
  const press = (e) => { const b = e.target.closest && e.target.closest('button, a[href], [role=button], summary, #bx > .tile.open .e, #stage .shelf .xk-it'); if (b && !b.closest('.snd-sw, .dk-sw, .snd-lab') && !b.disabled) now('press', { pan: panOf(b) }); };
  // a finger on a button may be about to pull the page along, so there it is the tap that is heard, when it turns out to be one
  let finger = false; // asked of the press and not of the click: an iPhone's click does not always say
  addEventListener('pointerdown', (e) => { if (!on || e.button) return; wake(); finger = e.pointerType === 'touch'; if (!finger) press(e); }, { capture: true, passive: true });
  addEventListener('click', (e) => { if (on && (e.isTrusted || e.finger) /* handed on by tap.js */ && finger && !e.target.closest?.('#bx > .tile:not(.open)')) press(e); }, { capture: true, passive: true });
  addEventListener('keydown', (e) => { if (on && !e.repeat) wake(); }, { capture: true, passive: true });
  document.addEventListener('visibilitychange', () => { if (document.hidden && C) { groups.forEach((g) => g.stop()); C.suspend().catch(() => {}); } });
  addEventListener('click', () => { if (on && (!C || C.state !== 'running')) wake(); }, { capture: true, passive: true }); // Safari may not count the press as a touch, only the click
  { const go = () => (root.requestIdleCallback || ((f) => setTimeout(f, 800)))(() => { if (on) make(); }, { timeout: 4000 }); if (document.readyState === 'complete') go(); else addEventListener('load', go, { once: true }); }
  if (LAB) { const s = document.createElement('script'); s.src = '/lab/sound/sound-lab.js'; document.head.appendChild(s); }
})(typeof window !== 'undefined' ? window : globalThis);
