/* dark.js: the night trial's two jobs (31 Dec 2026; see dark.css). Loaded only with ?dark in the address.
   1. D turns the lights on and off, to compare.
   2. A case study's cards each set their own colour. The ones on the board's plain paper turn to graphite and need pale ink; the
      ones with a colour of their own (a brand's red, a white mock) keep theirs. The sheet can't tell them apart, so they are marked here. */
(() => {
  const H = document.documentElement, SEL = '.sb-c, .sx-c';
  const meta = document.querySelector('meta[name="theme-color"]') || document.head.appendChild(Object.assign(document.createElement('meta'), { name: 'theme-color' })), day = meta.content;
  const probe = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
  const rgb = (c) => { probe.clearRect(0, 0, 1, 1); probe.fillStyle = '#000'; probe.fillStyle = c; probe.fillRect(0, 0, 1, 1); return probe.getImageData(0, 0, 1, 1).data; };
  const GR = 42 + 40 + 38;
  const mark = (e) => { if (e.matches('.sb-k, .sb-r, .sb-p, .sx-c.k')) return; const c = rgb(getComputedStyle(e).backgroundColor); e.classList.toggle('dk', H.classList.contains('dark') && Math.abs(c[0] + c[1] + c[2] - GR) < 8); };
  const all = () => document.querySelectorAll(SEL).forEach(mark);
  const set = (on) => { H.classList.toggle('dark', on); meta.content = on ? '#0E0D0C' : day; all(); if (window.FOB && FOB.relight) FOB.relight(); };
  new MutationObserver((l) => { for (const m of l) for (const n of m.addedNodes) if (n.nodeType === 1) { if (n.matches(SEL)) mark(n); n.querySelectorAll(SEL).forEach(mark); } }).observe(document.getElementById('stage') || document.body, { childList: true, subtree: true });
  addEventListener('keydown', (e) => { if (e.key.toLowerCase() !== 'd' || e.metaKey || e.ctrlKey || e.altKey || /^(input|textarea|select)$/i.test(e.target.tagName) || e.target.isContentEditable) return; set(!H.classList.contains('dark')); });
  if (H.classList.contains('dark')) meta.content = '#0E0D0C'; all();
  window.DARK = { set };
})();
