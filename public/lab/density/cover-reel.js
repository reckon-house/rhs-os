/* ── THE COVER'S SIZZLES (16 Oct 2026) ──────────────────────────────────
   His ask, on the cover reel: "it better! but something about it still
   isnt QUITE right - let's keep editing - in fact why dont you do some
   concepts. i do think it's a nice surprise and delight to use the
   space...we could think about it being a bit more of a sizzle maybe? we
   have a faux reel with some different transitions that are kinda
   nice...let's put together 5 or 6 options and then take a look at those"

   Six sizzles for the black, each a ?cvx= switch beside Mix (the reel
   since 15 Oct), each on the black field's own clock (crossref2.js, CVR):

     reel     Faux Reel: a line cut as Faux Reel cuts it (shutter, fade,
              pinch, slat, burn, a colour curtain, a curtain), ending on
              the line's name and sentence, set where the statement sits
     words    Brand, product, place: the statement's own three words, each
              lit while three of its pictures play behind it
     credits  Credits: each picture after a card in its study's own
              colour, its name and year where the statement sits
     band     Letterbox: a wide band in the black over the statement,
              the line named over it and each study under it
     colour   Colour: the line's studies' own colours rising one over the
              next, the statement turning black or white with each
     sheet    Contact sheet: six of the line's pictures at once, cut to
              six more, then lifted away

   Where pictures fill the field the statement steps aside: each word
   lifts out of its line, and rises back into it after (the rooms' rise).
   Brand, product, place keeps it, over a shade; Letterbox and Colour never
   cover it. The cuts are Faux Reel's (sizzle-reel.js): its curves, its
   timings (a cut runs 0.72 of its beat) and its keyframes, the burn's blur
   left out as every cut's has been since 29 Sept.

   On this machine, or with ?cvx= in the address, a picker on the field's
   head flips between them, Mix among them, and plays one at once.

       CoverReel.get(id)  { hold, plan(env), play(box, plan) }
       CoverReel.halt()   stops whatever is playing, the statement back
   ── */
(function () {
  const RE = "cubic-bezier(0.7, 0, 0.15, 1)";     /* Faux Reel's cut */
  const SLAT = "cubic-bezier(0.6, 0, 0.15, 1)";
  const BURN = "cubic-bezier(0.72, 0, 0.18, 1)";
  const CURT = "cubic-bezier(0.2, 0.7, 0.2, 1)";  /* the site's curtain (curtain.css) */
  const RISE = "cubic-bezier(0.16, 1, 0.3, 1)";   /* the rooms' rise (study-panel.css rv-mask) */
  const LIFT = "cubic-bezier(0.7, 0, 0.84, 0)";
  const HALT = { halted: true };

  const STYLE = `
.cvr .cr-st { position: absolute; inset: 0; z-index: 1; overflow: hidden; }
.cvr .cr-l { position: absolute; inset: 0; overflow: hidden; }
.cvr .cr-i, .cvr .cr-l > img { position: absolute; inset: 0; width: 100%; height: 100%; max-width: none; object-fit: cover; display: block; }
.cvr .cr-pop { background: rgba(243, 240, 237, 0.35); opacity: 0; -webkit-backdrop-filter: saturate(4.5) contrast(2.2); backdrop-filter: saturate(4.5) contrast(2.2); }
.cvr .cr-wash { background: #F3F0ED; opacity: 0; }
.cvr .cr-pinch > i { position: absolute; left: 0; right: 0; height: 50.5%; }
.cvr .cr-pinch > i:first-child { top: 0; transform: translateY(-102%); }
.cvr .cr-pinch > i:last-child { bottom: 0; transform: translateY(102%); }
.cvr .cr-strip { position: absolute; top: 0; height: 100%; overflow: hidden; }
.cvr .cr-strip > img { position: absolute; top: 0; height: 100%; max-width: none; object-fit: cover; display: block; }
.cvr .cr-shade { background: linear-gradient(to top, rgba(0, 0, 0, 0.82) 0%, rgba(0, 0, 0, 0.66) 30%, rgba(0, 0, 0, 0) 68%); opacity: 0; }
.cvr .cr-band, .cvr .cr-tile { position: absolute; overflow: hidden; }
.cvr .cr-band { left: 0; right: 0; }
.cvr .cr-t { position: absolute; z-index: 3; margin: 0; pointer-events: none; text-wrap: pretty; }
.cvr .cr-t .g { color: var(--g); }
.cvr .cr-t .n { display: block; }
.cvr .cr-cap { position: absolute; z-index: 3; font-size: 12px; font-weight: 600; letter-spacing: -0.01em; line-height: 1.3; color: #fff; white-space: nowrap; pointer-events: none; }
.cvr .cr-cap .y { margin-left: 0.4em; font-weight: 500; color: var(--g, rgba(255, 255, 255, 0.46)); }
.cvr .cr-cap.lab { font-size: 11px; letter-spacing: 0; color: rgba(255, 255, 255, 0.78); }
.cr-w { display: inline-block; clip-path: inset(-0.2em -0.2em -0.2em -0.2em); }
.cr-wi { display: inline-block; }
.layer.dark .say.cr-dim .cr-w { color: rgba(255, 255, 255, 0.46); transition: color 0.3s ease; }
.layer.dark .say.cr-dim .cr-w.cr-lit { color: var(--paper, #fff); }
.layer.dark.cr-inkb .say { color: #000; }
.layer.dark.cr-inkb .say .g, .layer.dark.cr-inkb .rest .prac { color: rgba(0, 0, 0, 0.46); }
.layer.dark.cr-inkb .rest .prac.by a { color: #000; border-bottom-color: rgba(0, 0, 0, 0.28); }
.cr-pick { position: fixed; z-index: 7; top: calc(var(--m, 20px) + 16px); right: calc(var(--m, 20px) + 16px); display: none; flex-wrap: wrap; justify-content: flex-end; align-items: baseline; gap: 4px 15px;
  max-width: min(370px, calc(100vw - var(--stl, 50vw) - var(--m, 20px) - 48px)); padding: 8px 13px 9px; border-radius: 4px; background: rgba(0, 0, 0, 0.62);
  -webkit-backdrop-filter: blur(10px); backdrop-filter: blur(10px); font-size: 11px; font-weight: 600; line-height: 1.3; }
.cr-pick.on { display: flex; }
.cr-pick button { all: unset; cursor: pointer; color: rgba(255, 255, 255, 0.5); border-bottom: 1px solid transparent; transition: color 0.2s ease, border-color 0.2s ease; }
.cr-pick button:hover { color: #fff; }
.cr-pick button.cur { color: #fff; border-bottom-color: rgba(255, 255, 255, 0.55); }
.cr-pick .k { color: rgba(255, 255, 255, 0.5); font-weight: 500; }
.cr-pick button.play { color: #fff; margin-left: 4px; }
`;
  const el = (t, c, h) => { const e = document.createElement(t); if (c) e.className = c; if (h != null) e.innerHTML = h; return e; };
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  /* a CSS animation's curve runs between each pair of its keyframes; so
     do these, as Faux Reel's keyframes do */
  const ek = (kfs, e) => kfs.map((k, i) => (i < kfs.length - 1 ? Object.assign({ easing: e }, k) : k));
  const grey = (ink) => (/^#?f/i.test(ink.replace("#", "")) ? "rgba(255, 255, 255, 0.46)" : "rgba(0, 0, 0, 0.46)");
  const rgb = (h) => { const n = parseInt(String(h).replace("#", "").slice(0, 6), 16) || 0; return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
  const far = (a, b, d) => { const x = rgb(a), y = rgb(b); return Math.hypot(x[0] - y[0], x[1] - y[1], x[2] - y[2]) > (d || 60); };

  /* the statement on the cover, and its words */
  const restEl = () => document.querySelector("#focus .layer.dark:not(.out) .rest");
  const sayEl = () => { const r = restEl(); return r && r.querySelector(".say"); };
  const words = (node) => {
    if (node._crw && node._crw.length && node._crw[0].isConnected) return node._crw;
    const out = [];
    const walk = (n) => [...n.childNodes].forEach((ch) => {
      if (ch.nodeType === 3) {
        const parts = ch.nodeValue.split(/(\s+)/).filter(Boolean); if (!parts.length) return;
        const fr = document.createDocumentFragment();
        parts.forEach((p) => {
          if (/^\s+$/.test(p)) { fr.appendChild(document.createTextNode(p)); return; }
          const w = el("span", "cr-w"), i = el("span", "cr-wi"); i.textContent = p; w.appendChild(i); fr.appendChild(w); out.push(w);
        });
        ch.replaceWith(fr);
      } else if (ch.nodeType === 1 && !ch.classList.contains("cr-w")) walk(ch);
    });
    walk(node);
    return (node._crw = out);
  };
  const lineOf = (ws) => { let top = -1e9, n = -1; return ws.map((w) => { const t = w.offsetTop; if (Math.abs(t - top) > 3) { n++; top = t; } return n; }); };

  /* ── one play: its timers, its animations and what it changed, so a
     hover, a hidden tab or the picker can stop it at any frame and leave
     the cover as it found it ── */
  let cur = null;
  const halt = () => {
    const c = cur; if (!c) return; cur = null;
    c.dead = true;
    c.timers.forEach(clearTimeout); c.timers.clear();
    c.waits.forEach((w) => w(HALT)); c.waits.clear();
    c.anims.forEach((a) => { try { a.cancel(); } catch (e) { /* gone */ } }); c.anims.clear();
    c.undo.splice(0).reverse().forEach((f) => { try { f(); } catch (e) { /* gone */ } });
    c.st.remove(); c.extra.forEach((x) => x.remove());
  };
  const begin = (box) => {
    halt();
    const c = { dead: false, timers: new Set(), waits: new Set(), anims: new Set(), undo: [], extra: [], z: 1, box, W: box.clientWidth, H: box.clientHeight };
    c.st = el("div", "cr-st"); box.appendChild(c.st);
    c.fr = box.getBoundingClientRect();
    c.T = (ms) => new Promise((res, rej) => {
      if (c.dead) { rej(HALT); return; }
      c.waits.add(rej);
      const id = setTimeout(() => { c.timers.delete(id); c.waits.delete(rej); res(); }, Math.max(0, ms));
      c.timers.add(id);
    });
    c.at = (ms, fn) => { const id = setTimeout(() => { c.timers.delete(id); if (!c.dead) fn(); }, Math.max(0, ms)); c.timers.add(id); };
    c.A = (node, kf, o) => { const a = node.animate(kf, o); c.anims.add(a); a.finished.then(() => { if (!o || !o.fill || o.fill === "backwards" || o.fill === "none") c.anims.delete(a); }, () => c.anims.delete(a)); return a; };
    c.L = (cls, host) => { const L = el("div", "cr-l" + (cls ? " " + cls : "")); L.style.zIndex = String(c.z++); (host || c.st).appendChild(L); return L; };
    /* a picture's layer: the decoded picture itself the first time, a
       copy of it after */
    c.P = (x, host) => { const L = c.L("", host); const im = x.im.isConnected || x.im._used ? x.im.cloneNode() : x.im; x.im._used = true; im.className = "cr-i"; im.alt = ""; L.appendChild(im); return L; };
    c.C = (color, host) => { const L = c.L("", host); L.style.background = color; return L; };
    /* the layers under one go once it covers them */
    c.drop = (L, host) => { const z = +L.style.zIndex; [...(host || c.st).children].forEach((x) => { if (x !== L && x.classList.contains("cr-l") && !x.classList.contains("cr-keep") && +x.style.zIndex < z) x.remove(); }); };
    c.fade = (n, v, d) => { const from = getComputedStyle(n).opacity; if (n._crf) { try { n._crf.cancel(); } catch (e) { /* gone */ } } n._crf = c.A(n, [{ opacity: from }, { opacity: v }], { duration: d || 260, easing: "ease", fill: "forwards" }); };
    cur = c;
    return c;
  };
  const end = (c) => { if (cur === c) halt(); };

  /* ── Faux Reel's cuts (sizzle-reel.js), as a beat of ms: the move runs
     0.72 of it. Each returns when the new layer covers the one under ── */
  const D = (ms) => Math.round(ms * 0.72);
  const IN = {
    cut: () => 0,
    fade: (c, L, ms) => (c.A(L, [{ opacity: 0 }, { opacity: 1 }], { duration: D(ms), easing: "ease", fill: "backwards" }), D(ms)),
    shutter: (c, L, ms) => (c.A(L, [{ clipPath: "inset(50% 0 50% 0)" }, { clipPath: "inset(0 0 0 0)" }], { duration: D(ms), easing: RE, fill: "backwards" }), D(ms)),
    curtain: (c, L, ms) => (c.A(L, [{ clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0 0 0)" }], { duration: D(ms), easing: RE, fill: "backwards" }), D(ms)),
    /* the site's own: up from the foot, as the black field rises */
    rise: (c, L, ms) => (c.A(L, [{ clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0 0 0 0)" }], { duration: ms, easing: CURT, fill: "backwards" }), ms),
    /* Faux Reel's burn: the picture flares in hot and settles, a cream
       wash flashes over it and a pop punches its colour */
    burn: (c, L, ms) => {
      const d = D(ms), host = L.parentNode;
      c.A(L.firstChild, ek([
        { opacity: 0, transform: "scale(1.02)", filter: "brightness(1.5) saturate(2.6) contrast(1.5)" },
        { opacity: 1, transform: "scale(1.015)", filter: "brightness(1.35) saturate(2.2) contrast(1.4)", offset: 0.22 },
        { opacity: 1, transform: "scale(1)", filter: "brightness(1) saturate(1) contrast(1)" },
      ], BURN), { duration: d, fill: "backwards" });
      const p = c.L("cr-pop", host), w = c.L("cr-wash", host);
      c.A(p, ek([{ opacity: 0 }, { opacity: 1, offset: 0.18 }, { opacity: 0 }], BURN), { duration: d });
      c.A(w, ek([{ opacity: 0 }, { opacity: 0.95, offset: 0.16 }, { opacity: 0.3, offset: 0.4 }, { opacity: 0 }], BURN), { duration: d });
      c.at(d, () => { p.remove(); w.remove(); });
      return Math.round(d * 0.22);
    },
    /* Faux Reel's push: in from the right, the last one shoved off */
    whip: (c, L, ms, prev) => {
      c.A(L, [{ transform: "translateX(100%)" }, { transform: "none" }], { duration: D(ms), easing: RE, fill: "backwards" });
      if (prev) c.A(prev, [{ transform: "none" }, { transform: "translateX(-100%)" }], { duration: D(ms), easing: RE, fill: "forwards" });
      return D(ms);
    },
  };
  /* in on any of them, then the ones under go */
  const put = (c, fx, L, ms, prev, host) => { const at = (IN[fx] || IN.cut)(c, L, ms, prev); c.at(at, () => c.drop(L, host)); return at; };
  /* Faux Reel's slat: the picture comes down in six strips, left first */
  const slat = (c, x, ms, host) => {
    const d = D(ms), sd = Math.round(d * 0.7), N = 6, W = (host || c.st).clientWidth;
    const L = c.L("", host);
    for (let k = 0; k < N; k++) {
      const s = el("div", "cr-strip"); s.style.left = (k * 100) / N + "%"; s.style.width = "calc(" + 100 / N + "% + 1px)";
      const im = x.im.cloneNode(); im.className = ""; im.alt = ""; im.style.left = (-k * W) / N + "px"; im.style.width = W + "px";
      s.appendChild(im); L.appendChild(s);
      c.A(s, [{ clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0 0)" }], { duration: sd, delay: Math.round(k * d * 0.08), easing: SLAT, fill: "backwards" });
    }
    c.at(sd + Math.round((N - 1) * d * 0.08), () => c.drop(L, host));
    return L;
  };
  /* Faux Reel's pinch: two bars of colour close on the last picture and
     open on the next */
  const pinch = (c, make, ms, color, host) => {
    const d = D(ms), L = make(); L.style.visibility = "hidden";
    const B = c.L("cr-pinch", host); B.innerHTML = "<i></i><i></i>";
    [...B.children].forEach((b, i) => {
      b.style.background = color; const off = i ? "translateY(102%)" : "translateY(-102%)";
      c.A(b, ek([{ transform: off }, { transform: "translateY(0)", offset: 0.45 }, { transform: "translateY(0)", offset: 0.55 }, { transform: off }], RE), { duration: d, fill: "both" });
    });
    c.at(Math.round(d * 0.5), () => { L.style.visibility = ""; c.drop(L, host); });
    c.at(d, () => B.remove());
    return L;
  };
  /* back to black: the black comes up from the foot over the last frame */
  const black = (c, ms) => { const K = c.C("#000"); put(c, "rise", K, ms || 560); return K; };

  /* ── the statement steps aside: each word lifts out of its line, and
     after rises back into it, line by line (the rooms' rise). A word
     travels half again its height: at the statement's 1.1 its letters
     stand taller than its line, and a shorter trip left their feet and
     tops showing at the mask's edge ── */
  const riseIn = (c, node, o) => {
    o = o || {};
    const ws = words(node), ls = lineOf(ws), dur = o.dur || 1200, at = o.at || 0;
    (node._crl || []).forEach((a) => { try { a.cancel(); } catch (e) { /* gone */ } }); node._crl = [];
    const per = Math.min(6, 420 / (node.textContent.length || 1));
    let chars = 0, last = 0;
    ws.forEach((w, i) => {
      const d = at + ls[i] * 45 + Math.round(chars * per); chars += w.textContent.length + 1; last = Math.max(last, d);
      c.A(w.firstChild, [{ transform: "translateY(150%)" }, { transform: "none" }], { duration: dur, delay: d, easing: RISE, fill: "backwards" });
    });
    return last + dur;
  };
  const liftOut = (c, node, o) => {
    o = o || {};
    const ws = words(node), ls = lineOf(ws), dur = o.dur || 440;
    node._crl = [];
    let last = 0;
    ws.forEach((w, i) => { const d = (o.at || 0) + ls[i] * 35; last = Math.max(last, d); node._crl.push(c.A(w.firstChild, [{ transform: "none" }, { transform: "translateY(-150%)" }], { duration: dur, delay: d, easing: LIFT, fill: "forwards" })); });
    return last + dur;
  };
  const aside = (c) => {
    const r = restEl(); if (!r) return 0;
    const say = r.querySelector(".say"), by = r.querySelector(".prac");
    if (by) c.fade(by, 0, 240);
    return say ? liftOut(c, say) : 240;
  };
  const back = (c, at) => {
    const r = restEl(); if (!r) return 0;
    const say = r.querySelector(".say"), by = r.querySelector(".prac");
    const t = say ? riseIn(c, say, { at }) : 0;
    if (by) c.at((at || 0) + 300, () => c.fade(by, 1, 500));
    return Math.max(t, (at || 0) + 800);
  };
  /* type set as the statement is set, where it sits */
  const sayBox = (c) => {
    const say = sayEl();
    if (!say) return { left: 32, bottom: 44, top: c.H - 200, width: Math.min(c.W - 64, 680), fs: "38px", lh: "1.1", ls: "-0.045em", fw: "500" };
    const r = say.getBoundingClientRect(), cs = getComputedStyle(say);
    return { left: r.left - c.fr.left, bottom: c.fr.bottom - r.bottom, top: r.top - c.fr.top, width: r.width, fs: cs.fontSize, lh: cs.lineHeight, ls: cs.letterSpacing, fw: cs.fontWeight };
  };
  const typeEl = (c, b, html, ink) => {
    const t = el("div", "cr-t", html);
    Object.assign(t.style, { left: Math.round(b.left) + "px", bottom: Math.round(b.bottom) + "px", width: Math.round(b.width) + "px", fontSize: b.fs, lineHeight: b.lh, letterSpacing: b.ls, fontWeight: b.fw });
    inkOf(t, ink);
    c.box.appendChild(t); c.extra.push(t);
    return t;
  };
  const inkOf = (t, ink) => { t.style.color = ink; t.style.setProperty("--g", grey(ink)); };

  /* ── what a run shows ── */
  const PIC = (env, k) => {
    const s = env.study(k);
    return s && s.top && s.top.src && s.top.w >= 2400 && !s.top.alpha ? { k, p: s.top, t: env.title(k), y: String(env.year(k) || ""), fill: s.fill || "#111111", ink: s.ink || "#FFFFFF" } : null;
  };
  const picsOf = (env, r) => (r ? r.pics.map((x) => PIC(env, x.k)).filter(Boolean) : []);
  /* n of a list from a point on, none twice and none of skip */
  const take = (list, n, from, skip) => {
    const out = [], L = list.length;
    for (let i = 0; i < L && out.length < n; i++) { const x = list[(((from || 0) % L) + i) % L]; if (!out.some((y) => y.k === x.k) && !(skip && skip.has(x.k))) out.push(x); }
    return out;
  };
  const at = (list, i) => list[i % list.length];

  const X = {};
  /* 1 ── Faux Reel: the line cut as Faux Reel cuts it, its default run
     (buildSequence) with the line's name for its title, and the title set
     as the statement is set, the line's sentence after it in grey */
  X.reel = {
    name: "Faux Reel", hold: 5500,
    plan(env) {
      const pics = take(picsOf(env, env.r), 6, env.lap * 6), line = env.r.line || { name: env.r.name, color: "#363D45", ink: "#FFFFFF", sentence: "" };
      const c1 = (pics.map((x) => x.fill).find((f) => far(f, line.color, 90) && far(f, "#000000", 90)) || "#F3F0ED");
      return { pics, line, c1 };
    },
    async play(c, P) {
      const S = P.pics, line = P.line, b = sayBox(c);
      aside(c);
      let L = c.P(at(S, 0)); put(c, "shutter", L, 640); await c.T(640);
      L = c.P(at(S, 1)); put(c, "fade", L, 420); await c.T(420);
      pinch(c, () => c.P(at(S, 2)), 520, line.color); await c.T(520);
      slat(c, at(S, 3), 700); await c.T(700);
      L = c.P(at(S, 4)); put(c, "burn", L, 640); await c.T(640);
      L = c.C(P.c1); put(c, "curtain", L, 380); await c.T(380);
      L = c.P(at(S, 5)); put(c, "curtain", L, 720); await c.T(720);
      L = c.C(line.color); put(c, "curtain", L, 800);
      const t = typeEl(c, b, '<span class="n">' + esc(line.name) + "</span>" + (line.sentence ? '<span class="g">' + esc(line.sentence) + "</span>" : ""), line.ink || "#FFFFFF");
      riseIn(c, t, { at: 160, dur: 1000 });
      await c.T(1700);
      black(c); liftOut(c, t, { dur: 320 });
      await c.T(600);
      await c.T(back(c, 0));
    },
  };
  /* 2 ── Brand, product, place: the statement's own words, each lit while
     three of its pictures play behind it, the rest of it in grey */
  X.words = {
    name: "Brand, product, place", hold: 4500,
    plan(env) {
      const of = (re) => env.R.filter((r) => r.line && re.test(r.line.tag)).flatMap((r) => picsOf(env, r));
      const used = new Set();
      const g = (key, list) => { const ps = take(list, 3, env.n * 3, used); ps.forEach((x) => used.add(x.k)); return { key, pics: ps }; };
      /* brand is the Branding line's marks, type and patterns, not the
         app and the campaigns it also holds */
      const tags = (x) => (env.study(x.k).tags || []);
      const brand = of(/^branding$/).filter((x) => !tags(x).some((t) => t === "digital" || t === "app"));
      const groups = [g("brand", brand), g("product", of(/^(app|systems)$/).concat(of(/^digital$/))), g("place", of(/^interiors$/))].filter((x) => x.pics.length);
      return { groups, pics: groups.flatMap((x) => x.pics) };
    },
    async play(c, P) {
      const say = sayEl(), ws = say ? words(say) : [];
      const word = (key) => ws.find((w) => new RegExp("^" + key + "\\b", "i").test(w.textContent));
      const sh = c.L("cr-shade cr-keep"); sh.style.zIndex = "590";
      if (say) { say.classList.add("cr-dim"); c.undo.push(() => { say.classList.remove("cr-dim"); ws.forEach((w) => w.classList.remove("cr-lit")); }); }
      const lit = (w) => ws.forEach((x) => x.classList.toggle("cr-lit", x === w));
      const MOVES = [["rise", 560], ["cut", 380], ["burn", 640], ["curtain", 620], ["cut", 380], ["cut", 420], ["whip", 660], ["cut", 380], ["cut", 520]];
      let i = 0, prev = null;
      c.fade(sh, 1, 400);
      for (const g of P.groups) {
        for (const x of g.pics) {
          const [fx, ms] = MOVES[i++] || ["cut", 420];
          const L = c.P(x);
          if (x === g.pics[0]) lit(word(g.key));
          put(c, fx, L, ms, prev); prev = L;
          await c.T(ms);
        }
      }
      await c.T(240);
      black(c);
      c.at(120, () => { if (say) say.classList.remove("cr-dim"); lit(null); c.fade(sh, 0, 400); });
      await c.T(700);
    },
  };
  /* 3 ── Credits: a card in each study's own colour, its name and year
     where the statement sits, then its picture under the name */
  X.credits = {
    name: "Credits", hold: 5500,
    plan(env) { return { pics: take(picsOf(env, env.r), 4, env.lap * 4) }; },
    async play(c, P) {
      const b = sayBox(c);
      aside(c);
      const sh = c.L("cr-shade cr-keep"); sh.style.zIndex = "590";
      const CARD = ["rise", "curtain", "shutter", "curtain"], PIC_ = ["cut", "burn", "cut", "slat"];
      let t = null;
      await c.T(380);
      for (let i = 0; i < P.pics.length; i++) {
        const x = P.pics[i];
        const C = c.C(x.fill); put(c, CARD[i % 4], C, CARD[i % 4] === "rise" ? 560 : 600);
        c.fade(sh, 0, 180);
        /* the last name lifts out before the next rises into its place */
        const was = t;
        if (was) { liftOut(c, was, { dur: 220 }); c.at(260, () => was.remove()); }
        t = typeEl(c, b, esc(x.t) + (x.y ? ' <span class="g">' + esc(x.y) + "</span>" : ""), x.ink);
        riseIn(c, t, { at: was ? 250 : 120, dur: 760 });
        await c.T(760);
        const fx = PIC_[i % 4];
        if (fx === "slat") slat(c, x, 760); else put(c, fx, c.P(x), 760);
        const tt = t; c.at(fx === "slat" ? 120 : 0, () => inkOf(tt, "#FFFFFF"));
        c.fade(sh, 1, 220);
        await c.T(820);
      }
      black(c); c.fade(sh, 0, 300); if (t) liftOut(c, t, { dur: 300 });
      await c.T(600);
      await c.T(back(c, 0));
    },
  };
  /* 4 ── Letterbox: a wide band in the black over the statement, which it
     never covers, opened from a hairline and shut back to one; the line
     named over it and each study under it, as a figure is captioned */
  X.band = {
    name: "Letterbox", hold: 4000,
    plan(env) { return { pics: take(picsOf(env, env.r), 6, env.lap * 6), name: env.r.name }; },
    async play(c, P) {
      const b = sayBox(c), r = restEl();
      const foot = r ? r.getBoundingClientRect().top - c.fr.top : c.H * 0.7;
      const bh = Math.round(Math.max(120, Math.min(c.W / 2.39, foot - 150))), top = Math.round(Math.max(64, (foot - bh) / 2));
      const band = el("div", "cr-band"); band.style.top = top + "px"; band.style.height = bh + "px"; c.st.appendChild(band);
      const lab = el("div", "cr-cap lab", esc(P.name)), cap = el("div", "cr-cap");
      lab.style.left = cap.style.left = Math.round(b.left) + "px"; lab.style.top = top - 25 + "px"; cap.style.top = top + bh + 11 + "px";
      [lab, cap].forEach((x) => { x.style.opacity = "0"; c.box.appendChild(x); c.extra.push(x); });
      const capOf = (x) => { cap.innerHTML = esc(x.t) + (x.y ? '<span class="y">' + esc(x.y) + "</span>" : ""); };
      let L = c.P(P.pics[0], band); capOf(P.pics[0]);
      c.A(band, [{ clipPath: "inset(50% 0 50% 0)" }, { clipPath: "inset(0 0 0 0)" }], { duration: 700, easing: RE, fill: "backwards" });
      c.at(380, () => { c.fade(lab, 1, 400); c.fade(cap, 1, 400); });
      await c.T(1100);
      const MOVES = [["cut", 460], ["burn", 680], ["curtain", 640], ["cut", 460], ["whip", 720]];
      for (let i = 1; i < P.pics.length; i++) {
        const [fx, ms] = MOVES[(i - 1) % MOVES.length], x = P.pics[i];
        const N = c.P(x, band); put(c, fx, N, ms, L, band); L = N;
        c.at(fx === "cut" || fx === "burn" ? 0 : Math.round(D(ms) * 0.5), () => capOf(x));
        await c.T(ms + (i === P.pics.length - 1 ? 500 : 0));
      }
      c.A(band, [{ clipPath: "inset(0 0 0 0)" }, { clipPath: "inset(50% 0 50% 0)" }], { duration: 560, easing: RE, fill: "forwards" });
      c.fade(lab, 0, 300); c.fade(cap, 0, 300);
      await c.T(620);
    },
  };
  /* 5 ── Colour: the line's studies' own colours, each rising over the
     last as the field rises, the statement black on a light one and
     white on a dark, the study named at the field's head */
  X.colour = {
    name: "Colour", hold: 4000,
    plan(env) {
      const ks = (env.r.ks || []).slice(), frames = [];
      const L = ks.length, from = L ? (env.lap * 3) % L : 0;
      for (let i = 0; i < L && frames.length < 8; i++) {
        const k = ks[(from + i) % L], s = env.study(k); if (!s || !s.fill) continue;
        if (!far(s.fill, "#000000", 70)) continue;
        if (frames.length && !far(frames[frames.length - 1].fill, s.fill, 70)) continue;
        frames.push({ k, fill: s.fill, ink: s.ink || "#FFFFFF", t: env.title(k), y: String(env.year(k) || "") });
      }
      return { frames, pics: [] };
    },
    async play(c, P) {
      const lay = document.querySelector("#focus .layer.dark:not(.out)"), b = sayBox(c);
      const ink = (v) => { if (lay) lay.classList.toggle("cr-inkb", !/^#?f/i.test(v.replace("#", ""))); };
      if (lay) c.undo.push(() => lay.classList.remove("cr-inkb"));
      const cap = el("div", "cr-cap"); cap.style.left = Math.round(b.left) + "px"; cap.style.top = "26px"; c.box.appendChild(cap); c.extra.push(cap);
      const GAPS = [620, 520, 460, 440, 440, 460, 520, 640];
      for (let i = 0; i < P.frames.length; i++) {
        const f = P.frames[i];
        const L = c.C(f.fill); put(c, "rise", L, 560);
        c.at(70, () => ink(f.ink));
        c.at(240, () => { cap.innerHTML = esc(f.t) + (f.y ? '<span class="y">' + esc(f.y) + "</span>" : ""); inkOf(cap, f.ink); });
        await c.T(GAPS[i] || 460);
      }
      await c.T(300);
      black(c); c.at(70, () => ink("#FFFFFF")); c.fade(cap, 0, 240);
      await c.T(640);
    },
  };
  /* 6 ── Contact sheet: six of the line's pictures at once, two across
     and three down, each up from its foot in reading order; then all cut
     to six more corner to corner; then lifted away, the last first */
  X.sheet = {
    name: "Contact sheet", hold: 5000,
    plan(env) {
      let pics = take(picsOf(env, env.r), 12, env.lap * 6);
      if (pics.length < 12) { const nx = env.R[(env.n + 1) % env.R.length]; pics = pics.concat(take(picsOf(env, nx), 12 - pics.length, env.lap * 6, new Set(pics.map((x) => x.k)))); }
      return { pics };
    },
    async play(c, P) {
      aside(c);
      const g = 4, cols = 2, rows = 3, tw = (c.W - g * (cols - 1)) / cols, th = (c.H - g * (rows - 1)) / rows, tiles = [];
      for (let r = 0; r < rows; r++) for (let q = 0; q < cols; q++) {
        const t = el("div", "cr-tile"); t.style.cssText = "left:" + (q * (tw + g)).toFixed(1) + "px;top:" + (r * (th + g)).toFixed(1) + "px;width:" + tw.toFixed(1) + "px;height:" + th.toFixed(1) + "px";
        t._rq = r + q; c.st.appendChild(t); tiles.push(t);
      }
      const A = P.pics.slice(0, 6), B = P.pics.slice(6, 12);
      await c.T(200);
      tiles.forEach((t, i) => {
        c.P(at(A, i), t);
        c.A(t, [{ clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0 0 0 0)" }], { duration: 560, delay: i * 85, easing: CURT, fill: "backwards" });
      });
      await c.T(560 + 5 * 85 + 800);
      tiles.forEach((t, i) => c.at(t._rq * 95, () => { const L = c.P(B.length ? at(B, i) : at(A, i + 3), t); c.drop(L, t); }));
      await c.T(3 * 95 + 1000);
      tiles.forEach((t, i) => c.A(t, [{ clipPath: "inset(0 0 0 0)" }, { clipPath: "inset(0 0 100% 0)" }], { duration: 520, delay: (5 - i) * 60, easing: CURT, fill: "forwards" }));
      await c.T(520 + 5 * 60);
      await c.T(back(c, 0));
    },
  };

  const ORDER = ["reel", "words", "credits", "band", "colour", "sheet"];
  const ALIAS = { color: "colour", letterbox: "band", grid: "sheet", faux: "reel" };
  const id = (q) => { q = String(q || "").toLowerCase(); q = ALIAS[q] || q; return X[q] ? q : null; };

  /* the picker: Mix and the six, the one playing marked, and Play */
  let pick = null;
  const picker = (host) => {
    if (pick || !document.body) return;
    pick = el("div", "cr-pick");
    const list = [{ id: "mix", name: "Mix" }].concat(ORDER.map((k) => ({ id: k, name: X[k].name })));
    list.forEach((m) => {
      const b = el("button", "", esc(m.name)); b.type = "button"; b.dataset.id = m.id;
      b.addEventListener("click", (e) => { e.preventDefault(); e.stopPropagation(); host.set(m.id); mark(); });
      pick.appendChild(b);
    });
    const p = el("button", "play", "Play"); p.type = "button";
    p.addEventListener("click", (e) => { e.preventDefault(); e.stopPropagation(); host.play(); });
    pick.appendChild(p);
    const mark = () => [...pick.querySelectorAll("button[data-id]")].forEach((b) => b.classList.toggle("cur", b.dataset.id === host.get()));
    mark();
    document.body.appendChild(pick);
  };

  const css = el("style"); css.textContent = STYLE; (document.head || document.documentElement).appendChild(css);

  window.CoverReel = {
    ids: ORDER.concat(Object.keys(ALIAS)),
    id,
    get: (q) => { const k = id(q); return k ? { hold: X[k].hold, plan: X[k].plan, play: (box, plan) => { const c = begin(box); return X[k].play(c, plan).then(() => end(c), (e) => { if (e !== HALT) { end(c); throw e; } }); } } : null; },
    halt,
    playing: () => !!cur,
    picker,
    rest: (on) => { if (pick) pick.classList.toggle("on", !!on); },
  };
})();
