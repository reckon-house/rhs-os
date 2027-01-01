/* Accents that follow the current picture (25 Dec 2026, his "change all the accent colors to blend with whatever image is
   current", then "a palette of coordinating colors with maybe one accent so it doesnt feel too one-note").
   Live on his "i love this so much!" (25 Dec 2026). ?accent=0 turns it off.

   Every colour was picked ahead of time from the picture itself, so nothing is measured in the browser: the page looks up
   the picture nearest the middle of the glass and writes its palette on the index. The words, the greys, the paper and the
   black cards never change.

   The palette is written on #idx, not on the page, and each part fades with its own colour transition, so a change costs
   one style pass over the left side and then only paint. Desks only: on a phone the index and the pictures are never on
   the glass together. */
(() => {
  const H = document.documentElement, IDX = document.getElementById('idx'), X = window.XREF;
  if (!IDX || !X || window.BENTO_M_V1 || !window.BENTO_HOME || new URLSearchParams(location.search).get('accent') === '0') return;
  const CREAM = '#F3EDE4', INK = '#0A0A0A', FADE = 1100, REST = 160, HOLD = 1000, HOVER = 900;

  /* a study: [the Say hi card, the words on it, the giant word, the six dots (Digital, Apps, Systems, Campaigns, Branding,
     Interiors; the third is the one accent that stands out), which of them take cream letters, the bulbs, their glow] */
  const P = {
    'amber-shockey-co':          ['#1B4A78', '#F3EDE4', '#7191AB', '#92A6B5 #1B2F45 #2C62A0 #546D81 #7E8E97 #BFC5C2', '011100', '#D9EDFB', '158, 213, 253'],
    'arc':                       ['#595A4C', '#F3EDE4', '#A4805A', '#A39889 #33322A #B0763F #6C706E #6C553C #C1B8AC', '010110', '#F3E8D9', '253, 194, 106'],
    'big-bend':                  ['#525C3E', '#F3EDE4', '#7E9BA1', '#A89672 #3C3D2C #C2853A #766D53 #8FA9AE #C1C3C4', '010100', '#F9E8C5', '244, 199, 103'],
    'black-white-type':          ['#6B5330', '#F3EDE4', '#161615', '#ABABAA #2A2A2B #946F39 #533F25 #6F6F6E #C4C4C2', '010110', '#FFE7BE', '255, 196, 110'],
    'branding-graphics':         ['#B8400B', '#F3EDE4', '#0B1D32', '#C29774 #12263D #D0500F #616263 #866853 #DDBB9F', '010110', '#FEE4D0', '255, 190, 137'],
    'capitan-boot-co':           ['#59573C', '#F3EDE4', '#8A7F62', '#9F947D #333328 #7A929D #5D513A #7D6A48 #CBC3B1', '010110', '#F3E8D2', '243, 199, 103'],
    'chalet':                    ['#6F3B25', '#F3EDE4', '#B5743E', '#C5A789 #4E3A31 #B5743E #6C8985 #834B2C #D6BFAA', '010010', '#FEE5CC', '254, 192, 126'],
    'cosmo-prof':                ['#EBC9D3', '#451722', '#934B57', '#DCA881 #4B474B #934B57 #7B645C #C37D57 #DEC0C2', '011100', '#FEE4D1', '255, 190, 141'],
    'dsc':                       ['#7A4A10', '#F3EDE4', '#1A1814', '#C6A487 #2D2C28 #95600F #64635D #6B4213 #C3C1BC', '011110', '#FFE4CE', '255, 191, 134'],
    'fairview-bedroom':          ['#524E62', '#F3EDE4', '#838C45', '#A5A081 #35323C #9AA244 #5A5948 #7B6A47 #B0BDBC', '010110', '#EFEBCD', '225, 208, 105'],
    'fairview-entry':            ['#50542E', '#F3EDE4', '#B48442', '#BCA87F #373B1D #D0942F #7C7F4B #544935 #B4CBDA', '010010', '#FAE7C1', '243, 199, 103'],
    'fairview-sitting':          ['#80541A', '#F3EDE4', '#40372B', '#B79068 #35322B #A56B1E #7E8076 #584C36 #C4BCA2', '010010', '#FFE4CA', '254, 192, 126'],
    'floor-and-decor':           ['#62432A', '#F3EDE4', '#8D8798', '#B9A28D #24242F #965C40 #867573 #6B4A2A #C3BECA', '011010', '#FBE5D1', '255, 191, 130'],
    'hill-country-bath':         ['#4C565D', '#F3EDE4', '#8D7B5B', '#A29785 #2A2E31 #A17F43 #57482E #7D7A78 #CBC2B5', '010100', '#F3E8D7', '248, 197, 104'],
    'hill-country-kitchen':      ['#49553F', '#F3EDE4', '#B8864A', '#D3A971 #36402F #B9622C #647056 #704D2D #CFC5B5', '010110', '#FFE5C5', '255, 193, 107'],
    'hill-country-living':       ['#8A5428', '#F3EDE4', '#6A6445', '#CBA86E #3D2C1D #AE682F #5A5639 #8F7247 #D1C2A5', '010100', '#FEE6BF', '249, 196, 104'],
    'hill-country-oak':          ['#DF8743', '#26130A', '#2F8C8E', '#E8AD56 #34442A #1A9DBC #6A7131 #DF8743 #D3C193', '010100', '#FEE5C5', '254, 193, 107'],
    'ivy-park':                  ['#6E4D3E', '#F3EDE4', '#30261F', '#999693 #2B2827 #83543F #5C5854 #503D33 #C1BFBD', '011110', '#FFE7BE', '255, 196, 110'],
    'j-christianson':            ['#465A5D', '#F3EDE4', '#D37A3A', '#DCB343 #2A3636 #D8752F #6D6D27 #7A4C23 #D0C294', '010110', '#FAE8BC', '239, 201, 103'],
    'jeffrey-ecommerce':         ['#446070', '#F3EDE4', '#1A1A18', '#9EA7AE #283D3D #BB8D80 #878683 #4A6670 #C2C3C5', '010010', '#FFE7BE', '255, 196, 110'],
    'jeffrey-spring':            ['#4B543B', '#F3EDE4', '#916C74', '#B7A0A5 #2F2428 #B27A89 #4F5A3D #7C8770 #CBC1C0', '010100', '#F9E3E8', '255, 183, 200'],
    'loved-by-nordstrom':        ['#693E2F', '#F3EDE4', '#AD8A62', '#CBAE82 #332D4D #9C4A1B #7D746B #BE885F #C8C2BC', '011000', '#FEE6C2', '251, 195, 105'],
    'neiman-marcus':             ['#7F5C41', '#F3EDE4', '#3B342E', '#B0A59C #2E2C2A #A26F48 #746A3F #57514C #C5C1BB', '010110', '#FFE7BE', '255, 196, 110'],
    'nordstrom-beauty':          ['#833033', '#F3EDE4', '#8A796A', '#A29E9A #373532 #8E3435 #5E5144 #A07577 #C2C7CC', '011100', '#FFE7BE', '255, 196, 110'],
    'nordstrom-framework':       ['#5B6680', '#F3EDE4', '#825359', '#A48D71 #2A2B31 #8A555C #5E6470 #8590A9 #BAC1D4', '011100', '#FCE6CA', '255, 193, 111'],
    'nordstrom-personalization': ['#5E4552', '#F3EDE4', '#C05B5F', '#B08C6E #2A3141 #C05B5F #7F7F70 #B0787A #CBB9AF', '010000', '#FEE4CF', '254, 191, 137'],
    'robert-rodriguez':          ['#BA4505', '#F3EDE4', '#E07F9B', '#E7B058 #384048 #D9250B #866A44 #E68124 #D9BDA6', '011100', '#FEE6C2', '252, 195, 105'],
    'sally-design-system':       ['#6A3D1F', '#F3EDE4', '#B77652', '#CFA788 #3C1E10 #9A3438 #855934 #B77652 #D5C5BD', '011100', '#FEE4D0', '254, 191, 140'],
    'sally-os':                  ['#D01B33', '#F3EDE4', '#6E020F', '#B48459 #5E0511 #D01B33 #8F8478 #E0787E #E2BC92', '011000', '#FFE4CE', '255, 191, 134'],
    'sizzle':                    ['#D5C368', '#1D1B2B', '#454965', '#C2AB52 #2A2C44 #545A8C #766448 #B29886 #D6BDAA', '011100', '#F6EABD', '231, 205, 103'],
    'you-by-sally':              ['#B5354A', '#F3EDE4', '#CE7596', '#C6A279 #403B2F #C03C43 #6B859F #CE7596 #D9B994', '011000', '#FFE5C8', '254, 192, 118'] };
  /* today's colours, as td.css has them */
  const TODAY = ['#AF2E1B', CREAM, '#AF2E1B', '#BFA07A #3B4B59 #AF2E1B #736B1E #CC6324 #D9C3B0', '011100', '#FFE7BE', '255, 196, 110'], T0 = [INK, '#EFE9DF', CREAM, '#F1ECDF', INK, INK];
  /* Ivy Park's opening board is blue where its shelf picture is brown */
  const ROOM = { 'ivy-park': ['#157CA3', CREAM, '#30261F', '#999693 #2B2827 #157CA3 #5C5854 #83543F #C1BFBD', '011110', '#FFE7BE', '255, 196, 110'] };
  /* What I Make's order in the Dots look (--d) is Digital, Campaigns, Branding, Apps, Systems, Interiors */
  const D = [0, 3, 4, 1, 2, 5];

  let now = null, raf = 0, lamp = null, off = 0;

  const num = (h) => [1, 3, 5].map((i) => parseInt(h.substr(i, 2), 16));
  /* the dot boards draw themselves on canvas about 30 times a second already; they only read a new colour */
  const bulbs = (p, quick) => {
    const L = window.ACC_LAMP; if (!L) return;
    const to = [...num(p[5]), ...p[6].split(',').map(Number)], from = lamp || [...num(L.c), ...L.g.split(',').map(Number)], t0 = performance.now();
    cancelAnimationFrame(raf);
    const step = (t) => {
      const f = quick ? 1 : Math.min(1, Math.max(0, (t - t0) / FADE)), e = f * f * (3 - 2 * f);
      lamp = from.map((v, i) => Math.round(v + (to[i] - v) * e));
      L.c = 'rgb(' + lamp.slice(0, 3).join(', ') + ')'; L.g = lamp.slice(3).join(', ');
      if (f < 1) raf = requestAnimationFrame(step);
    };
    step(t0);
  };
  const wear = (p, id, quick) => {
    if (now === id) return; now = id;
    const s = IDX.style, set = (n, v) => s.setProperty(n, v);
    clearTimeout(off);
    if (!quick) { IDX.classList.add('acc-go'); off = setTimeout(() => IDX.classList.remove('acc-go'), FADE + 80); }
    set('--say', p[0]); set('--say-fg', p[1]); set('--brick', p[2]); set('--burnt', p[3].split(' ')[4]);
    p[3].split(' ').forEach((c, i) => {
      const t = p === TODAY ? T0[i] : p[4][i] === '1' ? CREAM : INK, j = D.indexOf(i) + 1;
      set('--b' + (i + 1), c); set('--t' + (i + 1), t); set('--d' + j, c); set('--e' + j, t);
    });
    bulbs(p, quick);
  };

  /* the picture nearest the middle of a shelf's glass */
  const middle = (box) => {
    const r = box.getBoundingClientRect(), y = (r.top + r.bottom) / 2; let best = null, d = Infinity;
    box.querySelectorAll('.xk-it[data-k] .xk-pic').forEach((n) => {
      const b = n.getBoundingClientRect(); if (b.bottom < r.top || b.top > r.bottom || !b.height) return;
      const e = y < b.top ? b.top - y : y > b.bottom ? y - b.bottom : 0;
      if (e < d) { d = e; best = n.closest('.xk-it').dataset.k; }
    });
    return best;
  };
  const read = () => {
    const v = X.view || {};
    if (v.v === 'study' && P[v.k]) {
      /* inside a study, a page that brings its own colours (study-bento/sb.js, HUES) keeps them on the card and the giant word */
      const S = window.SB, on = S && H.classList.contains('sb-acc'), say = H.style.getPropertyValue('--say').trim(), a = on && S.ACCENT[v.k], p = (on && ROOM[v.k]) || P[v.k];
      if (a && say && (say !== a || H.style.getPropertyValue('--acc').trim() !== a)) {
        const fg = H.style.getPropertyValue('--say-fg').trim() || CREAM, big = H.style.getPropertyValue('--acc').trim() || say;
        return [[say, fg, big === say ? p[2] : big, ...p.slice(3)], v.k + '/' + say + big];
      }
      return [p, v.k + (on ? '/room' : '')];
    }
    const box = v.v === 'shelf' ? X.shelf && X.shelf.layer : document.querySelector('#focus .shelf.pv');
    const k = box && middle(box);
    return k && P[k] ? [P[k], k] : v.v === 'shelf' ? null : [TODAY, 'today'];
  };

  /* a change waits until the picture has settled: a beat after the scroll stops, or, in a long slow scroll, once the same
     picture has held the middle for HOLD. A hover on the index waits longer, so a sweep across the cards changes nothing */
  let tm = 0, tick = 0, cand = null, since = 0;
  const settle = () => { clearTimeout(tm); tm = 0; cand = null; const r = read(); if (r) wear(r[0], r[1]); };
  const soon = (ms) => { clearTimeout(tm); tm = setTimeout(settle, ms); };
  document.addEventListener('scroll', (ev) => {
    if (!ev.target.classList || !ev.target.classList.contains('shelf')) return;
    soon(REST);
    const t = performance.now(); if (t - tick < 120) return; tick = t;
    const r = read(); if (!r) return;
    if (r[1] !== cand) { cand = r[1]; since = t; } else if (t - since > HOLD && r[1] !== now) wear(r[0], r[1]);
  }, { capture: true, passive: true });
  const stage = document.getElementById('stage');
  if (stage) new MutationObserver(() => soon(260)).observe(stage, { childList: true });
  new MutationObserver(() => { if ((X.view || {}).v === 'study') soon(60); }).observe(H, { attributes: true, attributeFilter: ['style'] });
  ['pointerover', 'pointerleave'].forEach((n) => IDX.addEventListener(n, () => { const v = (X.view || {}).v; if (v !== 'shelf' && v !== 'study') soon(HOVER); }, { passive: true }));
  addEventListener('popstate', () => soon(260));

  H.classList.add('acc-on');
  const r0 = read(); wear(...(r0 || [TODAY, 'today']), true);
  window.ACC = { P, read, get now() { return now; } };
})();
