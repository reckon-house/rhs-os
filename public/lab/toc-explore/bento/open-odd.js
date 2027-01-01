/* Figures as odd numbers (18 Dec 2026). His notes: the old card was "sort of a mess ... random facts mixed in with
   some statistics", then, picking the fun option, "we can do random facts and focus on some of the bigger name
   brands and projects i've worked on." Four dot boards roll like a slot machine (his own metaphor for how he works)
   and land on a number, then one surprising fact per name. Every fact is from a case study (entry-lines.js).
   ?figs=old brings back the chips. */
(() => {
  const Q = new URLSearchParams(location.search);
  if (Q.get('figs') === 'old' || !window.LOOKS || !LOOKS.defs || !LOOKS.defs.td) return;
  const B = LOOKS.defs.td.bodies;
  const LEAD = 'What changed once the work was out in the world, plus a few odd facts about me.';
  /* results first (25 Dec 2026, his "let's elevate these"): what the work saved, sold and took */
  const BOARDS = [
    { k: 'fig/1-5m', w: '$1.5M', n: 'Sally Marketing OS', sen: 'Sally Beauty saves more than this every year. AI takes on the production, and the team puts out five times the work.' },
    { k: 'fig/95', w: '95%', n: 'Ivy Park by Beyoncé', sen: 'Almost all of the collection sold within days. We had six weeks to design a launch on Beyoncé’s scale.' },
    { k: 'study/jeffrey-ecommerce', w: '$5M', n: 'Jeffrey New York', sen: 'Demand rose by this much once customers across the country could shop a store they couldn’t visit.' },
    { k: 'fig/ten-weeks', w: '10 wks', n: 'A.R.C.', sen: 'From an idea to the App Store. I steered the product, the design, the brand and the AI that wrote the code.' },
  ];
  // each project's row: its catch in a sentence, then its numbers (his 18 Dec "a mix of this and what was there before
  // with the dense stats"), minus the ones that only make sense inside the study
  const OWNER = [
    [/^sally|^you-by-sally|^cosmo-prof/, 'Sally Beauty', 'sally-os', 'The email in your inbox, the homepage and the sign in the store now start from one brief.', [['79.5M views', 'in a week for You By Sally'], ['5x', 'the work'], ['Hundreds of hours', 'back every month'], ['15 minutes', 'to draft the December campaign']]],
    [/^nordstrom|^loved-by-nordstrom/, 'Nordstrom', 'loved-by-nordstrom', 'Every customer could get different stories, and the site still felt like Nordstrom.', [['$1.7M', 'in added demand'], ['4%', 'more conversion'], ['12%', 'more adds to bag in four weeks']]],
    [/^ivy-park/, 'Ivy Park by Beyoncé', 'ivy-park', 'Nordstrom kept building pages from the launch design for two more years.'],
    [/^neiman-marcus/, 'Neiman Marcus', 'neiman-marcus', 'InSite ran hundreds of stories, and no two were alike.'],
    [/^robert-rodriguez/, 'Robert Rodriguez x Neiman’s', 'robert-rodriguez', 'A wink at the ’80s mall portrait gave one afternoon of shooting enough character for a full campaign.'],
    [/^arc$/, 'A.R.C.', 'arc', 'The app shows you the gap in your insurance before you need to make a claim.'],
    [/^dsc$/, 'Dallas Sport Collective', 'dsc', 'One app replaced the texts, emails and phone messages the gym was running on.', [['One sentence', 'schedules a month']]],
    [/^sizzle$/, 'Faux Reel', 'sizzle', 'A team can turn the images it already has into a sizzle reel, with no shoot.'],
    [/^hill-country|^fairview|^chalet|^floor-and-decor/, 'Homes', 'hill-country-kitchen', 'I see a house through from the first layout to the last piece installed.'],
    [/^black-white-type|^branding-graphics/, 'Print and branding', 'black-white-type', 'Every cover, poster and logo was made for one brand or one story.'],
    [/^about:/, 'PetSmart', null, 'New page patterns, email templates and AI-assisted photography sped up the everyday work.'],
    [/^\0$/, 'This site', null, 'I design and build reckon.house myself, and it’s where I try new ideas first.', [['Awwwards Honors', 'July 2026']]],
    // two that aren't projects, mixed in among them (his "mix in the vercel and awwwards into the list") (his 19 Dec: the Vercel year in review, "top 3 percent of vercel deployers ... this should go
    // somewhere", and "i totally forgot but i [got] an awwwards honors"); their chips are written here, not entries
    [/^\0$/, 'Shipping', null, 'I ship small changes all the time, and this year Vercel noticed.', [['1,336', 'deployments in 2026'], ['Top 3%', 'of Vercel deployers'], ['20', 'projects created']]],
    // something about him, last (his 19 Dec "5 years in a row i was a top 100 jack white listener ... might be a fun way
    // to mix in some interesting things about me")
    [/^\0$/, 'Spotify Wrapped', null, 'I’ve been one of Jack White’s top 100 listeners five years running. I’ve made the list for The White Stripes, The Dead Weather and The Raconteurs too.', [['5 years', 'in a row'], ['Top 100', 'Jack White listener'], ['3', 'more of his bands']]],
  ];
  const SKIP = new Set(['fig/1440-wide', 'fig/1080-square', 'fig/2-wks', 'fig/weeks-9-10', 'fig/10-weeks', 'fig/4x6', 'fig/45-degree', 'fig/two-week',
    'fig/400-000', 'fig/200-000-280-000', 'fig/five-years', 'fig/50-000', 'fig/73-items', 'fig/30-minutes', 'fig/128-192-hours', 'fig/four-years', 'fig/2-000-store',
    // counts that fill a row without saying anything (his 24 Dec "does this number actually have meaning or is it filler")
    'fig/20-40-hours', 'fig/8-000', 'fig/300-000-items', 'fig/50-70', 'fig/40-hours', 'fig/thirteen-categories', 'fig/49-630', 'fig/four-months', 'fig/four-channels', 'fig/six-trainers',
    'fig/eleven-programs', 'fig/seven-days', 'fig/eleven-tools', 'fig/four-setups', 'fig/four-materials', 'fig/four-finishes', 'fig/eight-feet', 'fig/six-shapes', 'fig/twelve-months',
    'fig/four-weeks', 'fig/two-years', 'fig/five-clients', 'fig/60', 'fig/twelve-tiles', 'fig/five-logos']);
  // what each number is, so none of them stands bare, and whose row it belongs in when two could have it
  const SAY = { 'fig/1-5m': ['$1.5M+', 'saved a year'], 'fig/27': ['27%', 'more efficient with a new way of working'], 'fig/three-minutes': ['3 minutes', 'for a deck that took half a day'], 'fig/2-000-stores': ['2,000+', 'stores'],
    'fig/3m': ['$3M', 'saved by a new CMS'], 'fig/22': ['22%', 'more engagement'], 'fig/35': ['35%', 'less time to get a page live'], 'fig/eight-years': ['8 years', 'leading digital design'],
    'fig/six-weeks': ['6 weeks', 'from concept to live'], 'fig/two-weeks': ['2 weeks', 'to build the page'], 'fig/95': ['95%', 'sold in days'], 'fig/four-photographs': ['4 portraits', 'filled every layout'],
    'fig/ten-weeks': ['10 weeks', 'to the App Store'], 'fig/2-hours': ['2 hours', 'to document a 16-room house'], 'fig/4-8kb': ['4.8KB', 'for the whole player'],
    'fig/1-3m': ['$1-3M', 'custom homes'], 'fig/400-square-feet': ['400 sq ft', 'of one marble, cut three ways'], 'fig/16-feet': ['16 feet', 'of sliding glass'], 'fig/30': ['30%', 'more creative output'],
    'fig/four-album-covers': ['4 album covers', 'from folk to a DJ'] };
  const AT = (e) => { const i = Object.keys(SAY).indexOf(e.key); return i < 0 ? 99 : i; };
  const ROW = { 'fig/six-weeks': 'Ivy Park by Beyoncé', 'fig/35': 'Nordstrom', 'fig/1-3m': 'Homes' };
  B.figures = (H) => {
    const all = H.T.figures.concat(H.T.figureLeads || []), E = (k) => all.find((e) => e.key === k) || H.T.work.find((e) => e.key === k);
    const link = (f, cls, inner) => (f.k && E(f.k) ? H.en(E(f.k), cls, inner) : `<span class="${cls}">${inner}</span>`);
    const board = (f, i) => `<div class="td-fb od-fb rw"><div class="td-bd od-bd" aria-hidden="true"><canvas class="od-cv" data-w="${H.esc(f.w)}" data-i="${i}"></canvas></div>
      ${link(f, 'td-fv od-fv', `<b>${H.esc(f.n)}</b>`)}<p class="sen">${H.esc(f.sen)}</p></div>`;
    const says = (e) => (SAY[e.key] ? `<b>${H.esc(SAY[e.key][0])}</b> <em>${H.esc(SAY[e.key][1])}</em>` : H.figure(e));
    const ownerOf = (e) => { if (ROW[e.key]) return OWNER.find((o) => o[1] === ROW[e.key]); const k = e.studies.find((x) => !x.startsWith('about:')) || e.studies[0] || ''; return OWNER.find(([re]) => re.test(k)); };
    const groups = new Map(OWNER.map((o) => [o[1], { o, list: [] }])), seen = new Set();
    all.forEach((e) => { if (seen.has(e.key) || SKIP.has(e.key) || BOARDS.some((b) => b.k === e.key)) return; seen.add(e.key); const o = ownerOf(e); if (o) groups.get(o[1]).list.push(e); });
    const row = ({ o, list }) => `<div class="ol-fr od-r rw">${o[2] && H.S(o[2]) ? H.th(o[2], 'ol-fp') : '<i class="ol-fp ol-fp0"></i>'}<b class="ol-fn">${H.esc(o[1])}</b>
      <div class="od-c">${o[3] ? `<p class="od-s">${H.esc(o[3])}</p>` : ''}${list.length || o[4] ? `<div class="ol-fl">${list.sort((a, b) => AT(a) - AT(b)).map((e) => H.en(e, 'ol-fi', says(e))).join('')}${(o[4] || []).map(([n, l]) => `<span class="ol-fi od-own"><b>${H.esc(n)}</b> <em>${H.esc(l)}</em></span>`).join('')}</div>` : ''}</div></div>`;
    return `<div class="td-b td-bf od"><p class="ol-lead rw"><b>${H.esc(LEAD)}</b></p><div class="td-fl">${BOARDS.map(board).join('')}</div><div class="ol-figs od-rows">${[...groups.values()].filter((g) => g.o[3] || g.list.length).map(row).join('')}</div></div>`;
  };

  // the boards roll like a slot machine, then land; now and then one rolls again
  const D = () => LOOKS.dotkit, still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const scramble = (w) => w.replace(/[0-9]/g, () => String(Math.floor(Math.random() * 10)));
  const run = (t) => {
    if (t._od) return; const cvs = [...t.querySelectorAll('.od-cv')]; if (!cvs.length) return;
    const timers = (t._od = []), later = (f, ms) => timers.push(setTimeout(f, ms));
    const rolls = cvs.map((cv) => {
      const bd = cv.parentElement, P = 3, cols = Math.floor(bd.clientWidth / P), rows = Math.floor(bd.clientHeight / P); if (!cols || !rows) return null;
      const paint = (w) => D().paint(cv, cols, rows, P, D().cells(w, cols, rows, { fit: true, w: 700 }).on, D().css(t, '--on'), D().css(t, '--faint'));
      return () => {
        if (still) { paint(cv.dataset.w); return; }
        let n = 0; cv.style.opacity = '0.45';
        const spin = () => { if (n++ < 12) { paint(scramble(cv.dataset.w)); later(spin, 60 + n * 9); } else { cv.style.opacity = '1'; paint(cv.dataset.w); } };
        spin();
      };
    });
    rolls.forEach((r, i) => r && later(r, 250 + i * 260));
    if (!still) { const again = () => { const r = rolls[Math.floor(Math.random() * rolls.length)]; if (r) r(); later(again, 5200); }; later(again, 6000); }
  };
  const stop = (t) => { (t._od || []).forEach(clearTimeout); t._od = null; };
  const hook = () => {
    const BX = window.BX; if (!BX || !BX.tiles) return setTimeout(hook, 200);
    BX.tiles.filter((t) => t.dataset.g === 'figures').forEach((t) => {
      const go = () => (t.classList.contains('open') ? setTimeout(() => run(t), 450) : stop(t));
      new MutationObserver(go).observe(t, { attributes: true, attributeFilter: ['class'] }); go();
    });
  };
  addEventListener('DOMContentLoaded', hook);
})();
