/* ── reel.js, the homepage reel with sound (31 Dec 2026) ──
   His "is there a way to add sound to the reel on the hp?", then "yea let's test it out!".
   The reel stays silent. A speaker at its top right, the cards' own round button, plays it from the first frame with sound, once; when it comes round
   again it is silent. It was asked for, so it is heard with the site's sounds off too, and it does not turn them on.

   There is no soundtrack file: the film's own moves, played on the site's Braun set (sound.js, MAKE). A chapter's word lands letter by letter and is typed,
   its cards go down like tiles, its knobs turn; the lens goes over the city on the 3D move's air; a picture that is pushed in is flicked and seats; a cut is a
   click. Held pictures are left quiet. Where each one falls comes from the numbers the film was rendered with, or was read off its frames
   (/mnt/project-files/sound/reel/score.py, written here by build.py). A new cut of the film needs a new score: this one is city1's, 36.27 s.

   The sounds follow the film and not a clock of their own: each is sent a third of a second ahead, from the frame just drawn. If the film waits for
   the network, what was sent is taken back. If it is covered, or the pointer puts something else there, the sound is over and the button is off. */
(function () {
  const F = window.CVR_FILM, S = window.SND; if (!F || !S || !S.solo || !F.video.requestVideoFrameCallback) return;
  /* [seconds, sound, where across the film (0 to 1), how loud, pitch, { to: where it goes, long: starts late rather than not at all }] */
  /* score */
  const SCORE = [
    [.408, 'tick', .06, .8, 1.05], [.481, 'tick', .28, .8, 1.05], [.504, 'block', .06, .53, 1.08], [.555, 'tick', .5, .8, 1.05], [.579, 'block', .61, .53, 1.08], [.628, 'tick', .72, .8, 1.05],
    [.7, 'dial', .2, .7], [.701, 'tick', .94, .8, 1.05], [.722, 'block', .39, .93, .96], [.792, 'block', .72, .78], [.825, 'dial', .8, .7], [.847, 'block', .39, .78], [.88, 'key', .06, .5],
    [.91, 'block', .67, .78], [.937, 'key', .17, .5], [.95, 'dial', .62, .7], [.993, 'key', .28, .5], [1.05, 'key', .39, .5], [1.107, 'key', .5, .5], [1.142, 'dial', .8, .6, 1.05],
    [1.163, 'key', .61, .5], [1.22, 'key', .72, .5], [1.267, 'dial', .2, .6, 1.05], [1.277, 'key', .83, .5], [1.333, 'key', .94, .5], [1.392, 'dial', .38, .6, 1.05], [1.437, 'lift', .5],
    [1.648, 'block', .11, .65, .98], [1.755, 'block', .39, .78, .94], [1.917, 'seat', .5, .9, .92], [2.249, 'flick', .5], [2.488, 'seat', .5, .95], [3.166, 'flick', .5, 1, 1.08],
    [3.388, 'seat', .5, .95, 1.08], [4.07, 'press', .5], [4.2, 'tick', .27, .85, 1.12], [4.227, 'tick', .5, .75, 1.09], [4.254, 'tick', .73, .65, 1.06], [4.57, 'relay', .3],
    [4.604, 'relay', .72, .8, 1.1], [4.648, 'relay', .45, .6, 1.2], [4.97, 'slip', .55, .9], [5.3, 'tick', .7, .7], [5.385, 'tick', .12, .7, 1.1], [5.414, 'tick', .5, .7, 1.08],
    [5.443, 'block', .88, .4, 1.06], [5.472, 'tick', .37, .7, 1.04], [5.501, 'tick', .75, .7, 1.02], [5.53, 'block', .25, .4], [5.559, 'tick', .63, .7, .98], [5.73, 'lamp', .85],
    [5.8, 'lamp', .55], [5.87, 'lamp', .25, .9], [6.1, 'seat', .5, .9], [6.333, 'rush', .5, 1, 1, { long: 1 }], [6.383, 'lift', .45], [6.633, 'block', .5, .62, 1.07],
    [6.75, 'block', .28, .62, 1.07], [6.833, 'block', .74, .62, 1.08], [6.95, 'block', .4, .62, 1.07], [7.05, 'block', .88, .62, 1.06], [7.616, 'block', .8, .58, .98],
    [7.683, 'block', .22, .58, .96], [7.766, 'block', .6, .58, .97], [7.85, 'block', .36, .58, .97], [7.95, 'ground', .6, .8], [8.474, 'tick', .17, .8, 1.05], [8.548, 'tick', .39, .8, 1.05],
    [8.57, 'block', .06, .53, 1.08], [8.621, 'tick', .61, .8, 1.05], [8.694, 'tick', .83, .8, 1.05], [8.715, 'block', .39, .53, 1.08], [8.789, 'block', .39, .93, .96], [8.833, 'dial', .2, .7],
    [8.849, 'block', .83, .93, .96], [8.901, 'block', .11, .78], [8.958, 'dial', .8, .7], [8.969, 'block', .61, .93, .96], [9.013, 'key', .17, .5], [9.07, 'key', .28, .5],
    [9.083, 'dial', .62, .7], [9.126, 'key', .39, .5], [9.183, 'key', .5, .5], [9.24, 'key', .61, .5], [9.275, 'dial', .8, .6, 1.05], [9.296, 'key', .72, .5], [9.353, 'key', .83, .5],
    [9.4, 'dial', .2, .6, 1.05], [9.525, 'dial', .38, .6, 1.05], [9.54, 'lift', .5], [9.748, 'block', .61, .78, .94], [9.983, 'seat', .5, .9, .92], [10.09, 'sheet', .95, 1, 1.15, { to: .4 }],
    [10.24, 'seat', .4, .9], [10.8, 'tick', .24, .85, 1.12], [10.827, 'tick', .41, .75, 1.09], [10.854, 'tick', .59, .65, 1.06], [10.881, 'tick', .76, .55, 1.03], [11.03, 'press', .5, .9],
    [11.225, 'flick', .5, 1, .96], [11.458, 'seat', .5, .95, .96], [12.133, 'flick', .5, 1, 1.04], [12.358, 'seat', .5, .95, 1.04], [13.03, 'relay', .3], [13.064, 'relay', .72, .8, 1.1],
    [13.108, 'relay', .45, .6, 1.2], [13.27, 'slip', .6, .9], [13.6, 'tick', .8, .6], [13.8, 'rush', .5, 1, 1, { long: 1 }], [13.85, 'lift', .5], [14.1, 'block', .5, .62, 1.07],
    [14.217, 'block', .28, .62, 1.09], [14.3, 'block', .74, .62, 1.07], [14.417, 'block', .4, .62, 1.07], [14.517, 'block', .88, .62, 1.07], [15.083, 'block', .8, .58, .99],
    [15.15, 'block', .22, .58, .96], [15.233, 'block', .6, .58, .97], [15.317, 'block', .36, .58, .97], [15.417, 'ground', .45, .8], [15.941, 'tick', .11, .8, 1.05],
    [15.978, 'tick', .33, .8, 1.05], [16.015, 'tick', .56, .8, 1.05], [16.051, 'tick', .78, .8, 1.05], [16.251, 'block', .17, .93, .96], [16.3, 'dial', .2, .7], [16.318, 'block', .67, .78],
    [16.411, 'block', .61, .93, .96], [16.425, 'dial', .8, .7], [16.48, 'bigkey', .11, .62], [16.55, 'dial', .62, .7], [16.58, 'bigkey', .33, .62], [16.68, 'bigkey', .56, .62],
    [16.742, 'dial', .8, .6, 1.05], [16.78, 'bigkey', .78, .62], [16.867, 'dial', .2, .6, 1.05], [16.928, 'lift', .5], [16.992, 'dial', .38, .6, 1.05], [17.063, 'block', .11, .65, .98],
    [17.123, 'block', .17, .78, .94], [17.317, 'seat', .5, .9, .92], [17.48, 'sheet', .95, 1, 1.15, { to: .4 }], [17.63, 'seat', .4, .9], [18.23, 'lift', .5, .8], [18.32, 'back', .5, .75, 1.1],
    [18.42, 'lift', .5, .7, 1.15], [18.49, 'set', .5, .95], [18.68, 'slip', .8, .7, 1.1, { to: .3 }], [18.755, 'tick', .4, .95], [18.92, 'slip', .8, .7, 1.16, { to: .3 }],
    [18.99, 'tick', .6, .95], [19.14, 'slip', .5, .9, .95], [19.265, 'set', .45], [19.43, 'dial', .55, .9], [19.46, 'slip', .5, .8, .9], [19.575, 'set', .55, 1, .95], [19.7, 'press', .5],
    [19.8, 'tick', .24, .85, 1.12], [19.827, 'tick', .41, .75, 1.09], [19.854, 'tick', .59, .65, 1.06], [19.881, 'tick', .76, .55, 1.03], [20.07, 'lamp', .27, .85, 1.12],
    [20.1, 'lamp', .5, .75, 1.09], [20.13, 'lamp', .73, .65, 1.06], [20.43, 'press', .5, .9, .94], [20.644, 'flick', .5, 1, 1.05], [20.858, 'seat', .5, .95, 1.05],
    [21.536, 'flick', .5, 1, .97], [21.768, 'seat', .5, .95, .97], [22.433, 'rush', .5, 1, 1, { long: 1 }], [22.483, 'lift', .45], [22.733, 'block', .5, .62, 1.1],
    [22.85, 'block', .28, .62, 1.07], [22.933, 'block', .74, .62, 1.08], [23.05, 'block', .4, .62, 1.09], [23.15, 'block', .88, .62, 1.1], [23.716, 'block', .8, .58, .97],
    [23.783, 'block', .22, .58, .96], [23.866, 'block', .6, .58], [23.95, 'block', .36, .58, .98], [24.05, 'ground', .55, .8], [24.574, 'tick', .06, .8, 1.05], [24.648, 'tick', .28, .8, 1.05],
    [24.671, 'block', .06, .53, 1.08], [24.721, 'tick', .5, .8, 1.05], [24.721, 'block', .06, .53, 1.08], [24.771, 'block', .06, .53, 1.08], [24.794, 'tick', .72, .8, 1.05],
    [24.859, 'block', .17, .93, .96], [24.868, 'tick', .94, .8, 1.05], [24.933, 'dial', .2, .7], [24.949, 'block', .83, .93, .96], [25.039, 'block', .39, .93, .96], [25.058, 'dial', .8, .7],
    [25.106, 'block', .89, .78], [25.113, 'key', .06, .5], [25.17, 'key', .17, .5], [25.183, 'dial', .62, .7], [25.226, 'key', .28, .5], [25.283, 'key', .39, .5], [25.34, 'key', .5, .5],
    [25.375, 'dial', .8, .6, 1.05], [25.396, 'key', .61, .5], [25.453, 'key', .72, .5], [25.5, 'dial', .2, .6, 1.05], [25.51, 'key', .83, .5], [25.566, 'key', .94, .5], [25.57, 'lift', .5],
    [25.625, 'dial', .38, .6, 1.05], [25.798, 'block', .39, .78, .94], [25.865, 'block', .06, .44, 1.06], [26.05, 'seat', .5, .9, .92], [26.17, 'relay', .3], [26.204, 'relay', .72, .8, 1.1],
    [26.248, 'relay', .45, .6, 1.2], [26.43, 'slip', .6, .9], [26.62, 'tick', .8, .6], [26.94, 'lift', .5, .8], [27.03, 'back', .5, .75, 1.1], [27.12, 'lift', .5, .7, 1.15],
    [27.19, 'set', .5, .95], [27.381, 'flick', .5, 1, 1.02], [27.608, 'seat', .5, .95, 1.02], [28.424, 'flick', .5, 1, .95], [28.668, 'seat', .5, .95, .95],
    [29.467, 'rush2', .5, 1, 1, { long: 1 }], [29.517, 'lift', .5], [29.767, 'block', .5, .62, 1.08], [29.867, 'block', .26, .62, 1.08], [29.984, 'block', .76, .62, 1.08],
    [30.1, 'block', .42, .62, 1.08], [30.217, 'block', .86, .62, 1.08], [31.55, 'block', .25, .62], [31.617, 'block', .74, .62], [31.667, 'block', .2, .62], [31.727, 'block', .8, .62],
    [31.78, 'block', .3, .62], [31.85, 'ground', .6, .9], [35.58, 'block', .92, .48, 1.06], [35.62, 'block', .82, .49, 1.05], [35.66, 'block', .71, .5, 1.04], [35.7, 'block', .66, .52, 1.03],
    [35.74, 'block', .55, .53, 1.02], [35.78, 'block', .55, .54, 1.01], [35.82, 'block', .47, .55], [35.86, 'block', .36, .56, .99], [35.9, 'block', .26, .58, .98],
    [35.94, 'block', .24, .59, .97], [35.98, 'block', .13, .6, .96], [36.084, 'land', .2, .7],
  ];
  // the last wall: six pictures turn over to six more, in an order that is the shape's own
  const WALL = {
    tall: [[32.767, 'lift', .22, .9], [33.143, 'back', .22, .9, 1.04], [32.933, 'lift', .78, .9], [33.309, 'back', .78, .9, 1.03], [33.133, 'lift', .72, .9], [33.509, 'back', .72, .9, 1.03],
[33.3, 'lift', .28, .9], [33.676, 'back', .28, .9, 1.02], [33.467, 'lift', .78, .9], [33.843, 'back', .78, .9, 1.04], [33.633, 'lift', .28, .9], [34.009, 'back', .28, .9, 1.03],],
    wide: [[32.767, 'lift', .5, .9], [33.143, 'back', .5, .9, 1.04], [32.9, 'lift', .79, .9], [33.276, 'back', .79, .9, 1.02], [33.067, 'lift', .29, .9], [33.443, 'back', .29, .9, 1.01],
      [33.233, 'lift', .17, .9], [33.609, 'back', .17, .9, 1.04], [33.367, 'lift', .29, .9], [33.743, 'back', .29, .9, .99], [33.5, 'lift', .79, .9], [33.876, 'back', .79, .9, 1.03],
      [33.633, 'lift', .83, .9], [34.009, 'back', .83, .9, 1.04],],
  };
  /* end of score */
  const V = F.video, AHEAD = 0.3, b = document.createElement('button');
  b.type = 'button'; b.className = 'snd-sw cvr-sw'; b.innerHTML = S.icon;
  const say = (on) => { b.classList.toggle('on', on); b.title = on ? 'Stop the sound' : 'Play with sound'; b.setAttribute('aria-pressed', on); }; b.setAttribute('aria-label', 'Play the reel with sound'); say(false); F.focus.appendChild(b);

  let G = null, Q = [], i = 0, last = 0, begun = false, guard = 0;
  const off = () => { const g = G; G = null; clearTimeout(guard); say(false); if (g) g.end(); };
  const tick = (now, m) => { const g = G; if (!g) return; V.requestVideoFrameCallback(tick); const t = m.mediaTime;
    if (!begun) { if (t > 1) return; begun = true; clearTimeout(guard); } // a frame from before it went back to the top
    else if (t < last - 0.5) { off(); return; } // it has come round: silent again
    last = t; const zero = (m.expectedDisplayTime || now) - t * 1000, to = t + AHEAD + g.lag / 1000;
    for (; i < Q.length && Q[i][0] < to; i++) { const [at, name, x, v, rate, o] = Q[i]; g.at(name, zero + at * 1000, { x, v, rate, ...o }); } };
  const start = async () => { say(true); begun = false; i = last = 0; const g = G = S.solo({ button: b, over: off });
    Q = SCORE.concat(WALL[/-wide\./.test(V.currentSrc) ? 'wide' : 'tall']).sort((p, q) => p[0] - q[0]);
    for (let k = 0; k < 90 && !g.ready; k++) { await new Promise((r) => setTimeout(r, 16)); if (G !== g) return; } // the set, if nothing has been heard yet
    g.at('on', performance.now() + g.lag, { x: 0.9 }); V.requestVideoFrameCallback(tick); if (!F.top()) { off(); return; } guard = setTimeout(() => { if (G === g && !begun) off(); }, 12000); };
  b.addEventListener('click', (e) => { e.preventDefault(); e.stopPropagation(); if (G) { S.lab.play('off', { pan: 0.4 }); off(); } else start(); });
  V.addEventListener('pause', () => { if (G && begun && V.paused) off(); });
  V.addEventListener('waiting', () => { if (!G || !begun) return; G.hush(); while (i > 0 && Q[i - 1][0] > V.currentTime) i--; });
  new MutationObserver(() => { if (G && !F.field.classList.contains('on')) off(); }).observe(F.field, { attributes: true, attributeFilter: ['class'] });
  // its two long sounds are made once the film is running, so the first press has them
  V.addEventListener('playing', () => (window.requestIdleCallback || setTimeout)(() => S.makeReel()), { once: true });
})();
