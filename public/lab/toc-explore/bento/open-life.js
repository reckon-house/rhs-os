/* Small things that move in an opened card (3 Dec 2026, his "are there little fun things we can do to each section
   when they're open to bring them to life with some animations? maybe the numbers count up/move randomly...maybe a few
   faux reels and other elements moving in the image grids. maybe the words retype themselves? fun things!").

   Each card gets its own, on opening:
   Figures      every number counts up from zero, row by row
   Work, Range  a few pictures at a time turn into faux reels: they cut through that project's other pictures, a beat
                each, then settle back on their own
   About        the big words type themselves in, one after another, behind a caret; while it stays open, one now and
                then deletes and retypes
   Tools        the names decode out of scrambled letters, column by column
   Range        the dot bars fill from the left
   What I Make  the dot meters fill
   Worked With  the partners pop in, one after another, then flip like coins through the work done with each
   Nothing runs for reduced motion or Still, and everything stops when the card closes. */
(function () {
  const BX = window.BX; if (!BX || !BX.tiles) return;
  const H = document.documentElement;
  const calm = () => H.classList.contains('still') || matchMedia('(prefers-reduced-motion: reduce)').matches;
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const ease = (p) => 1 - Math.pow(1 - p, 3);

  /* ── Figures: count up ─────────────────────────────────── */
  const countUp = (t, life) => {
    t.querySelectorAll('.body .ol-fi b, .body .td-fv b').forEach((b, i) => {
      const txt = b.textContent, m = /^([^\d]*)([\d,]+(?:\.\d+)?)([^\d].*)?$/.exec(txt);
      if (!m || /\d-\d/.test(txt)) return;
      const pre = m[1], num = parseFloat(m[2].replace(/,/g, '')), post = m[3] || '', commas = m[2].includes(','), dec = (m[2].split('.')[1] || '').length;
      if (!isFinite(num) || num < 2) return;
      const fmt = (v) => pre + (commas ? Math.round(v).toLocaleString('en-US') : v.toFixed(dec)) + post;
      const D = 900 + Math.min(600, Math.log10(num) * 150), at = performance.now() + 540 + Math.floor(i / 5) * 70;
      b.textContent = fmt(0); life.undo.push(() => { b.textContent = txt; });
      const tick = (now) => { if (!life.on) { b.textContent = txt; return; } const p = Math.max(0, Math.min(1, (now - at) / D)); b.textContent = p >= 1 ? txt : fmt(num * ease(p)); if (p < 1) requestAnimationFrame(tick); };
      requestAnimationFrame(tick);
      life.timers.push(setTimeout(() => { if (life.on) b.textContent = txt; }, at - performance.now() + D + 120));
    });
  };

  /* ── Work and Range: faux reels in the picture grids ───── */
  const framesOf = (() => {
    const by = {};
    const frs = (window.DENSITY && window.DENSITY.frags) || [];
    /* only the pictures that hold up small and fast (3 Dec 2026, his "we're showing some of the random screengrabs of
       apps that dont really display well here ... can we just grab the nicer images? mockups, editorial, etc"): a
       mockup, a lifestyle or editorial shot, a room, a print; a bare interface, dashboard, form, chat or product on
       white is left out unless it's shown on a device in a scene */
    const GOOD = /mockup|lifestyle|laptop|phone|tablet|editorial|campaign|shoot|print|poster|window|display|storefront|billboard|kitchen|bath|living|bedroom|sitting|entry|foyer|interior|room|model|woman|portrait|store|album|cover|sleeve|hero|zine|packag|signage|landscape|chalet|house|home/i;
    const BAD = /-ui-|\bui\b|interface|screen|dashboard|form\b|login|registration|chat|consent|white background|stats|config|report|overview|detail|card\b|wireframe|diagram|chart/i;
    const DEVICE = /mockup|lifestyle|laptop|on a phone|phone (rest|laid|in)|tablet|resting|in hand|held/i;
    const nice = (f) => { const t = String(f.src).split('/').pop() + ' ' + (f.alt || ''); return GOOD.test(t) && (!BAD.test(t) || DEVICE.test(t)); };
    (Array.isArray(frs) ? frs : Object.values(frs)).forEach((f) => { if (f && f.kind === 'pic' && f.t384 && !f.alpha && nice(f)) (by[f.k] = by[f.k] || []).push(f.t384); });
    return (k) => by[k] || [];
  })();
  const studyOfImg = (img) => {
    if (img.dataset.study) return img.dataset.study;
    const src = img.getAttribute('src') || '', T = window.TOC && window.TOC.studies;
    if (!T) return null;
    for (const k in T) { const s = T[k]; if ((s.pic && src.includes(s.pic.split('@')[0])) || (s.pic2 && src.includes(s.pic2.split('@')[0]))) return k; }
    return null;
  };
  /* the grids' reels are the real Faux Reel (3 Dec 2026, his "instead of just blinking through images from the case
     study can we bring in a little of our 'faux reel' where there's some simple transitions, color blocks, burn"):
     a <sizzle-reel> (lab/sizzle-reel.js, the site's own component) laid over a picture, fed that project's pictures
     and its own palette, so the shutters, curtains, burn blinks, pinches and colour frames are the reel's; it plays a
     few seconds and fades back to the still */
  const paletteOf = (k) => { const D = window.DENSITY && window.DENSITY.studies; const s = D && D.find((x) => x.k === k); return (s && s.palette) || []; };
  const reels = (t, life) => {
    if (!customElements.get('sizzle-reel')) return;
    const imgs = [...t.querySelectorAll('.body img.td-wp, .body img.td-wt, .body img.oc-im')].filter((im) => { const k = studyOfImg(im); return k && framesOf(k).length > 2; });
    if (!imgs.length) return;
    const busy = new Set();
    const play = (im) => {
      busy.add(im);
      const k = studyOfImg(im), own = im.getAttribute('src');
      const fr = [own].concat(framesOf(k).filter((s) => !own.includes(s.split('@')[0])).sort(() => Math.random() - 0.5).slice(0, 5));
      const host = im.parentElement; if (getComputedStyle(host).position === 'static') host.style.position = 'relative';
      const r = getComputedStyle(im).borderRadius || '10px';
      const reel = document.createElement('sizzle-reel');
      reel.setAttribute('images', fr.join(', '));
      const pal = paletteOf(k); if (pal.length) reel.setAttribute('colors', pal.join(', '));
      reel.setAttribute('radius', r);
      Object.assign(reel.style, { position: 'absolute', left: im.offsetLeft + 'px', top: im.offsetTop + 'px', width: im.offsetWidth + 'px', height: im.offsetHeight + 'px',
        pointerEvents: 'none', borderRadius: r, overflow: 'hidden', zIndex: 1, opacity: 0, transition: 'opacity .25s' });
      host.appendChild(reel); requestAnimationFrame(() => { reel.style.opacity = 1; });
      const done = () => { reel.style.opacity = 0; setTimeout(() => { reel.remove(); busy.delete(im); }, 300); };
      life.undo.push(() => { reel.remove(); busy.delete(im); });
      life.timers.push(setTimeout(done, 3800 + Math.random() * 1200));
    };
    const beat = () => {
      if (!life.on) return;
      const free = imgs.filter((im) => !busy.has(im) && im.getBoundingClientRect().bottom > 0 && im.getBoundingClientRect().top < innerHeight);
      free.sort(() => Math.random() - 0.5).slice(0, busy.size < 2 ? 1 : 0).forEach(play);
      life.timers.push(setTimeout(beat, 1700 + Math.random() * 900));
    };
    life.timers.push(setTimeout(beat, 900));
  };

  /* the words he'd swap in, each from its row's own line (3 Dec 2026, his "maybe they quickly do a transition in then
     retype themselves ... retype of supporting words to tell a story vs the same thing?"), and always back home */
  const ALT = {
    'About': ['Before the brief', 'First version'],                 // "I can work across an organization, or take something new with no structure"
    'Design': ['The problem', 'Beautiful'], // "for twenty years, across digital products, stores and homes"
    'Process & Workflow': ['Strategy', 'Until it ships'],       // "how things get made inside a big company, and I put new ways of working into practice"
    'AI & Technology': ['People & agents', 'My platform'],            // "I build the tools as much as the output"
    'Signal': ['AI at work', 'My notes'],                       // "This is the AI I use at work, and what I think of it"
  };
  const txtNode = (w) => [...w.childNodes].find((x) => x.nodeType === 3);
  // emptied the moment the card opens, so the old words never flash first
  const aboutPrep = (t, life) => {
    const words = [...t.querySelectorAll('.body .td-a .td-aw .w')], texts = words.map((w) => (txtNode(w) || {}).textContent || '');
    words.forEach((w) => { const n = txtNode(w); if (n) n.textContent = ''; });
    life.undo.push(() => words.forEach((w, i) => { const n = txtNode(w); if (n) n.textContent = texts[i]; w.classList.remove('ol-typing'); }));
    life.about = { words, texts };
  };
  const setType = async (w, text, life, speed) => {
    const n = txtNode(w); if (!n) return; w.classList.add('ol-typing');
    for (let i = n.textContent.length; i > 0 && life.on; i--) { n.textContent = n.textContent.slice(0, -1); await wait(24); }
    for (let i = 1; i <= text.length && life.on; i++) { n.textContent = text.slice(0, i); await wait(speed + Math.random() * 25); }
    if (life.on) n.textContent = text; await wait(300); w.classList.remove('ol-typing');
  };
  const about = async (t, life) => {
    const A = life.about; if (!A || !A.words.length) return;
    const rows = [...t.querySelectorAll('.body .td-a')];
    // each row slides up into place, and its word types in as it lands
    rows.forEach((r, i) => r.animate([{ opacity: 0, transform: 'translateY(18px)' }, { opacity: 1, transform: 'none' }], { duration: 520, delay: 420 + i * 110, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' }));
    await Promise.all(A.words.map((w, i) => wait(420 + i * 110 + 160).then(() => setType(w, A.texts[i], life, 38))));
    // then, a row at a time, the word gives way to the words behind it, and comes home
    let r = 0;
    const story = async () => {
      if (!life.on) return;
      const i = r++ % A.words.length, alts = ALT[A.texts[i].trim()] || [];
      for (const word of alts) { if (!life.on) return; await setType(A.words[i], word, life, 45); await wait(1500); }
      if (life.on && alts.length) await setType(A.words[i], A.texts[i], life, 45);
      if (life.on) life.timers.push(setTimeout(story, 1800));
    };
    life.timers.push(setTimeout(story, 1800));
  };

  /* ── Tools: decode the names ───────────────────────────── */
  const decode = (t, life) => {
    const CH = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789/+';
    t.querySelectorAll('.body .ol-ti').forEach((el, i) => {
      const full = el.textContent, col = el.closest('.ol-tg'), ci = col ? [...col.parentElement.children].indexOf(col) : 0;
      const at = performance.now() + ci * 110 + (i % 13) * 40, D = 520;
      life.undo.push(() => { el.textContent = full; });
      const tick = (now) => {
        if (!life.on) { el.textContent = full; return; }
        const p = (now - at) / D; if (p < 0) { el.textContent = full.replace(/\S/g, () => CH[Math.floor(Math.random() * CH.length)]); requestAnimationFrame(tick); return; }
        const n = Math.floor(Math.min(1, p) * full.length);
        el.textContent = full.slice(0, n) + full.slice(n).replace(/\S/g, () => CH[Math.floor(Math.random() * CH.length)]);
        if (p < 1) requestAnimationFrame(tick); else el.textContent = full;
      };
      requestAnimationFrame(tick);
      // and lands on the real name even if frames are held back (a hidden tab)
      life.timers.push(setTimeout(() => { el.textContent = full; }, at - performance.now() + D + 120));
    });
  };

  /* ── Range bars, What I Make meters, Worked With partners ── */
  const fill = (t) => {
    t.querySelectorAll('.body .oc-bar b, .body .td-dm b').forEach((b, i) =>
      b.animate([{ clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0 0 0)' }], { duration: 700, delay: 620 + i * 22, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' }));
  };
  const pop = (t) => {
    t.querySelectorAll('.body .av, .body .td-cd, .body [class*="td-cr"] img').forEach((a, i) =>
      a.animate([{ opacity: 0, transform: 'scale(.6)' }, { opacity: 1, transform: 'scale(1)' }], { duration: 520, delay: 600 + i * 45, easing: 'cubic-bezier(.3,1.5,.5,1)', fill: 'backwards' }));
  };

  /* ── Tools: the group knobs pop in, then take turns to pulse, like a step sequencer; the names under the lit knob
     brighten for a beat ── */
  const knobs = (t, life) => {
    const ks = [...t.querySelectorAll('.body .ol-th .bu')]; if (!ks.length) return;
    ks.forEach((k, i) => k.animate([{ transform: 'scale(0)' }, { transform: 'scale(1.15)', offset: 0.7 }, { transform: 'scale(1)' }],
      { duration: 560, delay: 540 + i * 90, easing: 'cubic-bezier(.3,1.4,.5,1)', fill: 'backwards' }));
    let i = 0;
    const step = () => {
      if (!life.on) return;
      const k = ks[i % ks.length], col = k.closest('.ol-tg'); i++;
      if (H.classList.contains('raised')) { // a raised key (raised.css) is pressed: the face drops and its side wall closes up
        const up = getComputedStyle(k).boxShadow;
        k.animate([{ translate: '0 0', boxShadow: up }, { translate: '.7px 1.4px', boxShadow: 'inset .75px .75px 0 rgba(255,255,255,.34), 0 .5px 1px rgba(0,0,0,.4)', offset: .35 }, { translate: '.7px 1.4px', boxShadow: 'inset .75px .75px 0 rgba(255,255,255,.34), 0 .5px 1px rgba(0,0,0,.4)', offset: .6 }, { translate: '0 0', boxShadow: up }], { duration: 520, easing: 'ease-out' });
      } else
      k.animate([{ transform: 'scale(1)', boxShadow: '0 0 0 0 rgba(255,255,255,.35)' }, { transform: 'scale(1.18)', boxShadow: '0 0 0 7px rgba(255,255,255,0)' }, { transform: 'scale(1)', boxShadow: '0 0 0 0 rgba(255,255,255,0)' }],
        { duration: 700, easing: 'cubic-bezier(.3,1.2,.5,1)' });
      if (col) col.querySelectorAll('.ol-ti').forEach((n, j) => n.animate([{ opacity: 1 }, { opacity: 0.55 }, { opacity: 1 }], { duration: 700, delay: j * 30 }));
      life.timers.push(setTimeout(step, 900));
    };
    life.timers.push(setTimeout(step, 540 + ks.length * 90 + 500));
  };

  /* ── Tools: the spotlight cycles (3 Dec 2026, his "should we cycle through these? ... every screen has the
     opportunity to tell a story with more ... motion to ... actually expand and say more in the same space"): the
     ticker, the name and its line move on to another tool every few seconds, each with its own line from the site
     (density/entry-lines.js), so the card tells several stories in the same space. Hover follows the tool shown. */
  // the newer tools and models, across building, thinking and the models themselves (3 Dec 2026, his "maybe we focus on the new tools/models? figma and photoshop, autocad capture one are all kinda old")
  const SPOT = ['tool/claude-code', 'tool/claude', 'tool/perceptron-mk1', 'tool/model-context-protocol', 'tool/openai', 'tool/perplexity', 'tool/supabase-pgvector', 'tool/claude-chatgpt', 'tool/next-js', 'tool/vercel'];
  const spotlight = (t, life) => {
    const tk = t.querySelector('.body .td-tk'), cv = t.querySelector('.body .td-tc'), name = t.querySelector('.body .td-tt .w'), sen = t.querySelector('.body .td-tt .sen');
    const X = window.XREF, L = window.ENTRY_LINES || {}, kit = window.LOOKS && LOOKS.dotkit;
    if (!tk || !cv || !name || !sen || !X || !kit) return;
    const node = [...name.childNodes].find((n) => n.nodeType === 3);
    const first = { key: name.dataset.key, i: name.dataset.i, label: node ? node.textContent : '', text: sen.textContent };
    const items = SPOT.map((k) => { const e = X.ENTRIES.find((o) => o.key === k); const line = k === first.key ? first.text : (typeof L[k] === 'string' ? L[k] : L[k] && (L[k].text || L[k].line)); return e && line ? { key: k, i: X.ENTRIES.indexOf(e), label: e.v || e.label, text: line } : null; }).filter(Boolean);
    if (items.length < 2) return;
    const show = (it) => {
      if (node) node.textContent = it.label; name.dataset.key = it.key; name.dataset.i = it.i; sen.textContent = it.text;
      kit.ticker(t, tk, cv, it.label, 3);
    };
    life.undo.push(() => { if (node) node.textContent = first.label; name.dataset.key = first.key; name.dataset.i = first.i; sen.textContent = first.text; kit.ticker(t, tk, cv, first.label, 3); });
    let n = 0;
    const next = () => {
      if (!life.on) return;
      if (t.matches(':hover') && t.querySelector('.td-tl:hover')) { life.timers.push(setTimeout(next, 1500)); return; } // hold while you're reading it
      n = (n + 1) % items.length; const it = items[n];
      const out = [name, sen].map((el) => el.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(-8px)' }], { duration: 260, easing: 'ease-in', fill: 'forwards' }));
      tk.animate([{ opacity: 1 }, { opacity: 0.2 }], { duration: 260, fill: 'forwards' });
      setTimeout(() => {
        if (!life.on) return; show(it);
        out.forEach((a) => a.cancel());
        [name, sen].forEach((el, j) => el.animate([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], { duration: 420, delay: j * 80, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' }));
        tk.getAnimations().forEach((a) => a.cancel()); tk.animate([{ opacity: 0.2 }, { opacity: 1 }], { duration: 400 });
      }, 280);
      life.timers.push(setTimeout(next, 6000));
    };
    life.timers.push(setTimeout(next, 6000));
  };

  /* ── Range: each featured capability shows a different project every few seconds (his "let's try another section or
     two you suggested"): the picture and the project's name under it move on through the projects that capability
     runs through, one tile at a time, so the eight tell many more stories in the same space ── */
  const rotate = (t, life) => {
    const T = window.TOC; if (!T) return;
    const tiles = [...t.querySelectorAll('.body .oc-t')].map((el) => {
      const cap = T.capabilities.find((c) => c.key === el.dataset.key), img = el.querySelector('.oc-im'), em = el.querySelector('.oc-l em');
      if (!cap || !img || !em) return null;
      const ks = cap.studies.filter((k) => T.studies[k] && (T.studies[k].pic2 || T.studies[k].pic));
      return ks.length > 1 ? { el, img, em, ks, i: Math.max(0, ks.findIndex((k) => { const s = T.studies[k]; return [s.pic, s.pic2].some((u) => u && img.getAttribute('src').includes(u.split('@')[0])); })), src0: img.getAttribute('src'), em0: em.textContent } : null;
    }).filter(Boolean);
    if (!tiles.length) return;
    life.undo.push(() => tiles.forEach((x) => { x.img.setAttribute('src', x.src0); x.em.textContent = x.em0; }));
    let n = 0;
    const step = () => {
      if (!life.on) return;
      const x = tiles[n++ % tiles.length];
      if (!x.el.matches(':hover') && !x.el.querySelector('sizzle-reel')) {
        x.i = (x.i + 1) % x.ks.length; const s = T.studies[x.ks[x.i]], src = s.pic2 || s.pic;
        const pre = new Image(); pre.src = src;
        pre.onload = () => {
          if (!life.on) return;
          x.img.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 220, fill: 'forwards' }).finished.then(() => {
            if (!life.on) return; x.img.setAttribute('src', src); x.em.textContent = s.title;
            x.img.getAnimations().forEach((a) => a.cancel());
            x.img.animate([{ opacity: 0, transform: 'scale(1.04)' }, { opacity: 1, transform: 'none' }], { duration: 520, easing: 'cubic-bezier(.2,.8,.2,1)' });
            x.em.animate([{ opacity: 0, transform: 'translateY(4px)' }, { opacity: 1, transform: 'none' }], { duration: 360 });
          }, () => {});
        };
      }
      life.timers.push(setTimeout(step, 1400));
    };
    life.timers.push(setTimeout(step, 2400));
  };

  /* ── Worked With: the circles flip like coins (3 Dec 2026, his "this is a section we can have some fun with and
     bring to life"): one partner at a time turns over to another picture from the work done with them, and the line
     under it changes to that project, so Nordstrom walks through its five projects and the five brands that share
     the Hill Country kitchen each show their own corner of it. Hover holds a circle still. ── */
  const flips = (t, life) => {
    const T = window.TOC; if (!T) return;
    const items = [...t.querySelectorAll('.body .td-k')].map((el) => {
      const img = el.querySelector('.td-ka'), meta = el.querySelector('.meta'), key = el.querySelector('[data-key]');
      const c = key && T.credits.find((x) => x.key === key.dataset.key);
      if (!img || !meta || !c) return null;
      const seq = [];
      c.studies.forEach((k) => {
        const s = T.studies[k]; if (!s) return; const lab = BX.label(k);
        const own = [s.pic, s.pic2].filter(Boolean);
        const more = framesOf(k).filter((u) => !own.some((o) => o.split('@')[0] === u.split('@')[0])).sort(() => Math.random() - 0.5).slice(0, c.studies.length > 2 ? 1 : 3);
        own.concat(more).forEach((src) => seq.push({ src, lab }));
      });
      const src0 = img.getAttribute('src'), meta0 = meta.textContent;
      const at = Math.max(0, seq.findIndex((x) => src0.includes(x.src.split('@')[0])));
      return seq.length > 1 ? { el, img, meta, seq, i: at, src0, meta0 } : null;
    }).filter(Boolean);
    if (!items.length) return;
    // one project's name under each circle while it flips through them, so no line runs out of room
    items.forEach((x) => { x.meta.textContent = x.seq[x.i].lab; });
    life.undo.push(() => items.forEach((x) => { x.img.setAttribute('src', x.src0); x.meta.textContent = x.meta0; x.img.getAnimations().forEach((a) => a.cancel()); }));
    let last = null;
    const flip = () => {
      if (!life.on) return;
      const free = items.filter((x) => x !== last && !x.el.matches(':hover'));
      const x = free[Math.floor(Math.random() * free.length)];
      if (x) {
        last = x; const n = (x.i + 1) % x.seq.length, nx = x.seq[n];
        const pre = new Image(); pre.src = nx.src;
        const go = () => {
          if (!life.on) return;
          x.img.animate([{ transform: 'perspective(500px) rotateY(0deg)' }, { transform: 'perspective(500px) rotateY(90deg) scale(.94)' }], { duration: 240, easing: 'cubic-bezier(.5,0,.9,.6)', fill: 'forwards' }).finished.then(() => {
            if (!life.on) return;
            x.i = n; x.img.setAttribute('src', nx.src); x.img.getAnimations().forEach((a) => a.cancel());
            x.img.animate([{ transform: 'perspective(500px) rotateY(-90deg) scale(.94)' }, { transform: 'perspective(500px) rotateY(8deg)', offset: 0.75 }, { transform: 'perspective(500px) rotateY(0deg)' }], { duration: 460, easing: 'cubic-bezier(.2,.8,.3,1)' });
            if (x.meta.textContent !== nx.lab) {
              x.meta.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(-5px)' }], { duration: 160, fill: 'forwards' }).finished.then(() => {
                if (!life.on) return; x.meta.textContent = nx.lab; x.meta.getAnimations().forEach((a) => a.cancel());
                x.meta.animate([{ opacity: 0, transform: 'translateY(6px)' }, { opacity: 1, transform: 'none' }], { duration: 320, easing: 'cubic-bezier(.2,.8,.2,1)' });
              }, () => {});
            }
          }, () => {});
        };
        if (pre.complete) go(); else { pre.onload = go; pre.onerror = () => {}; }
      }
      life.timers.push(setTimeout(flip, 900));
    };
    life.timers.push(setTimeout(flip, 600 + items.length * 45 + 700));
  };

  /* ── What I Make: the thumbnails pop in card by card, then a wave runs through one card's thumbnails at a time, as
     if each line were taking a breath ── */
  const lines = (t, life) => {
    const cards = [...t.querySelectorAll('.body .td-l')]; if (!cards.length) return;
    cards.forEach((c, ci) => {
      c.animate([{ opacity: 0, transform: 'translateY(14px)' }, { opacity: 1, transform: 'none' }], { duration: 520, delay: 420 + ci * 90, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' });
      c.querySelectorAll('.td-th img').forEach((im, i) => im.animate([{ opacity: 0, transform: 'scale(.4)' }, { opacity: 1, transform: 'scale(1)' }],
        { duration: 460, delay: 620 + ci * 90 + i * 35, easing: 'cubic-bezier(.3,1.5,.5,1)', fill: 'backwards' }));
    });
    let n = 0;
    const wave = () => {
      if (!life.on) return;
      const c = cards[n++ % cards.length];
      c.querySelectorAll('.td-th img').forEach((im, i) => im.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.14) translateY(-3px)' }, { transform: 'scale(1)' }],
        { duration: 520, delay: i * 55, easing: 'ease-in-out' }));
      const b = c.querySelector('.td-lh .bu'); if (b) b.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.2)' }, { transform: 'scale(1)' }], { duration: 520, easing: 'cubic-bezier(.3,1.4,.5,1)' });
      life.timers.push(setTimeout(wave, 2200));
    };
    life.timers.push(setTimeout(wave, 2000));
  };

  /* ── run each card's life while it is open ─────────────── */
  const lives = new Map();
  const start = (t) => {
    if (lives.has(t) || calm()) return;
    const life = { on: true, timers: [], undo: [] }; lives.set(t, life);
    const g = t.dataset.g;
    if (g === 'about') aboutPrep(t, life);
    // everything starts the moment the card opens, each holding its first frame (the delays live inside), so
    // nothing shows and then vanishes (3 Dec 2026, his "they all load, blink away then do the animation")
    (() => {
      if (!life.on) return;
      if (g === 'figures') countUp(t, life);
      if (g === 'work' || g === 'capabilities') reels(t, life);
      if (g === 'about') about(t, life);
      if (g === 'tools') { knobs(t, life); spotlight(t, life); } // the knobs, not the names (3 Dec 2026, his "this one felt like maybe too much! ... we do something with the circles instead?")
      if (g === 'capabilities' || g === 'lines') fill(t);
      if (g === 'capabilities') rotate(t, life);
      if (g === 'lines') lines(t, life);
      if (g === 'credits') { pop(t); flips(t, life); }
    })();
  };
  const stop = (t) => { const life = lives.get(t); if (!life) return; life.on = false; life.timers.forEach(clearTimeout); life.undo.forEach((f) => f()); lives.delete(t); };
  const sync = () => BX.tiles.forEach((t) => (BX.isOpen(t) && !t.classList.contains('ghost') ? start(t) : stop(t)));
  BX.tiles.forEach((t) => new MutationObserver(sync).observe(t, { attributes: true, attributeFilter: ['class'] }));
  sync();
})();
