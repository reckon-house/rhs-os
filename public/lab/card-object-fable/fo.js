/* fo.js, live on the homepage. Since 17 Dec 2026 it carries the flip burst's hooks (FOPIT.make / play / move, from fx.js:
   steam with tiny sparkle blown out of the card's sides as it turns), the Tools key unit that plays itself (meter in its
   own grille, screen runs through the tools, the orange key floods the card) and the Worked With speaker's rings kept
   inside its grille. These came from the lab copies fo3.js (.playwright-mcp/fo/mk-fo3.py) and fo3w.js
   (.playwright-mcp/word/mk-word.py); those scripts patched the older fo.js and won't apply to this one.

   CARD OBJECTS, the Fable take (6 Dec 2026). See fo.css for his words.

   Since 25 Dec 2026 the seven backs that open are pictures (backs.js, backs.css, backs/); the css backs below are what
   a visitor gets until a picture has arrived. ?fpic=0 shows only the css ones.

   What is different from the first take (/lab/card-object/obj.js):
   - Eight devices of one family, one per card, each with its own back built from the card's own data (the camera's
     film counter is the number of studies, the clock's dial runs through his years, the patch bay's jacks are his
     capabilities, the speaker's badge counts who he worked with) and its own controls on its edges.
   - One turn, not two. The card turns its back to you, the back grows to the opened size while the other cards move,
     and the card comes round already open. Nothing of the bento's own open is on screen while the card is turned:
     the turning object is a still of the card in a layer of its own, and the real card is shown again flat, so the
     faces never fight the open for the same frame (the blinking in the first take).
   - Every frame of a turn is computed up front and played as Web Animations inside the motion deck's group, so the
     deck's speeds and Scrub step it frame by frame, and the bench's Notes take a note at the frame you are on.
   - Three turns (Turn, Roll, Toss), three materials (Moulded, Aluminium, Clear), and Backs, which turns every card
     over at once so the backs can be judged side by side.

   Flags: ?fmove=turn|roll|toss|off  ?fmat=moulded|alu|clear  ?fbacks=1 (start on the backs)  ?fo=0 (off).
   The bench (bottom left) sets the same and remembers them. Keys: B backs, N notes.

   fo2 (13 Dec 2026, lab only, /lab/density/crossref2-fo2.html): the gadget pass, more real detail on every back. Port it by
   copying fo2.js/fo2.css over fo.js/fo.css (the LAB test already knows both lab pages).

   LIVE on the homepage since 10 Dec 2026 (his "i love the moulded look - let's push this live!"): crossref2.html loads
   this file and fo.css with the bento (phones too since 31 Dec 2026). A visitor gets Toss, Moulded and Works and nothing to
   set; anyone who asks for less motion keep the bento's own open; ?fo=1 forces the objects on,
   ?fo=0 turns them off. The bench, the notes and their keys show only on the lab page (crossref2-fo.html) or with
   ?fbench=1, and only there does a setting come back from localStorage. */
(function () {
  const q = new URLSearchParams(location.search);
  if (q.get('fo') === '0') return;
  const H0 = document.documentElement;
  if (q.get('fo') !== '1' && ((H0.classList.contains('tab') && !H0.classList.contains('bento-m')) || matchMedia('(prefers-reduced-motion: reduce)').matches)) return;
  const LAB = q.get('fbench') === '1' || /crossref2-fo[23]?\.html$/.test(location.pathname);
  let tries = 0;
  const boot = () => {
    if (!window.BX || !BX.tiles || !BX.tiles.length || !document.getElementById('bx') || !window.MO) { if (++tries < 200) setTimeout(boot, 100); return; }
    init();
  };
  boot();

  function init() {
    const H = document.documentElement, bx = document.getElementById('bx'), TOC = window.TOC || {};
    const R = (el) => el.getBoundingClientRect();
    const KEY = 'fo-bench-v1';
    let mem = {}; if (LAB) try { mem = JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) {}
    const st = Object.assign({ move: 'toss', mat: 'moulded', act: 'works' }, mem);
    if (q.get('fact')) st.act = q.get('fact');
    if (q.get('fmove')) st.move = q.get('fmove');
    if (q.get('fmat')) st.mat = q.get('fmat');
    const save = () => { try { localStorage.setItem(KEY, JSON.stringify({ move: st.move, mat: st.mat, act: st.act })); } catch (e) {} };
    const fine = matchMedia('(pointer: fine)').matches || q.get('fo') === '1';

    /* ── the family ─────────────────────────────────────────── */
    const CARDS = {
      lines: { iris: [72, 50], no: 1, kind: 'Radio', d: 30, back: 'radio', edges: { r: ['wheel'], t: ['btn', 'btn'], l: ['port'] } },
      figures: { iris: [72, 22], no: 2, kind: 'Counter', d: 22, back: 'calc', edges: { r: ['slide'], t: ['led'] } },
      work: { iris: [74, 50], no: 3, kind: 'Camera', d: 40, back: 'camera', edges: { t: ['shutter', 'btn'], r: ['lug'], l: ['port', 'slide'] } },
      years: { no: 4, kind: 'Clock', d: 34, back: 'clock', edges: { r: ['crown'], t: ['btn'] } },
      capabilities: { iris: [50, 40], no: 5, kind: 'Patch bay', d: 28, back: 'patch', edges: { l: ['jack', 'jack', 'jack', 'jack'], t: ['led', 'led'] } },
      tools: { iris: [50, 45], no: 6, kind: 'Key unit', d: 18, back: 'keys', edges: { t: ['port', 'jack', 'led'] } },
      credits: { iris: [50, 50], no: 7, kind: 'Speaker', d: 44, back: 'speaker', edges: { r: ['wheel'], b: ['vent'] } },
      about: { iris: [50, 50], no: 8, kind: 'Name plate', d: 14, back: 'plate', edges: { r: ['port'] } },
    };
    const NAME = { lines: 'What I Make', figures: 'Figures', work: 'Work', years: 'Years', capabilities: 'Range', tools: 'Tools', credits: 'Worked With', about: 'About' };
    const cfgOf = (t) => Object.assign({ g: t.dataset.g, name: NAME[t.dataset.g] || 'Index' }, CARDS[t.dataset.g] || { no: BX.tiles.indexOf(t) + 1, kind: 'Module', d: 24, back: 'grille', edges: { r: ['port'] } });
    const listOf = (g) => (Array.isArray(TOC[g]) ? TOC[g] : (BX.G && BX.G[g] && BX.G[g].list) || []);

    /* ── colours from the card itself ───────────────────────── */
    const rgbOf = (s) => (s.match(/[\d.]+/g) || [239, 238, 233]).map(Number);
    const lum = ([r, g, b]) => (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
    const mix = (a, b, k) => a.slice(0, 3).map((v, i) => Math.round(v + (b[i] - v) * k));
    const css = (c) => `rgb(${c.join(' ')})`;
    const W = [255, 255, 255], K = [0, 0, 0];
    const colours = (t, own) => { // own: the body colour of a back that is a picture (backs.js)
      const cs = getComputedStyle(t);
      let body = own || rgbOf(cs.backgroundColor);
      if (body.length === 4 && body[3] < 0.5) body = [239, 238, 233];
      body = body.slice(0, 3);
      const dark = lum(body) < 0.35;
      let side = dark ? mix(body, W, 0.1) : mix(body, K, 0.12);
      if (st.mat === 'alu') side = [192, 194, 192];
      const v = { '--r': cs.borderTopLeftRadius || '18px', '--body': css(body),
        '--seam': css(mix(side, K, dark ? 0.35 : 0.24)), '--hole': css(dark ? mix(body, K, 0.55) : mix(body, K, 0.34)),
        '--rim': css(dark ? mix(body, W, 0.1) : mix(body, K, 0.08)), '--tone': dark ? 'rgb(255 255 255 / .5)' : 'rgb(0 0 0 / .46)',
        '--ink': dark ? '#F3EDE4' : '#141210', '--key': css(dark ? mix(body, W, 0.2) : mix(body, K, 0.07)),
        // the realism pass: a highlight for edges that face the light, the light across the back, the shell's grain
        '--fhi': dark ? 'rgb(255 255 255 / .11)' : 'rgb(255 255 255 / .8)', '--fgl': dark ? 'rgb(255 255 255 / .07)' : 'rgb(255 255 255 / .26)', '--fdk': dark ? 'rgb(0 0 0 / .26)' : 'rgb(0 0 0 / .08)',
        '--grain': dark ? 'var(--gw)' : 'var(--gk)' };
      if (st.mat === 'clear') {
        Object.assign(v, { '--side': 'rgb(214 222 226 / .07)', '--side-t': 'rgb(235 240 242 / .5)', '--side-b': 'rgb(150 158 162 / .5)', '--side-r': 'rgb(200 208 212 / .42)',
          '--side-l': 'rgb(220 226 230 / .42)', '--seam': 'rgb(120 128 132 / .5)' });
      } else {
        Object.assign(v, { '--side': css(side), '--side-t': css(mix(side, W, 0.24)), '--side-b': css(mix(side, K, 0.24)), '--side-r': css(mix(side, K, 0.08)), '--side-l': css(mix(side, W, 0.07)) });
      }
      return v;
    };
    const setVars = (el, v) => { for (const k in v) el.style.setProperty(k, v[k]); };

    /* ── small makers ───────────────────────────────────────── */
    const rnd = (seed) => () => { seed |= 0; seed = (seed + 0x6D2B79F5) | 0; let x = Math.imul(seed ^ (seed >>> 15), 1 | seed); x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x; return ((x ^ (x >>> 14)) >>> 0) / 4294967296; };
    const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    const bars = (seed) => { const r = rnd(seed); let x = 0, s = []; while (x < 100) { const w = 1 + Math.floor(r() * 4), gap = 1 + Math.floor(r() * 3); s.push(`var(--ink) ${x}% ${x + w}%`, `transparent ${x + w}% ${x + w + gap}%`); x += w + gap; } return `linear-gradient(90deg, ${s.join(', ')})`; };
    const qr = (seed) => { const r = rnd(seed), n = 11; let c = ''; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const corner = (x < 3 && y < 3) || (x > 7 && y < 3) || (x < 3 && y > 7); if (corner ? !(x % 2 === 1 && y % 2 === 1 && (x === 1 || x === 9) && (y === 1 || y === 9)) : r() < 0.45) c += `<rect x="${x}" y="${y}" width="1" height="1"/>`; } return `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 ${n} ${n}' fill='%23222'>${c}</svg>`).replace(/%2523/g, '%23')}")`; };
    const PCB = (() => { const r = rnd(7); let p = ''; for (let i = 0; i < 14; i++) { const x = Math.round(r() * 160), y = Math.round(r() * 160), dx = Math.round((r() - 0.5) * 120), dy = Math.round((r() - 0.5) * 60); p += `<path d='M${x} ${y} h${dx} l${Math.sign(dy) * 12} ${dy}'/><circle cx='${x}' cy='${y}' r='2.6'/>`; } return `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160' fill='none' stroke='#8a9094' stroke-width='1.4' opacity='.75'>${p}</svg>`)}") 0 0 / 160px 160px`; })();
    const scr = () => '<i class="fo-scr" style="left:10px;top:10px"></i><i class="fo-scr" style="right:10px;top:10px;--sr:-20deg"></i><i class="fo-scr" style="left:10px;bottom:10px;--sr:70deg"></i><i class="fo-scr" style="right:10px;bottom:10px;--sr:10deg"></i>';
    const reg = (c) => `<span class="fo-reg">Input 5V ⎓ 0.5A · RH-0${c.no} · S/N 26${String(c.no * 7919 % 10000).padStart(4, '0')}<br>Designed and assembled in Celina, Texas</span>`;
    const plate = (c, line, bg) => `<div class="fo-plate"${bg ? ' style="background:var(--body);padding:8px 10px;border-radius:8px;left:12px;bottom:12px"' : ''}><b>Reckon*House</b><span>Model RH-0${c.no} · ${esc(c.name)}</span><span>${esc(line)}</span></div>`;
    const chips = (c) => { if (st.mat !== 'clear') return ''; const r = rnd(c.no * 31); let h = ''; for (let i = 0; i < 3; i++) h += `<i class="fo-chip" style="left:${8 + Math.round(r() * 70)}%;top:${10 + Math.round(r() * 55)}%;width:${24 + Math.round(r() * 30)}px;height:${16 + Math.round(r() * 18)}px"></i>`; return h; };

    /* ── the backs ──────────────────────────────────────────── */
    const PJC = 8, PJR = 5, PJN = PJC * PJR, PJ = (i) => ({ x: +(((i % PJC) + 0.5) / PJC * 100).toFixed(2), y: +((Math.floor(i / PJC) + 0.36) / PJR * 100).toFixed(2) });
    const PREST = [[0, 3, '#AF2E1B'], [3, 14, '#CC6324'], [8, 19, '#3B4B59']];
    const PPLUG = [[5, 18, '#736B1E'], [10, 23, '#BFA07A'], [21, 28, '#E8552A'], [26, 39, '#3B4B59'], [12, 35, '#AF2E1B']];
    const BACKS = {
      radio: (c) => { const G = 'min(70cqh, 50cqw, 320px)';
        return `<div class="fo-ring" style="width:calc(${G} * 1.24);height:calc(${G} * 1.24);right:calc(7cqw - ${G} * .12);top:calc(50cqh - ${G} * .62)"></div>
          <div class="fo-grill" style="width:${G};height:${G};right:7cqw;top:calc(50cqh - ${G} / 2)"></div>
          <i class="fo-pwr" style="left:30px;top:30px"></i><span class="fo-small" style="left:66px;top:38px">Power</span>
          <div class="fo-door" style="left:26px;top:calc(50cqh - 30px);width:min(30cqw,150px);height:46px"></div>
          <span class="fo-small" style="left:30px;top:calc(50cqh + 22px)">${listOf('lines').length} bands</span>` + plate(c, 'Tuned in Celina, Texas'); },
      calc: (c) => { const S = 'min(56cqw, 300px)', L = (TOC.figureLeads || []).slice(0, 4);
        return `<div class="fo-slots" style="left:26px;top:28px;width:calc(100cqw - 78px - ${S});height:calc(100cqh - 120px)"></div>
          <div class="fo-sticker" style="right:26px;top:26px;width:${S}"><b>Spec</b>${L.map((f, i) => `<div class="rw"><span>Figure 0${i + 1}</span><em>${esc(f.label)}</em></div>`).join('')}
          <div class="rw"><span>Figures on file</span><em>${listOf('figures').length}</em></div></div>
          <i style="right:26px;bottom:22px;width:80px;height:20px;background:${bars(c.no)};opacity:.7"></i>` + plate(c, 'Counts what was made'); },
      camera: (c) => { const L = 'min(74cqh, 46cqw, 300px)', n = String(listOf('work').length).padStart(2, '0');
        return `<div class="fo-lens" style="width:${L};height:${L};right:6cqw;top:calc(50cqh - ${L} / 2)"></div>
          <i class="fo-vf" style="left:28px;top:28px;width:64px;height:42px"></i>
          <span class="fo-ctr" style="left:28px;top:88px">${n}</span><span class="fo-small" style="left:30px;top:128px">Exposures</span>` + plate(c, `${listOf('work').length} studies on the roll`); },
      clock: (c) => { const D = 'min(72cqh, 46cqw, 320px)', ys = listOf('years').map((y) => +y.year || +y.label).filter(Boolean), y0 = Math.min(...ys), y1 = Math.max(...ys);
        return `<div class="fo-dial" style="width:${D};height:${D};right:7cqw;top:calc(50cqh - ${D} / 2)">
            <i class="hd" style="height:calc(${D} * .3);margin-left:-1.5px;translate:0 -100%;rotate:304deg"></i>
            <i class="hd" style="height:calc(${D} * .4);width:2px;margin-left:-1px;translate:0 -100%;rotate:62deg;background:#E8552A"></i>
            <span class="yr" style="translate:-50% calc(${D} * -.36)">${y1}</span><span class="yr" style="translate:-50% calc(${D} * .3)">${y0}</span></div>
          <i class="fo-key" style="left:28px;top:28px"></i><span class="fo-small" style="left:86px;top:46px">Wind</span>
          <span class="fo-small" style="left:30px;top:94px">2 × AA</span>` + plate(c, `${y0} to ${y1}`); },
      /* Range as a whole patch board (his 9 Dec "feel more like an entire board", ref from the slab thread): a header, a
         tray of 8 x 5 labelled jacks, three leads already patched. PJ gives a jack's place in the tray in percent. */
      patch: (c) => { const all = listOf('capabilities'), L = all.slice(0, PJN);
        const leads = PREST.map(([a, b, col]) => { const p = PJ(a), q = PJ(b), sg = 9 + Math.abs(q.x - p.x) * 0.22;
          const d = `M${p.x} ${p.y} C${p.x} ${(p.y + sg).toFixed(1)} ${q.x} ${(q.y + sg).toFixed(1)} ${q.x} ${q.y}`;
          return `<path vector-effect="non-scaling-stroke" d="${d}" stroke="${col}"/><path class="hl" vector-effect="non-scaling-stroke" d="${d}"/>`; }).join('');
        const on = new Set(PREST.flatMap((x) => [x[0], x[1]]));
        return `<b class="fo-pt">${esc(c.name)}</b><span class="fo-ps">${all.length} capabilities · patch any two</span><i class="fo-pr"></i>
          <div class="fo-tray">${L.map((x, i) => { const p = PJ(i); return `<span class="fo-pj${on.has(i) ? ' on' : ''}" style="left:${p.x}%;top:${p.y}%"><i></i><em>${esc(x.label)}</em></span>`; }).join('')}
            <svg class="fo-leads" viewBox="0 0 100 100" preserveAspectRatio="none" fill="none" stroke-linecap="round">${leads}</svg></div>`; },
      keys: (c) => `<i class="fo-rub" style="left:24px;right:24px;top:22px;height:12px"></i><i class="fo-rub" style="left:24px;right:24px;bottom:62px;height:12px"></i>
          <i class="fo-sq" style="left:24px;right:24px;top:52px;bottom:92px"></i>
          <span class="fo-dip" style="right:26px;bottom:20px">${[1, 0, 1, 1, 0, 1].map((u) => `<i class="${u ? 'u' : ''}"></i>`).join('')}</span>` + plate(c, `${listOf('tools').length} keys, one hand`),
      speaker: (c) => `<i class="fo-rip"></i><div class="fo-badge" style="left:calc(50cqw - 35px);top:calc(50cqh - 35px)"><span><b>${listOf('credits').length}</b>voices</span></div>` + plate(c, 'Worked with, out loud', true),
      plate: (c) => `<div class="fo-np" style="left:9cqw;right:9cqw;top:calc(50cqh - 62px);height:96px"><span class="fo-small">Reckon*House · Model RH-08</span><b>Jeremy Prasatik</b><span>Brand, product and place · Celina, Texas</span></div>
          <i class="fo-qr" style="right:22px;bottom:18px;--qr:${qr(8).replace(/"/g, '&quot;')}"></i>`,
      grille: (c) => `<i class="fo-grill" style="left:24px;right:24px;top:24px;bottom:80px;border-radius:10px"></i>` + plate(c, 'Module'),
    };
    /* ── the gadget pass (his 13 Dec "could we have an agent work in even more detail to the 'back' of each card? the device.
       i think it's more in details around the camera lens rim, the entire 'figures' and detail sections having a little more
       to them (even more of a gadet look that's realistic)"). Each back gets the parts a real one would have: the lens is a
       lens (aperture ring, rubber focus grip, distance scale, name ring, coated glass, a seven-blade iris), the counter has a
       display, a selector and keys, the radio a tuning scale of its own bands. Engraved text is SVG text on a circle, so it
       scales with the part. Gradient ids are numbered per build, so many backs on one page never share one. ── */
    let UID = 0;
    const F2 = (x) => x.toFixed(2);
    const polar = (deg, r) => { const a = (deg - 90) * Math.PI / 180; return [100 + r * Math.cos(a), 100 + r * Math.sin(a)]; };
    // a circle path that starts on the left: 't' runs over the top (text upright, outward), 'b' under the bottom (text upright, inward)
    const circ = (id, r, b) => `<path id="${id}" d="M${F2(100 - r)} 100 a${r} ${r} 0 1 ${b ? 0 : 1} ${F2(2 * r)} 0 a${r} ${r} 0 1 ${b ? 0 : 1} ${F2(-2 * r)} 0"/>`;
    const lensSVG = (n) => {
      const u = 'fol' + (++UID);
      let ticks = '', nums = '';
      for (let i = 0; i <= 16; i++) { const a = -60 + i * 7.5, [x1, y1] = polar(a, 78.9), [x2, y2] = polar(a, i % 2 ? 77.2 : 75.8); ticks += `<line x1="${F2(x1)}" y1="${F2(y1)}" x2="${F2(x2)}" y2="${F2(y2)}"/>`; }
      ['∞', '10', '5', '3', '2', '1.5', '1', '.7', '.5'].forEach((d, i) => { nums += `<text${i ? '' : ' class="o"'}><textPath href="#${u}s" startOffset="${F2((-60 + i * 15 + 90) / 360 * 100)}%">${d}</textPath></text>`; });
      const B = 7, pts = Array.from({ length: B }, (_, i) => polar(14 + i * 360 / B, 26.5));
      let blades = ''; pts.forEach(([x, y], i) => { const [x2, y2] = polar(14 + i * 360 / B + 74, 12.5); blades += `<path d="M${F2(x)} ${F2(y)} Q${F2((x + x2) / 2 + (y2 - y) * 0.18)} ${F2((y + y2) / 2 - (x2 - x) * 0.18)} ${F2(x2)} ${F2(y2)}"/>`; });
      return `<svg class="fo-lsv" viewBox="0 0 200 200" aria-hidden="true"><defs>
        <linearGradient id="${u}c" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fbfbf8"/><stop offset=".3" stop-color="#85857f"/><stop offset=".52" stop-color="#ececE8"/><stop offset=".76" stop-color="#686863"/><stop offset="1" stop-color="#d4d4d0"/></linearGradient>
        <radialGradient id="${u}g" cx=".4" cy=".35" r=".72"><stop offset="0" stop-color="#2a4560"/><stop offset=".36" stop-color="#0e1a27"/><stop offset=".78" stop-color="#03060a"/><stop offset="1" stop-color="#010203"/></radialGradient>
        <radialGradient id="${u}i" cx=".5" cy=".5" r=".5"><stop offset=".5" stop-color="#020304"/><stop offset="1" stop-color="#18202a"/></radialGradient>
        <linearGradient id="${u}w" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
        ${circ(u + 'f', 97.2, 1)}${circ(u + 's', 71.6)}${circ(u + 't', 64.3)}${circ(u + 'b', 68.5, 1)}</defs>
        <text class="fn"><textPath href="#${u}f" startOffset="25%">16 · 11 · 8 · 5.6 · 4 · 2.8 · 2</textPath></text>
        <circle cx="100" cy="4.2" r="1.5" fill="#E8552A"/>
        <circle cx="100" cy="100" r="79.6" fill="#171717" stroke="url(#${u}c)" stroke-width=".9"/>
        <g class="tk">${ticks}</g><g class="dn">${nums}</g>
        <circle cx="100" cy="100" r="70.5" fill="#0c0c0c" stroke="url(#${u}c)" stroke-width="1.4"/>
        <text class="nm"><textPath href="#${u}t" startOffset="25%">RECKON*HOUSE · RH-35 · 1:2 · 35mm</textPath></text>
        <text class="nm"><textPath href="#${u}b" startOffset="25%">Ø52 · MULTI COATED · No. 260${String(n).padStart(2, '0')}1</textPath></text>
        <circle cx="100" cy="100" r="62" fill="none" stroke="#fff" stroke-opacity=".16" stroke-width=".35"/><circle cx="100" cy="100" r="61.3" fill="none" stroke="#fff" stroke-opacity=".1" stroke-width=".35"/>
        <circle cx="100" cy="100" r="60.5" fill="url(#${u}g)"/>
        <circle cx="100" cy="100" r="53.5" fill="none" stroke="#9cb8d4" stroke-opacity=".16" stroke-width=".7"/>
        <circle cx="100" cy="100" r="44" fill="none" stroke="#fff" stroke-opacity=".07" stroke-width="1"/>
        <circle cx="100" cy="100" r="34" fill="url(#${u}i)" stroke="#7896b4" stroke-opacity=".18" stroke-width=".6"/>
        <g class="ir"><polygon points="${pts.map(([x, y]) => F2(x) + ',' + F2(y)).join(' ')}"/>${blades}</g><circle cx="100" cy="100" r="13" fill="#000"/>
        <circle cx="100" cy="100" r="40" fill="none" stroke="#50e6aa" stroke-opacity=".34" stroke-width="2.2" stroke-dasharray="34 230" stroke-linecap="round" transform="rotate(-160 100 100)"/>
        <circle cx="100" cy="100" r="49" fill="none" stroke="#c373ff" stroke-opacity=".3" stroke-width="1.8" stroke-dasharray="26 290" stroke-linecap="round" transform="rotate(20 100 100)"/>
        <circle cx="100" cy="100" r="29" fill="none" stroke="#ffb95a" stroke-opacity=".28" stroke-width="1.3" stroke-dasharray="16 170" stroke-linecap="round" transform="rotate(75 100 100)"/>
        <path d="M62 71 Q73 54 96 46.5 L99 56 Q80 62 70 77 Z" fill="url(#${u}w)" opacity=".72"/>
        <ellipse cx="86" cy="82" rx="34" ry="20" transform="rotate(-38 86 82)" fill="#fff" opacity=".05"/>
        <circle cx="128" cy="130" r="2.2" fill="#fff" opacity=".5"/><circle cx="118.5" cy="120.5" r="1" fill="#fff" opacity=".35"/>
        <circle cx="100" cy="100" r="60" fill="none" stroke="#000" stroke-opacity=".55" stroke-width="1.6"/></svg>`;
    };
    const knob = (cls, K, marks, at) => `<div class="fo-knob ${cls}" style="width:calc(${K} - 26px);height:calc(${K} - 26px)">${marks ? `<div class="sc">${marks.map((m, i) => { const a = -60 + i * 120 / Math.max(1, marks.length - 1); return `<span style="rotate:${a}deg"><i></i><em style="rotate:${-a}deg">${m}</em></span>`; }).join('')}</div>` : ''}<i class="cap" style="rotate:${at}deg"></i></div>`;
    Object.assign(BACKS, {
      camera: (c) => { const L = 'min(74cqh, 46cqw, 300px)', N = listOf('work').length, n = String(N).padStart(2, '0'), cx = `(94cqw - ${L} / 2)`, R = `(${L} / 2)`;
        return `<div class="fo-lens g2" style="width:${L};height:${L};right:6cqw;top:calc(50cqh - ${L} / 2)">${lensSVG(N)}</div>
          <i class="fo-rel" style="left:calc(${cx} - (${R} + 16px) * .8 - 9px);top:calc(50cqh + (${R} + 16px) * .6 - 9px)"></i>
          <span class="fo-afmf" style="left:calc(${cx} - (${R} + 24px) * .95 - 7px);top:calc(50cqh - (${R} + 24px) * .31 - 15px)"><i></i></span>
          <i class="fo-cup" style="left:20px;top:20px;width:80px;height:58px"></i><i class="fo-vf g2" style="left:28px;top:28px;width:64px;height:42px"></i>
          <div class="fo-memo" style="left:118px;top:24px;width:min(178px, calc(94cqw - ${L} - 166px))"><b>RH</b><span class="iso">400</span><span>${N} exp · studies</span><em>Reckon*House film</em></div>
          <span class="fo-ctr" style="left:28px;top:96px">${n}</span><span class="fo-small" style="left:30px;top:136px">Exposures</span>
          <span class="fo-bc" style="left:28px;top:178px"><i></i><em>Batt</em></span><span class="fo-rw" style="left:118px;top:180px"><i></i><em>Rewind</em></span>
          <i class="fo-door2" style="left:20px;top:222px;width:calc(94cqw - ${L} - 96px);bottom:112px"><em>◂ Open</em><b class="fw"><span>RH 400 · ${N}</span></b></i>` + plate(c, `${N} studies on the roll`); },
      calc: (c) => { const L = (TOC.figureLeads || []).slice(0, 4), N = listOf('figures').length, s = String(N);
        const S = 'min(46cqw, 300px)', LC = `calc(100cqw - 78px - ${S})`, DH = 'clamp(46px, 24cqh, 108px)', K = 'clamp(60px, 22cqh, 100px)';
        return `<div class="fo-vfd" style="left:26px;top:26px;width:${LC};height:${DH}"><span class="lg">Figures</span><span class="lg r">${L.length} leads</span>
            <b class="dg"><i>${'8'.repeat(s.length)}</i><span>${s}</span></b><span class="ann"><i>Rec</i><i>Hold</i><i class="on">Sum</i></span></div>
          <div class="fo-cg" style="left:26px;top:calc(26px + ${DH} + 16px);width:${LC};height:${K}">${knob('', K, ['01', '02', '03', '04'], -60)}
            <div class="fo-btns">${['Prev', 'Next', 'Hold'].map((b, i) => `<span><i${i === 2 ? ' class="led"' : ''}></i><em>${b}</em></span>`).join('')}</div></div>
          <div class="fo-slots g2" style="left:26px;width:${LC};top:calc(26px + ${DH} + ${K} + 30px);bottom:26px"></div>
          <div class="fo-sticker g2" style="right:26px;top:26px;width:${S}"><div class="hd"><b>Reckon*House</b><span>RH-02 · ${esc(c.name)}</span></div>
            ${L.map((f, i) => `<div class="rw"><span>Figure 0${i + 1}</span><em>${esc(f.label)}</em></div>`).join('')}<div class="rw"><span>Figures on file</span><em>${N}</em></div>
            <div class="ft"><i class="bc" style="--ink:#1F1C19;background:${bars(c.no)}"></i><span>S/N 26${String(c.no * 7919 % 10000).padStart(4, '0')}</span><i class="holo"></i></div><i class="qc">QC<br>Pass</i></div>
          <i class="fo-batt" style="right:26px;width:${S};bottom:64px;height:clamp(0px, calc(100cqh - 330px), 150px)"><em>4 × AAA · 6V</em><em class="o">Open ▸</em></i>
          <span class="fo-usb" style="right:26px;bottom:24px"><i></i><em>5V ⎓ data</em></span>`; },
      radio: (c) => { const G = 'min(70cqh, 50cqw, 320px)', B = listOf('lines').slice(0, 6), TW = `min(44cqw, calc(93cqw - ${G} - 64px))`;
        return `<div class="fo-ring" style="width:calc(${G} * 1.24);height:calc(${G} * 1.24);right:calc(7cqw - ${G} * .12);top:calc(50cqh - ${G} * .62)"></div>
          <div class="fo-grill g2" style="width:${G};height:${G};right:7cqw;top:calc(50cqh - ${G} / 2)"></div>
          <i class="fo-pwr" style="left:30px;top:30px"></i><span class="fo-small" style="left:66px;top:38px">Power</span>
          <span class="fo-phones" style="left:calc(26px + ${TW} - 74px);top:33px"><i></i><em>Phones</em></span>
          <div class="fo-tune" style="left:26px;top:calc(50cqh - 36px);width:${TW}"><div class="st">${B.map((b, i) => `<em style="left:${F2(9 + i * 16.4)}%;top:${i % 2 ? 13 : 0}px">${esc(b.label || '')}</em>`).join('')}</div>
            <div class="fq">${[88, 92, 96, 100, 104, 108].map((f) => `<span>${f}</span>`).join('')}</div><i class="nd" style="left:42.2%"></i></div>
          <span class="fo-small" style="left:30px;top:calc(50cqh + 32px)">${B.length} bands · FM</span>
          <span class="fo-pre" style="left:26px;top:calc(50cqh + 60px);width:calc(${TW} - 62px)">${B.map((b, i) => `<i${i === 2 ? ' class="on"' : ''}><em>${i + 1}</em></i>`).join('')}</span>
          <div class="fo-tk" style="left:calc(26px + ${TW} - 44px);top:calc(50cqh + 30px)"><i class="cap"></i></div>` + plate(c, 'Tuned in Celina, Texas'); },
      keys: (c) => { const N = listOf('tools').length;
        return `<i class="fo-rub" style="left:24px;right:24px;top:22px;height:12px"></i><i class="fo-rub" style="left:24px;right:24px;bottom:62px;height:12px"></i>
          <i class="fo-sq g2" style="left:24px;top:52px;bottom:92px"></i>
          <div class="fo-kp" style="top:52px;bottom:92px"><div class="fo-oled"><b>${N}</b><span>keys</span><em>Tools · ready</em><i class="lv"></i></div>
            <div class="fo-xp">${['r', 'p', 's'].map((k, i) => `<span><i class="${k}"></i><em>${['Rec', 'Play', 'Stop'][i]}</em></span>`).join('')}</div>
            <div class="fo-kr"><div class="fo-tk dk"><i class="cap"></i></div><span class="fo-usb in"><i></i><em>USB-C</em></span></div></div>
          <span class="fo-dip" style="right:26px;bottom:20px">${[1, 0, 1, 1, 0, 1].map((u) => `<i class="${u ? 'u' : ''}"></i>`).join('')}</span>` + plate(c, `${N} keys, one hand`); },
      speaker: (c) => `<i class="fo-rip"></i><i class="fo-port3" style="left:calc(50cqw - 30px);top:24px"></i>
          <div class="fo-badge g2" style="left:calc(50cqw - 35px);top:calc(50cqh - 35px)"><span><b>${listOf('credits').length}</b>voices</span></div>
          <span class="fo-small fo-ohm" style="right:28px;bottom:86px">8 Ω · 40 W</span><span class="fo-posts" style="right:26px;bottom:24px"><span><i class="r"></i><em>+</em></span><span><i></i><em>−</em></span></span>` + plate(c, 'Worked with, out loud', true),
      plate: (c) => `<div class="fo-np" style="left:9cqw;right:9cqw;top:calc(50cqh - 62px);height:96px"><span class="fo-small">Reckon*House · Model RH-08</span><b>Jeremy Prasatik</b><span>Brand, product and place · Celina, Texas</span><em class="sn">No. 0008 · 2026</em></div>
          <i class="fo-foot" style="left:14px;top:14px"></i><i class="fo-foot" style="right:14px;top:14px"></i><i class="fo-foot" style="left:14px;bottom:14px"></i><i class="fo-foot" style="right:14px;bottom:14px"></i>
          <i class="fo-vnt" style="left:9cqw;right:9cqw;top:30px"></i>
          <div class="fo-lbl" style="left:9cqw;bottom:24px"><i class="q" style="--qr:${qr(8).replace(/"/g, '&quot;')}"></i><span><b>Reckon*House · RH-08</b>Input 5V ⎓ 1A · S/N 260008<br>Designed and built in Celina, Texas<br><i class="mk"></i>reckon.house</span></div>
          <span class="fo-dc" style="right:9cqw;bottom:34px"><em>Reset</em><i class="pin"></i><em>5V ⎓</em><i class="jk"></i></span>
          <i class="fo-insp" style="right:9cqw;top:calc(50cqh - 74px)">OK</i>`,
    });
    // Range: column numbers and row letters printed round the tray, and two lamps by the name
    const patch0 = BACKS.patch;
    BACKS.patch = (c) => patch0(c).replace(`<b class="fo-pt">${esc(c.name)}</b>`, `<b class="fo-pt">${esc(c.name)}<i class="fo-pl g"></i><i class="fo-pl"></i></b>`)
      .replace('<div class="fo-tray">', `<div class="fo-tray"><span class="fo-pn">${Array.from({ length: PJC }, (_, i) => `<i style="left:${PJ(i).x}%">${i + 1}</i>`).join('')}</span><span class="fo-pn r">${Array.from({ length: PJR }, (_, i) => `<i style="top:${PJ(i * PJC).y}%">${'ABCDE'[i]}</i>`).join('')}</span>`);
    /* ── the open board (his 6 Dec "screens on the front and the open circuit board in the back ... it flips around, you
       see the board and maybe it's 'alive' somehow building 'in' then a build 'out' somehow reveals the content") ──
       A printed shell frame with the board showing through. Its parts come from the card: a header with one pin per
       entry, one small chip per group of entries, the main module carrying the card's name and count. Every part has
       class b (it places itself on the way in) and every trace class tr (it draws on). */
    const BOARD = { x: 68, y: 54, w: 30, h: 56, pad: 12, max: 416 };
    const boardHTML = (c) => {
      const L = listOf(c.g), n = L.length || 6, r = rnd(c.no * 97 + 5);
      const slots = [[13, 40], [33, 40], [13, 64], [33, 64], [13, 86], [33, 86]], ics = Math.min(6, Math.max(3, Math.round(n / 8)));
      let h = '', tr = '';
      for (let i = 0; i < 7; i++) { const x = 12 + i * 5.2; tr += `<path class="tr" pathLength="1" d="M${BOARD.x - 10 + i * 2.2} ${BOARD.y - 20} V${20 + i * 2.4} H${x} V13"/>`; }
      for (let i = 0; i < ics; i++) {
        const [x, y] = slots[i], w = 9 + Math.round(r() * 6), big = r() > 0.6;
        tr += `<path class="tr" pathLength="1" d="M${BOARD.x - 14} ${BOARD.y - 12 + i * 5} H${x + 14 + (i % 2) * 4} V${y} H${x + 6}"/>`;
        h += `<i class="b fo-ic${big ? ' big' : ''}" style="left:${x}cqw;top:${y}cqh;width:${w}cqw"></i>`;
      }
      for (let i = 0; i < 5; i++) h += `<i class="b fo-smd" style="left:${(44 + r() * 8).toFixed(1)}cqw;top:${(30 + i * 13 + r() * 4).toFixed(1)}cqh"></i>`;
      tr += `<path class="tr" pathLength="1" d="M${BOARD.x + 12} ${BOARD.y + 22} V92 H60"/><path class="tr" pathLength="1" d="M${BOARD.x + 16} ${BOARD.y - 18} V12 H90"/>`;
      const pins = Math.min(40, Math.max(8, n));
      return `<div class="fo-pcb"><svg class="fo-tr" viewBox="0 0 100 100" preserveAspectRatio="none">${tr.replace(/<path /g, '<path vector-effect="non-scaling-stroke" ')}</svg>
        <i class="b fo-hdr" style="width:min(${(pins / 2 * 9 + 6)}px, 56cqw)"></i>${h}
        <i class="b fo-ant"></i><i class="b fo-led2"></i>
        <div class="b fo-can"><span>RH-0${c.no}</span><b>${esc(c.name)}</b><em>${n}</em><i class="fo-scr2"></i></div>
        <span class="b fo-silk">Reckon*House · ${esc(c.kind)} · made in Texas</span>
        <i class="fo-hole" style="left:6px;top:6px"></i><i class="fo-hole" style="right:6px;top:6px"></i><i class="fo-hole" style="left:6px;bottom:6px"></i><i class="fo-hole" style="right:6px;bottom:6px"></i></div>`;
    };
    // where the main module sits on a back of a given size, in the object's own pixels
    const moduleRect = (b) => { const pw = b.width - BOARD.pad * 2, ph = Math.min(b.height - BOARD.pad * 2, BOARD.max), sz = Math.min(pw * BOARD.w / 100, ph * BOARD.h / 100);
      const cx = BOARD.pad + pw * BOARD.x / 100, cy = BOARD.pad + ph * BOARD.y / 100; return { x0: cx - sz / 2, y0: cy - sz / 2, x1: cx + sz / 2, y1: cy + sz / 2, cx, cy }; };
    // the device's parts keep to the top of a back that has grown tall (an opened card can be 2,000px), so they stay in view
    const pic = (g) => (st.mat === 'moulded' && window.FOB ? FOB.use(g) : null); // the back as a picture, if it is here (backs.js)
    const backHTML = (t, c) => st.mat === 'moulded' && window.FOB && FOB.on(c.g) ? FOB.html(c.g) : st.mat === 'board' ? boardHTML(c) + scr() : chips(c) + `<div class="fo-in">${(BACKS[c.back] || BACKS.grille)(c)}</div>` + (c.back === 'plate' ? '' : scr()) + (['calc', 'speaker', 'keys', 'patch'].includes(c.back) ? '' : reg(c));

    /* ── the body: slices, four edges, the back ─────────────── */
    const bodyHTML = (t, c, axis) => {
      const d = c.d, n = Math.max(10, Math.round(d / 1.5));
      let h = '';
      for (let i = 1; i <= n; i++) h += `<i class="fo-sl${i === Math.round(n / 2) ? ' pl' : ''}" style="transform:translateZ(${(-i * d / n).toFixed(2)}px)"></i>`;
      ['t', 'r', 'b', 'l'].forEach((s) => { h += `<div class="fo-e fo-e-${s} ${s === 'l' || s === 'r' ? 'fo-v' : 'fo-h'}">${(c.edges[s] || []).map((k) => `<i class="fo-x fo-${k}"></i>`).join('')}</div>`; });
      h += `<div class="fo-back ${st.mat}${st.mat === 'moulded' && window.FOB && FOB.on(c.g) ? ' bk' : ''}" style="transform:translateZ(${-(d + 0.6)}px) ${axis === 'x' ? 'rotateX(180deg)' : 'rotateY(180deg)'}${st.mat === 'clear' ? `;--pcb:${PCB.replace(/"/g, '&quot;')}` : ''}">${backHTML(t, c)}<i class="fo-shd" style="position:absolute;inset:0;background:#000;opacity:0"></i></div>`;
      return h;
    };

    let layer = null;
    const getLayer = () => { if (!layer || !layer.isConnected) { layer = document.createElement('div'); layer.className = 'fo-layer'; layer.setAttribute('aria-hidden', 'true'); document.body.appendChild(layer); } return layer; };
    const el = (tag, cls) => { const e = document.createElement(tag); e.className = cls; return e; };
    const copyCanvas = (src, dst) => { const a = src.querySelectorAll('canvas'), b = dst.querySelectorAll('canvas'); a.forEach((cv, i) => { const d = b[i]; if (!d) return; try { d.width = cv.width; d.height = cv.height; d.getContext('2d').drawImage(cv, 0, 0); } catch (e) {} }); };
    /* A copy outside the bento loses every style that is written against the bento (#strip #idx #toc #bx ...): text sizes,
       hidden counts, quiet words. So a copy sits inside boxless stand-ins for those ancestors (display: contents), and
       the same rules reach it. ctx.cjs counts the parts that differ from the real card: 0. */
    /* a phone's opened card is a few screens tall (31 Dec 2026, his "the 3d models don't come up in a card tap"): only what is on
       screen turns, with a little over the edges, so the object is a card's size and not a wall. dy: where the card starts in it */
    const PH = H.classList.contains('bento-m'), OVER = 24;
    const win = (b) => { if (!PH) return b; const top = Math.max(b.top, -OVER), bot = Math.min(b.top + b.height, innerHeight + OVER); return { left: b.left, top, width: b.width, height: Math.max(80, bot - top), dy: b.top - top, H: b.height }; };
    const shift = (n, dy) => { if (!dy) return n; const d = document.createElement('div'); d.style.cssText = `position:absolute;left:0;top:${dy.toFixed(1)}px;width:100%`; d.appendChild(n); return d; };
    const inCtx = (c) => { const chain = []; for (let e = bx; e && e !== document.body && e !== document.documentElement; e = e.parentElement) chain.unshift(e);
      let top = null, par = null;
      chain.forEach((e) => { const w = document.createElement('div'); if (e.id) w.id = e.id; w.className = e.className; w.style.cssText = e.style.cssText; w.style.setProperty('display', 'contents', 'important'); w.setAttribute('aria-hidden', 'true'); if (par) par.appendChild(w); else top = w; par = w; });
      if (!par) return c; par.appendChild(c); return top; };
    const MATCH = ['color', 'opacity', 'background-color', 'border-top-color', 'border-bottom-color', 'fill', 'stroke', 'filter', 'transform', 'translate', 'scale', 'rotate'];
    const still = (t, box, match) => {
      const c = BX.clone(t); copyCanvas(t, c);
      c.classList.remove('fo-on', 'dp-lift');
      c.querySelectorAll('.fo-lit').forEach((n) => n.remove());
      ['rotate', 'translate', 'transform-origin', 'visibility', 'opacity'].forEach((p) => c.style.removeProperty(p));
      c.style.width = box.width + 'px'; c.style.height = (box.H || box.height) + 'px';
      // the head that stays at the top of the window while the body goes by under it: a copy has no scroll, so it is held there
      if (PH) { const h = t.querySelector(':scope > .hd'), g = c.querySelector(':scope > .hd'); if (h && g) { const o = R(h).top - R(t).top - (parseFloat(getComputedStyle(t).paddingTop) || 0); if (o > 2) { g.style.position = 'relative'; g.style.top = o + 'px'; } } }
      /* out of the bento the copy loses what the bento's own state gives the card (a resting card's words are quiet and
         its counts hidden; hovered they are not), so the look of every part is taken from the real one as it is now */
      if (match) { const A = t.querySelectorAll('*'), B = c.querySelectorAll('*');
        if (A.length === B.length) A.forEach((a, i) => { const b = B[i], cs = getComputedStyle(a), bs = b.style; if (a.closest('.fo-lit')) return;
          if (cs.display === 'none') { bs.display = 'none'; return; }
          MATCH.forEach((p) => { bs.setProperty(p, cs.getPropertyValue(p), 'important'); }); }); }
      return inCtx(c);
    };

    /* ── easing ─────────────────────────────────────────────── */
    const E = {
      io: (p) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2),
      out: (p) => 1 - Math.pow(1 - p, 3),
      in: (p) => p * p * p,
      back: (p) => { const c1 = 1.25, c3 = c1 + 1; return 1 + c3 * Math.pow(p - 1, 3) + c1 * Math.pow(p - 1, 2); },
      sio: (p) => 0.5 - Math.cos(Math.PI * p) / 2,
    };
    const cl = (x) => Math.max(0, Math.min(1, x));
    const seg = (p, a, b) => cl((p - a) / (b - a));
    const lerp = (a, b, k) => a + (b - a) * k;
    const box = (F, L, k) => ({ left: lerp(F.left, L.left, k), top: lerp(F.top, L.top, k), width: lerp(F.width, L.width, k), height: lerp(F.height, L.height, k) });

    /* ── the choreographies ──
       Two faces, not three (his 6 Dec "the card itself has 3 screens - the front, the back then the open ... it needs
       to spin with the back, settle into place then some sort of transition to open/display the content itself").
       A flight takes the card from its face to its back: q (0..1) to a pose, k how far the box has grown. The card
       lands on its back at the opened size, and then the back opens like an iris from the device's own feature (the
       lens, the grille, the badge) onto the real content underneath. A close is the same thing backwards. */
    const FL = 0.6; // the share of the time that is the flight; the rest is the iris
    const arc = (q, top) => (q < 0.9 ? top * Math.sin(Math.PI * Math.pow(q / 0.9, 0.85)) : -7 * Math.sin(Math.PI * seg(q, 0.9, 1)));
    const MOVES = {
      turn: { dur: 1500, hold: 0.22, axis: 'y', fly: (q, h) => ({ k: E.io(seg(q, 0.2, 0.85)), z: h.z * (1 - q) + 90 * Math.sin(Math.PI * q), rx: lerp(h.ax, 0, E.io(q)), ry: lerp(h.ay, 180, E.io(q)), rz: 0 }) },
      roll: { dur: 1500, hold: 0.22, axis: 'x', fly: (q, h) => ({ k: E.io(seg(q, 0.2, 0.85)), z: h.z * (1 - q) + 70 * Math.sin(Math.PI * q), rx: lerp(h.ax, -180, E.io(q)), ry: lerp(h.ay, 0, E.io(q)), rz: 0 }) },
      toss: { dur: 1600, hold: 0.22, axis: 'y', fly: (q, h) => ({ k: E.io(seg(q, 0.15, 0.8)), z: h.z * (1 - q) + arc(q, 150), rx: lerp(h.ax, 0, E.io(seg(q, 0, 0.5))), ry: lerp(h.ay, 180, E.io(seg(q, 0, 0.86))), rz: 0 }) },
    };
    const facing = (rx, ry) => Math.cos(rx * Math.PI / 180) * Math.cos(ry * Math.PI / 180);

    /* ── a turning object: a still of the card in front, its body and back behind, every frame computed ── */
    const N = 120;
    const makeObject = (t, c, v, axis, faces) => {
      const L = getLayer();
      const ground = el('div', 'fo-ground'), obj = el('div', 'fo-obj'), rig = el('div', 'fo-rig fo-body');
      obj.style.perspective = '1800px';
      setVars(rig, Object.assign({ '--d': c.d + 'px' }, v));
      rig.innerHTML = bodyHTML(t, c, axis);
      const fs = faces.map((f) => { const d = el('div', 'fo-face'); d.style.width = f.box.width + 'px'; d.style.height = f.box.height + 'px'; d.appendChild(f.still); rig.appendChild(d); return d; });
      const shd = el('i', 'fo-glint'); shd.style.background = '#000'; rig.appendChild(shd);
      const gl = el('i', 'fo-glint'); gl.style.backgroundSize = '300% 100%'; rig.appendChild(gl);
      obj.appendChild(rig); L.append(ground, obj);
      return { ground, obj, rig, fs, shd, gl, bshd: rig.querySelector('.fo-back .fo-shd'), remove: () => { ground.remove(); obj.remove(); } };
    };
    // play a pose function over dur as one set of Web Animations (so the deck can slow and scrub it)
    const play = (o, at, dur, swap, opt = {}) => {
      const kO = [], kR = [], kA = [], kB = [], kG = [], kS = [], kL = [], kBS = [];
      for (let i = 0; i <= N; i++) {
        const p = i / N, s = at(p), off = p;
        const f = facing(s.rx, s.ry), front = f > 0.0005;
        kO.push({ offset: off, left: s.b.left + 'px', top: s.b.top + 'px', width: s.b.width + 'px', height: s.b.height + 'px' });
        kR.push({ offset: off, transform: `translateZ(${s.z.toFixed(2)}px) rotateX(${s.rx.toFixed(3)}deg) rotateY(${s.ry.toFixed(3)}deg) rotateZ(${(s.rz || 0).toFixed(3)}deg)` });
        const useB = o.fs.length > 1 && p >= swap;
        kA.push({ offset: off, opacity: front && !useB ? 1 : 0 });
        if (o.fs[1]) kB.push({ offset: off, opacity: front && useB ? 1 : 0 });
        const k = Math.max(0, Math.min(1, s.z / 60));
        kG.push({ offset: off, left: s.b.left + 14 + 'px', top: s.b.top + 18 + 'px', width: Math.max(0, s.b.width - 28) + 'px', height: Math.max(0, s.b.height - 24) + 'px',
          opacity: (0.55 * k).toFixed(3), transform: `translate(${(-s.ry % 360 > -1 ? 0 : 0) + Math.sin(s.ry * Math.PI / 180) * 10}px, ${(12 + Math.max(0, s.z) * 0.4).toFixed(1)}px) scale(${(1 - k * 0.05).toFixed(3)})` });
        // light from above left: a face darkens as it turns away from it, a sheen crosses it as it turns
        const lit = Math.abs(f);
        kS.push({ offset: off, opacity: (front ? 0.42 * (1 - lit) : 0).toFixed(3) });
        kBS.push({ offset: off, opacity: (!front ? 0.42 * (1 - lit) : 0).toFixed(3) });
        kL.push({ offset: off, opacity: (front ? Math.min(1, 1.6 * Math.sin(Math.acos(Math.min(1, lit)))) : 0).toFixed(3), backgroundPosition: `${(100 - ((s.ry + s.rx) % 360 + 360) % 360 / 3.6).toFixed(1)}% 0` });
      }
      const o2 = { duration: dur, easing: 'linear', fill: 'both', delay: opt.delay || 0 };
      const a = [o.obj.animate(kO, o2), o.rig.animate(kR, o2), o.fs[0].animate(kA, o2), o.ground.animate(kG, o2), o.shd.animate(kS, o2), o.gl.animate(kL, o2)];
      if (o.fs[1]) a.push(o.fs[1].animate(kB, o2));
      if (o.bshd) a.push(o.bshd.animate(kBS, o2));
      if (o.pit) a.push(...o.pit.play(at, o2)); // the engine room under the slot (pit.js)
      return a;
    };

    /* ── hover: the real card tips, its body sits behind it ─── */
    const TILT_X = 18, TILT_Y = 24, LIFT = 36, PERSP = 950;
    const parts = new Map();
    const shellOf = (t) => {
      let p = parts.get(t); if (p && p.mat === st.mat) return p;
      if (p) { p.sh.remove(); p.gr.remove(); }
      const c = cfgOf(t), v = colours(t);
      const sh = el('div', 'fo-shell fo-body'); sh.setAttribute('aria-hidden', 'true');
      setVars(sh, Object.assign({ '--d': c.d + 'px' }, v));
      sh.innerHTML = bodyHTML(t, c, 'y');
      const gr = el('div', 'fo-hshadow');
      let lit = t.querySelector(':scope > .fo-lit'); if (!lit) { lit = el('i', 'fo-lit'); t.appendChild(lit); }
      p = { sh, gr, lit, mat: st.mat }; parts.set(t, p); return p;
    };
    const boxOf = (t) => {
      const cs = getComputedStyle(t), m = new DOMMatrixReadOnly(cs.transform === 'none' ? undefined : cs.transform);
      let x = t.offsetLeft, y = t.offsetTop;
      if (t.offsetParent !== bx) { const a = R(t), b = R(bx); x = a.left - b.left - m.m41 + bx.scrollLeft; y = a.top - b.top - m.m42 + bx.scrollTop; }
      return { x: x + m.m41, y: y + m.m42, w: t.offsetWidth, h: t.offsetHeight, tx: m.m41, ty: m.m42 };
    };
    const pose = (t, ax, ay, z, light) => {
      const p = shellOf(t), b = boxOf(t);
      if (!p.sh.isConnected) { bx.appendChild(p.gr); bx.appendChild(p.sh); }
      t.classList.add('fo-on');
      bx.style.perspective = PERSP + 'px'; bx.style.perspectiveOrigin = `${b.x + b.w / 2}px ${b.y + b.h / 2}px`;
      t.style.transformOrigin = `${b.tx + b.w / 2}px ${b.ty + b.h / 2}px`;
      t.style.translate = `0 0 ${z}px`;
      const n = Math.hypot(ax, ay);
      t.style.rotate = n < 0.01 ? 'none' : `${ax / n} ${ay / n} 0 ${n}deg`;
      Object.assign(p.sh.style, { left: b.x + 'px', top: b.y + 'px', width: b.w + 'px', height: b.h + 'px',
        transform: `translateZ(${z}px) rotate3d(${n < 0.01 ? '1, 0, 0' : `${ax / n}, ${ay / n}, 0`}, ${n}deg)` });
      const k = Math.min(1, z / LIFT);
      Object.assign(p.gr.style, { left: b.x + 14 + 'px', top: b.y + 18 + 'px', width: b.w - 28 + 'px', height: b.h - 24 + 'px',
        opacity: (0.5 * k).toFixed(3), transform: `translate(${(-ay * 0.6).toFixed(1)}px, ${(10 + z * 0.35).toFixed(1)}px) scale(${(1 - k * 0.04).toFixed(3)})` });
      const s = p.lit.style;
      s.setProperty('--lo', light.toFixed(3)); s.setProperty('--lx', (50 - ay * 2.6).toFixed(1) + '%'); s.setProperty('--ly', (-10 + ax * 3).toFixed(1) + '%'); s.setProperty('--la', (180 + ay * 4).toFixed(1) + 'deg');
    };
    const rest = (t) => {
      const p = parts.get(t); if (!p) return;
      p.sh.remove(); p.gr.remove(); p.lit.style.setProperty('--lo', 0);
      t.classList.remove('fo-on'); t.style.rotate = t.style.translate = t.style.transformOrigin = '';
      if (!bx.querySelector('.fo-shell')) { bx.style.perspective = ''; bx.style.perspectiveOrigin = ''; }
    };
    const live = new Map();
    let running = null, raf = 0, over = null, backsOn = false;
    const can = (t) => t && !running && !backsOn && !t.classList.contains('open') && !t.classList.contains('ghost') && !t.classList.contains('mini') && !H.classList.contains('dove');
    const tick = () => {
      raf = 0;
      live.forEach((s, t) => {
        const e = 0.14;
        s.ax += (s.tx - s.ax) * e; s.ay += (s.ty - s.ay) * e; s.z += (s.tz - s.z) * e;
        if (s.tz === 0 && Math.abs(s.ax) + Math.abs(s.ay) < 0.05 && s.z < 0.2) { live.delete(t); rest(t); return; }
        pose(t, s.ax, s.ay, s.z, Math.min(1, s.z / LIFT));
      });
      if (live.size) raf = requestAnimationFrame(tick);
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(tick); };
    if (fine) {
      bx.addEventListener('pointermove', (e) => {
        const t = e.target.closest && e.target.closest('#bx > .tile');
        if (over && over !== t) { const s = live.get(over); if (s) s.tx = s.ty = s.tz = 0; over = null; }
        if (!can(t)) return kick();
        over = t;
        const r = R(t), s = live.get(t) || { ax: 0, ay: 0, z: 0 };
        const u = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1)), v = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1));
        s.ty = u * TILT_Y; s.tx = -v * TILT_X; s.tz = LIFT;
        live.set(t, s); kick();
      }, { passive: true });
      bx.addEventListener('pointerleave', () => { live.forEach((s) => { s.tx = s.ty = s.tz = 0; }); over = null; kick(); });
    }

    /* ── the devices work (his 6 Dec "the actual device/object on the backside 'works' or does something into somehow
       transitioning into the content ... the speaker looks like it is 'thumping' music then it zooms in and fills the
       card completely which transition like a sizzle reel into the content ... the camera/lens 'flashes' ... the wires
       all animate in and there so many it fills the space") ──
       After the flight the back has about a second to itself: the device does what it does (ACT). Then that fills the
       card (FILL), the card's name holds on it for a beat the way the sizzle sets a word (HOLD), and it cuts to the
       content (OUT). Each act draws in a layer on the back and returns the fill's colours and the kind of cut. */
    const ACT0 = 900, FILL = 380, HOLD0 = 90, OUT = 260; // HOLD0 was 220 while a headline sat on the fill
    // per device: how long it works, how long the fill holds, and whether the card's name sets on the fill
    const TUNE = { keys: { act: 1100, hold: 60, word: false }, radio: { act: 560, hold: 90, word: false }, calc: { hold: 90, word: false }, patch: { act: 820, hold: 60, word: false } };
    const an = (e, kf, o) => e.animate(kf, Object.assign({ fill: 'both', easing: 'linear' }, o));
    const mk = (parent, cls, cssText, tag) => { const e = el(tag || 'i', cls); if (cssText) e.style.cssText = cssText; parent.appendChild(e); return e; };
    // where a device's feature sits on a back of a given size (the same sums as the backs' own css)
    const feat = (c, W, H) => {
      const h = Math.min(H, 440);
      if (c.back === 'radio') { const G = Math.min(0.7 * h, 0.5 * W, 320); return { x: W * 0.93 - G / 2, y: h / 2, r: G / 2 }; }
      if (c.back === 'camera') { const L = Math.min(0.74 * h, 0.46 * W, 300); return { x: W * 0.94 - L / 2, y: h / 2, r: L / 2 }; }
      if (c.back === 'calc') { const S = Math.min(0.46 * W, 300), LC = W - 78 - S, DH = Math.max(46, Math.min(0.24 * h, 108)); return { x: 26 + LC / 2, y: 26 + DH / 2, r: 50 }; } // the counter's display
      if (c.back === 'plate') return { x: W / 2, y: h / 2 - 14, r: 48 };
      if (c.back === 'patch') return { x: W / 2, y: h * 0.42, r: 0 };
      return { x: W / 2, y: h / 2, r: 35 };
    };
    const PAL = ['#E8552A', '#AF2E1B', '#3B4B59', '#BFA07A', '#736B1E', '#CC6324'];
    const ACTS = {
      // the speaker thumps four beats, rings leave it, and you fall into the cone
      radio: ({ A, back, f, t0, ACT }) => {
        // his 7 Dec "spin, two beats for the animation then the fill transition"
        const beat = [{ scale: 1 }, { scale: 1.12, offset: 0.18 }, { scale: 1, offset: 0.6 }, { scale: 1 }], B = 2;
        ['.fo-grill', '.fo-ring'].forEach((q) => { const e = back.querySelector(q); if (e) an(e, beat, { duration: ACT / B, iterations: B, delay: t0, easing: 'ease-out', fill: 'none' }); });
        for (let i = 0; i < B; i++) an(mk(A, 'fo-wave', `left:${f.x}px;top:${f.y}px;width:${f.r * 2}px;height:${f.r * 2}px`), [{ scale: 0.92, opacity: 0.6 }, { scale: 2.1, opacity: 0 }], { duration: 560, delay: t0 + i * ACT / B, easing: 'ease-out', fill: 'backwards' });
        const g = back.querySelector('.fo-grill'); if (g) an(g, [{ scale: 1 }, { scale: 6 }], { duration: FILL, delay: t0 + ACT, easing: 'cubic-bezier(.6,0,.9,.4)', fill: 'forwards' });
        return { bg: q.get('ffill') === 'black' ? '#141210' : q.get('ffill') === 'white' ? '#FFFFFF' : 'card', fg: '#141210', out: 'split' }; // floods in the card's own paper (his 7 Dec pick); ?ffill=black|white for the tests
      },
      // the lens hunts for focus, the aperture stops down, two pre-flashes, then the flash takes the card
      camera: ({ A, back, f, t0 }) => {
        const l = back.querySelector('.fo-lens'); if (l) an(l, [{ scale: 1 }, { scale: 0.92, offset: 0.3 }, { scale: 1.05, offset: 0.7 }, { scale: 1 }], { duration: ACT0 * 0.75, delay: t0, easing: 'ease-in-out', fill: 'none' });
        an(mk(A, 'fo-ap', `left:${f.x}px;top:${f.y}px;width:${f.r * 0.68}px;height:${f.r * 0.68}px`), [{ scale: 1 }, { scale: 0.02, offset: 0.55 }, { scale: 0.02, offset: 0.74 }, { scale: 1.2 }], { duration: ACT0, delay: t0, easing: 'ease-in-out', fill: 'both' });
        const lit = back.querySelector('.fo-in');
if (window.FOB && FOB.burn && lit) { FOB.burn(lit, t0 + ACT0, A); return { bg: 'card', fg: '#141210', out: 'fade', burn: t0 + ACT0 }; } // the flash burns (backs.js)
        const fl = mk(A, 'fo-fl', `background:radial-gradient(circle at ${f.x}px ${f.y}px, #fff 0, rgb(255 255 255 / .55) 30%, transparent 70%)`);
        an(fl, [{ opacity: 0 }, { opacity: 0.9, offset: 0.08 }, { opacity: 0, offset: 0.4 }, { opacity: 0, offset: 0.55 }, { opacity: 0.9, offset: 0.63 }, { opacity: 0 }], { duration: 420, delay: t0 + ACT0 * 0.5, fill: 'both' });
        return { bg: '#FFFFFF', fg: '#141210', out: 'fade', fill: 150 };
      },
      /* the patch bay patches itself: five more leads go in jack to jack, each jack lighting as its plug lands, and the
         card's own paper floods out of the last jack (his 9 Dec "the animation we should probably tweak ... tighten it up") */
      patch: ({ A, back, t0, ACT, W, H }) => {
        const tray = back.querySelector('.fo-tray'); if (!tray) return { bg: 'card', fg: '#141210', out: 'fade', fill: 260 };
        // the tray's box at the opened size, from the same sums as its css (the object is still small when this is set up)
        const cq = W / 100, cla = (a, v, b) => Math.max(a, Math.min(b, v)), tx = 5 * cq, ty = cla(42, 14 * cq, 98), tw = W - 2 * tx, th = Math.min(H, 640) - ty - cla(12, 4 * cq, 28), js = tray.querySelectorAll('.fo-pj');
        const P = (i) => { const p = PJ(i); return { x: p.x / 100 * tw, y: p.y / 100 * th }; }, step = ACT / (PPLUG.length + 0.6);
        let h = '';
        PPLUG.forEach(([a, b, col]) => { const p = P(a), q = P(b), sg = 30 + Math.abs(q.x - p.x) * 0.24 + Math.abs(q.y - p.y) * 0.2;
          const d = `M${p.x.toFixed(1)} ${p.y.toFixed(1)} C${p.x.toFixed(1)} ${(p.y + sg).toFixed(1)} ${q.x.toFixed(1)} ${(q.y + sg).toFixed(1)} ${q.x.toFixed(1)} ${q.y.toFixed(1)}`;
          h += `<path class="w" pathLength="1" stroke="${col}" d="${d}"/><path class="hl" pathLength="1" d="${d}"/>`; });
        const sv = mk(tray, 'fo-leads fo-plug'); sv.innerHTML = `<svg viewBox="0 0 ${tw} ${th}" fill="none" stroke-linecap="round">${h}</svg>`;
        const lit = (j, at) => { if (!j) return; an(j, { '--pj': ['#9c9c96', '#AF2E1B'] }, { duration: 90, delay: at, fill: 'both' }); an(j.firstChild, [{ scale: 1 }, { scale: 1.28, offset: 0.4 }, { scale: 1 }], { duration: 200, delay: at, easing: 'ease-out', fill: 'none' });
          const em = j.querySelector('em'); if (em) an(em, { color: ['var(--tone)', 'var(--ink)'] }, { duration: 90, delay: at, fill: 'both' }); };
        [...sv.querySelectorAll('path.w')].forEach((e, i) => { const at = t0 + i * step, dr = Math.min(260, step * 1.5);
          [e, e.nextElementSibling].forEach((x) => { an(x, { strokeDashoffset: [1, 0] }, { duration: dr, delay: at, easing: 'cubic-bezier(.3,.7,.2,1)', fill: 'backwards' });
            an(x, { opacity: [0, 1] }, { duration: 1, delay: at, fill: 'backwards' }); });
          lit(js[PPLUG[i][0]], at); lit(js[PPLUG[i][1]], at + dr * 0.8); });
        const last = P(PPLUG[PPLUG.length - 1][1]);
        return { bg: 'card', fg: '#141210', out: 'fade', fill: 280, at: { x: tx + last.x, y: ty + last.y } };
      },
      // the counter counts up to the card's figure count and the readout takes the card
      calc: ({ A, t0, n, W, H }) => {
        const k = 14, s = String(n), vals = Array.from({ length: k }, (_, i) => String(Math.round(n * i / (k - 1))).padStart(s.length, '0'));
        const h = Math.min(H, 440), S = Math.min(0.46 * W, 300), LC = W - 78 - S, DH = Math.max(46, Math.min(0.24 * h, 108)), nL = (TOC.figureLeads || []).slice(0, 4).length;
        // a copy of the display laid exactly over it, so the digits roll in place
        const box = mk(A, 'fo-vfd fo-vfd2', `left:26px;top:26px;width:${LC}px;height:${DH}px;transform-origin:${LC - 12 - 0.3 * DH * s.length}px ${DH * 0.6}px`, 'div');
        box.innerHTML = `<span class="lg">Figures</span><span class="lg r">${nL} leads</span><b class="dg"><i>${'8'.repeat(s.length)}</i><span class="rl"><span>${vals.join('<br>')}</span></span></b><span class="ann"><i class="on">Rec</i><i>Hold</i><i class="on sm">Sum</i></span>`;
        an(box, [{ opacity: 0 }, { opacity: 1 }], { duration: 1, delay: t0 });
        an(box.querySelector('.rl > span'), { translate: ['0 0', `0 -${k - 1}em`] }, { duration: ACT0 * 0.7, delay: t0 + 60, easing: `steps(${k - 1}, end)` });
        an(box.querySelector('.sm'), [{ opacity: 0.1 }, { opacity: 0.1, offset: 0.7 }, { opacity: 1, offset: 0.72 }, { opacity: 0.2, offset: 0.82 }, { opacity: 1, offset: 0.92 }, { opacity: 1 }], { duration: ACT0, delay: t0 });
        an(box.querySelector('.dg'), [{ filter: 'brightness(1)' }, { filter: 'brightness(1)', offset: 0.72 }, { filter: 'brightness(1.7)', offset: 0.8 }, { filter: 'brightness(1.2)' }], { duration: ACT0, delay: t0 });
        an(box, [{ scale: 1 }, { scale: 5 }], { duration: FILL, delay: t0 + ACT0, easing: 'cubic-bezier(.6,0,.9,.4)', fill: 'forwards' });
        return { bg: '#1F1C19', fg: '#E8552A', out: 'wipe' };
      },
      // the key unit types: caps light one after another until the whole board is lit
      keys: ({ A, back, W, H, t0, seed, ACT }) => {
        const hIn = Math.min(H, 440), r = rnd(seed * 7 + 3), tk = back.querySelector('.fo-tk .cap');
        if (W < 520 || hIn < 300 || !tk) {
        const cell = Math.max(46, Math.sqrt(W * H / 140)), cols = Math.max(4, Math.round(W / cell)), rowsN = Math.max(3, Math.round(H / cell)), n = cols * rowsN, r = rnd(seed * 7 + 3);
        const kb = mk(A, 'fo-kb', `grid-template-columns:repeat(${cols},1fr);height:${H - 28}px`, 'div');
        const order = Array.from({ length: n }, (_, i) => i).sort(() => r() - 0.5);
        an(kb, { opacity: [0, 1] }, { duration: 140, delay: t0, fill: 'backwards' });
        order.forEach((ix, i) => { const cap = mk(kb, 'fo-cap'); cap.style.order = ix;
          an(cap, [{ backgroundColor: 'var(--key)', translate: '0 0' }, { backgroundColor: '#E8552A', translate: '0 2px', offset: 0.4 }, { backgroundColor: '#E8552A', translate: '0 0' }], { duration: 150, delay: t0 + 120 + Math.pow(i / n, 0.7) * (ACT - 160), fill: 'both' }); });
        return { bg: '#E8552A', fg: '#141210', out: 'wipe', fill: 220 };
              }
        const B = 7, step = ACT / B, P = 8, gx0 = 24, gy0 = 52, gx1 = W - 24 - 0.32 * W, gy1 = hIn - 92, rowsN = Math.floor((gy1 - gy0) / P);
        // the transport: Rec, then Play, go down
        back.querySelectorAll('.fo-xp > span > i').forEach((b, i) => { if (i < 2) an(b, [{ translate: '0 0' }, { translate: '0 2px', offset: 0.2 }, { translate: '0 1px' }], { duration: 200, delay: t0 + i * 90, fill: 'forwards' }); });
        // the grille: an orange level meter lit in its own holes, columns two holes wide, jumping on each beat
        const cols = Math.max(3, Math.floor((gx1 - gx0 + P) / 24));
        const ACC = [1, 0.55, 0.82, 0.55], EB = 4, beatE = (b, n = EB) => { const k = Math.floor((b - 1) / 2), on = (b - 1) % 2 === 0, last = k >= n - 1; return (last ? 1 : ACC[k % 4]) * (on ? 1 : 0.5); }; // EB: the bars keep four slower beats while the screen keeps its own count
        for (let i = 0; i < cols; i++) {
          const col = mk(A, 'fo-eq', `left:${gx0 + i * 24}px;top:${gy0}px;width:16px;height:${rowsN * P}px`), kf = [], mid = 1 - Math.abs(i / Math.max(1, cols - 1) - 0.4) * 0.9;
          // on a beat, not at random (19 Dec 2026, his "when this plays it feels chaotic - can it look like it has a little more
          // rhythm to it?"): every column jumps together on the count (strong one, light two, firm three, light four), drops
          // back on the off-beat, a gentle wave rolls across the bars, and only a hair of jitter is left
          for (let b = 0; b <= EB * 2; b++) { const lv = b === 0 || b === EB * 2 ? 0 : Math.max(1, Math.round(rowsN * Math.min(1, Math.max(0.08, 0.1 + 0.82 * mid * beatE(b) + 0.1 * Math.sin(i * 0.55 - b * 0.8) + 0.14 * (r() - 0.5)))));
            kf.push({ offset: b / (EB * 2), clipPath: `inset(${Math.max(0, rowsN - lv) * P}px 0 0 0)`, easing: 'step-end' }); }
          // a little variance (his "so they dont all move at the same time"): each column a few ms behind or ahead of the beat
          an(col, kf, { duration: ACT + 60, delay: t0 + 80 + Math.round(r() * 60), fill: 'both' });
        }
        // the screen: the tools go by, the count climbs to the total
        const L = listOf('tools'), N = L.length, nm = (x) => (typeof x === 'string' ? x : x && (x.name || x.label || x.title || x.n || x.t)) || '', K = Math.max(1, Math.min(N, B * 2));
        const em = back.querySelector('.fo-oled em'), nb = back.querySelector('.fo-oled b'), lv = back.querySelector('.fo-oled .lv');
        if (em && nb && N) {
          em.style.position = nb.style.position = 'relative';
          const hide = [{ opacity: 1 }, { opacity: 0, offset: 0.001 }, { opacity: 0, offset: 0.999 }, { opacity: 1 }];
          [em, nb].forEach((e) => { const s0 = el('span', ''); s0.innerHTML = e.innerHTML; e.innerHTML = ''; e.appendChild(s0); an(s0, hide, { duration: ACT, delay: t0, fill: 'none' }); });
          for (let k = 0; k < K; k++) {
            const on = [{ opacity: 0 }, { opacity: 1, offset: 0.001 }, { opacity: 1, offset: 0.999 }, { opacity: 0 }], o = { duration: ACT / K, delay: t0 + k * ACT / K, fill: 'none' };
            const a1 = mk(em, '', 'position:absolute;left:0;top:0;white-space:nowrap;opacity:0', 'span'); a1.textContent = nm(L[Math.floor(k * N / K)]); an(a1, on, o);
            const a2 = mk(nb, '', 'position:absolute;left:0;top:0;opacity:0', 'span'); a2.textContent = String(Math.round((k + 1) * N / K)); an(a2, on, o);
          }
          if (lv) an(lv, Array.from({ length: B * 2 + 1 }, (_, b) => ({ offset: b / (B * 2), scale: `${b === 0 || b === B * 2 ? '0.30' : (0.3 + 0.7 * beatE(b, B)).toFixed(2)} 1`, easing: 'step-end' })), { duration: ACT, delay: t0, fill: 'none' });
        }
        // the big orange key, struck on every beat, held down on the last
        an(tk, [{ scale: 1 }, { scale: 0.8, offset: 0.25 }, { scale: 1 }], { duration: step, iterations: B - 1, delay: t0, easing: 'ease-out', fill: 'none' });
        an(tk, [{ scale: 1 }, { scale: 0.8 }], { duration: 90, delay: t0 + ACT - 90, fill: 'forwards' });
        return { bg: '#E8552A', fg: '#141210', out: 'wipe', fill: 300, at: { x: W * 0.68 + 17, y: gy1 - 21 } };
      },
      // the speaker of voices: the badge thumps and its rings go out to the edges
      speaker: ({ A, back, f, t0, far, W, H }) => {
        const b = back.querySelector('.fo-badge'); if (b) an(b, [{ scale: 1 }, { scale: 1.04, offset: 0.18 }, { scale: 1 }], { duration: ACT0 / 4, iterations: 4, delay: t0, easing: 'ease-out', fill: 'none' });
        // the grille's box (.fo-rip: inset 10px in .fo-in, the top min(H, 440px)); from W/H, never measured (the object is still the small card's size here)
        const gx = 10, gy = 10, gw = W - 20, gh = Math.min(H, 440) - 20;
        const clip = mk(A, '', `left:${gx}px;top:${gy}px;width:${gw}px;height:${gh}px;overflow:hidden;border-radius:calc(var(--r) - 6px)`, 'div');
        const cx = f.x - gx, cy = f.y - gy, R = Math.max(60, Math.min(cx, gw - cx, cy, gh - cy) - 6);
        for (let i = 0; i < 4; i++) an(mk(clip, 'fo-wave', `position:absolute;box-sizing:border-box;left:${cx}px;top:${cy}px;border-width:1.5px`), [{ width: '72px', height: '72px', opacity: 0 }, { width: '86px', height: '86px', opacity: 0.55, offset: 0.08 }, { width: R * 2 + 'px', height: R * 2 + 'px', opacity: 0 }], { duration: 620, delay: t0 + i * ACT0 / 4, easing: 'cubic-bezier(.2,.7,.3,1)', fill: 'backwards' });
        // the Say hi card's colour, which follows the picture on the glass (bento/accent.js)
        const cs = getComputedStyle(document.getElementById('idx')), cv = (n, z) => cs.getPropertyValue(n).trim() || z;
        return { bg: cv('--say', '#AF2E1B'), fg: cv('--say-fg', '#F3EDE4'), out: 'split' };
      },
      // the name plate catches the light twice and comes up to meet you
      plate: ({ A, back, f, t0, W }) => {
        const sh = mk(A, 'fo-sheen', `left:9%;right:9%;top:${f.y - 48}px;height:96px`, 'div'); const bar = mk(sh, '');
        an(bar, { translate: ['-120% 0', '520% 0'] }, { duration: ACT0 / 2, iterations: 2, delay: t0, easing: 'ease-in-out' });
        const np = back.querySelector('.fo-np'); if (np) an(np, [{ scale: 1 }, { scale: 9 }], { duration: FILL, delay: t0 + ACT0, easing: 'cubic-bezier(.6,0,.9,.4)', fill: 'forwards' });
        return { bg: '#D5D6D2', fg: '#23221F', out: 'fade', fill: 200 };
      },
    };
    // a hole in the object that goes from one rectangle to another (the cuts)
    const rectCut = (o, a, b, opt) => {
      const ms = o.obj.style, px = (n) => n.toFixed(1) + 'px', kf = (q) => ({ '--fo-x0': px(q[0]), '--fo-y0': px(q[1]), '--fo-x1': px(q[2]), '--fo-y1': px(q[3]) });
      ms.webkitMaskImage = ms.maskImage = 'linear-gradient(#000, #000), linear-gradient(#000, #000)';
      ms.webkitMaskRepeat = ms.maskRepeat = 'no-repeat';
      ms.webkitMaskPosition = ms.maskPosition = '0 0, var(--fo-x0) var(--fo-y0)';
      ms.webkitMaskSize = ms.maskSize = '100% 100%, calc(var(--fo-x1) - var(--fo-x0)) calc(var(--fo-y1) - var(--fo-y0))';
      ms.webkitMaskComposite = 'xor'; ms.maskComposite = 'exclude';
      o.obj.animate([kf(a), kf(b)], Object.assign({ fill: 'both' }, opt));
    };

    /* ── open and close: one turn, in the deck's group ──────── */
    const tog = BX.toggle;
    BX.toggle = (t, how) => {
      const isOpen = BX.isOpen(t), opening = how == null ? !isOpen : how;
      if (PH && running && how == null && performance.now() - T0 < 700) return; // a double tap, or a second finger, while the card is only just turning
      if (st.move === 'off' || !MOVES[st.move] || running || backsOn || !t || t.classList.contains('hi-tile') || t.classList.contains('mini') || H.classList.contains('dove') || opening === isOpen) return tog(t, how);
      return run(t, how);
    };
    let T0 = -1e4;
    const run = (t, how) => {
      T0 = performance.now();
      const M = window.FOPIT && FOPIT.on ? FOPIT.linger(MOVES[st.move]) : MOVES[st.move], c = cfgOf(t); // the turn lingers while the engine is on (pit.js)
      const opening = !BX.isOpen(t);
      const h = live.get(t) || { ax: 0, ay: 0, z: 0 }; live.delete(t); rest(t); over = null;
      const hov = { ax: h.ax, ay: h.ay, z: h.z };
      const bk = pic(c.g), v = colours(t, bk && bk.body);
      const meas = [];
      const om = BX.measure, op = BX.place, oe = MO.end, oa = Element.prototype.animate;
      let first = null;
      const bd = opening && st.mat === 'board';
      const DOTS = 420; // the dotted build takes longer than the iris did
      const wk = opening && st.mat !== 'board' && st.act === 'works' && !!ACTS[c.back], T1 = M.dur * FL + 60;
      const tn = bk || (c.back === 'camera' && window.FOB && FOB.FLASH) || TUNE[c.back] || {}, OUTC = tn.out || OUT, ACT = tn.act || ACT0, HOLD = tn.hold != null ? tn.hold : HOLD0;
      const hold = M.dur * M.hold, inDelay = bd ? (M.dur + 800) * 0.74 - 160 : wk ? T1 + ACT + FILL + HOLD - 40 : M.dur * FL + 120;
      let dur = M.dur, rv = FL;
      const undo = () => { Element.prototype.animate = oa; BX.measure = om; BX.place = op; MO.end = oe; };
      BX.measure = (els) => { const m = om(els); if (m.has(t)) { meas.push(m.get(t)); if (!first) first = still(t, m.get(t), !opening); } return m; };
      BX.place = (cl, r) => { const g = op(cl, r); if (cl.dataset && cl.dataset.g === t.dataset.g) g.style.visibility = 'hidden'; return g; };
      // everything else the open moves waits for the card to have its back to you
      Element.prototype.animate = function (k, o) {
        const inside = this !== t && t.contains(this);
        // the opened card's own entrances (rows, boards) wait for the iris, so they play as it opens
        if (o && typeof o === 'object' && this !== t && (inside ? opening : true) && !(this.classList && this.classList.contains('ghost') && this.dataset.g === t.dataset.g)) {
          o = Object.assign({}, o, { delay: (o.delay || 0) + (inside ? Math.max(0, inDelay) : hold) });
          o.fill = !o.fill || o.fill === 'none' || o.fill === 'auto' ? 'backwards' : o.fill === 'forwards' ? 'both' : o.fill;
        }
        return oa.call(this, k, o);
      };
      MO.end = function () {
        undo();
        try {
          const F = meas[0] && win(meas[0]), L = meas.length && win(meas[meas.length - 1]);
          if (F && L && first) {
            running = t;
            const big = opening ? L : F, ir = c.iris || [50, 50];
            // the iris starts on the device's feature and only has to clear the part of the card that is on screen
            const vh = Math.max(200, Math.min(big.height, innerHeight - Math.max(0, big.top)));
            const cx = big.width * ir[0] / 100, cy = Math.min(big.height, 440) * ir[1] / 100;
            const Rr = Math.ceil(Math.max(Math.hypot(cx, cy), Math.hypot(big.width - cx, cy), Math.hypot(cx, vh - cy), Math.hypot(big.width - cx, vh - cy))) + 4;
            const none = { ax: 0, ay: 0, z: 0 }, ax = M.axis === 'x' ? 'rx' : 'ry', sg = M.axis === 'x' ? -1 : 1;
            const board = st.mat === 'board', mr = board ? moduleRect(big) : null;
            // the board takes longer on the way in: the flight, then it builds itself, then the module opens
            const D = wk ? T1 + ACT + FILL + HOLD + OUTC : opening ? M.dur + (board ? 800 : DOTS) : M.dur, FE = wk ? (T1 - 60) / D : opening ? (board ? 0.4 : M.dur * FL / D) : FL, RV = wk ? (D - OUTC) / D : opening ? (board ? 0.74 : M.dur * FL / D) : FL;
            dur = D; rv = RV;
            const ez = 'cubic-bezier(.5,0,.2,1)';
            let o, refresh = null;
            // on its back the object's back panel is a body's depth nearer to you, which the perspective shows about 1.6% larger than the card;
            // so it sinks by that depth as it lands, and the back is exactly the card's size (his 7 Dec "it actually expands right after i hit the close button")
            const sink = (s, q) => { s.z -= (c.d + 0.6) * E.io(seg(q, 0.72, 1)); return s; };
            if (opening) {
              o = makeObject(t, c, v, M.axis, [{ still: first, box: F }]);
              if (window.FOPIT) o.pit = FOPIT.make(o, { c, card: F, axis: M.axis, bx, tiles: BX.tiles, cfgOf });
              play(o, (p) => { const q = seg(p, 0, FE), s = sink(M.fly(q, hov), q); s.b = box(F, L, s.k); return s; }, D, 2);
              t.animate({ visibility: ['hidden', 'hidden'], opacity: [0, 0] }, { duration: D * RV });
              const ms = o.obj.style;
              if (board) {
                // build in: traces draw on from the module, the parts place themselves, the lamp comes on
                const t0 = D * FE * 0.62, span = D * (RV - FE) * 0.8;
                const trs = [...o.rig.querySelectorAll('.fo-pcb .tr')], bs = [...o.rig.querySelectorAll('.fo-pcb .b')];
                trs.forEach((e, i) => e.animate({ strokeDashoffset: [1, 0] }, { duration: span * 0.55, delay: t0 + (i / trs.length) * span * 0.45, easing: 'cubic-bezier(.3,0,.2,1)', fill: 'backwards' }));
                bs.forEach((e, i) => e.animate([{ opacity: 0, scale: 1.5, filter: 'brightness(2.4)' }, { opacity: 1, scale: 1, filter: 'brightness(2.4)', offset: 0.5 }, { opacity: 1, scale: 1, filter: 'brightness(1)' }],
                  { duration: 260, delay: t0 + span * 0.15 + (i / bs.length) * span * 0.75, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' }));
                // build out: the module's lid lights like a screen, then that screen opens until it is the card
                const can = o.rig.querySelector('.fo-can');
                can.animate([{ backgroundColor: 'transparent', boxShadow: '0 0 0 0 rgb(255 255 255 / 0)' }, { backgroundColor: '#fff', boxShadow: '0 0 26px 6px rgb(255 255 255 / .7)' }],
                  { duration: 200, delay: D * RV - 200, easing: 'ease-in', fill: 'forwards' });
                // and the content is built the same way (his "or is the circuit build in building in the actual content
                // somehow?"): as the screen opens, the card's own entries place themselves like the parts did
                const rows = [...t.querySelectorAll('.body .rw, .body .long')].filter((e) => { const r = R(e); return r.top < innerHeight && r.bottom > 0; }).slice(0, 60);
                rows.forEach((e, i) => e.animate([{ opacity: 0, scale: 1.12, filter: 'brightness(1.9)' }, { opacity: 1, scale: 1, filter: 'brightness(1.9)', offset: 0.5 }, { opacity: 1, scale: 1, filter: 'brightness(1)' }],
                  { duration: 280, delay: D * RV + 60 + (i / Math.max(1, rows.length)) * D * (1 - RV) * 0.9, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' }));
                ms.webkitMaskImage = ms.maskImage = 'linear-gradient(#000, #000), linear-gradient(#000, #000)';
                ms.webkitMaskRepeat = ms.maskRepeat = 'no-repeat';
                ms.webkitMaskPosition = ms.maskPosition = '0 0, var(--fo-x0) var(--fo-y0)';
                ms.webkitMaskSize = ms.maskSize = '100% 100%, calc(var(--fo-x1) - var(--fo-x0)) calc(var(--fo-y1) - var(--fo-y0))';
                ms.webkitMaskComposite = 'xor'; ms.maskComposite = 'exclude';
                const px = (n) => n.toFixed(1) + 'px';
                o.obj.animate([{ '--fo-x0': px(mr.cx), '--fo-y0': px(mr.cy), '--fo-x1': px(mr.cx), '--fo-y1': px(mr.cy), easing: 'steps(1, end)' },
                  { '--fo-x0': px(mr.x0), '--fo-y0': px(mr.y0), '--fo-x1': px(mr.x1), '--fo-y1': px(mr.y1), offset: 0.04, easing: ez },
                  { '--fo-x0': '-2px', '--fo-y0': '-2px', '--fo-x1': px(big.width + 2), '--fo-y1': px(vh + 2) }], { duration: D * (1 - RV), delay: D * RV, fill: 'both' });
              } else if (wk) {
                const W = big.width, H = big.height, VH = Math.min(H, innerHeight - 100), f = feat(c, W, H), back = o.rig.querySelector('.fo-back');
                const far = Math.ceil(Math.max(Math.hypot(f.x, f.y), Math.hypot(W - f.x, f.y), Math.hypot(f.x, VH - f.y), Math.hypot(W - f.x, VH - f.y))) + 6;
                const A = mk(back, 'fo-act', '', 'div');
                const cs = getComputedStyle(t), rgbOf = (s) => { const m = (s.match(/[\d.]+/g) || []).map(Number); return m.length > 2 && m[3] !== 0 ? m.slice(0, 3) : [246, 246, 244]; };
                const res = (bk ? FOB.act : ACTS[c.back])({ A, back, f, t0: T1, W, H: Math.min(H, VH), far, seed: c.no, n: listOf(c.g).length || 12, ACT, tile: t, obj: o.obj, rig: o.rig, full: H, dur: D, paper: rgbOf(cs.backgroundColor), radius: cs.borderRadius });
                // the fill: the device's colour takes the card from its feature, and the card's name sets on it
                if (res.at) { f.x = res.at.x; f.y = res.at.y; }
                if (res.bg === 'card') { const cb = getComputedStyle(t).backgroundColor; res.bg = /rgba?\(.*,\s*0\)$|transparent/.test(cb) ? '#F6F6F4' : cb; window.__foFill = res.bg; }
                const fd = res.fill || FILL, tOut = T1 + ACT + FILL + HOLD;
                const cov = mk(A, 'fo-cov', `background:${res.bg};color:${res.fg}`, 'div');
                /* no headline on any fill (his 9 Dec "across all the back animations we drop the 'headline/section'"); TUNE word: true brings one back */
                cov.innerHTML = tn.word !== true ? '<b hidden></b>' : `<b style="top:${(Math.min(VH, H) / 2).toFixed(0)}px;font-size:${Math.max(40, Math.min(150, W / (c.name.length * 0.66))).toFixed(0)}px">${esc(c.name)}</b>`;
                if (res.burn || res.out === 'own') cov.remove(); // a flash has no fill: the heat is the cut. The acts in acts.js make their own way out
                else an(cov, { clipPath: [`circle(0px at ${f.x.toFixed(1)}px ${f.y.toFixed(1)}px)`, `circle(${res.at ? Math.hypot(W, H) : Math.hypot(far, Math.max(0, H - VH))}px at ${f.x.toFixed(1)}px ${f.y.toFixed(1)}px)`] }, { duration: fd, delay: T1 + ACT + FILL - fd, easing: 'cubic-bezier(.7,0,.9,.5)' });
                if (res.out !== 'own') an(cov.firstChild, [{ scale: 1.5, opacity: 0 }, { scale: 1, opacity: 1, offset: 0.45 }, { scale: 0.97, opacity: 1 }], { duration: fd * 0.5 + HOLD, delay: T1 + ACT + FILL - fd * 0.5, easing: 'cubic-bezier(.2,.8,.2,1)' });
                // the cut
                if (res.burn) FOB.burn(t, res.burn); // the opened card comes up through the same heat
                if (res.out === 'own') { /* acts.js */ }
                else if (res.out === 'fade') an(o.obj, { opacity: [1, 0] }, { duration: OUTC, delay: tOut, easing: 'ease-out' });
                else if (res.out === 'split') rectCut(o, [-2, Math.min(VH, H) / 2, W + 2, Math.min(VH, H) / 2], [-2, -2, W + 2, H + 2], { duration: OUTC, delay: tOut, easing: 'cubic-bezier(.7,0,.2,1)' });
                else rectCut(o, [-2, -2, -2, H + 2], [W + 2, -2 - 0, W + 2, H + 2].map((v, i) => (i === 0 ? -2 : v)), { duration: OUTC, delay: tOut, easing: 'cubic-bezier(.7,0,.2,1)' });
                const rows = [...t.querySelectorAll('.body .rw, .body .long')].filter((e) => { const r = R(e); return r.top < innerHeight && r.bottom > 0; }).slice(0, 60);
                rows.forEach((e, i) => e.animate([{ opacity: 0, translate: '0 10px' }, { opacity: 1, translate: '0 0' }], { duration: 300, delay: tOut + 40 + (i / Math.max(1, rows.length)) * 260, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' }));
              } else {
                /* the dotted build (his 6 Dec "something that's more of a 'build' in feel ... maybe it's the dotted pattern
                   transition the device out and the content in"): a screen of dots opens in the device, spreading from its
                   feature the way the site's dot boards and dot-screen pictures do; the content shows through the dots,
                   then a second wave follows and clears what is left of the device. Three mask layers: the device stays
                   where it is outside the first wave or between the dots, and only outside the second wave. */
                const at = `${cx.toFixed(1)}px ${cy.toFixed(1)}px`, G = 12;
                ms.webkitMaskImage = ms.maskImage = `radial-gradient(circle at ${at}, transparent calc(var(--fo-w2) - 30px), #000 var(--fo-w2)), radial-gradient(circle at ${at}, transparent calc(var(--fo-w) - 90px), #000 var(--fo-w)), radial-gradient(circle, transparent calc(var(--fo-r) - .6px), #000 var(--fo-r))`;
                ms.webkitMaskSize = ms.maskSize = `100% 100%, 100% 100%, ${G}px ${G}px`;
                ms.webkitMaskPosition = ms.maskPosition = `0 0, 0 0, ${(cx % G - G / 2).toFixed(1)}px ${(cy % G - G / 2).toFixed(1)}px`;
                ms.webkitMaskRepeat = ms.maskRepeat = 'no-repeat, no-repeat, repeat';
                ms.webkitMaskComposite = 'source-in, source-over'; ms.maskComposite = 'intersect, add';
                const far = Rr + 100;
                o.obj.animate([{ '--fo-r': '0px', '--fo-w': '0px', '--fo-w2': '0px' }, { '--fo-r': '4.4px', '--fo-w': (far * 0.45).toFixed(0) + 'px', '--fo-w2': '0px', offset: 0.3 },
                  { '--fo-r': '5.4px', '--fo-w': far + 'px', '--fo-w2': (far * 0.5).toFixed(0) + 'px', offset: 0.7 }, { '--fo-r': '9px', '--fo-w': far + 'px', '--fo-w2': (far + 40) + 'px' }],
                  { duration: D * (1 - RV), delay: D * RV, easing: 'linear', fill: 'both' });
                // the content is built as the dots clear: its entries place themselves, nearest the feature first
                const b0 = R(t), rows = [...t.querySelectorAll('.body .rw, .body .long')].map((e) => { const r = R(e); return { e, r, d: Math.hypot(r.left + r.width / 2 - b0.left - cx, r.top + r.height / 2 - b0.top - cy) }; })
                  .filter((x) => x.r.top < innerHeight && x.r.bottom > 0).slice(0, 80);
                rows.forEach(({ e, d }) => e.animate([{ opacity: 0, scale: 0.94 }, { opacity: 1, scale: 1 }],
                  { duration: 320, delay: D * RV + D * (1 - RV) * (0.3 + 0.55 * Math.min(1, d / far)), easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' }));
              }
            } else {
              // the content closes back into the device (a still of it on the back), then the flight back to the face
              o = makeObject(t, c, v, M.axis, [{ still: still(t, L), box: L }]);
              if (window.FOPIT) o.pit = FOPIT.make(o, { c, card: L, axis: M.axis, bx, tiles: BX.tiles, cfgOf });
              const ov = el('div', 'fo-ov'); ov.appendChild(shift(first, F.dy)); o.rig.querySelector('.fo-back').appendChild(ov);
              const k = board ? [`inset(0px 0px ${Math.max(0, big.height - vh).toFixed(1)}px 0px)`, `inset(${mr.y0.toFixed(1)}px ${(big.width - mr.x1).toFixed(1)}px ${(big.height - mr.y1).toFixed(1)}px ${mr.x0.toFixed(1)}px)`, `inset(${mr.cy.toFixed(1)}px ${(big.width - mr.cx).toFixed(1)}px ${(big.height - mr.cy).toFixed(1)}px ${mr.cx.toFixed(1)}px)`]
                : null;
              if (board) ov.animate([{ clipPath: k[0] }, { clipPath: k[1], offset: 0.9 }, { clipPath: k[2] }], { duration: D * (1 - FL), easing: ez, fill: 'both' });
              else {
                // the dots again, the other way: the content breaks into dots from the edges in and the device is back
                const at = `${cx.toFixed(1)}px ${cy.toFixed(1)}px`, G = 12, far = Rr + 100, os = ov.style;
                os.webkitMaskImage = os.maskImage = `radial-gradient(circle at ${at}, #000 calc(var(--fo-w2) - 30px), transparent var(--fo-w2)), radial-gradient(circle at ${at}, #000 calc(var(--fo-w) - 90px), transparent var(--fo-w)), radial-gradient(circle, #000 calc(var(--fo-r) - .6px), transparent var(--fo-r))`;
                os.webkitMaskSize = os.maskSize = `100% 100%, 100% 100%, ${G}px ${G}px`;
                os.webkitMaskPosition = os.maskPosition = `0 0, 0 0, ${(cx % G - G / 2).toFixed(1)}px ${(cy % G - G / 2).toFixed(1)}px`;
                os.webkitMaskRepeat = os.maskRepeat = 'no-repeat, no-repeat, repeat';
                os.webkitMaskComposite = 'source-over, source-in'; os.maskComposite = 'add, intersect';
                ov.animate([{ '--fo-r': '9px', '--fo-w': (far + 100) + 'px', '--fo-w2': (far + 40) + 'px' }, { '--fo-r': '5px', '--fo-w': (far + 100) + 'px', '--fo-w2': (far * 0.4).toFixed(0) + 'px', offset: 0.4 },
                  { '--fo-r': '4px', '--fo-w': (far * 0.4).toFixed(0) + 'px', '--fo-w2': '0px', offset: 0.75 }, { '--fo-r': '0px', '--fo-w': '0px', '--fo-w2': '0px' }], { duration: D * (1 - FL), easing: 'linear', fill: 'both' });
              }
              play(o, (p) => { const q = 1 - seg(p, 1 - FL, 1), s = sink(M.fly(q, none), q); s[ax] = sg * 360 - s[ax]; s.b = box(L, F, s.k); return s; }, D, 2);
              /* his 7 Dec "when the cards close they blink back to the original state ... all the elements have a jump":
                 the face was a copy of the card from the instant it was told to close, and the card settles into its
                 resting look after that (words go quiet, counts go). So the face is copied again while it still has its
                 back to you, and the real card comes up under the object over the last moments instead of swapping in. */
              const XF = 160, hid = t.animate([{ visibility: 'hidden', opacity: 0 }, { visibility: 'hidden', opacity: 0, offset: 0.999 }, { visibility: 'visible', opacity: 1 }], { duration: D - XF });
              o.obj.animate({ opacity: [1, 0] }, { duration: XF, delay: D - XF, easing: 'ease-in', fill: 'forwards' });
              const face = o.rig.querySelector('.fo-face'); let fresh = 0;
              refresh = () => { const ct = +hid.currentTime || 0, due = ct >= D * (1 - FL) + 120 ? 2 : ct >= 120 ? 1 : 0;
                if (due > fresh && face) { fresh = due; face.replaceChildren(still(t, L, true)); } };
            }
            const top0 = R(bx).top, left0 = R(bx).left; let alive = true;
            const follow = () => { if (!alive) return; if (refresh) refresh(); const r = R(bx); const tr = `${(r.left - left0).toFixed(2)}px ${(r.top - top0).toFixed(2)}px`; o.obj.style.translate = o.ground.style.translate = tr; if (o.pit) o.pit.move(tr); requestAnimationFrame(follow); };
            follow(); MO.then(() => { alive = false; o.remove(); running = null; });
            if (window.SND) SND.turn({ tile: t, opening, land: opening ? D * FE : D * FL, dur: D, clock: o.obj.getAnimations()[0], steam: !!o.pit }); // sound.js
            FO.last = { card: c.name, move: st.move, dur: D, t1: wk ? T1 : D * FE };
          }
        } catch (e) { console.error(e); running = null; }
        return oe.apply(this, arguments);
      };
      try { return tog(t, how); } finally { if (MO.end !== oe) undo(); }
    };

    /* ── Backs: every card over at once ─────────────────────── */
    let backObjs = [];
    const backs = (on) => {
      if (on === backsOn) return;
      const axis = (MOVES[st.move] || MOVES.turn).axis;
      if (on) {
        backsOn = true; live.forEach((s, t) => rest(t)); live.clear();
        const vis = BX.tiles.filter((t) => { const r = R(t); return r.width && r.bottom > 0 && r.top < innerHeight && !t.classList.contains('ghost') && getComputedStyle(t).display !== 'none'; });
        vis.forEach((t, i) => {
          const c = cfgOf(t), r = R(t), b = { left: r.left, top: r.top, width: r.width, height: r.height };
          const bk = pic(c.g), o = makeObject(t, c, colours(t, bk && bk.body), axis, [{ still: still(t, b), box: b }]);
          const k = axis === 'x' ? 'rx' : 'ry', sg = axis === 'x' ? -1 : 1;
          play(o, (p) => ({ b, z: 40 * Math.sin(Math.PI * p), rx: 0, ry: 0, rz: 0, [k]: sg * 180 * E.io(p) }), 900, 2, { delay: i * 80 });
          t.style.visibility = 'hidden';
          backObjs.push({ t, o, b, k, sg });
        });
      } else {
        const list = backObjs; backObjs = [];
        let left = list.length; if (!left) backsOn = false;
        list.forEach(({ t, o, b, k, sg }, i) => {
          o.obj.getAnimations().concat(o.rig.getAnimations(), o.fs[0].getAnimations(), o.ground.getAnimations(), o.shd.getAnimations(), o.gl.getAnimations(), o.bshd ? o.bshd.getAnimations() : []).forEach((a) => a.cancel());
          const a = play(o, (p) => ({ b, z: 40 * Math.sin(Math.PI * p), rx: 0, ry: 0, rz: 0, [k]: sg * (180 + 180 * E.io(p)) }), 900, 2, { delay: i * 60 });
          Promise.all(a.map((x) => x.finished.catch(() => {}))).then(() => { t.style.visibility = ''; o.remove(); if (--left === 0) backsOn = false; });
        });
      }
      sync();
    };
    // a click or a scroll while the backs are up turns them back first
    addEventListener('click', (e) => { if (backsOn && !e.target.closest('.fo-bench, .fo-notes, .mo')) { e.stopPropagation(); e.preventDefault(); backs(false); } }, true);
    const idx = document.getElementById('idx') || document.getElementById('toc');
    if (idx) idx.addEventListener('scroll', () => { if (backsOn && backObjs.length) backs(false); }, { passive: true });

    /* ── the bench (the lab page only) ───────────────────────── */
    let sync = () => {}, setMat = (m) => { st.mat = m; };
    if (LAB) {
      const bench = el('div', 'fo-bench');
      bench.innerHTML = `<b>Objects</b>
        <button data-m="turn">Turn</button><button data-m="roll">Roll</button><button data-m="toss">Toss</button><button data-m="off">Plain</button><i class="sep"></i>
        <button data-t="moulded">Moulded</button><button data-t="alu">Aluminium</button><button data-t="clear">Clear</button><button data-t="board">Board</button><i class="sep"></i>
        <button data-c="works">Works</button><button data-c="dots">Dots</button><i class="sep"></i>
        <button data-a="pit">Burst (E)</button><button data-a="backs">Backs (B)</button><button data-a="notes">Notes (N)</button>`;
      document.body.appendChild(bench);
      const notes = el('div', 'fo-notes');
      notes.innerHTML = `<span class="hint">Open a card, then Scrub on the motion deck (S, then , and . a frame at a time). A note takes the frame you are on.</span>
        <span class="at"></span><textarea placeholder="What you see at this frame"></textarea>
        <div class="row"><button data-n="add">Add note</button><button data-n="copy">Copy all</button><button data-n="clear">Clear</button></div><ol></ol>`;
      document.body.appendChild(notes);
      const NK = 'fo-notes-v1';
      let NL = []; try { NL = JSON.parse(localStorage.getItem(NK) || '[]'); } catch (e) {}
      const at = () => {
        const l = FO.last; if (!l) return { txt: 'Nothing played yet' };
        const ms = Math.round((MO.scrub ? MO.p * MO.T : MO.T) || 0), f = Math.round(ms / (1000 / 60));
        return { txt: `${l.move} · ${l.card} · ${st.mat} · frame ${f} (${(ms / 1000).toFixed(2)} s of ${(l.dur / 1000).toFixed(2)})` };
      };
      const drawNotes = () => { notes.querySelector('ol').innerHTML = NL.map((n) => `<li><b>${esc(n.at)}</b><br>${esc(n.text)}</li>`).join(''); };
      drawNotes();
      setInterval(() => { if (notes.classList.contains('on')) notes.querySelector('.at').textContent = at().txt; }, 120);
      notes.addEventListener('click', (e) => {
        const b = e.target.closest('button'); if (!b) return;
        const ta = notes.querySelector('textarea');
        if (b.dataset.n === 'add' && ta.value.trim()) { NL.push({ at: at().txt, text: ta.value.trim() }); ta.value = ''; }
        if (b.dataset.n === 'copy') { const s = NL.map((n) => `- [${n.at}] ${n.text}`).join('\n'); navigator.clipboard && navigator.clipboard.writeText(s); b.textContent = 'Copied'; setTimeout(() => (b.textContent = 'Copy all'), 1200); }
        if (b.dataset.n === 'clear' && confirmClear(b)) NL = [];
        localStorage.setItem(NK, JSON.stringify(NL)); drawNotes();
      });
      // two presses to clear (no dialogs)
      const confirmClear = (b) => { if (b.dataset.armed) { delete b.dataset.armed; b.textContent = 'Clear'; return true; } b.dataset.armed = 1; b.textContent = 'Clear all?'; setTimeout(() => { delete b.dataset.armed; b.textContent = 'Clear'; }, 2000); return false; };
      sync = () => {
        bench.querySelectorAll('[data-m]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.m === st.move)));
        bench.querySelectorAll('[data-c]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.c === st.act)));
        bench.querySelectorAll('[data-t]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.t === st.mat)));
        bench.querySelector('[data-a=backs]').setAttribute('aria-pressed', String(backsOn));
        bench.querySelector('[data-a=pit]').setAttribute('aria-pressed', String(!!(window.FOPIT && FOPIT.on)));
        bench.querySelector('[data-a=notes]').setAttribute('aria-pressed', String(notes.classList.contains('on')));
      };
      setMat = (m) => { const was = backsOn; if (was) { backObjs.forEach(({ t, o }) => { o.remove(); t.style.visibility = ''; }); backObjs = []; backsOn = false; } st.mat = m; save(); sync(); if (was) backs(true); };
      bench.addEventListener('click', (e) => {
        const b = e.target.closest('button'); if (!b) return;
        if (b.dataset.m) { st.move = b.dataset.m; save(); }
        if (b.dataset.t) setMat(b.dataset.t);
        if (b.dataset.c) { st.act = b.dataset.c; save(); }
        if (b.dataset.a === 'backs') backs(!backsOn);
        if (b.dataset.a === 'pit' && window.FOPIT) FOPIT.on = !FOPIT.on;
        if (b.dataset.a === 'notes') notes.classList.toggle('on');
        sync();
      });
      addEventListener('keydown', (e) => {
        if (e.target.closest && e.target.closest('textarea, input')) return;
        if (e.key === 'b' || e.key === 'B') backs(!backsOn);
        if ((e.key === 'e' || e.key === 'E') && window.FOPIT) { FOPIT.on = !FOPIT.on; sync(); }
        if (e.key === 'n' || e.key === 'N') { notes.classList.toggle('on'); sync(); }
      });
      sync();
    }
    const FO = (window.FO = { st, backs, run, MOVES, last: null, set: (m, t) => { if (m) st.move = m; if (t) setMat(t); sync(); } });
    if (window.FOB) FOB.load();
    if (LAB && q.get('fbacks') === '1') setTimeout(() => backs(true), 1200);
    // the engine room's wall is built from the resting layout, once the page has settled (pit.js)
    if (window.FOPIT) { setTimeout(() => FOPIT.prime(bx, BX.tiles, cfgOf), 1500); addEventListener('resize', () => setTimeout(() => FOPIT.prime(bx, BX.tiles, cfgOf), 400)); }
  }
})();
