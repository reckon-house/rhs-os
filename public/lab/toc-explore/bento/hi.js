/* Say hi, in the Years card's place (28 Nov 2026), his "i've always wondered if years matters? i dont think anyone cares
   about the specific year and it makes me, and some of the projects, seem old" and then, of the options, "i like say
   hi!". The card is the way to reach him: the email (the site's own, front-desk.js) and LinkedIn (the site footer's).
   No line about availability until he writes one.

   ?yrs=hi (the default)  the Years card becomes Say hi; a click anywhere on it writes an email
   ?yrs=none              no card there; Work takes the whole row
   ?yrs=years             the Years card as it was
   The deck's button steps through them (it reloads, since the card is drawn once). */
(function () {
  if (!window.LOOKS || !LOOKS.defs.td) return;
  const MODES = [['hi', 'Say hi'], ['none', 'None'], ['years', 'Years']];
  const q = new URLSearchParams(location.search).get('yrs'), MODE = MODES.some(([m]) => m === q) ? q : 'hi';
  const EMAIL = 'hello@reckon.house', LI = 'https://www.linkedin.com/in/jeremy-prasatik';
  document.documentElement.dataset.yrs = MODE;
  const ARR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 18L18 6M8.5 6H18v9.5" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="square"/></svg>';

  if (MODE === 'hi') {
    const f = LOOKS.defs.td.faces.years;
    LOOKS.defs.td.faces.years = Object.assign({}, f, {
      html: () => `<div class="hi-face">
        <a class="hi-mail hi-a" href="mailto:${EMAIL}"><span class="hi-u">hello@</span><span class="hi-d">reckon.house</span><i class="hi-caret" aria-hidden="true"></i></a>
        <p class="hi-say">I like problems that take both design and AI to solve.</p>
        <div class="hi-foot"><a class="hi-knob hi-a" href="mailto:${EMAIL}" aria-label="Write an email">${ARR}</a>
        <a class="hi-li hi-a" href="${LI}" target="_blank" rel="noopener">LinkedIn</a></div></div>`,
      live() {},
    });
  }

  const boot = () => {
    const BX = window.BX, t = document.querySelector('#bx .tile[data-g="years"]');
    if (!BX || !t) return false;
    if (MODE === 'hi') {
      // the head names the card; no count and no +, since there is nothing to open
      const pill = t.querySelector('.hd .pill'); if (pill) pill.textContent = 'Say hi';
      t.classList.add('hi-tile'); t.setAttribute('aria-label', 'Say hi: ' + EMAIL);
      const tog = BX.toggle; BX.toggle = (x, how) => (x === t ? undefined : tog(x, how));
      // the bento takes a card's click for itself, so the links go on the pointer's release; the rest of the card writes an email
      const go = (a) => { if (a && a.target === '_blank') open(a.href, '_blank', 'noopener'); else location.href = 'mailto:' + EMAIL; };
      t.addEventListener('pointerup', (e) => { if (e.button !== 0) return; go(e.target.closest('.hi-a[target]')); });
      t.addEventListener('keydown', (e) => { if (e.key === 'Enter') go(e.target.closest('.hi-a[target]')); });
    }
    return true;
  };
  const add = () => {
    const row = document.querySelector('.mo .mo-row'), pal = row && row.querySelector('[data-a=pal]');
    if (!pal) return false; if (row.querySelector('.yr-b')) return true;
    const i = MODES.findIndex(([m]) => m === MODE), b = document.createElement('button');
    b.className = 'td-tone yr-b' + (MODE !== 'years' ? ' on' : ''); b.textContent = 'Years → ' + MODES[i][1];
    b.title = 'The Years card: Say hi in its place, no card (Work takes the row), or Years as it was';
    b.addEventListener('click', () => { const u = new URL(location.href), nx = MODES[(i + 1) % MODES.length][0]; if (nx === 'hi') u.searchParams.delete('yrs'); else u.searchParams.set('yrs', nx); location.href = u.toString(); });
    row.insertBefore(b, pal); row.insertBefore(Object.assign(document.createElement('i'), { className: 'sep' }), pal);
    return true;
  };
  const go = () => { let n = 0, m = 0; const a = setInterval(() => { if (boot() || ++n > 100) clearInterval(a); }, 100); const d = setInterval(() => { if (add() || ++m > 60) clearInterval(d); }, 100); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();
