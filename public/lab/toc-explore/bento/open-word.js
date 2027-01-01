/* One giant word on each opened card in place of its lead-in sentence (17 Dec 2026, his "where these blocks of copy
   are i want to try something different - let's try one really large word that crops off the card some - kinda how we
   treat headlines in other spots"). The word is set like the resting cards' giant "Work" and "Design" (.dt-huge):
   heavy, tight, sized off the card's width so it runs past both side edges and the card crops it (his "cropped off
   the left edge too"), with one short sentence under it for context. Live on the homepage (desks) since 17 Dec 2026 in
   UNDER mode below; also on /lab/density/crossref2-word.html. After open-lists.js, before bento.js; ?word=0 turns it off.

   No jump on landing: the word's width (--em) is measured off-screen as soon as the fonts are in, so its size is
   right before the card opens, and the css places it with top/left, not translate (the Works open animates each
   row's translate, which used to hold the word 60px low until it snapped up). */
(function () {
  if (!window.LOOKS || !LOOKS.defs.td || !LOOKS.defs.td.bodies) return;
  const QW = new URLSearchParams(location.search).get('word');
  if (QW === '0') return;
  if (window.BENTO_M && QW == null) return; // desks only: the phone bento was never looked at with it (?word=1 forces it)
  /* UNDER (default since 17 Dec 2026, 11:14 PM, his "go back to the copy blocks we had but leave the large headlines
     just fade them back ... in a faint grey ... so they're under the block of text"): the lead-in sentences are back
     as they were and the giant word sits behind them, faint. ?word=line is the earlier take: the word in colour with
     one short line under it in place of the sentence */
  const UNDER = QW !== 'line';
  document.documentElement.classList.add('ow-on');
  if (UNDER) document.documentElement.classList.add('ow-under');
  const B = LOOKS.defs.td.bodies;
  const WORDS = {
    figures: ['Results', 'Every number here comes from shipped work, with the project behind each one.'],
    lines: ['Make', 'Websites, apps, campaigns, brands and a kitchen or two.'],
    work: ['Work', 'My design work runs from strategic thinking and AI development to interiors and art.'],
    capabilities: ['Range', 'Strategy, design and code stay in the same hands the whole way through.'],
    tools: ['Build', 'Most of my building happens with AI now, with the decisions still made by hand.'],
    credits: ['Credits', 'The retailers I’ve worked with, and the people who kindly shared the homes I’ve designed.'],
    about: ['Jeremy', 'I started out writing code, spent twenty years in design, and now do both.'],
  };

  // each word's width in ems in the cards' own face at the giant weight
  const EM = {};
  const measure = () => {
    const t = document.querySelector('#bx .tile'), s = document.createElement('span');
    s.style.cssText = `position:absolute;left:-9999px;top:0;visibility:hidden;white-space:nowrap;font-size:100px;font-weight:800;letter-spacing:-0.075em;font-family:${t ? getComputedStyle(t).fontFamily : 'inherit'}`;
    document.body.appendChild(s);
    Object.values(WORDS).forEach(([w]) => { s.textContent = w; EM[w] = (s.getBoundingClientRect().width / 100).toFixed(3); });
    s.remove();
  };
  const lum = (c) => { const m = /rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)(?:,\s*([\d.]+))?/.exec(c); if (!m || m[4] === '0') return null;
    return (0.2126 * m[1] + 0.7152 * m[2] + 0.0722 * m[3]) / 255; };
  // set the size and, on a dark card, the ink colour (.ow-dk) on every word in the page, open or not
  const dress = (root) => root.querySelectorAll && root.querySelectorAll('.ow:not([data-m])').forEach((el) => {
    const w = el.textContent; if (!EM[w]) return;
    el.style.setProperty('--em', EM[w]); el.dataset.m = 1;
    const t = el.closest('.tile'), L = t && lum(getComputedStyle(t).backgroundColor);
    el.classList.toggle('ow-dk', L != null && L < 0.35);
    // where the body is a grid (What I Make), its row gap would push the sentence further from the word than on the
    // other cards; take it back so the sentence sits the same distance under the baseline everywhere
    const sub = el.nextElementSibling, gap = el.parentElement && parseFloat(getComputedStyle(el.parentElement).rowGap);
    if (sub && sub.classList.contains('ow-sub') && gap > 0) sub.style.marginTop = `${6 - gap}px`;
  });
  const go = () => {
    measure(); const bx = document.getElementById('bx') || document.body; dress(bx);
    new MutationObserver((ms) => { if (ms.some((m) => m.addedNodes.length)) dress(bx); }).observe(bx, { childList: true, subtree: true });
  };
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => (document.getElementById('bx') ? go() : addEventListener('DOMContentLoaded', go)));

  Object.entries(WORDS).forEach(([g, [word, line]]) => {
    const f = B[g]; if (!f) return;
    B[g] = (H) => {
      const html = f(H);
      if (html.includes('class="ow ')) return html;
      const m = /<p class="ol-lead( [^"]*)?">[\s\S]*?<\/p>/.exec(html);
      if (!m) return html;
      const em = EM[word] ? ` style="--em:${EM[word]}"` : '';
      if (UNDER) return html.slice(0, m.index) + `<div class="ow" aria-hidden="true"${em}><span>${H.esc(word)}</span></div>` + html.slice(m.index);
      const big = `<h3 class="ow rw"${em}><span>${H.esc(word)}</span></h3><p class="ow-sub rw">${H.esc(line)}</p>`;
      return html.slice(0, m.index) + big + html.slice(m.index + m[0].length);
    };
  });
})();
