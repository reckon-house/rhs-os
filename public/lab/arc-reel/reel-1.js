/* A.R.C.'s case-study reel (27 Oct 2026, his "applying that style to some
   of the video demos we have at the top of case studies ... a blend of the
   homepage sizzle and a saas style product walk through").

   The homepage film's grammar (cut twelve: a word out of a huge letter into
   rows of itself, the press, the drum, chapter breaks way out over an index
   in depth, curved wires drawn on and off, black as punctuation, nothing at
   rest) crossed with a walk through the app: its own recordings playing in
   phones that float over the Sample Home's rooms and items, wires naming
   what each screen does. Thirty seconds on the film's 120 BPM grid (q counts
   sixteenths of 125 ms), three chapters from the study's own title:
     0–8      the cover picture, diving into the kitchen on its phone
     8–22     ARCHIVE. out of a huge letter, the kitchen in it, then rows of
              the word, two waves of pictures, the rows away
     19–56    the scan: a phone over the living room, the photo it takes,
              wires to what it finds, the finds filed in the room
     52–80    way out over the whole home, Furniture and Artwork routes,
              down into the Ready card
     80–95    READY. pressed over the prints, a shutter
     93–130   the dashboard and the coverage in two phones
     128–156  way out again, Electronics and Decor, down into the Cloud card
     156–172  the drum lands, CLOUD. rises in black as windows onto the
              third stop, and the field zooms through it
     166–200  the item, its documents and the report in three phones
     198–224  out over everything, then down between the rooms to dark
     224–240  the lockup reversed out of black
   Every frame is a function of q, drawn on one canvas, so the bench can
   scrub it and a render can seek it frame by frame (seek waits for the
   films). Lab only; the reel the study runs is still arc-sizzle. */
(() => {
  const BASE = "/lab/arc-reel/", VID = "/lab/arc-sizzle/vid/";
  const S = 125, LEN = 240;
  const SANS = "'Avenir Next', 'Helvetica Neue', Arial, sans-serif";
  const CREAM = "#F2EDE4", LINE = "#F1F0EE", GREY = "#9A9282";
  const MARKS = [
    { name: "cover", q: 0 }, { name: "archive", q: 8 }, { name: "scan", q: 19.5 }, { name: "home", q: 52 },
    { name: "ready", q: 80 }, { name: "dashboard", q: 93 }, { name: "home", q: 128 }, { name: "cloud", q: 156 },
    { name: "documents", q: 166 }, { name: "everything", q: 198 }, { name: "lockup", q: 224 },
  ];

  const cl = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
  const mix = (a, b, t) => a + (b - a) * t;
  const sp = (q, a, b) => cl((q - a) / (b - a));
  const bez = (x1, y1, x2, y2) => (x) => {
    if (x <= 0) return 0; if (x >= 1) return 1;
    let t = x;
    for (let i = 0; i < 8; i++) { const u = 1 - t, f = 3 * x1 * t * u * u + 3 * x2 * t * t * u + t * t * t - x, d = 3 * x1 * u * u + 6 * (x2 - x1) * t * u + 3 * (1 - x2) * t * t; if (Math.abs(d) < 1e-6) break; t = cl(t - f / d); }
    const u = 1 - t; return 3 * y1 * t * u * u + 3 * y2 * t * t * u + t * t * t;
  };
  const RISE = bez(0.16, 1, 0.3, 1);       /* the site's rise */
  const RE8 = bez(0.7, 0, 0.15, 1);        /* the faux reel's curve */
  const PULL = bez(0.45, 0, 0.2, 1);       /* the site's swipe */
  const PUNCH = bez(0.12, 0.9, 0.2, 1);    /* the press */
  const IO = bez(0.65, 0, 0.35, 1);
  const OUT = bez(0.2, 0.7, 0.2, 1);
  const POP = bez(0.3, 1.6, 0.45, 1);
  /* cut twelve's: glide eases from full speed to e^-k of it, land is the damped approach from rest */
  const glide = (k) => (u) => (1 - Math.exp(-k * u)) / (1 - Math.exp(-k));
  const land = (k) => (u) => (1 - Math.exp(-k * u) * (1 + k * u)) / (1 - Math.exp(-k) * (1 + k));
  const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const colAt = (stops, q) => {
    let i = 0; while (i < stops.length - 2 && q > stops[i + 1][0]) i++;
    const [q0, a] = stops[i], [q1, b] = stops[i + 1], t = sp(q, q0, q1), A = rgb(a), B = rgb(b);
    return "rgb(" + A.map((v, j) => Math.round(mix(v, B[j], t))).join(",") + ")";
  };
  /* Fritsch–Carlson: monotone between keys, so a camera never overshoots a
     key; s0 and s1 are the speeds it starts and ends at */
  const pchip = (pts, s0 = 0, s1 = 0) => {
    const n = pts.length, x = pts.map((p) => p[0]), y = pts.map((p) => p[1]), h = [], d = [], m = [];
    for (let i = 0; i < n - 1; i++) { h[i] = x[i + 1] - x[i]; d[i] = (y[i + 1] - y[i]) / h[i]; }
    m[0] = s0; m[n - 1] = s1;
    for (let i = 1; i < n - 1; i++) {
      if (d[i - 1] * d[i] <= 0) m[i] = 0;
      else { const w1 = 2 * h[i] + h[i - 1], w2 = h[i] + 2 * h[i - 1]; m[i] = (w1 + w2) / (w1 / d[i - 1] + w2 / d[i]); }
    }
    return (q) => {
      if (q <= x[0]) return y[0] + m[0] * (q - x[0]);
      if (q >= x[n - 1]) return y[n - 1] + m[n - 1] * (q - x[n - 1]);
      let i = 0; while (q > x[i + 1]) i++;
      const t = (q - x[i]) / h[i], t2 = t * t, t3 = t2 * t;
      return (2 * t3 - 3 * t2 + 1) * y[i] + (t3 - 2 * t2 + t) * h[i] * m[i] + (-2 * t3 + 3 * t2) * y[i + 1] + (t3 - t2) * h[i] * m[i + 1];
    };
  };
  /* a camera move: keys [q, look x, y, z (in field widths), log zoom, tilt, turn, spin] */
  const CH = ["lx", "ly", "lz", "ls", "rx", "ry", "rz"];
  const cam = (keys, ends = {}) => {
    const f = {}; CH.forEach((c, j) => { const e = ends[c] || [0, 0]; f[c] = pchip(keys.map((k) => [k[0], k[j + 1]]), e[0], e[1]); });
    return (q) => { const o = {}; for (const c of CH) o[c] = f[c](q); return o; };
  };
  const loadImg = (src) => new Promise((res) => {
    const im = new Image(); im.decoding = "async";
    im.onload = () => (im.decode ? im.decode().catch(() => {}) : Promise.resolve()).then(() => res(im));
    im.onerror = () => res(null); im.src = src;
  });

  const mount = async (box, opt = {}) => {
    const W = Math.round(opt.w || box.clientWidth), H = Math.round(opt.h || box.clientHeight);
    const DPR = opt.dpr || Math.min(2, window.devicePixelRatio || 1), RENDER = !!opt.render;
    const U = W, F = 1.4 * H, u = (v) => v * U;
    const cv = document.createElement("canvas"); cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR);
    cv.className = "arcreel"; cv.style.cssText = "position:absolute;inset:0;width:100%;height:100%;display:block;background:#000";
    box.appendChild(cv);
    const g = cv.getContext("2d");
    const scratch = () => { const c = document.createElement("canvas"); c.width = cv.width; c.height = cv.height; return c.getContext("2d"); };
    const o = scratch(), o2 = scratch();
    for (const x of [g, o, o2]) { x.imageSmoothingEnabled = true; x.imageSmoothingQuality = "high"; }
    const hid = document.createElement("div"); hid.style.cssText = "position:absolute;left:0;top:0;width:1px;height:1px;overflow:hidden;opacity:0;pointer-events:none";
    box.appendChild(hid);

    /* ── what it is made of ── */
    const big = W * DPR > 1000 ? "@2400" : "@1600";
    const PICS = {
      cover: "/lab/board-thumbs/hp/rhs-arc-app-project-select-phone.webp",
      kitchen: BASE + "img/kitchen.webp", living: BASE + "img/scan-living.webp",
      select: BASE + "img/select" + big + ".webp", leather: BASE + "img/leather" + big + ".webp", vinyl: BASE + "img/vinyl" + big + ".webp",
      multi: BASE + "img/multi" + big + ".webp", three: BASE + "img/three" + big + ".webp", cards: BASE + "img/cards" + big + ".webp",
      lockup: BASE + "img/lockup.svg",
    };
    /* the Sample Home's own rooms, the Midjourney pictures the demo was built on */
    for (const k of ["patio", "patio2", "game", "family", "master", "garage", "teenb", "teeng"]) PICS[k] = BASE + "img/room-" + k + ".webp";
    const CLIPS = ["scan", "home", "cover", "item", "docs", "reports"];
    const vidOf = (k) => new Promise((res) => {
      const v = document.createElement("video"); v.muted = true; v.playsInline = true; v.preload = "auto"; v.setAttribute("muted", "");
      let done = false; const ok = () => { if (!done) { done = true; res(v); } };
      v.addEventListener("loadeddata", ok, { once: true }); v.addEventListener("error", ok, { once: true }); setTimeout(ok, 12000);
      v.src = VID + k + "@880.mp4"; hid.appendChild(v); v.load();
    });
    const [home, ims, items, vids, posters] = await Promise.all([
      fetch(BASE + "home.json").then((r) => r.json()),
      Promise.all(Object.entries(PICS).map(([k, s]) => loadImg(s).then((im) => [k, im]))).then((a) => Object.fromEntries(a)),
      Promise.all(Array.from({ length: 22 }, (_, i) => loadImg(BASE + "img/i/p" + i + ".webp"))),
      Promise.all(CLIPS.map(vidOf)),
      Promise.all(CLIPS.map((k) => loadImg(VID + k + "@880.webp"))),
      document.fonts ? Promise.all([600, 500].map((w) => document.fonts.load(w + " 40px 'Avenir Next'"))).catch(() => {}) : null,
    ]);
    /* each picture with its halvings, so a small draw samples a small copy */
    const mipOf = (im) => {
      if (!im) return null;
      const w0 = im.naturalWidth || im.width, h0 = im.naturalHeight || im.height, L = [im];
      let w = w0, h = h0, src = im;
      while (w > 120) {
        w = Math.round(w / 2); h = Math.round(h / 2);
        const c = document.createElement("canvas"); c.width = w; c.height = h; const x = c.getContext("2d"); x.imageSmoothingQuality = "high"; x.drawImage(src, 0, 0, w, h); L.push(c); src = c;
      }
      return { L, w: w0, h: h0 };
    };
    const MB = {}; for (const k of Object.keys(PICS)) if (k !== "lockup") MB[k] = mipOf(ims[k]);
    const MI = items.map(mipOf);
    /* draws the part (sx, sy, sw, sh) of a picture, in its own pixels, into (x, y, w, h) where a unit is s pixels of the field */
    const blit = (x0, M, sx, sy, sw, sh, x, y, w, h, s) => {
      if (!M) return;
      const need = (w * s * DPR) / sw; let i = 0;
      while (i < M.L.length - 1 && Math.pow(0.5, i + 1) >= need) i++;
      const c = M.L[i], f = (c.width || c.naturalWidth) / M.w;
      x0.drawImage(c, sx * f, sy * f, sw * f, sh * f, x, y, w, h);
    };
    /* the crop of a picture that covers a w by h box, zoomed z about (cx, cy) of it */
    const crop = (M, w, h, z = 1, cx = 0.5, cy = 0.5) => {
      const k = Math.max(w / M.w, h / M.h) * z, sw = w / k, sh = h / k;
      return [cl(M.w * cx - sw / 2, 0, M.w - sw), cl(M.h * cy - sh / 2, 0, M.h - sh), sw, sh];
    };
    /* a picture covering the field, zoomed z, moved fx and fy of the field */
    const cover = (x0, M, z = 1, fx = 0, fy = 0, cx = 0.5, cy = 0.5) => {
      const k = Math.max(W / M.w, H / M.h) * z, w = M.w * k, h = M.h * k;
      const left = W / 2 - cx * w + fx * W, top = H / 2 - cy * h + fy * H;
      blit(x0, M, 0, 0, M.w, M.h, left, top, w, h, 1);
    };

    /* ── the words: laid out across the field, and for the knockouts the
       point deepest in a stroke, where a zoom through the letters passes ── */
    const koOf = (word, deep, inChar) => {
      const chars = [...word], txt = chars.join(""), c = document.createElement("canvas"); c.width = W; c.height = H;
      const x = c.getContext("2d"), font = (px) => "600 " + px.toFixed(1) + "px " + SANS, ls = (px) => (-0.02 * px).toFixed(2) + "px";
      x.font = font(100); x.letterSpacing = ls(100); const m0 = x.measureText(txt);
      const size = Math.min((100 * W * 0.88) / m0.width, (100 * H * 0.36) / m0.actualBoundingBoxAscent);
      x.font = font(size); x.letterSpacing = ls(size); x.textAlign = "left"; x.textBaseline = "alphabetic";
      const m = x.measureText(txt), asc = m.actualBoundingBoxAscent, desc = m.actualBoundingBoxDescent;
      const left = (W - m.width) / 2, base = H / 2 + (asc - desc) / 2 - H * 0.035, xs = chars.map((_, i) => left + x.measureText(txt.slice(0, i)).width);
      const K = { chars, txt, xs, base, asc, desc, pad: size * 0.08, font: font(size), sp: ls(size), size, w: m.width, ox: W / 2, oy: H / 2, smax: 30 };
      if (!deep) return K;
      x.fillStyle = "#000"; chars.forEach((ch, i) => x.fillText(ch, xs[i], base));
      const a = x.getImageData(0, 0, W, H).data, N = W * H, d = new Float32Array(N);
      for (let i = 0; i < N; i++) d[i] = a[i * 4 + 3] > 127 ? 1e9 : 0;
      for (let y = 0; y < H; y++) for (let X = 0; X < W; X++) { const i = y * W + X; if (!d[i]) continue; let v = d[i]; if (X > 0) v = Math.min(v, d[i - 1] + 3); if (y > 0) { v = Math.min(v, d[i - W] + 3); if (X > 0) v = Math.min(v, d[i - W - 1] + 4); if (X < W - 1) v = Math.min(v, d[i - W + 1] + 4); } d[i] = v; }
      for (let y = H - 1; y >= 0; y--) for (let X = W - 1; X >= 0; X--) { const i = y * W + X; if (!d[i]) continue; let v = d[i]; if (X < W - 1) v = Math.min(v, d[i + 1] + 3); if (y < H - 1) { v = Math.min(v, d[i + W] + 3); if (X < W - 1) v = Math.min(v, d[i + W + 1] + 4); if (X > 0) v = Math.min(v, d[i + W - 1] + 4); } d[i] = v; }
      const x0 = inChar != null ? xs[inChar] : 0, x1 = inChar != null ? xs[inChar + 1] || W : W;
      let top = 0; for (let i = 0; i < N; i++) { const X = i % W; if (X >= x0 && X < x1 && d[i] > top) top = d[i]; }
      let at = 0, near = Infinity;
      for (let i = 0; i < N; i++) { const X = i % W; if (X < x0 || X >= x1 || d[i] < top * 0.85) continue; const y = (i - X) / W, q = (X - W / 2) ** 2 + (y - H * 0.465) ** 2; if (q < near) { near = q; at = i; } }
      K.ox = at % W; K.oy = (at - K.ox) / W;
      const r = Math.max(4, (d[at] / 3) * 0.9), far = Math.max(...[[0, 0], [W, 0], [0, H], [W, H]].map(([X, y]) => Math.hypot(X - K.ox, y - K.oy)));
      K.smax = Math.max(2, (far / r) * 1.1);
      return K;
    };
    /* the word as a pattern: rows a ninth of the field tall (the homepage's
       are a sixth and a half of a wider field), the capitals seven tenths of
       a row, every other row half a word along */
    const pat = (K, div = 9) => {
      const band = H / div, sc = (band * 0.7) / K.asc, pitch = sc * (K.w + K.size * 0.3), yc = K.base - K.asc / 2, rows = [];
      for (let k = Math.floor((band / 2 - yc) / band); yc + k * band - band / 2 < H; k++)
        rows.push({ k, y0: Math.round(yc + k * band - band / 2), y1: Math.round(yc + k * band + band / 2), dir: k % 2 ? -1 : 1, ph: k % 2 ? pitch / 2 : 0 });
      const n = Math.ceil(W / pitch) + 2, xs = []; for (let i = -n; i <= n + 1; i++) xs.push(i * pitch);
      return { band, sc, pitch, yc, rows, xs };
    };
    const KA = koOf("ARCHIVE.", true), PA = pat(KA), KR = koOf("READY."), KC = koOf("CLOUD.", true, 1);

    /* ── the Sample Home, as the app has it: four rooms a row, each its
       picture, its name and its items; the living room keeps five open rows
       at its head for what the scan finds ── */
    const CW = u(0.56), PIT = u(0.66), RPH = u(0.42), HEAD = u(0.56), ROW = u(0.082), R2 = u(2.56), CHh = (CW * H) / W, TH = u(0.062);
    const FINDS = [
      { name: "Leather Sofa", cat: "Furniture", dot: [0.17, 0.75] },
      { name: "Armchairs (Pair)", cat: "Furniture", dot: [0.86, 0.8] },
      { name: "Coffee Table", cat: "Furniture", dot: [0.56, 0.79] },
      { name: "Area Rug", cat: "Textiles", dot: [0.37, 0.93] },
      { name: "Abstract Wall Art", cat: "Decor", dot: [0.565, 0.36] },
    ];
    const rooms = home.rooms.map((r, i) => ({ ...r, col: i % 4, row: i < 4 ? 0 : 1, items: [] }));
    const roomOf = (n) => rooms.find((r) => r.name === n);
    const living = roomOf("Living Room");
    FINDS.forEach((f, i) => living.items.push({ name: f.name, cat: f.cat, find: i }));
    for (const it of home.items.slice().sort((a, b) => a.id - b.id)) rooms.find((r) => r.id === it.room).items.push({ name: it.name.replace(/\d+$/, "").trim(), cat: it.cat, pic: +it.pic.slice(1) });
    let MH = 0; for (const r of rooms) MH = Math.max(MH, r.row * R2 + HEAD + r.items.length * ROW);
    const MW = 3 * PIT + CW, X0 = -MW / 2, Y0 = -MH / 2;
    for (const r of rooms) {
      r.x = X0 + r.col * PIT; r.y = Y0 + r.row * R2; r.pic = +r.pic.slice(1);
      r.items.forEach((it, j) => { it.x = r.x; it.y = r.y + HEAD + (j + 0.5) * ROW; it.room = r; });
    }
    /* the case study's pictures, a card each under six rooms' items, the field's own shape */
    const CARDS = [["select", "Kitchen"], ["vinyl", "Family Room"], ["leather", "Patio"], ["multi", "Garage"], ["three", "Bedroom 3"], ["cards", "Bedroom 2"]].map(([k, n]) => {
      const r = roomOf(n); return { k, x: r.x + CW / 2, y: r.y + HEAD + r.items.length * ROW + u(0.07) + CHh / 2 };
    });
    const cardOf = (k) => CARDS.find((c) => c.k === k);
    const ROOMPIC = { Kitchen: "kitchen", "Family Room": "family", Patio: "patio", Garage: "garage", "Bedroom 3": "teenb", "Bedroom 2": "teeng" };

    /* the phones: the arc-sizzle device (462 by 978, an 11 pixel bezel, the
       recordings 880 by 1912), each lifting out of the home for its stop to
       a field width or so above it and settling back into it, shrinking
       away, as the camera leaves (up: rising from, risen by, sinking from,
       gone by) */
    const PW = u(0.36), PK = PW / 462, PHt = 978 * PK, SW = 440 * PK, SH = 956 * PK;
    const PH = {};
    [
      { k: "scan", x: -0.42, y: -1.95, z: 1.0, rz: 0, play: [19.5, 0, 1], up: [-2, -1, 53, 58] },
      { k: "home", x: 0.12, y: 1.32, z: 1.0, rz: 0, play: [93, 0, 0.75], up: [84, 92, 129, 136] },
      { k: "cover", x: 0.6, y: 1.42, z: 1.06, rz: 0, play: [104, 0.6, 1], up: [84, 92, 129.5, 136.5] },
      { k: "item", x: -0.95, y: -0.15, z: 1.0, rz: -0.05, play: [166, 0.4, 1], up: [154, 162, 199, 206] },
      { k: "docs", x: -0.52, y: -0.2, z: 1.06, rz: 0, play: [166, 0.2, 1], up: [154, 162, 199.5, 206.5] },
      { k: "reports", x: -0.09, y: -0.15, z: 1.0, rz: 0.05, play: [170, 1.5, 1], up: [154, 162, 200, 207] },
    ].forEach((p) => { const i = CLIPS.indexOf(p.k); PH[p.k] = { ...p, x: u(p.x), y: u(p.y), z: u(p.z), v: vids[i], poster: posters[i] }; });
    const PHS = Object.values(PH);
    const upOf = (p, q) => IO(sp(q, p.up[0], p.up[1])) * (1 - IO(sp(q, p.up[2], p.up[3])));
    const tOf = (p, q) => { const [q0, t0, r] = p.play, d = (p.v && p.v.duration) || 99; return Math.min(d - 0.05, t0 + (Math.max(0, q - q0) * S * r) / 1000); };
    /* a point on a phone, (fx, fy) of its screen or (lx, ly) off its middle, in the world */
    const onPh = (p, lx, ly) => { const c = Math.cos(p.rz), s = Math.sin(p.rz); return [p.x + lx * c - ly * s, p.y + lx * s + ly * c, p.z]; };
    const onScr = (p, fx, fy) => onPh(p, (fx - 0.5) * SW, (fy - 0.5) * SH);
    /* the photo the scan takes, out of the phone onto its own plane behind it */
    const PS = u(0.72), PLANE = { x: u(-1.0), y: u(-1.92), z: u(0.5) };
    const dotAt = (f) => [PLANE.x + (f.dot[0] - 0.5) * PS, PLANE.y + (f.dot[1] - 0.5) * PS, PLANE.z];

    /* ── the camera: an orbit about a look point, its distance from the
       zoom; the home in the plane z = 0, the phones above it ── */
    const view = (c) => ({ lx: u(c.lx), ly: u(c.ly), lz: u(c.lz), E: F / Math.exp(c.ls), cx: Math.cos(c.rx), sx: Math.sin(c.rx), cy: Math.cos(c.ry), sy: Math.sin(c.ry), cz: Math.cos(c.rz), sz: Math.sin(c.rz) });
    const P = (V, x, y, z) => {
      const px = x - V.lx, py = y - V.ly, pz = z - V.lz;
      const ax = px * V.cz - py * V.sz, ay = px * V.sz + py * V.cz;
      const bx = ax * V.cy + pz * V.sy, bz = -ax * V.sy + pz * V.cy;
      const qy = ay * V.cx - bz * V.sx, qz = ay * V.sx + bz * V.cx, d = V.E - qz;
      if (d < F * 0.05) return null;
      const s = F / d; return [W / 2 + bx * s, H / 2 + qy * s, d, s];
    };
    /* a flat thing at (x, y, z) facing up, its x axis along (ux, uy): the affine that draws it, fitted at its middle */
    const AF = (V, x, y, z, ux, uy, hw, hh) => {
      const vx = -uy, vy = ux;
      const a = P(V, x + ux * hw, y + uy * hw, z), b = P(V, x - ux * hw, y - uy * hw, z), c = P(V, x + vx * hh, y + vy * hh, z), d = P(V, x - vx * hh, y - vy * hh, z), m = P(V, x, y, z);
      if (!a || !b || !c || !d || !m) return null;
      return [(a[0] - b[0]) / (2 * hw), (a[1] - b[1]) / (2 * hw), (c[0] - d[0]) / (2 * hh), (c[1] - d[1]) / (2 * hh), m[0], m[1], m[2]];
    };
    const put = (A) => g.setTransform(DPR * A[0], DPR * A[1], DPR * A[2], DPR * A[3], DPR * A[4], DPR * A[5]);
    const scl = (A) => Math.sqrt(Math.abs(A[0] * A[3] - A[1] * A[2]));
    const seen = (A, r) => { const R = r * scl(A); return A[4] > -R && A[4] < W + R && A[5] > -R && A[5] < H + R; };
    const rr = (x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
    let font = "";
    const setFont = (f) => { if (f !== font) { g.font = f; font = f; } };
    const TW = new Map();
    const widthOf = (s, wt) => { const k = wt + s; let w = TW.get(k); if (w == null) { setFont(wt + " 100px " + SANS); g.letterSpacing = "0px"; w = g.measureText(s).width / 100; TW.set(k, w); } return w; };
    /* words in the home: set when big enough to read, else a bar where they would be */
    const text = (s, wt, px, x, y, col, a, sc, track = 0) => {
      if (px * sc * DPR < 4.6) { g.globalAlpha = a * 0.3; g.fillStyle = col; g.fillRect(x, y - px * 0.62, Math.min(widthOf(s, wt) * px, CW * 0.8), px * 0.62); g.globalAlpha = 1; return; }
      setFont(wt + " " + px.toFixed(2) + "px " + SANS); g.letterSpacing = track ? (track * px).toFixed(3) + "px" : "0px";
      g.globalAlpha = a; g.fillStyle = col; g.fillText(s, x, y); g.globalAlpha = 1; g.letterSpacing = "0px";
    };

    /* the camera's three moves, one for each run of the home */
    const cR = cardOf("leather"), cC = cardOf("multi"), LSF = Math.log(W / CW);
    const SEG1 = cam([
      [19.5, -0.66, -1.98, 0.8, -0.06, 0.05, 0.16, 0],
      [26, -0.62, -1.96, 0.82, -0.01, 0.04, 0.12, 0.01],
      [31, -0.47, -1.83, 0.95, 0.34, 0.02, 0.06, 0],
      [36.5, -0.84, -1.9, 0.62, 0.1, 0.03, -0.08, -0.01],
      [44, -0.52, -1.88, 0.88, 0.12, 0.05, 0.09, 0],
      [52, -0.5, -1.9, 0.78, -0.05, 0.12, 0.14, 0.02],
      [60, -0.25, -1.2, 0.3, -0.8, 0.55, 0.06, 0.08],
      [68, 0, -0.3, 0, -1.56, 0.95, 0, 0.14],
      [74, 0.72, -0.95, 0, -0.6, 0.45, -0.02, 0.05],
      [80, cR.x / U, cR.y / U, 0, LSF, 0, 0, 0],
    ], { lx: [0.004, 0], ls: [0.01, 0.04] });
    const SEG2 = cam([
      [93, 0, 1.28, 0.85, -0.2, 0.06, -0.14, -0.01],
      [100, 0.08, 1.3, 0.9, -0.08, 0.05, -0.08, 0],
      [106.5, 0.28, 1.36, 0.92, -0.18, 0.04, 0, 0.01],
      [114, 0.48, 1.42, 0.98, -0.02, 0.03, 0.08, 0],
      [122, 0.55, 1.45, 0.97, -0.08, 0.04, 0.12, -0.01],
      [128, 0.45, 1.3, 0.8, -0.06, 0.12, 0.1, -0.02],
      [136, 0.1, 0.8, 0.3, -0.85, 0.6, 0.03, -0.06],
      [143, -0.1, 0.2, 0, -1.6, 0.92, 0.04, -0.16],
      [150, -0.8, 1.05, 0, -0.55, 0.4, 0, -0.05],
      [156, cC.x / U, cC.y / U, 0, LSF, 0, 0, 0],
    ], { lx: [0.008, 0], ls: [0.012, 0.04] });
    const SEG3 = cam([
      [164, -0.55, -0.18, 0.94, -0.36, 0.04, 0.1, 0],
      [167, -0.6, -0.18, 0.95, -0.27, 0.04, 0.11, 0],
      [172, -0.76, -0.17, 0.98, -0.14, 0.03, 0.12, 0],
      [178, -0.68, -0.19, 1, -0.06, 0.03, 0.06, 0],
      [185, -0.46, -0.21, 1.02, -0.04, 0.02, -0.02, 0],
      [192, -0.18, -0.16, 0.98, -0.02, 0.03, -0.09, 0],
      [198, -0.1, -0.15, 0.88, -0.06, 0.1, -0.1, 0.01],
      [205, 0, -0.1, 0.3, -0.9, 0.6, -0.02, 0.1],
      [211, 0.05, 0, 0, -1.62, 0.9, 0, 0.18],
      [216.5, 0.55, -0.2, 0, -1, 0.25, 0, 0.1],
      [220.5, 0.92, -0.3, 0, 0.3, 0.02, 0, 0.04],
      [224, 0.99, -0.3, 0, 4.2, 0, 0, 0.02],
    ], { lx: [0.006, 0], ls: [0.03, 1.2], rz: [0, 0.01] });
    const camAt = (q) => (q < 86 ? SEG1(q) : q < 161 ? SEG2(q) : SEG3(q));
    /* the grounds: black for the scan, A.R.C.'s olive for the dashboard, a deep warm brown for the cloud, black again at the end */
    const GROUND = [[19, "#0E0C0B"], [56, "#0E0C0B"], [70, "#1A1713"], [86, "#1A1713"], [93, "#3A372D"], [128, "#3A372D"], [144, "#25211B"], [156, "#25211B"], [161, "#2B261D"], [200, "#2B261D"], [216, "#15120E"], [224, "#000000"]];

    /* ── the wires: a hairline with a dark edge, a ring and dot at each end, a pill for its name ── */
    const PX = Math.max(9, Math.round(W * 0.0135)), LF = "600 " + PX + "px " + SANS, LLS = PX * 0.085;
    const strand = (pts, a, lw = 1.3) => {
      if (pts.length < 2 || a <= 0) return;
      g.setTransform(DPR, 0, 0, DPR, 0, 0); g.beginPath(); g.moveTo(pts[0][0], pts[0][1]);
      for (let i = 1; i < pts.length; i++) g.lineTo(pts[i][0], pts[i][1]);
      g.lineJoin = "round"; g.lineCap = "round";
      g.globalAlpha = a * 0.32; g.strokeStyle = "#000"; g.lineWidth = lw + 1.9; g.stroke();
      g.globalAlpha = a; g.strokeStyle = LINE; g.lineWidth = lw; g.stroke(); g.globalAlpha = 1;
    };
    const cubic = (A, B, C, D, t) => { const v = 1 - t, a = v * v * v, b = 3 * v * v * t, c = 3 * v * t * t, d = t * t * t; return [a * A[0] + b * B[0] + c * C[0] + d * D[0], a * A[1] + b * B[1] + c * C[1] + d * D[1], a * (A[2] || 0) + b * (B[2] || 0) + c * (C[2] || 0) + d * (D[2] || 0)]; };
    /* a wire across the field from A to B, leaving and arriving level, the part t0 to t1 */
    const curve = (A, B, t0, t1, bow = 0) => {
      const dx = B[0] - A[0], C1 = [A[0] + dx * 0.55, A[1] + bow], C2 = [B[0] - dx * 0.55, B[1] + bow], n = Math.max(2, Math.ceil(28 * (t1 - t0))), pts = [];
      for (let i = 0; i <= n; i++) pts.push(cubic(A, C1, C2, B, t0 + ((t1 - t0) * i) / n));
      return pts;
    };
    const node = (x, y, a, big = 1) => {
      if (a <= 0) return; const k = (PX / 10) * big;
      g.setTransform(DPR, 0, 0, DPR, 0, 0); g.globalAlpha = a; g.save(); g.shadowColor = "rgba(0,0,0,0.45)"; g.shadowBlur = 4 * DPR;
      g.beginPath(); g.arc(x, y, 6.5 * k, 0, Math.PI * 2); g.strokeStyle = LINE; g.lineWidth = 1; g.stroke();
      g.beginPath(); g.arc(x, y, 2.6 * k, 0, Math.PI * 2); g.fillStyle = LINE; g.fill(); g.restore(); g.globalAlpha = 1;
    };
    const pillW = (T) => {
      T = T.toUpperCase(); let lw = TW.get("pill" + T);
      if (lw == null) { setFont(LF); g.letterSpacing = LLS.toFixed(2) + "px"; lw = g.measureText(T).width - LLS; g.letterSpacing = "0px"; TW.set("pill" + T, lw); }
      return lw;
    };
    /* where a pill can sit: inside the field by a margin */
    const inField = (b, T) => { const hw = (pillW(T) + PX * 1.8) / 2 + 10, hh = PX * 1.05 + 10; return [cl(b[0], hw, W - hw), cl(b[1], hh, H - hh), b[2], b[3]]; };
    const pill = (x, y, T, a, s = 1) => {
      if (a <= 0 || s <= 0.02) return; T = T.toUpperCase();
      const lw = pillW(T); g.setTransform(DPR, 0, 0, DPR, 0, 0); setFont(LF); g.letterSpacing = LLS.toFixed(2) + "px";
      const bw = lw + PX * 1.8, bh = PX * 2.1;
      g.save(); g.globalAlpha = a; g.translate(x, y); g.scale(s, s);
      g.beginPath(); g.roundRect(-bw / 2, -bh / 2, bw, bh, bh / 2); g.fillStyle = "#000"; g.fill(); g.strokeStyle = LINE; g.lineWidth = 1; g.stroke();
      g.fillStyle = LINE; g.textAlign = "left"; g.textBaseline = "alphabetic"; g.fillText(T, -lw / 2, PX * 0.36);
      g.restore(); g.letterSpacing = "0px"; g.globalAlpha = 1;
    };
    /* a wire's life: drawn on from its start over `on` sixteenths, drawn off from its start over `off`, ending at q1 */
    const life = (q, q0, q1, on = 1, off = 1) => [OUT(sp(q, q0, q0 + on)), RE8(sp(q, q1 - off, q1))];

    /* the routes: a category's first item in each room, in the order the
       app lists the rooms, joined by wires that rise off the plane between
       items, the category on a pill over the middle one */
    const SNAKE = ["Kitchen", "Living Room", "Family Room", "Patio", "Master Bathroom", "Bedroom 2", "Bedroom 3", "Garage"];
    const route = (cat, q0, q1, q2, q3) => {
      const nodes = [];
      for (const n of SNAKE) { const it = roomOf(n).items.find((i) => i.cat === cat); if (it) nodes.push(it); }
      const pts = nodes.map((it) => [it.x + TH / 2, it.y, 0]), segs = [];
      for (let i = 0; i < pts.length - 1; i++) {
        const a = pts[i], b = pts[i + 1], dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L, bow = 0.2 * L * (i % 2 ? 1 : -1);
        segs.push({ A: a, B: [a[0] + dx / 3 + nx * bow, a[1] + dy / 3 + ny * bow, 0], C: [a[0] + (2 * dx) / 3 + nx * bow, a[1] + (2 * dy) / 3 + ny * bow, 0], D: b, zh: 0.16 * L });
      }
      return { cat, nodes, pts, segs, q0, q1, q2, q3, mid: Math.floor(segs.length / 2) };
    };
    const ROUTES = [
      route("Furniture", 58.5, 67, 71.5, 78), route("Artwork", 61, 69.5, 72.5, 79),
      route("Electronics", 133, 141.5, 146.5, 153.5), route("Decor", 135.5, 144, 147.5, 155),
      route("Furniture", 201, 209, 213.5, 220.5), route("Artwork", 202.5, 210, 214.5, 221.5),
      route("Electronics", 204, 211.5, 215.5, 222.5), route("Decor", 205, 212.5, 216, 223),
    ];
    const segAt = (s, t) => { const p = cubic(s.A, s.B, s.C, s.D, t); p[2] = s.zh * 4 * t * (1 - t); return p; };
    const drawRoute = (V, R, q) => {
      if (q < R.q0 || q > R.q3) return;
      const n = R.segs.length, head = n * IO(sp(q, R.q0, R.q1)), tail = n * RE8(sp(q, R.q2, R.q3));
      for (let i = 0; i < n; i++) {
        const t0 = cl(tail - i), t1 = cl(head - i); if (t1 <= t0) continue;
        const m = Math.max(3, Math.ceil(26 * (t1 - t0))), pts = [];
        for (let j = 0; j <= m; j++) { const p = segAt(R.segs[i], t0 + ((t1 - t0) * j) / m), s = P(V, p[0], p[1], p[2]); if (s) pts.push(s); }
        strand(pts, 1, 1.6);
      }
      R.pts.forEach((p, i) => { if (head >= i - 0.02 && tail <= i) { const s = P(V, p[0], p[1], 0); if (s) node(s[0], s[1], 1, 0.85); } });
      return () => {
        const at = R.mid + 0.5; if (head < at || tail > at) return;
        const p = segAt(R.segs[R.mid], 0.5), s = P(V, p[0], p[1], p[2]); if (!s) return;
        const k = POP(sp(head, at, at + 0.35)) * (1 - sp(tail, at - 0.4, at));
        pill(s[0], s[1] - PX * 1.6, R.cat, 1, k);
      };
    };

    /* the stops' wires, from a place on a screen to its name off the phone */
    const track = (pts) => (t) => {
      if (t <= pts[0][0]) return [pts[0][1], pts[0][2]];
      for (let i = 1; i < pts.length; i++) if (t <= pts[i][0]) { const a = pts[i - 1], b = pts[i], e = (t - a[0]) / (b[0] - a[0]); return [mix(a[1], b[1], e), mix(a[2], b[2], e)]; }
      const z = pts[pts.length - 1]; return [z[1], z[2]];
    };
    const TAGS = [
      { ph: "scan", T: "Image capture", q0: 23.5, q1: 29, at: track([[0, 0.5, 0.56], [0.9, 0.5, 0.56], [1.1, 0.5, 0.53]]), to: [-0.36, 0.08] },
      { ph: "scan", T: "Vision processing", q0: 28.5, q1: 41.5, at: track([[0.85, 0.4, 0.74], [1.1, 0.4, 0.71]]), to: [0.33, -0.14] },
      { ph: "scan", T: "Value estimation", q0: 45.5, q1: 52.5, at: track([[0, 0.25, 0.84]]), to: [0.32, 0.2] },
      { ph: "home", T: "Dashboard view", q0: 95, q1: 101, at: track([[0, 0.5, 0.3], [0.5, 0.5, 0.3], [0.8, 0.5, 0.12]]), to: [-0.34, -0.12] },
      { ph: "home", T: "Room view", q0: 104, q1: 112, at: track([[0, 0.3, 0.47]]), to: [-0.34, 0.12] },
      { ph: "cover", T: "Insurance gap analysis", q0: 113, q1: 121, at: track([[0, 0.12, 0.515]]), to: [0.33, -0.06] },
      { ph: "cover", T: "Coverage check", q0: 120, q1: 127.5, at: track([[0, 0.25, 0.655]]), to: [0.33, 0.17] },
      { ph: "docs", T: "Document AI", q0: 174, q1: 185, at: track([[0, 0.3, 0.445]]), to: [0.02, -0.5] },
      { ph: "reports", T: "Reports", q0: 188, q1: 197.5, at: track([[0, 0.5, 0.8]]), to: [0.33, 0.12] },
    ];
    const drawTag = (V, T, q) => {
      if (q < T.q0 || q > T.q1) return null;
      const p = PH[T.ph], [fx, fy] = T.at(tOf(p, q)), a = P(V, ...onScr(p, fx, fy)), b0 = P(V, ...onPh(p, u(T.to[0]), u(T.to[1])));
      if (!a || !b0) return null;
      const b = inField(b0, T.T);
      const [on, off] = life(q, T.q0, T.q1 - 0.3, 1, 1.1);
      strand(curve(a, b, off, on), 1); node(a[0], a[1], on > 0 && off < 1 ? 1 : 0);
      return () => pill(b[0], b[1], T.T, 1, POP(sp(on, 0.85, 1)) * (1 - PUNCH(sp(q, T.q1 - 0.45, T.q1))));
    };
    /* what the scan finds: a wire from its card to each thing in the photo, the thing's name, then the names into the room */
    const VQ = (i) => 30.5 + 0.6 * i, FLY = (i) => 54.5 + 0.5 * i, LANDQ = (i) => FLY(i) + 2.4;
    const slotOf = (i) => living.items[i];
    const drawFinds = (V, q, pills) => {
      if (q < VQ(0) || q > LANDQ(4) + 0.1) return;
      const p = PH.scan, [fx, fy] = TAGS[1].at(tOf(p, q)), a = P(V, ...onScr(p, fx, fy));
      FINDS.forEach((f, i) => {
        const d = dotAt(f), b = P(V, ...d);
        const [on, off] = life(q, VQ(i), 41 + 0.3 * i, 1.2, 1.2);
        if (a && b && on > off) strand(curve(a, b, off, on, (i - 2) * u(0.012)), 0.9);
        if (q < FLY(i)) { if (b && on >= 1) { node(b[0], b[1], 1, 0.8); pills.push(() => pill(b[0], b[1] - PX * 2.2, f.name, 1, POP(sp(q, VQ(i) + 1.2, VQ(i) + 1.6)))); } return; }
        if (q >= LANDQ(i)) return;
        const e = IO(sp(q, FLY(i), LANDQ(i))), s = slotOf(i), to = [s.x + CW * 0.42, s.y, 0];
        const w = [mix(d[0], to[0], e), mix(d[1], to[1], e), mix(d[2], to[2], e) + u(0.45) * Math.sin(Math.PI * e)], c = P(V, ...w);
        if (c) pills.push(() => pill(c[0], c[1], f.name, 1, 1 - 0.3 * e));
      });
    };
    /* the cloud stop's wire across, from the item's photo to the documents' upload */
    const drawCross = (V, q) => {
      if (q < 178 || q > 186.5) return;
      const a = P(V, ...onScr(PH.item, 0.5, 0.36)), b = P(V, ...onScr(PH.docs, 0.3, 0.6)); if (!a || !b) return;
      const [on, off] = life(q, 178, 186.5, 1.4, 1.4);
      strand(curve(a, b, off, on, -u(0.06)), 1); node(a[0], a[1], on > 0 && off < 1 ? 1 : 0); node(b[0], b[1], on >= 1 && off < 1 ? 1 : 0);
    };

    /* ── the home ── */
    const drawMap = (V, q) => {
      g.textAlign = "left"; g.textBaseline = "alphabetic";
      for (const r of rooms) {
        const A = AF(V, r.x + CW / 2, r.y + RPH / 2, 0, 1, 0, CW / 2, RPH / 2);
        if (A && seen(A, CW)) {
          put(A); const M = r === living && q >= FILED ? MB.living : MB[ROOMPIC[r.name]] || MI[r.pic], s = scl(A);
          rr(-CW / 2, -RPH / 2, CW, RPH, u(0.006)); g.save(); g.clip(); blit(g, M, ...crop(M, CW, RPH), -CW / 2, -RPH / 2, CW, RPH, s); g.restore();
          text(r.name, 600, u(0.034), -CW / 2, RPH / 2 + u(0.06), CREAM, 1, s);
        }
        for (const it of r.items) {
          const B = AF(V, r.x + CW / 2, it.y, 0, 1, 0, CW / 2, ROW / 2); if (!B || !seen(B, CW * 0.6)) continue;
          put(B); const s = scl(B), x0 = -CW / 2, tx = x0 + TH + u(0.018);
          if (it.find != null) {
            const lq = LANDQ(it.find);
            if (q < lq) { g.globalAlpha = 0.28; g.strokeStyle = CREAM; g.lineWidth = 1 / (s * DPR); g.setLineDash([u(0.006), u(0.006)]); rr(x0, -TH / 2, TH, TH, u(0.008)); g.stroke(); g.setLineDash([]); g.globalAlpha = 1; continue; }
            const k = mix(1.3, 1, PUNCH(sp(q, lq, lq + 0.9))); g.transform(k, 0, 0, k, x0 * (1 - k), 0);
            const hl = 1 - sp(q, lq, lq + 3); if (hl > 0) { g.globalAlpha = 0.22 * hl; g.fillStyle = CREAM; g.fillRect(x0 - u(0.01), -ROW / 2 + u(0.004), CW + u(0.02), ROW - u(0.008)); g.globalAlpha = 1; }
            const f = FINDS[it.find], M = MB.living, z = 0.2 * M.w;
            rr(x0, -TH / 2, TH, TH, u(0.008)); g.save(); g.clip(); blit(g, M, cl(f.dot[0] * M.w - z / 2, 0, M.w - z), cl(f.dot[1] * M.h - z / 2, 0, M.h - z), z, z, x0, -TH / 2, TH, TH, s); g.restore();
          } else {
            const M = MI[it.pic]; rr(x0, -TH / 2, TH, TH, u(0.008)); g.save(); g.clip(); blit(g, M, ...crop(M, TH, TH), x0, -TH / 2, TH, TH, s); g.restore();
          }
          text(it.name, 500, u(0.021), tx, -u(0.002), CREAM, 0.92, s);
          text(it.cat.toUpperCase(), 600, u(0.0135), tx, u(0.023), GREY, 1, s, 0.1);
        }
      }
      for (const c of CARDS) {
        const A = AF(V, c.x, c.y, 0, 1, 0, CW / 2, CHh / 2); if (!A || !seen(A, CHh)) continue;
        put(A); const M = MB[c.k]; blit(g, M, ...crop(M, CW, CHh), -CW / 2, -CHh / 2, CW, CHh, scl(A));
      }
    };
    /* a floating thing's shadow on the home, the light from above and a little behind */
    const shade = (V, x, y, z, ux, uy, w, h, r, k = 1) => {
      const A = AF(V, x + 0.06 * z, y + 0.14 * z, 0, ux, uy, w / 2, h / 2); if (!A || !seen(A, h)) return;
      put(A); g.transform(k, 0, 0, k, 0, 0); g.fillStyle = "#000";
      for (let i = 0; i < 4; i++) { const e = u(0.012) * (1 + i * 1.7); g.globalAlpha = 0.1 * k; rr(-w / 2 - e, -h / 2 - e, w + 2 * e, h + 2 * e, r + e); g.fill(); }
      g.globalAlpha = 1;
    };
    const drawPhone = (V, p, e) => {
      const c = Math.cos(p.rz), s = Math.sin(p.rz), A = AF(V, p.x, p.y, p.z * e, c, s, PW / 2, PHt / 2);
      if (!A || !seen(A, PHt)) return;
      put(A); g.transform(e, 0, 0, e, 0, 0); g.globalAlpha = 1;
      rr(-PW / 2, -PHt / 2, PW, PHt, 66 * PK); g.fillStyle = "#0c0c0c"; g.fill();
      g.strokeStyle = "rgba(255,255,255,0.16)"; g.lineWidth = 1 / (scl(A) * e); g.stroke();
      g.save(); rr(-SW / 2, -SH / 2, SW, SH, 55 * PK); g.clip();
      const src = p.v && p.v.readyState >= 2 ? p.v : p.poster;
      if (src) g.drawImage(src, -SW / 2, -SH / 2, SW, SH);
      g.restore();
    };
    /* the photo: out of the phone (26–29.5), then, its finds filed, down into the living room as its picture (57–61) */
    const FILED = 61;
    const planeAt = (q) => {
      if (q < 26 || q >= FILED) return null;
      const e = land(6)(sp(q, 26, 29.5)), p = PH.scan, f = IO(sp(q, 57, FILED)), lx = living.x + CW / 2, ly = living.y + RPH / 2;
      const x = mix(p.x, PLANE.x, e), y = mix(p.y, PLANE.y, e), z = mix(p.z + u(0.02), PLANE.z, e), w = mix(SW, PS, e);
      return { x: mix(x, lx, f), y: mix(y, ly, f), z: mix(z, u(0.002), f) + u(0.25) * Math.sin(Math.PI * f), w: mix(w, CW, f), h: mix(w, RPH, f) };
    };
    const drawPlane = (V, pl) => {
      const A = AF(V, pl.x, pl.y, pl.z, 1, 0, pl.w / 2, pl.h / 2); if (!A || !seen(A, pl.w)) return;
      put(A); const M = MB.living; rr(-pl.w / 2, -pl.h / 2, pl.w, pl.h, u(0.007)); g.save(); g.clip(); blit(g, M, ...crop(M, pl.w, pl.h), -pl.w / 2, -pl.h / 2, pl.w, pl.h, scl(A)); g.restore();
    };
    const world = (q) => {
      const V = view(camAt(q));
      g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = "source-over"; g.filter = "none";
      g.fillStyle = colAt(GROUND, q); g.fillRect(0, 0, cv.width, cv.height);
      drawMap(V, q);
      const pl = planeAt(q), things = [];
      for (const p of PHS) { const e = upOf(p, q); if (e <= 0.002) continue; shade(V, p.x, p.y, p.z * e, Math.cos(p.rz), Math.sin(p.rz), PW, PHt, 66 * PK, e); things.push({ p, e, d: (P(V, p.x, p.y, p.z * e) || [0, 0, -1])[2] }); }
      if (pl) { shade(V, pl.x, pl.y, pl.z, 1, 0, pl.w, pl.h, u(0.007)); things.push({ pl, d: (P(V, pl.x, pl.y, pl.z) || [0, 0, -1])[2] }); }
      const pills = [];
      for (const R of ROUTES) { const f = drawRoute(V, R, q); if (f) pills.push(f); }
      things.sort((a, b) => b.d - a.d);
      for (const t of things) { if (t.d < 0) continue; if (t.pl) drawPlane(V, t.pl); else drawPhone(V, t.p, t.e); }
      drawFinds(V, q, pills); drawCross(V, q);
      for (const T of TAGS) { const f = drawTag(V, T, q); if (f) pills.push(f); }
      for (const f of pills) f();
      g.setTransform(DPR, 0, 0, DPR, 0, 0); g.globalAlpha = 1;
    };

    /* ── the chapters' words ── */
    const clear = (x) => { x.setTransform(1, 0, 0, 1, 0, 0); x.globalCompositeOperation = "source-over"; x.globalAlpha = 1; x.filter = "none"; x.clearRect(0, 0, cv.width, cv.height); x.setTransform(DPR, 0, 0, DPR, 0, 0); };
    /* the cover: the app's project picker at rest, drifting, then diving into the kitchen on its phone */
    const openA = (q) => {
      const M = MB.cover; g.setTransform(DPR, 0, 0, DPR, 0, 0); g.fillStyle = "#000"; g.fillRect(0, 0, W, H);
      const k0 = Math.max(W / M.w, H / M.h), z = q < 2 ? 1 + 0.008 * q : Math.exp(Math.log(1.016) + Math.log(4.6 / 1.016) * Math.pow(sp(q, 2, 8), 2.4));
      const px = 0.48, py = 0.585, s0 = [W / 2 + (px - 0.5) * M.w * k0, H / 2 + (py - 0.5) * M.h * k0], e = IO(sp(q, 2, 8));
      const cx = mix(s0[0], W / 2, e), cy = mix(s0[1], H / 2, e), k = k0 * z;
      blit(g, M, 0, 0, M.w, M.h, cx - px * M.w * k, cy - py * M.h * k, M.w * k, M.h * k, 1);
    };
    /* ARCHIVE.: out of a huge letter at the deepest point of its strokes,
       the kitchen in it (0–3); smaller, slowing (3–5); pulled back into rows
       of itself (5–7.5); the rows run, a wave rolls the living room up into
       them, a negative lands the main bedroom (7.5–11.5); the rows go, one
       by one, the way they ran, and take their black with them (11.5–14.5) */
    const WAV = [{ at: 8.25, st: 0.8, win: 0.45 }, { at: 10, st: 0, win: 0.5 }];
    const R0 = 7.5, RX = 11.5, PICA = ["kitchen", "living", "master"];
    const v0A = (Math.log(KA.smax) * 0.4) / 3;
    const SCA = pchip([[3, 0], [5, -0.2], [7.5, Math.log(PA.sc)]], -v0A, 0);
    let sc11 = null;
    const archive = (qa) => {
      const D = DPR, n = PA.rows.length; clear(o);
      const run = (r) => { const t = qa - R0; return r.dir * W * 0.045 * (t <= 0 ? 0 : t < 1 ? (t * t) / 2 : t - 0.5); };
      const go = (r, j) => r.dir * (W + 2 * PA.pitch) * RE8(cl((qa - RX - 0.25 * j) / 1.25));
      const bandX = (r, j) => (qa >= RX ? (r.dir > 0 ? 0 : -2 * PA.pitch) + go(r, j) : 0), bandW = qa >= RX ? W + 2 * PA.pitch : W;
      g.setTransform(D, 0, 0, D, 0, 0); g.globalAlpha = 1; g.fillStyle = "#000";
      if (qa < RX) g.fillRect(0, 0, W, H); else PA.rows.forEach((r, j) => g.fillRect(bandX(r, j), r.y0, bandW, r.y1 - r.y0));
      o.fillStyle = "#fff"; o.font = KA.font; o.letterSpacing = KA.sp; o.textAlign = "left"; o.textBaseline = "alphabetic";
      const word = (cx, cy, s) => { o.setTransform(D * s, 0, 0, D * s, D * (cx - (s * W) / 2), D * (cy - s * PA.yc)); o.fillText(KA.txt, KA.xs[0], KA.base); };
      const fill = (M, z, fx, bright) => { o.setTransform(D, 0, 0, D, 0, 0); o.globalCompositeOperation = "source-in"; if (bright) o.filter = "brightness(" + (1 + 0.22 * bright).toFixed(3) + ") saturate(" + (1 + 0.12 * bright).toFixed(3) + ")"; cover(o, M, z, fx); o.filter = "none"; o.globalCompositeOperation = "source-over"; };
      const z0 = 1.1 - 0.05 * cl(qa / 7.5);
      if (qa < 3) {
        const v = qa / 3, e = v * (1.5 - v * (0.4 + 0.1 * v)), s = Math.exp(Math.log(KA.smax) * (1 - e));
        o.setTransform(D * s, 0, 0, D * s, D * KA.ox * (1 - s), D * KA.oy * (1 - s)); o.fillText(KA.txt, KA.xs[0], KA.base);
        fill(MB.kitchen, z0, 0, e);
      } else if (qa < R0) {
        const ls = SCA(qa), s = Math.exp(ls), uu = s / PA.sc, a = sp(qa, 4.6, 6.4);
        for (const r of PA.rows) for (const x of PA.xs) { const me = r.k === 0 && r.ph + x === 0; if (!me && a <= 0.01) continue; o.globalAlpha = me ? 1 : a; word(W / 2 + (r.ph + x) * uu, PA.yc + r.k * PA.band * uu, s); }
        o.globalAlpha = 1; fill(MB.kitchen, z0, 0, 1);
      } else {
        PA.rows.forEach((r, j) => {
          let at = 0, pass = null;
          WAV.forEach((w, wi) => { const t = w.at + j * (w.st / n); if (qa >= t) at = wi + 1; else if (qa >= t - w.win) pass = { wi, e: (qa - t + w.win) / w.win }; });
          const dx = run(r) + (qa >= RX ? go(r, j) : 0), bx = bandX(r, j), bh = r.y1 - r.y0;
          const pf = (a) => ({ M: MB[PICA[a % PICA.length]], z: a ? 1.06 + 0.05 * cl((qa - WAV[a - 1].at) / 4) : z0, fx: -r.dir * 0.014 * Math.min(1.5, (qa - R0) / 3), br: a ? 0 : 1 });
          const paint = (x, p, dy) => { x.save(); if (p.br) x.filter = "brightness(1.22) saturate(1.12)"; for (const k of dy ? [-1, 0, 1] : [0]) { x.setTransform(D, 0, 0, D, 0, D * (dy + k * H)); cover(x, p.M, p.z, p.fx); } x.restore(); };
          const letters = () => { for (const x of PA.xs) word(W / 2 + r.ph + x + dx, PA.yc + r.k * PA.band, PA.sc); };
          o.save(); o.setTransform(D, 0, 0, D, 0, 0); o.beginPath(); o.rect(bx, r.y0, bandW, bh); o.clip();
          letters();
          if (!pass) { const p = pf(at); fill(p.M, p.z, p.fx, p.br); }
          else if (pass.wi === 1) {
            /* the negative: the new picture across the band, the letters cut out of it to the black, for half a sixteenth */
            paint(o, pf(at + 1), 0);
            o.globalCompositeOperation = "destination-out"; letters(); o.globalCompositeOperation = "source-over";
          } else {
            /* the roll: the new picture up into the letters, row by row down the field */
            if (!sc11) sc11 = scratch();
            const x = sc11, e = RE8(pass.e);
            const area = (x0, y0, x1, y1, p, dy) => { x.save(); x.setTransform(D, 0, 0, D, 0, 0); x.beginPath(); x.rect(x0, y0, x1 - x0, y1 - y0); x.clip(); paint(x, p, dy); x.restore(); };
            x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, cv.width, cv.height);
            const yb = r.y1 - e * bh; area(-W, r.y0 - 2, 2 * W, yb, pf(at), -e * bh * 0.7); area(-W, yb, 2 * W, r.y1 + 2, pf(at + 1), (1 - e) * bh * 0.7);
            o.setTransform(1, 0, 0, 1, 0, 0); o.globalCompositeOperation = "source-in"; o.drawImage(x.canvas, 0, 0); o.globalCompositeOperation = "source-over";
          }
          o.restore();
        });
      }
      g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(o.canvas, 0, 0);
    };
    /* READY.: the dive's picture still pushing; the word pressed onto it in a
       sixteenth; four of the home's rooms punched in by quarters, each from three tenths
       and growing on; the four one of an endless board that glides back to
       four fifths; a negative on the beat; a shutter shut to black and open
       from its middle onto the dashboard */
    const PR = ["patio", "family", "garage", "teenb"], CELL = [[0, 0], [1, 1], [1, 0], [0, 1]], PRQ = [2, 2.75, 3.5, 4.25];
    const BOARD = ["patio2", "game", "teeng", "master", "family", "patio", "garage", "teenb", "kitchen", "living"];
    const ready = (qe) => {
      const D = DPR; g.setTransform(D, 0, 0, D, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = "source-over";
      if (qe < 13) {
        const G = Math.max(6, Math.round(W * 0.012)), cw = (W - G) / 2, ch = (H - G) / 2;
        const bs = 1 - 0.2 * land(6)(sp(qe, 5.5, 13)), bx = -0.035 * W * glide(2)(sp(qe, 5.5, 13)), by = 0.012 * H * glide(2)(sp(qe, 5.5, 13));
        const grow = (i) => (qe < PRQ[i] + 1 ? mix(0.3, 1, PUNCH(sp(qe, PRQ[i], PRQ[i] + 1))) : 1 + 0.04 * glide(1.5)(sp(qe, PRQ[i] + 1, 13)));
        /* a print at s of its cell: smaller than it while it punches in, then growing on inside it */
        const print = (k, x, y, w, h, s) => {
          const r = Math.min(1, s), M = MB[k], dw = w * r, dh = h * r;
          blit(g, M, ...crop(M, w, h, Math.max(1, s)), x + (w - dw) / 2, y + (h - dh) / 2, dw, dh, bs);
        };
        if (qe < 5.5) {
          g.fillStyle = "#000"; g.fillRect(0, 0, W, H);
          cover(g, MB.leather, 1 + 0.124 * glide(1.5)(sp(qe, 0, 6)));
          CELL.forEach(([cx, cy], i) => { if (qe >= PRQ[i]) print(PR[i], cx * (cw + G), cy * (ch + G), cw, ch, grow(i)); });
        } else {
          /* the endless board: the four, and more fours round them, black between */
          g.fillStyle = "#000"; g.fillRect(0, 0, W, H);
          g.save(); g.translate(W / 2 + bx, H / 2 + by); g.scale(bs, bs); g.translate(-W / 2, -H / 2);
          const bw = W + G, bh = H + G;
          for (let gy = -1; gy <= 1; gy++) for (let gx = -1; gx <= 1; gx++) CELL.forEach(([cx, cy], i) => {
            const x = gx * bw + cx * (cw + G), y = gy * bh + cy * (ch + G);
            const bi = (gy + 1) * 3 + gx + 1, k = gx || gy ? BOARD[(i + bi * 3) % BOARD.length] : PR[i];
            print(k, x, y, cw, ch, gx || gy ? 1.04 : grow(i));
          });
          g.restore();
        }
        /* the word, pressed on in a sixteenth and growing on */
        if (qe >= 1) {
          const ws = qe < 2 ? mix(1.16, 1, PUNCH(sp(qe, 1, 2))) : 1 + 0.035 * glide(1.2)(sp(qe, 2, 13));
          g.save(); g.translate(W / 2, H / 2); g.scale(ws, ws); g.translate(-W / 2, -H / 2);
          g.font = KR.font; g.letterSpacing = KR.sp; g.textAlign = "left"; g.textBaseline = "alphabetic";
          g.shadowColor = "rgba(0,0,0,0.42)"; g.shadowBlur = 36 * DPR; g.fillStyle = CREAM; g.fillText(KR.txt, KR.xs[0], KR.base);
          g.restore(); g.letterSpacing = "0px"; font = "";
        }
        if (qe >= 10 && qe < 10.5) { g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = "difference"; g.fillStyle = "#fff"; g.fillRect(0, 0, cv.width, cv.height); g.globalCompositeOperation = "source-over"; g.setTransform(D, 0, 0, D, 0, 0); }
      }
      const hb = qe < 13 ? (H / 2) * RE8(sp(qe, 11, 13)) : (H / 2) * (1 - RE8(sp(qe, 13, 15)));
      if (hb > 0) { g.fillStyle = "#000"; g.fillRect(0, 0, W, hb); g.fillRect(0, H - hb, W, hb + 1); }
    };
    /* CLOUD.: the dive's picture, then the drum, two spins with their blur,
       landing on the patio; a cut to black, the word's letters rising
       in it as windows onto the third stop (cut seven's knockout); the field
       creeps in, then zooms through the L's stem into the stop */
    const DR = ["multi", "game", "teeng", "kitchen", "family", "master", "patio2", "garage", "teenb", "living", "patio"];
    const posC = (qh) => (qh < 1 ? 0 : qh < 3.5 ? 4 * RE8(sp(qh, 1, 3.5)) : qh < 4 ? 4 : 4 + 6 * RE8(sp(qh, 4, 7)));
    const cloud = (qh) => {
      const D = DPR, G = Math.max(6, Math.round(W * 0.012));
      if (qh < 8) {
        const strip = (p, a) => {
          g.globalAlpha = a;
          for (let i = Math.floor(p) - 1; i <= Math.ceil(p) + 1; i++) {
            if (i < 0 || i >= DR.length) continue; const y = (i - p) * (H + G); if (y <= -H || y >= H) continue;
            const z = 1.02 + (i === DR.length - 1 ? 0.03 * glide(1.5)(sp(qh, 7, 8)) : 0) + (i === 0 ? 0.124 * glide(1.5)(sp(qh, 0, 6)) : 0);
            g.save(); g.beginPath(); g.rect(0, y, W, H); g.clip(); g.translate(0, y); cover(g, MB[DR[i]], z); g.restore();
          }
          g.globalAlpha = 1;
        };
        g.setTransform(D, 0, 0, D, 0, 0); g.fillStyle = "#000"; g.fillRect(0, 0, W, H);
        /* the blur: the strip at seven moments over a quarter of a sixteenth, averaged */
        const N = 7, sh = 0.25, p0 = posC(qh), moving = Math.abs(posC(qh - sh) - p0) > 0.002;
        if (!moving) strip(p0, 1);
        else for (let k = 0; k < N; k++) strip(posC(qh - (sh * k) / (N - 1)), 1 / (k + 1));
        return;
      }
      clear(o); o.fillStyle = "#000"; o.fillRect(0, 0, W, H);
      const s = qh < 11 ? 1 + 0.03 * glide(1.5)(sp(qh, 8, 11)) : 1.03 * Math.pow(KC.smax / 1.03, Math.pow(sp(qh, 11, 16), 2.2));
      o.setTransform(D * s, 0, 0, D * s, D * KC.ox * (1 - s), D * KC.oy * (1 - s));
      o.globalCompositeOperation = "destination-out"; o.font = KC.font; o.letterSpacing = KC.sp; o.textAlign = "left"; o.textBaseline = "alphabetic"; o.fillStyle = "#000";
      const m = KC.chars.length, band = KC.asc + KC.desc + 2 * KC.pad, dur = 1.2, stag = (2 - dur) / (m - 1);
      if (qh < 10) {
        o.save(); o.beginPath(); o.rect(-W, KC.base - KC.asc - KC.pad, 3 * W, band); o.clip();
        KC.chars.forEach((c, i) => { const p = cl((qh - 8 - i * stag) / dur); if (p > 0) o.fillText(c, KC.xs[i], KC.base + (1 - RISE(p)) * band); });
        o.restore();
      } else o.fillText(KC.txt, KC.xs[0], KC.base);
      o.globalCompositeOperation = "source-over";
      g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(o.canvas, 0, 0);
    };
    /* the lockup reversed out of black: up from its foot, growing on, cut to black for the last two sixteenths */
    const lk = (() => {
      const im = ims.lockup; if (!im) return null;
      const w = W * 0.52, h = (w * (im.naturalHeight || 82.62)) / (im.naturalWidth || 243.75), c = document.createElement("canvas");
      c.width = Math.round(w * DPR * 1.06); c.height = Math.round(h * DPR * 1.06); const x = c.getContext("2d");
      x.drawImage(im, 0, 0, c.width, c.height); x.globalCompositeOperation = "source-in"; x.fillStyle = CREAM; x.fillRect(0, 0, c.width, c.height);
      return { c, w, h };
    })();
    const lockup = (qk) => {
      g.setTransform(DPR, 0, 0, DPR, 0, 0); g.fillStyle = "#000"; g.fillRect(0, 0, W, H);
      if (!lk || qk < 1 || qk >= 14) return;
      const e = RISE(sp(qk, 1, 2.6)), k = 1 + 0.03 * glide(1)(sp(qk, 1, 14)), x = W / 2 - lk.w / 2, y = H / 2 - lk.h / 2;
      g.save(); g.beginPath(); g.rect(x - W * 0.1, y - lk.h * 0.1, lk.w + W * 0.2, lk.h * 1.2); g.clip();
      g.translate(W / 2, H / 2 + (1 - e) * lk.h * 1.2); g.scale(k, k); g.drawImage(lk.c, -lk.w / 2, -lk.h / 2, lk.w, lk.h); g.restore();
    };

    /* ── a frame ── */
    const draw = (q) => {
      q = ((q % LEN) + LEN) % LEN;
      g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = "source-over"; g.filter = "none"; g.shadowBlur = 0; g.shadowColor = "transparent";
      if (q < 8) openA(q);
      else if (q < 19.5) archive(q - 8);
      else if (q < 80) { world(q); if (q < 23) archive(q - 8); }
      else if (q < 93) ready(q - 80);
      else if (q < 156) { world(q); if (q < 95) ready(q - 80); }
      else if (q < 164) cloud(q - 156);
      else if (q < 224) { world(q); if (q < 172) cloud(q - 156); }
      else lockup(q - 224);
    };

    /* ── time: the films follow q, live or sought ── */
    let raf = 0, playing = false, t0 = 0, qNow = +opt.q || 0, alive = true, inView = true;
    const sync = (q) => {
      for (const p of PHS) {
        const v = p.v; if (!v || v.readyState < 1) continue;
        const want = tOf(p, q), on = q >= p.play[0] && want < (v.duration || 99) - 0.06;
        if (on) {
          if (v.paused) { try { v.currentTime = want; v.playbackRate = p.play[2]; const pr = v.play(); if (pr && pr.catch) pr.catch(() => {}); } catch (e) {} }
          else if (Math.abs(v.currentTime - want) > 0.15) v.currentTime = want;
        } else {
          if (!v.paused) v.pause();
          if (Math.abs(v.currentTime - want) > 0.06 && !v.seeking) v.currentTime = want;
        }
      }
    };
    const tick = (now) => {
      if (!playing || !alive) return;
      qNow = ((now - t0) / S) % LEN; sync(qNow); draw(qNow);
      raf = requestAnimationFrame(tick);
    };
    const play = (from) => {
      if (from != null) qNow = from;
      if (playing || !alive) return; playing = true; t0 = performance.now() - qNow * S; raf = requestAnimationFrame(tick);
    };
    const pause = () => { playing = false; cancelAnimationFrame(raf); for (const p of PHS) if (p.v) p.v.pause(); };
    const seek = async (q) => {
      qNow = q; const waits = [];
      for (const p of PHS) {
        const v = p.v; if (!v || v.readyState < 1) continue;
        if (!v.paused) v.pause();
        const want = tOf(p, q); if (Math.abs(v.currentTime - want) < 0.002) continue;
        waits.push(new Promise((res) => { const tm = setTimeout(res, 4000); v.addEventListener("seeked", () => { clearTimeout(tm); res(); }, { once: true }); v.currentTime = want; }));
      }
      await Promise.all(waits); draw(q); return q;
    };
    /* off screen or in a hidden tab, it waits */
    let io = null;
    if (!RENDER && "IntersectionObserver" in window) {
      io = new IntersectionObserver((es) => { const v = es[es.length - 1].isIntersecting; if (v === inView) return; inView = v; if (v) { if (wasPlaying) play(); } else { wasPlaying = playing; pause(); } });
      io.observe(box);
    }
    let wasPlaying = false;
    const onVis = () => { if (document.hidden) { wasPlaying = playing; pause(); } else if (wasPlaying && inView) play(); };
    document.addEventListener("visibilitychange", onVis);
    const destroy = () => { alive = false; pause(); if (io) io.disconnect(); document.removeEventListener("visibilitychange", onVis); cv.remove(); hid.remove(); };
    await seek(qNow);
    return { seek, play, pause, destroy, draw, len: LEN, marks: MARKS, S, get q() { return qNow; }, get playing() { return playing; } };
  };

  window.ARCREEL = { mount, LEN, S, MARKS };
})();
