/* ── reel.js, the homepage reel with sound (31 Dec 2026) ──
   His "is there a way to add sound to the reel on the hp?", then "yea let's test it out!".
   The reel stays silent. A speaker at its top right, the cards' own round button, plays it from the first frame with sound, once; when it comes round
   again it is silent. It was asked for, so it is heard with the site's sounds off too, and it does not turn them on.

   Since 1 Jan 2027 it plays a song: "The desk", written to this film and mixed by him on its faders ("let's push it live! i want to live with it for a few
   days"). One file to each shape of the film, public/lab/density/cover/city1-song1-*.m4a, with the clicks below already in it. It is made in code too, by
   /mnt/project-files/sound/directions/ (song.py, song-clicks.cjs, song-mix.cjs, song-file.py). ?song=0 plays the version without it, which is also what is
   heard if the file does not come. Change a cue below and the song's file has to be made again.

   Without the song there is no soundtrack file: the film's own moves, played on the site's Braun set (sound.js, MAKE), each paired with a sound or two more, over a light
   groove written to the film's cuts (?track=0 leaves it out). A chapter's word lands letter by letter,
   its cards go down like tiles, the word is set with one key; the lens goes over the city on the 3D move's air; a picture that is pushed in is flicked and seats; a cut is a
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
    [.7, 'dial', .2, .7], [.701, 'tick', .94, .8, 1.05], [.722, 'block', .39, .93, .96], [.792, 'block', .72, .78], [.825, 'dial', .8, .7], [.847, 'block', .39, .78], [.91, 'block', .67, .78],
    [.95, 'dial', .62, .7], [1.333, 'bigkey', .94, .8], [1.437, 'lift', .5], [1.648, 'block', .11, .65, .98], [1.755, 'block', .39, .78, .94], [1.917, 'seat', .5, .9, .92],
    [2.249, 'flick', .5], [2.488, 'seat', .5, .95], [3.166, 'flick', .5, 1, 1.08], [3.388, 'seat', .5, .95, 1.08], [4.07, 'press', .5], [4.2, 'tick', .27, .85, 1.12, { n: 77 }],
    [4.227, 'tick', .5, .75, 1.09, { n: 81 }], [4.254, 'tick', .73, .65, 1.06, { n: 84 }], [4.57, 'relay', .3], [4.604, 'relay', .72, .8, 1.1], [4.648, 'relay', .45, .6, 1.2],
    [4.97, 'slip', .55, .9], [5.3, 'tick', .7, .7], [5.385, 'tick', .12, .7, 1.1], [5.414, 'tick', .5, .7, 1.08], [5.443, 'block', .88, .4, 1.06], [5.472, 'tick', .37, .7, 1.04],
    [5.501, 'tick', .75, .7, 1.02], [5.53, 'block', .25, .4], [5.559, 'tick', .63, .7, .98], [5.73, 'lamp', .85, 1, 1, { n: 74 }], [5.8, 'lamp', .55, 1, 1, { n: 77 }],
    [5.87, 'lamp', .25, .9, 1, { n: 81 }], [6.1, 'seat', .5, .9], [6.333, 'rush', .5, 1, 1, { long: 1, len: 1.687 }], [6.383, 'lift', .45], [6.633, 'block', .5, .62, 1.07],
    [6.75, 'block', .28, .62, 1.07], [6.833, 'block', .74, .62, 1.08], [6.95, 'block', .4, .62, 1.07], [7.05, 'block', .88, .62, 1.06], [7.616, 'block', .8, .58, .98],
    [7.683, 'block', .22, .58, .96], [7.766, 'block', .6, .58, .97], [7.85, 'block', .36, .58, .97], [8.02, 'ground', .5, .5], [8.474, 'tick', .17, .8, 1.05], [8.548, 'tick', .39, .8, 1.05],
    [8.57, 'block', .06, .53, 1.08], [8.621, 'tick', .61, .8, 1.05], [8.694, 'tick', .83, .8, 1.05], [8.715, 'block', .39, .53, 1.08], [8.789, 'block', .39, .93, .96], [8.833, 'dial', .2, .7],
    [8.849, 'block', .83, .93, .96], [8.901, 'block', .11, .78], [8.958, 'dial', .8, .7], [8.969, 'block', .61, .93, .96], [9.083, 'dial', .62, .7], [9.353, 'bigkey', .83, .8],
    [9.54, 'lift', .5], [9.748, 'block', .61, .78, .94], [9.983, 'seat', .5, .9, .92], [10.09, 'sheet', .95, 1, 1.15, { to: .4 }], [10.24, 'seat', .4, .9],
    [10.8, 'tick', .24, .85, 1.12, { n: 76 }], [10.827, 'tick', .41, .75, 1.09, { n: 79 }], [10.854, 'tick', .59, .65, 1.06, { n: 81 }], [10.881, 'tick', .76, .55, 1.03, { n: 88 }],
    [11.03, 'press', .5, .9], [11.225, 'flick', .5, 1, .96], [11.458, 'seat', .5, .95, .96], [12.133, 'flick', .5, 1, 1.04], [12.358, 'seat', .5, .95, 1.04], [13.03, 'relay', .3],
    [13.064, 'relay', .72, .8, 1.1], [13.108, 'relay', .45, .6, 1.2], [13.27, 'slip', .6, .9], [13.6, 'tick', .8, .6], [13.8, 'rush', .5, 1, 1, { long: 1, len: 1.69 }], [13.85, 'lift', .5],
    [14.1, 'block', .5, .62, 1.07], [14.217, 'block', .28, .62, 1.09], [14.3, 'block', .74, .62, 1.07], [14.417, 'block', .4, .62, 1.07], [14.517, 'block', .88, .62, 1.07],
    [15.083, 'block', .8, .58, .99], [15.15, 'block', .22, .58, .96], [15.233, 'block', .6, .58, .97], [15.317, 'block', .36, .58, .97], [15.49, 'ground', .5, .5],
    [15.941, 'tick', .11, .8, 1.05], [15.978, 'tick', .33, .8, 1.05], [16.015, 'tick', .56, .8, 1.05], [16.051, 'tick', .78, .8, 1.05], [16.251, 'block', .17, .93, .96], [16.3, 'dial', .2, .7],
    [16.318, 'block', .67, .78], [16.411, 'block', .61, .93, .96], [16.425, 'dial', .8, .7], [16.55, 'dial', .62, .7], [16.78, 'bigkey', .78, .8], [16.928, 'lift', .5],
    [17.063, 'block', .11, .65, .98], [17.123, 'block', .17, .78, .94], [17.317, 'seat', .5, .9, .92], [17.48, 'sheet', .95, 1, 1.15, { to: .4 }], [17.63, 'seat', .4, .9],
    [18.23, 'lift', .5, .8], [18.32, 'back', .5, .75, 1.1], [18.42, 'lift', .5, .7, 1.15], [18.49, 'set', .5, .95], [18.68, 'slip', .8, .7, 1.1, { to: .3 }], [18.755, 'tick', .4, .95],
    [18.92, 'slip', .8, .7, 1.16, { to: .3 }], [18.99, 'tick', .6, .95], [19.14, 'slip', .5, .9, .95], [19.265, 'set', .45], [19.43, 'dial', .55, .9], [19.46, 'slip', .5, .8, .9],
    [19.575, 'set', .55, 1, .95], [19.7, 'press', .5], [19.8, 'tick', .24, .85, 1.12, { n: 74 }], [19.827, 'tick', .41, .75, 1.09, { n: 77 }], [19.854, 'tick', .59, .65, 1.06, { n: 81 }],
    [19.881, 'tick', .76, .55, 1.03, { n: 86 }], [20.07, 'lamp', .27, .85, 1.12, { n: 86 }], [20.1, 'lamp', .5, .75, 1.09, { n: 81 }], [20.13, 'lamp', .73, .65, 1.06, { n: 79 }],
    [20.43, 'press', .5, .9, .94], [20.644, 'flick', .5, 1, 1.05], [20.858, 'seat', .5, .95, 1.05], [21.536, 'flick', .5, 1, .97], [21.768, 'seat', .5, .95, .97],
    [22.433, 'rush', .5, 1, 1, { long: 1, len: 1.687 }], [22.483, 'lift', .45], [22.733, 'block', .5, .62, 1.1], [22.85, 'block', .28, .62, 1.07], [22.933, 'block', .74, .62, 1.08],
    [23.05, 'block', .4, .62, 1.09], [23.15, 'block', .88, .62, 1.1], [23.716, 'block', .8, .58, .97], [23.783, 'block', .22, .58, .96], [23.866, 'block', .6, .58],
    [23.95, 'block', .36, .58, .98], [24.12, 'ground', .5, .5], [24.574, 'tick', .06, .8, 1.05], [24.648, 'tick', .28, .8, 1.05], [24.671, 'block', .06, .53, 1.08],
    [24.721, 'tick', .5, .8, 1.05], [24.721, 'block', .06, .53, 1.08], [24.771, 'block', .06, .53, 1.08], [24.794, 'tick', .72, .8, 1.05], [24.859, 'block', .17, .93, .96],
    [24.868, 'tick', .94, .8, 1.05], [24.933, 'dial', .2, .7], [24.949, 'block', .83, .93, .96], [25.039, 'block', .39, .93, .96], [25.058, 'dial', .8, .7], [25.106, 'block', .89, .78],
    [25.183, 'dial', .62, .7], [25.566, 'bigkey', .94, .8], [25.57, 'lift', .5], [25.798, 'block', .39, .78, .94], [25.865, 'block', .06, .44, 1.06], [26.05, 'seat', .5, .9, .92],
    [26.17, 'relay', .3], [26.204, 'relay', .72, .8, 1.1], [26.248, 'relay', .45, .6, 1.2], [26.43, 'slip', .6, .9], [26.62, 'tick', .8, .6], [26.94, 'lift', .5, .8],
    [27.03, 'back', .5, .75, 1.1], [27.12, 'lift', .5, .7, 1.15], [27.19, 'set', .5, .95], [27.381, 'flick', .5, 1, 1.02], [27.608, 'seat', .5, .95, 1.02], [28.424, 'flick', .5, 1, .95],
    [28.668, 'seat', .5, .95, .95], [29.467, 'rush2', .5, 1, 1, { long: 1, len: 2.333 }], [29.517, 'lift', .5], [29.767, 'block', .5, .62, 1.08], [29.867, 'block', .26, .62, 1.08],
    [29.984, 'block', .76, .62, 1.08], [30.1, 'block', .42, .62, 1.08], [30.217, 'block', .86, .62, 1.08], [31.55, 'block', .25, .62], [31.617, 'block', .74, .62], [31.667, 'block', .2, .62],
    [31.727, 'block', .8, .62], [31.8, 'ground', .5, .55], [35.58, 'block', .92, .48, 1.06], [35.62, 'block', .82, .49, 1.05], [35.66, 'block', .71, .5, 1.04], [35.7, 'block', .66, .52, 1.03],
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

  /* ── richer (1 Jan 2027) ──
     He sent Vector, a motion graphics library: "almost exactly what we're doing just richer ... a sound or two paired with it to really bring it to life ...
     there's also a slight track to their reel that i think ours could have - i dont want sci-fi ... light hearted, fun, confident". Its demo, measured: one
     moment is about seven small hits in a third of a second, half of them have a note, most are gone in 40 ms; the track keeps under 650 Hz and the clicks
     above it, at about the same loudness, so neither covers the other. Nothing of it is used here: the sounds are our own, made in sound.js */
  const P = (n) => Math.pow(2, n / 12), UP2 = P(2), HIGH = P(10), D = { dead: 1 }; // his two: the riffle up 2, and a back beat that is now normal, now 10 higher
  /* Round one of it was mallets, wood and a tune. His "the added layers help! maybe it's less instrument/childlike sounding and more structural dieter rams
     meets teenage eng with some rythymn?" So: no tune and no chords. A click is paired with what it is built into, a housing, a shell, a latch; and the track
     is a sequencer: sixteen steps of switches, a motor's short turns, a soft push, a back beat. */
  // the beat is the film's: the seconds where its cuts sit on one are pinned here, and between two pins it goes at whatever that makes it, 117 to 123 a minute
  const PIN = [[0.07, 0], [6.07, 12], [10.03, 20], [13.53, 27], [17.43, 35], [21.93, 44], [25.9, 52], [29.4, 59], [34.01, 68], [36.27, 72.5]];
  const sec = (s16) => { const bt = s16 / 4; let k = 0; while (k < PIN.length - 2 && PIN[k + 1][1] <= bt) k++; const [t0, b0] = PIN[k], [t1, b1] = PIN[k + 1]; return t0 + (bt - b0) * (t1 - t0) / (b1 - b0) + (s16 % 2 ? 0.01 : 0); }; // the odd steps a hair late
  const step = (t) => { let k = 0; while (k < PIN.length - 2 && PIN[k + 1][0] <= t) k++; const [t0, b0] = PIN[k], [t1, b1] = PIN[k + 1]; return 4 * (b0 + (t - t0) * (b1 - b0) / (t1 - t0)); };
  // v in the score is over the quiet of a page; over a track a click has to stand further out, so the clicks themselves are doubled, and given a top edge
  const EDGE = { key: 1.3, bigkey: 1.3, seat: 1.9, press: 1.8, set: 1.7, dial: 0.7, relay: 1.1, tick: 0.8, back: 1, lamp: 0.8, ground: 0.9 };
  const dress = (L) => { const out = [], add = (...q) => out.push(q); let k = 0, nb = 0;
    // a big cut sets something going: two or three small parts answer it, on the steps after it, across to the other side
    const answer = (t, x, steps) => { const z = Math.ceil(step(t) + 0.6); steps.forEach(([d, n, v, r = 1], i) => add(sec(z + d), n, i % 2 ? x : 1 - x, v, r, D)); };
    L.forEach((q) => { const [t, name, x, v = 1, , o = {}] = q; out.push([t, name, x, v * (o.long ? 1.2 : 2), q[4] || 1, o]); if (EDGE[name]) add(t + 0.001, 'crisp', x, EDGE[name] * v, 1); else if (name === 'block' && v > 0.55) add(t + 0.001, 'crisp', x, 0.7 * v, 0.8);
      if (name === 'key') { k++; add(t + 0.002, 'shell', x, k % 3 ? 0.5 : 0.75, k % 2 ? 0.94 : 1); } // typed, not played: two heights of key, an accent on every third
      else if (name === 'bigkey') { add(t + 0.004, 'case', x, 0.7); add(t + 0.008, 'latch', x, 0.6); add(t + 0.003, 'thump', x, 0.6); }
      else if (name === 'seat') { add(t - 0.055, 'tick', x, 0.5, 1.2); add(t + 0.005, 'case', x, 1, 0.95); add(t + 0.004, 'thump', x, 0.9); add(t + 0.006, 'latch', x, 0.7, 0.92); answer(t, 0.2, [[1, 'shell', 0.5], [2, 'shell', 0.35, 1.12]]); }
      else if (name === 'press') { add(t + 0.002, 'latch', x, 1.2); add(t + 0.003, 'case', x, 0.8, 1.12); answer(t, 0.25, [[1, 'shell', 0.45, 1.12]]); }
      else if (name === 'flick') { add(t + 0.01, 'riffle', x, 1.6, UP2); add(t, 'lift', x, 0.8); }
      else if (name === 'sheet') add(t + 0.01, 'riffle', 0.6, 0.55, UP2);
      else if (name === 'relay' && v === 1) { add(t + 0.002, 'latch', x, 0.8, 1.06); add(t + 0.06, 'shell', 1 - x, 0.5, 1.1); }
      else if (name === 'set') { add(t + 0.002, 'case', x, 1); add(t + 0.003, 'latch', x, 1, 0.9); add(t + 0.004, 'thump', x, 0.8); answer(t, 0.75, [[1, 'shell', 0.5, 0.9], [3, 'shell', 0.4]]); }
      else if (name === 'back') { add(t + 0.003, 'case', x, 0.8, 1.1); add(t + 0.03, 'latch', x, 0.5, 1.1); }
      else if (name === 'lamp') add(t + 0.002, 'wheel', x, 1);
      else if (name === 'dial') add(t + 0.002, 'shell', x, 0.22, 1.3);
      else if (name === 'tick' && o.n) add(t + 0.002, 'shell', x, 0.5, 1.15);
      // the card lands. Everything on one instant, and nothing after it: a latch 30 ms behind and a soft low push made it a settling, not a landing
      else if (name === 'ground') { add(t, 'slam', 0.5, 1, 1, D); add(t + 0.001, 'case', x, 0.8, 0.85); }
      else if (name === 'land') { add(t + 0.002, 'boomy', 0.5, 0.7, 1, D); add(t + 0.004, 'latch', x, 1, 0.85); }
      else if (name === 'block') { nb++; if (v >= 0.5) add(t + 0.002, 'case', x, 0.3 + 0.5 * v * v, [1, 1.08, 0.94][nb % 3]); } });
    return out; };

  /* the track: eighteen bars. Four times three of the pattern and one where the drums stop, the motor turns and the switches close up, for the city. Nothing
     in it has a note or climbs: it moves by where, how hard and how close together. It starts with the switches alone; the counter comes in with the second
     four. At the end the six pictures turn over on their own, and the wall is switched off */
  /* "once the image lands the hum fades out a little too long and you dont get the feeling the card really 'pops or lands solidy' into place" (1 Jan 2027).
     The motor was let run to the end of its bar, half a second past the card. Now it pulls harder as the card comes in and stops dead on the hit, and the
     track keeps clear of it: nothing in the 130 ms before, so that it lands in a gap, and nothing for 130 ms after */
  const LANDS = SCORE.filter((q) => q[1] === 'ground').map((q) => q[0]), clear = (q) => q[1] === 'motor' || !LANDS.some((t) => Math.abs(t - q[0]) < 0.13);
  const track = () => { const Q = [], U = 0.8, UP = { relay: 1.5, shell: 1.7, hat: 1.6, gate: 1.25, catch: 1.5, wheel: 1.4, pulse: 1.15, pulse2: 1.1, kick: 1.3 }, hit = (s, n, x, v, r = 1, o = D) => Q.push([sec(s), n, x, v * (UP[n] || 0.9) * U, r, o]), low = (s, v) => hit(s, 'pulse', 0.5, v);
    // the switches' own figure, 3 3 4 3 3: what makes it walk. Left, right, and a third one in the middle
    const LOOP = [[0, 'relay', 0.2, 0.9, 1], [3, 'shell', 0.8, 0.55, 1], [6, 'relay', 0.8, 0.75, 1.12], [10, 'shell', 0.2, 0.6, 0.9], [13, 'relay', 0.35, 0.7, 1.05]];
    for (let B = 0; B < 18; B++) { const z = B * 16, city = B % 4 === 3 && B < 16, soft = B >= 12 && B < 15, odd = B % 2;
      if (city) { const t = sec(z), end = LANDS.find((l) => l > t); Q.push([t, 'motor', 0.5, 0.42 * U, 1, { dead: 1, long: 1, len: end - t, pull: 1 }]); low(z, 0.9); low(z + 8, 0.5); [0, 3, 6, 8, 10, 11, 12, 13, 14, 15].forEach((s, i) => { hit(z + s, i % 2 ? 'shell' : 'relay', i % 2 ? 0.75 : 0.25, 0.4 + 0.06 * i, [1, 1.08, 0.94][i % 3]); if (s > 9) hit(z + s, 'hat', 0.5, 0.35 + 0.1 * (s - 9)); }); continue; }
      if (B === 16) { low(z, 1); [0, 2, 4, 6, 8, 10, 12, 14].forEach((s) => hit(z + s, 'hat', 0.6, s % 4 ? 0.9 : 0.5)); hit(z, 'kick', 0.5, 0.9); hit(z + 8, 'kick', 0.5, 0.8); continue; }
      if (B === 17) { hit(z, 'kick', 0.5, 1); hit(z, 'pulse2', 0.5, 0.9); LOOP.slice(1, 4).forEach(([s, n, x, v, r]) => hit(z + s, n, x, v * 0.8, r)); continue; }
      LOOP.forEach(([s, n, x, v, r]) => hit(z + s, n, x, v * (soft ? 0.9 : 1), r));
      (soft ? [[0, 1], [3, 0.45], [10, 0.75]] : odd ? [[0, 1], [3, 0.6], [6, 0.5], [10, 0.8], [11, 0.5], [14, 0.6]] : [[0, 1], [3, 0.6], [7, 0.45], [10, 0.8], [13, 0.45]]).forEach(([s, v]) => { if (B || s > 8) low(z + s, v); });
      if (B) (soft ? [[0, 0.9], [10, 0.7]] : odd ? [[0, 1], [6, 0.55], [10, 0.85]] : [[0, 1], [7, 0.5], [10, 0.85]]).forEach(([s, v]) => hit(z + s, 'kick', 0.5, v));
      // the back beat: normal then high, the other way round every third bar, and now and then a high one answered by a small normal one
      if (B) [4, 12].forEach((s, i) => { const high = (i === 1) !== (B % 3 === 2); hit(z + s, soft ? 'catch' : 'gate', high ? 0.62 : 0.48, soft ? 0.7 : high ? 0.72 : 0.8, soft ? 1 : high ? HIGH : 1); if (!soft && high && odd) hit(z + s + 2, 'gate', 0.4, 0.3); });
      for (let s = 0; s < 16; s++) { const v = s % 4 === 2 ? 1.1 : s % 2 === 0 ? 0.5 : [3, 7, 11, 15].includes(s) && !soft ? 0.38 : 0; if (v && (B || s > 7)) hit(z + s, 'hat', s % 2 ? 0.36 : 0.64, v); }
      if (B > 3 && !soft) (odd ? [[5, 0.6], [7, 0.4]] : [[15, 0.5]]).forEach(([s, v]) => hit(z + s, 'wheel', 0.7, v));
      if (B % 4 === 2 && B < 15) [13, 14, 15].forEach((s, i) => hit(z + s, 'catch', 0.3 + 0.2 * i, 0.5 + 0.2 * i)); } // closing the door on the way out to the city
    return Q.filter(clear); };
  /* Not every cut falls on a step: some are up to 60 ms off one, and then the film's hit and the machine's come as a stumble. There the cut has the step to
     itself: what the machine had on it is left out, and its pulse, which is what you would miss, comes with the cut */
  const BIG = { seat: 1, press: 1, set: 1, ground: 1, back: 1, land: 1, bigkey: 1, relay: 1 };
  const make = (big, Q) => Q.flatMap((q) => { const c = q[1] === 'motor' || q[1] === 'pulse2' ? null : big.find((t) => Math.abs(t - q[0]) < 0.068); if (c == null || Math.abs(c - q[0]) < 0.012) return [q]; return q[1] === 'pulse' ? [[c + 0.002, ...q.slice(1)]] : []; });
  const compose = (shape, music = true) => { const L = SCORE.concat(WALL[shape]), big = L.filter((q) => BIG[q[1]] && !(q[1] === 'relay' && (q[3] || 1) < 1)).map((q) => q[0]); return [...dress(L), ...(music ? make(big, track()) : [])].sort((p, q) => p[0] - q[0]); };
  S.reelCues = compose; // for the checks

  const V = F.video, AHEAD = 0.3, b = document.createElement('button');
  b.type = 'button'; b.className = 'snd-sw cvr-sw'; b.innerHTML = S.icon;
  const say = (on) => { b.classList.toggle('on', on); b.title = on ? 'Stop the sound' : 'Play with sound'; b.setAttribute('aria-pressed', on); }; b.setAttribute('aria-label', 'Play the reel with sound'); say(false); F.focus.appendChild(b);

  /* the song: fetched quietly once the pointer is over the film, unpacked when the pointer is on the button. A mark in the file says where it starts, as browsers differ on it */
  const SONG = !/[?&](song|track)=0/.test(location.search), file = {}, sound = {}, shape = () => /-wide\./.test(V.currentSrc) ? 'wide' : 'tall';
  const get = (k) => file[k] || (file[k] = fetch(`/lab/density/cover/city1-song1-${k}.m4a`, { priority: 'low' }).then((r) => { if (!r.ok) throw r.status; return r.arrayBuffer(); }).catch(() => { file[k] = null; return null; }));
  const open = (k) => sound[k] || (sound[k] = get(k).then((a) => a && new OfflineAudioContext(2, 1, 48000).decodeAudioData(a.slice(0))).then((buf) => { if (!buf) throw 0; const d = buf.getChannelData(0), n = Math.round(0.16 * buf.sampleRate); let at = 0; for (let j = 0; j < n; j++) if (Math.abs(d[j]) > Math.abs(d[at])) at = j; return { buf, from: at / buf.sampleRate + 0.1495 }; }).catch(() => { sound[k] = null; return null; }));

  let T = null, Z = [], G = null, Q = [], i = 0, last = 0, begun = false, guard = 0, zero = null;
  const off = () => { const g = G; G = null; clearTimeout(guard); say(false); if (g) g.end(); };
  const tick = (now, m) => { const g = G; if (!g) return; V.requestVideoFrameCallback(tick); const t = m.mediaTime;
    if (!begun) { if (t > 1) return; begun = true; clearTimeout(guard); } // a frame from before it went back to the top
    else if (t < last - 0.5) { if (T && last > 35.5) setTimeout(() => { if (G === g) off(); }, 650); else off(); return; } // it has come round: silent again, once the song's last note is over
    last = t; const z = (m.expectedDisplayTime || now) - t * 1000; zero = zero == null || Math.abs(z - zero) > 45 ? z : zero + (z - zero) * 0.06; // frames come a few ms early or late, and a beat must not
    const to = t + AHEAD + g.lag / 1000;
    // the film's first frames come unevenly, so the song is laid by the middle one of the last eleven, from the fourth on: it opens on nothing but the record's own noise
    if (T) { Z.push(z); if (Z.length > 11) Z.shift(); if (Z.length > 3) g.sing(T.buf, [...Z].sort((a, c) => a - c)[Z.length >> 1], T.from); }
    for (; i < Q.length && Q[i][0] < to; i++) { const [at, name, x, v, rate, o] = Q[i]; if (T) { if (v > 0.5) g.beat(zero + at * 1000, v); } else g.at(name, zero + at * 1000, { x, v, rate, ...o }); } };
  const start = async () => { say(true); begun = false; i = last = 0; const g = G = S.solo({ button: b, over: off });
    Q = compose(shape(), !/[?&]track=0/.test(location.search)); zero = null; Z = [];
    for (let k = 0; k < 90 && !g.ready; k++) { await new Promise((r) => setTimeout(r, 16)); if (G !== g) return; } // the set, if nothing has been heard yet
    T = SONG ? await Promise.race([open(shape()), new Promise((r) => setTimeout(r, 3000, null))]) : null; if (G !== g) return;
    g.at('on', performance.now() + g.lag, { x: 0.9 }); V.requestVideoFrameCallback(tick); if (!F.top()) { off(); return; } guard = setTimeout(() => { if (G === g && !begun) off(); }, 12000); };
  b.addEventListener('click', (e) => { e.preventDefault(); e.stopPropagation(); if (G) { S.lab.play('off', { pan: 0.4 }); off(); } else start(); });
  V.addEventListener('pause', () => { const g = G; if (!g || !begun || !V.paused) return; if (T && V.ended) setTimeout(() => { if (G === g) off(); }, 650); else off(); }); // at the very end what rings is let ring
  V.addEventListener('waiting', () => { if (!G || !begun) return; G.hush(); Z = []; while (i > 0 && Q[i - 1][0] > V.currentTime) i--; });
  new MutationObserver(() => { if (G && !F.field.classList.contains('on')) off(); }).observe(F.field, { attributes: true, attributeFilter: ['class'] });
  // its two long sounds are made once the film is running, so the first press has them
  V.addEventListener('playing', () => (window.requestIdleCallback || setTimeout)(() => S.makeReel()), { once: true });
  // the song is 1 MB, and came down for every visitor whether they pressed or not: asked for now as the pointer comes onto the film, which a press needs first (2 Jan 2027)
  if (SONG && !(navigator.connection && navigator.connection.saveData)) F.focus.addEventListener('pointerover', () => get(shape()), { once: true, passive: true });
  if (SONG) ['pointerenter', 'focus'].forEach((e) => b.addEventListener(e, () => open(shape())));
})();
