/* Looks (14 Nov 2026, round fifteen): the Grid with every card in its own
   design, alive at rest.

   His note on round fourteen: "can we do some more explorations of the
   design within the bento cards themselves? ... it's a mix of some images,
   text, design elements, etc ... i love how some of cards have some
   animation even when resting. it would be interesting if they all felt
   alive in a sense - their own little worlds. layout wise i think i am
   liking the 'grid' so we can focus on variations of that."

   A look is a set of faces, one per section, each with its own markup
   (html) and its own life at rest (live). Load this file before bento.js,
   then each look's file; bento.js asks LOOKS.of(look, section) for a face
   and calls LOOKS.start once the tiles exist. Each look's css is scoped by
   .tile[data-lk="<look>"], so a card keeps its design wherever it is drawn
   (Mix borrows cards from the other looks; ghosts carry the attribute).

   The life at rest has two kinds: decoration that loops in css (reels,
   grilles, rulers), which never moves an entry, and changes of what a
   card shows (the next figure, the next study), which wait while your
   hand is on the index, while a card is open or moving, and while the
   motion deck scrubs. Entries never move while they can be wired. Still
   on the deck (or H) stops all of it; so does reduced motion. */
(function () {
  const Q = new URLSearchParams(location.search);
  const L = (window.LOOKS = { defs: {}, order: [] });
  L.add = (id, def) => { L.defs[id] = Object.assign({ id }, def); if (!def.hidden) L.order.push(id); };
  // which look draws a section's card: a look's own, or the one Mix borrows
  L.of = (look, g) => {
    const d = L.defs[look]; if (!d) return null;
    const id = (d.mix && d.mix[g]) || look, f = L.defs[id] && L.defs[id].faces && L.defs[id].faces[g];
    return f ? { id, f } : null;
  };

  // the opened card a look draws for a section, if it draws its own
  L.body = (look, g) => { const d = L.defs[look]; return (d && d.bodies && d.bodies[g]) || null; };

  L.start = (BX, look, H) => {
    const html = document.documentElement, toc = BX.toc;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || Q.get('still') === '1') html.classList.add('still');
    const quiet = (t) => html.classList.contains('still') || document.hidden || MO.scrub || MO.busy() ||
      toc.classList.contains('xr') || (t && (BX.isOpen(t) || t.matches(':hover') || t.classList.contains('m-off'))); // m-off: a phone's card off screen (m/m.js)
    // what each card's life is given
    const kit = (t) => ({
      H, t,
      q: (s) => t.querySelector('.face ' + s),
      qa: (s) => [...t.querySelectorAll('.face ' + s)],
      quiet: () => quiet(t),
      // run fn every ms while the card may change; returns a stop
      every(ms, fn, o = {}) { let n = 0; const id = setInterval(() => { if (!o.always && quiet(t)) return; fn(++n); }, ms); return () => clearInterval(id); },
      // show item i of a stack (only the shown one is on the page, so only it
      // is a hover target and a wire end); the one before fades under it
      step(list, i, o = {}) {
        const cur = list.findIndex((x) => x.classList.contains('on')), next = list[i];
        if (!next || cur === i) return;
        const was = list[cur];
        if (was) { was.classList.remove('on'); was.classList.add('was'); }
        next.classList.add('on');
        const e = Object.assign({ duration: 620, easing: 'cubic-bezier(.16,1,.3,1)' }, o.opt || {});
        const a = next.animate(o.kf || { opacity: [0, 1], transform: ['translateY(30%)', 'none'] }, e);
        if (was) {
          // the old one holds its last frame until the new one has arrived, then leaves the page
          const out = o.out ? was.animate(o.out, Object.assign({}, e, { fill: 'forwards' })) : null;
          const done = () => { was.classList.remove('was'); if (out) out.cancel(); };
          a.finished.then(done, done);
        }
        return a;
      },
    });
    BX.tiles.forEach((t) => { const o = L.of(look, t.dataset.g); if (o && o.f.live) { try { o.f.live(kit(t)); } catch (e) { console.error(e); } } });
    // a look's own start, once the cards exist (its deck buttons, what its opened cards draw)
    if (L.defs[look].boot) { try { L.defs[look].boot(BX, H, kit); } catch (e) { console.error(e); } }

    // Still, on the deck, beside the palette (H); the deck is built when the page has loaded
    let b = null;
    const sync = () => b && b.classList.toggle('on', html.classList.contains('still'));
    /* H is the lab's key: on the live homepage only with ?lab or ?deck, or on his Mac (24 Dec 2026, see motion.js) */
    const KEYS = !window.BENTO_HOME || /[?&](lab|deck)\b/.test(location.search) || /^(localhost|127\.|\[::1\])/.test(location.hostname);
    if (KEYS) addEventListener('keydown', (e) => { if (!e.metaKey && !e.ctrlKey && !e.altKey && e.key.toLowerCase() === 'h' && !/input|textarea/i.test(e.target.tagName)) { html.classList.toggle('still'); sync(); } });
    const add = () => {
      const deck = document.querySelector('.mo .mo-row'), pal = deck && deck.querySelector('[data-a=pal]');
      if (!pal || b) return;
      b = document.createElement('button'); b.textContent = 'Still'; b.title = 'Stop the cards at rest (H)';
      b.addEventListener('click', () => { html.classList.toggle('still'); sync(); });
      deck.insertBefore(b, pal); deck.insertBefore(Object.assign(document.createElement('i'), { className: 'sep' }), pal);
      sync();
    };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => setTimeout(add)); else add();
  };
})();
