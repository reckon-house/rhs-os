/* ?dbg=work (28 Nov 2026), his "for some reason this section goes blank from time to time - i cant tell what triggers
   it": a small readout of the Work picture's state in the corner, so a screenshot taken while it is blank says why.
   Nothing happens without the flag. */
(function () {
  if (!/[?&]dbg=work\b/.test(location.search)) return;
  const box = document.createElement('pre');
  Object.assign(box.style, { position: 'fixed', left: '8px', bottom: '8px', zIndex: 99999, margin: 0, padding: '8px 10px', maxWidth: '560px',
    background: 'rgba(0,0,0,.82)', color: '#9f9', font: '10.5px/1.35 ui-monospace, Menlo, monospace', borderRadius: '6px', pointerEvents: 'none', whiteSpace: 'pre-wrap' });
  document.addEventListener('DOMContentLoaded', () => document.body.appendChild(box));
  const log = [];
  const note = (s) => { log.push(new Date().toLocaleTimeString() + ' ' + s); if (log.length > 5) log.shift(); };
  document.addEventListener('visibilitychange', () => note('tab ' + (document.hidden ? 'hidden' : 'shown')));
  const tick = () => {
    const ps = [...document.querySelectorAll('#bx .td-wpp .pic')], H = document.documentElement;
    const rows = ps.map((x, i) => {
      const cs = getComputedStyle(x), im = x.querySelector('img');
      if (cs.display === 'none') return null;
      return `#${i} ${x.classList.contains('on') ? 'on' : ''}${x.classList.contains('was') ? 'was' : ''} op ${(+cs.opacity).toFixed(2)} screen ${(+getComputedStyle(x, '::after').opacity).toFixed(2)} clip ${cs.clipPath}`
        + ` img ${im ? (im.complete ? 'loaded' : 'loading') + ' ' + im.naturalWidth + 'w op ' + (+getComputedStyle(im).opacity).toFixed(2) + ' ' + getComputedStyle(im).filter.slice(0, 24) : 'none'}`
        + ` anims ${x.getAnimations({ subtree: true }).map((a) => a.playState + '@' + Math.round(a.currentTime || 0)).join(',') || '-'}`;
    }).filter(Boolean);
    const w = document.querySelector('#bx .td-wpp'), r = w && w.getBoundingClientRect();
    box.textContent = `Work picture  ${new Date().toLocaleTimeString()}\n` + (rows.join('\n') || 'no picture showing')
      + `\nbox ${r ? Math.round(r.width) + 'x' + Math.round(r.height) : '-'} translate ${w ? getComputedStyle(w).translate : '-'}`
      + `\nhtml: ${[...H.classList].join(' ')}  depth ${H.dataset.depth || '-'}  xr ${document.getElementById('toc') && document.getElementById('toc').classList.contains('xr')}`
      + (log.length ? '\n' + log.join('\n') : '');
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
})();
