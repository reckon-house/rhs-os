/* Draws the shared cover into <div class="cover"></div> from TOC.statement,
   so every concept carries the same right half. Load after toc-data.js. */
(function () {
  // ?flip=1: the index on the right, the cover on the left (frame.css)
  if (/[?&]flip=1\b/.test(location.search)) document.documentElement.setAttribute('data-flip', '');
  const c = document.querySelector('.cover');
  if (!c || !window.TOC) return;
  const s = TOC.statement, b = TOC.byline;
  c.innerHTML = '<div class="cv-head">Selected work</div><div class="cv-foot"><div class="cv-by">' +
    b.map((x) => '<span>' + x + '</span>').join('') + '</div><p class="cv-say">' + s.ink + ' <span>' + s.grey + '</span></p></div>';
})();
