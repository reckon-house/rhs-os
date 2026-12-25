/* passes one to three: Tidy, Catalogue, Magazine (see op.js) */
(function () {
  const { P, T, esc, S, E, YR, span, name, en, st, img, line, first, FIG, TOOLS, CAPS, CLIENTS, ABOUT, lead } = OP;
  const F = (k) => FIG.find((f) => f.key === 'fig/' + k), feat = T.work.filter((w) => w.featured).map((w) => w.k), rest = T.work.filter((w) => !w.featured).map((w) => w.k);
  const cnt = (n, w = 'project') => `${n} ${w}${n === 1 ? '' : 's'}`;

  /* ── 1 Tidy ─────────────────────────────────────────── */
  const LEADFIG = [['95', '95%', 'of the Ivy Park launch sold within days.'], ['3m', '$3M', 'saved over four years by the new CMS at Nordstrom.'], ['8-hours', '8 hrs', 'or less to catalog a 1,168-item home with A.R.C. By hand it’s 128 or more.'], ['three-minutes', '3 min', 'for an executive deck at Sally Beauty that used to take half a day.']];
  const WHO = [['Nordstrom', 'nordstrom-framework', ['22', '35']], ['Ivy Park by Beyoncé', 'ivy-park', ['six-weeks', 'two-years']], ['A.R.C.', 'arc', ['ten-weeks']], ['Sally Beauty', 'sally-os', ['27', '2-000-stores']], ['Robert Rodriguez x Neiman’s', 'robert-rodriguez', ['four-setups']],
    ['Faux Reel', 'sizzle', ['4-8kb']], ['Homes', 'chalet', ['400-square-feet', '16-feet']], ['PetSmart', null, ['30']]];
  const HOMES = [['hill-country-kitchen', ['crate-barrel', 'rejuvenation', 'vivir-homes', 'haven']], ['hill-country-bath', ['floor-decor', 'kingston-brass', 'rejuvenation']], ['hill-country-living', ['design-within-reach', 'lostine-home']], ['fairview-entry', ['cb2', 'visual-comfort']]];
  const pic8 = [['cap/art-direction', 'robert-rodriguez'], ['cap/ai-strategy', 'sally-os'], ['cap/ai-integration', 'dsc'], ['cap/interior-design', 'hill-country-kitchen'], ['cap/engineering-ai-assisted', 'arc'], ['cap/creative-direction', 'ivy-park'], ['cap/ecommerce-design', 'jeffrey-ecommerce'], ['cap/product-design', 'sizzle']];
  P[1] = {
    lines: () => lead('The kinds of work I do,', 'from sites and apps to campaigns, brands and rooms.') + `<div class="a-lines">${T.lines.map((e) => `<div class="a-l rw">${en(e.key, 'op-l', esc(e.label))}<span class="op-n">${e.count}</span><p>${esc(e.sentence)}</p>
      <div class="a-4">${[e.lead, ...e.studies.filter((k) => k !== e.lead)].slice(0, 3).map((k) => st(k, 'a-p', img(k))).join('')}</div></div>`).join('')}</div>`,
    figures: () => lead('Numbers from the work,', 'and what each one is.') + `<div class="a-bd">${LEADFIG.map(([k, w, s]) => `<div class="rw"><div class="td-bd" aria-hidden="true"><canvas class="td-cv" data-w="${w}"></canvas></div><p>${en('fig/' + k, 'op-b', w)} ${s}</p></div>`).join('')}</div>
      <div class="a-fr">${WHO.map(([n, k, l]) => `<div class="a-fw rw">${k ? st(k, 'op-b', esc(n)) : `<b class="op-b">${n}</b>`}<div>${l.map((x) => { const f = F(x); return `<p>${en(f.key, 'op-b', esc(f.v))} ${esc(f.say)}</p>`; }).join('')}</div></div>`).join('')}</div>`,
    work: () => lead('Every project on the site,', 'with the six I’d show you first up top.') + `<div class="a-w6">${feat.map((k) => st(k, 'a-w rw', `${img(k, '', 1)}<b>${esc(name(k))}</b><em>${esc(S(k).kind)}</em>`)).join('')}</div>
      <div class="a-w25">${rest.map((k) => st(k, 'a-w rw', `${img(k)}<b>${esc(name(k))}</b>`)).join('')}</div>`,
    capabilities: () => lead('The skills behind the work,', 'and how many projects each one is in.') + `<div class="a-c8">${pic8.map(([c, k]) => en(c, 'a-w rw', `${img(k)}<b>${esc(E(c).label.replace(' (AI-assisted)', ''))}</b><em>${esc(name(k))}</em>`)).join('')}</div>
      <div class="a-cg">${CAPS.map(([n, l]) => `<div class="rw"><h4>${n}</h4>${l.map((e) => `<div class="op-r">${en(e.key)}<i>${e.count}</i></div>`).join('')}</div>`).join('')}</div>`,
    tools: () => lead('The tools I use,', 'grouped by what they’re for.') + `<div class="td-tl a-tl rw"><div class="dt-tk td-tk" aria-hidden="true"><canvas class="dt-tc td-tc"></canvas></div><div class="td-tt">${en('tool/claude-code', 'w', 'Claude Code')}<p class="sen">${esc(line('tool/claude-code'))}</p></div></div>
      <div class="a-tg">${TOOLS.map(([n, l]) => `<div class="rw"><h4>${n}</h4>${l.map((e) => en(e.key, 'op-i')).join('')}</div>`).join('')}</div>`,
    credits: () => lead('Clients,', 'and the brands that spotted or featured my work.') + `<div class="a-cl">${CLIENTS.map((c) => { const e = E(c), k = c === 'credit/neiman-marcus' ? 'robert-rodriguez' : e.studies[0]; return `<div class="rw">${en(c, 'a-ci', img(k, '', 1))}${en(c, 'op-l')}<p>${e.studies.length > 1 ? cnt(e.studies.length) : 'The US launch at Nordstrom'}</p></div>`; }).join('')}</div>
      <div class="a-cr">${HOMES.map(([k, l]) => `<div class="a-k rw">${st(k, 'a-kp', img(k))}<div><p class="a-kn">${l.map((c) => en('credit/' + c, 'op-b')).join(', ')}</p><p>${esc(name(k))}</p></div></div>`).join('')}</div>`,
    about: () => lead('A little about me', 'and how I like to work.') + `<div class="a-ab">${T.about.map((e) => `<div class="a-a rw">${en(e.key, 'op-d')}<p>${esc(e.lede)}</p></div>`).join('')}</div>`,
  };

  /* ── 2 Catalogue ─────────────────────────────────────── */
  const well = (k, more = '') => `<aside class="b-well rw"><div class="b-pic">${img(k, '', 1)}</div><p class="b-say"></p>${more}</aside>`;
  const row = (cls, k, cells, attr = '') => `<div class="b-r ${cls} rw" tabindex="0"${k ? ` data-w="${k}"` : ''}${attr}>${cells.map((c) => `<span>${c}</span>`).join('')}</div>`;
  const head = (cls, l) => `<div class="b-r b-h ${cls} rw">${l.map((c) => `<span>${c}</span>`).join('')}</div>`;
  const byNew = [...YR].reverse();
  const follow = (sel, show) => (r) => { const rows = [...r.querySelectorAll(sel)], go = (x) => { if (!x || x.classList.contains('cur')) return; rows.forEach((y) => y.classList.toggle('cur', y === x)); show(r, x); };
    ['pointerover', 'focusin'].forEach((n) => r.addEventListener(n, (e) => go(e.target.closest(sel)))); go(r.querySelector('.o-at') || rows[0]); };
  const swap = (r, k) => { const b = r.querySelector('.b-pic'), n = new Image(); n.alt = ''; n.src = S(k).pic2 || S(k).pic; const put = () => { b.replaceChildren(n); }; if (n.complete) put(); else { n.onload = put; } };
  const wellShow = (say) => (r, x) => { const k = x.dataset.w; if (k) swap(r, k); const p = r.querySelector('.b-say'); if (p) p.innerHTML = say(x, k); };
  P[2] = {
    lines: () => head('b-lr', ['Work', 'What it covers', 'Projects', 'Made']) + T.lines.map((e) => row('b-lr', '', [en(e.key, 'op-l', esc(e.label)), esc(e.sentence), e.count, span(e.studies)])).join('')
      + `<div class="b-key"><p class="b-say"></p><div class="b-strip"></div></div>`,
    figures: () => head('b-fr', ['Figure', 'What it is', 'Where', 'Year']) + FIG.map((f) => row('b-fr', '', [en(f.key, 'op-b', esc(f.v)), esc(f.say), f.k ? st(f.k, '', esc(f.who)) : esc(f.who), f.y])).join(''),
    work: () => `<div class="b-two"><div>${head('b-wr', ['Year', 'Project', 'Kind'])}${byNew.map((s, i) => row(s.k === 'sally-os' ? 'b-wr o-at' : 'b-wr', s.k, [i && byNew[i - 1].year === s.year ? '' : s.year, st(s.k), esc(s.kind)])).join('')}</div>${well('sally-os')}</div>`,
    capabilities: () => `<div class="b-key o-top"><p class="b-say"></p><div class="b-strip"></div></div><div class="b-ix">${[...T.capabilities].sort((a, b) => a.label.localeCompare(b.label)).map((e) => `<div class="op-r b-c rw" tabindex="0" data-c="${e.key}">${en(e.key)}<i>${e.count}</i></div>`).join('')}</div>`,
    tools: () => `<div class="b-key o-top"><p class="b-say"></p></div><div class="b-tt">${TOOLS.map(([n, l]) => `<div class="b-tg"><h4 class="rw">${n}</h4>${l.map((e) => `<div class="b-t rw" tabindex="0" data-c="${e.key}">${en(e.key)}<span>${e.count}</span><span>${span(e.studies)}</span></div>`).join('')}</div>`).join('')}</div>`,
    credits: () => `<div class="b-two"><div>${head('b-cr', ['Name', 'Project', 'Year'])}${[...T.credits].sort((a, b) => b.count - a.count || a.label.localeCompare(b.label)).map((e) => row('b-cr', e.studies[0], [en(e.key, 'op-b'), e.studies.map((k) => st(k)).join(', '), span(e.studies)])).join('')}</div>${well('nordstrom-personalization')}</div>`,
    about: () => [['Work', en('about/about', '', esc(E('about/about').lede))], ['Design', en('about/design', '', 'Twenty years of experience design and creative direction, across digital products, stores and homes')], ['Worked for', 'Neiman Marcus, JCPenney, Nordstrom, At Home, PetSmart, Sally Beauty'],
      ['Longest stay', 'Eight years at Nordstrom, directing a team of 27 across site, email and apps'], ['Process', en('about/process', '', 'How things get made inside a big company, and putting new ways of working into practice')], ['AI', en('about/ai', '', 'I build the tools as much as the output')],
      ['Built', `${st('arc')}, ${st('sally-os')}, ${st('dsc')} and ${st('sizzle')}`], ['Homes', 'A couple of years of custom homes, on $1-3M builds'], ['Recognition', 'Awwwards Honors for this site, and Designer of the Quarter at Floor & Decor, 2023'],
      ['Degree', 'Management information systems'], ['First job', 'A six-person startup, running the marketing and writing the front end for a custom CMS'], ['Reading', en('about/signal', '', 'Signal, the AI news I read and what I make of it')]].map(([a, b]) => row('b-ar', '', [a, b])).join(''),
    live: {
      lines: follow('.b-lr:not(.b-h)', (r, x) => { const e = E(x.querySelector('.en').dataset.key); r.querySelector('.b-say').textContent = `${e.label}, ${cnt(e.count)}`; r.querySelector('.b-strip').innerHTML = e.studies.map((k) => st(k, '', img(k))).join(''); }),
      figures: follow('.b-fr:not(.b-h)', () => {}),
      work: follow('.b-wr:not(.b-h)', wellShow((x, k) => `<b>${esc(name(k))}.</b> ${esc(S(k).fact)}`)),
      capabilities: follow('.b-c', (r, x) => { const e = E(x.dataset.c); r.querySelector('.b-say').innerHTML = `<b>${esc(e.label)}</b> ${cnt(e.count)}, ${span(e.studies)}`; r.querySelector('.b-strip').innerHTML = e.studies.map((k) => st(k, '', img(k))).join(''); }),
      tools: follow('.b-t', (r, x) => { const e = E(x.dataset.c); r.querySelector('.b-say').innerHTML = `<b>${esc(e.label)}.</b> ${esc(line(e.key))}`; }),
      credits: follow('.b-cr:not(.b-h)', wellShow((x, k) => `<b>${esc(name(k))}.</b> ${esc(S(k).fact)}`)),
      about: follow('.b-ar', () => {}),
    },
  };

  /* ── 3 Magazine ──────────────────────────────────────── */
  const say = { lines: { digital: ['sites, stores and platforms', 'nordstrom-personalization'], app: ['native tools and AI products', 'arc'], systems: ['design systems and internal tools', 'sally-os'], creative: ['campaigns for international brands', 'robert-rodriguez'], branding: ['marks, type and patterns', 'j-christianson'], interiors: ['rooms, down to the hardware', 'hill-country-kitchen'] } };
  const ph = (id) => { const [w, k] = say.lines[id]; return en('line/' + id, 'c-ph', `<span class="c-in">${img(k)}</span>${w}`); };
  const story = (k, cls) => st(k, 'c-s rw ' + cls, `${img(k, '', 1)}<b>${esc(name(k))}</b><p>${esc(S(k).fact)}</p>`);
  P[3] = {
    lines: () => `<p class="c-big rw">I make ${ph('digital')}, ${ph('app')}, ${ph('systems')}, ${ph('creative')}, ${ph('branding')}, and ${ph('interiors')}.</p>
      <div class="c-six">${T.lines.map((e) => `<div class="rw">${en(e.key, 'op-b', esc(e.label))}<p>${cnt(e.count)}</p></div>`).join('')}</div>`,
    figures: () => `<div class="c-hero rw">${en('fig/95', 'c-num', '95<small>%</small>')}<p class="op-l"><b>of Ivy Park by Beyoncé sold within days.</b> <span>I led the US digital launch at Nordstrom, six weeks from concept to live.</span></p></div>
      <div class="c-3">${[['fig/three-minutes', '3 min', 'An executive deck at Sally Beauty used to take half a day of a designer’s time. Now it’s one click.'], ['fig/3m', '$3M', 'I worked with engineering to roll out a new CMS at Nordstrom. It saved this over four years.'], ['fig/8-hours', '8 hrs', 'A.R.C. catalogs a 1,168-item home in under a day’s work. By hand it’s an estimated 128 to 192 hours.']].map(([k, v, s]) => `<div class="rw">${en(k, 'op-d', v)}<p>${s}</p></div>`).join('')}</div>
      <p class="c-run rw"><b>Also</b> ${FIG.filter((f) => !['fig/95', 'fig/three-minutes', 'fig/3m', 'fig/8-hours', 'fig/six-weeks'].includes(f.key)).slice(0, 8).map((f) => `${en(f.key, 'op-b', esc(f.v))} ${esc(f.say)}${f.who ? ` (${esc(f.who)})` : ''}`).join('. ')}.</p>`,
    work: () => `${st('sally-os', 'c-lead rw', `${img('sally-os', '', 1)}<b class="op-d">Sally Marketing OS</b><p class="op-l">${esc(S('sally-os').rest)}</p>`)}
      <div class="c-pair">${story('robert-rodriguez', 'w7')}${story('ivy-park', 'w5')}</div><div class="c-pair">${story('arc', 'w5')}${story('hill-country-kitchen', 'w7')}</div>
      <div class="c-toc"><h4 class="rw">Also in the work</h4><div>${T.work.filter((w) => !['sally-os', 'robert-rodriguez', 'ivy-park', 'arc', 'hill-country-kitchen'].includes(w.k)).map((w) => `<div class="op-r rw">${st(w.k)}<i>${S(w.k).year}</i></div>`).join('')}</div></div>`,
    capabilities: () => `<p class="c-big rw">I do the strategy, the design and the code, <span>sometimes all on one project.</span></p>
      <div class="c-3 c-ess">${[['cap/ai-strategy', 'sally-os'], ['cap/creative-direction', 'robert-rodriguez'], ['cap/interior-design', 'chalet']].map(([c, k]) => `<div class="rw">${en(c, 'c-im', img(k, '', 1))}${en(c, 'op-l')}<p>${esc(line(c))}</p></div>`).join('')}</div>
      <div class="c-runs">${CAPS.map(([n, l]) => `<p class="rw"><b>${n}</b> ${l.map((e) => en(e.key)).join(', ')}</p>`).join('')}</div>`,
    tools: () => `<p class="c-big rw">${en('tool/claude-code', '', 'Claude Code')} is where I build. <span>A.R.C., Sally Marketing OS, Dallas Sport Collective and Faux Reel all came out of it.</span></p>
      <div class="c-3">${['claude', 'gemini', 'perceptron-mk1'].map((k) => `<div class="rw">${en('tool/' + k, 'op-l')}<p>${esc(line('tool/' + k))}</p></div>`).join('')}</div>
      <div class="c-runs">${TOOLS.map(([n, l]) => `<p class="rw"><b>${n}</b> ${l.filter((e) => !['tool/claude-code', 'tool/claude', 'tool/gemini', 'tool/perceptron-mk1'].includes(e.key)).map((e) => en(e.key)).join(', ')}</p>`).join('')}</div>`,
    credits: () => `<div class="c-mast"><div class="b-pic rw">${img('nordstrom-personalization', '', 1)}</div><div class="c-names">${[...CLIENTS.map(E), ...T.credits.filter((e) => !CLIENTS.includes(e.key))].map((e, i) => en(e.key, 'c-nm rw' + (i < 3 ? ' k' : ''), esc(e.label), ` data-w="${e.studies[0]}"`)).join('')}</div></div><p class="b-say c-cap rw"></p>`,
    about: () => `<p class="c-big rw">${en('about/about', '', 'I can work across an organization,')} <span>or take something new with no structure and make something of it.</span></p>
      <div class="c-2">${['design', 'process', 'ai'].map((k) => `<div class="rw">${en('about/' + k, 'op-l')}<p>${esc(ABOUT[k][0])}</p></div>`).join('')}<div class="rw">${en('about/signal', 'op-l')}<p>${esc(E('about/signal').lede)}</p></div></div>`,
    live: { credits: follow('.c-nm', (r, x) => { const k = x.dataset.w; swap(r, k); r.querySelector('.b-say').innerHTML = `<b>${esc(name(k))}.</b> ${esc(S(k).fact)}`; }) },
  };
  Object.assign(OP, { follow, swap, cnt });
})();
