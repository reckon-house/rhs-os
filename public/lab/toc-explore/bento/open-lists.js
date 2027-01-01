/* The opened Tools and Figures cards' lists (28 Nov 2026), his "these two open cards are identical and actually kind of
   hard to make sense of ... maybe we think about something else for the list sections of these?". The two cards had
   the same six-across grid of loose words. Each list now says what holds it together:

   Tools   in six groups by what the tool is for (Design, Spaces, Camera, Build, AI, Systems), each under one of the
           bento's coloured knobs, the most used first; the ones used once are in grey
   Figures by the client or project they come from (Nordstrom, Sally Beauty, A.R.C. ...), a row each with its picture,
           so "eight years" or "22%" sits next to the name it belongs to

   The tops of both cards (the Claude Code ticker, the four lead boards) are as they were. ?lists=old brings back the
   grids. Loaded after td.js, before bento.js draws the cards. */
(function () {
  if (!window.LOOKS || !LOOKS.defs.td || !LOOKS.defs.td.bodies) return;
  if (new URLSearchParams(location.search).get('lists') === 'old') return;
  const B = LOOKS.defs.td.bodies, tools0 = B.tools, figs0 = B.figures;
  const KN = (n) => `--b:var(--b${n});--bt:var(--t${n})`;

  // what each tool is for (the grouping is a reading of the list, not a claim from a study)
  const TOOL_GROUPS = [
    ['Design', ['tool/photoshop', 'tool/illustrator', 'tool/indesign', 'tool/adobe-creative-suite', 'tool/figma', 'tool/sketch', 'tool/invision', 'tool/satoshi']],
    ['Spaces', ['tool/autocad', 'tool/sketchup', 'tool/hand-rendering']],
    ['Camera', ['tool/camera', 'tool/studio-photography', 'tool/capture-one', 'tool/fuji-x-t30-35mm-prime', 'tool/photography-licensing']],
    ['Build', ['tool/html-css-js', 'tool/css', 'tool/react', 'tool/next-js', 'tool/typescript', 'tool/python', 'tool/streamlit', 'tool/custom-components', 'tool/vercel', 'tool/railway', 'tool/supabase', 'tool/oauth-2-0', 'tool/playwright']],
    ['AI', ['tool/claude-chatgpt', 'tool/perplexity', 'tool/model-context-protocol', 'tool/perceptron-mk1']],
    ['Systems', ['tool/nordstrom-cms', 'tool/editorial-systems', 'tool/asset-library']],
  ];
  B.tools = (H) => {
    const html = tools0(H), i = html.indexOf('<div class="td-keys">'); if (i < 0) return html;
    const lead = new Set([H.T.toolLeads.cards[0].key, ...H.T.toolLeads.bars]), seen = new Set();
    const byKey = new Map(H.T.tools.map((e) => [e.key, e]));
    // match the groups to the site's keys by label too, so a key spelled differently still lands
    const find = (k) => byKey.get(k) || H.T.tools.find((e) => e.key.replace(/[^a-z0-9]/g, '') === k.replace(/[^a-z0-9]/g, ''));
    const groups = TOOL_GROUPS.map(([name, ks]) => [name, ks.map(find).filter((e) => e && !lead.has(e.key) && !seen.has(e.key) && seen.add(e.key))]);
    const rest = H.T.tools.filter((e) => !lead.has(e.key) && !seen.has(e.key));
    if (rest.length) groups[3][1].push(...rest);
    const col = ([name, list], gi) => `<div class="ol-tg rw"><div class="ol-th"><i class="bu" style="${KN(gi + 1)}">${H.esc(name[0])}</i><b>${H.esc(name)}</b></div>
      ${list.sort((a, b) => b.count - a.count || a.label.localeCompare(b.label)).map((e) => H.en(e, 'ol-ti' + (e.count > 1 ? '' : ' once'), H.esc(e.label))).join('')}</div>`;
    return html.slice(0, i) + `<div class="ol-tools">${groups.filter((g) => g[1].length).map(col).join('')}</div></div>`;
  };

  // which client or project a study belongs to, for the Figures rows
  const OWNER = [
    [/^nordstrom|^loved-by-nordstrom/, 'Nordstrom', 'nordstrom-personalization'],
    [/^ivy-park/, 'Ivy Park by Beyoncé', 'ivy-park'],
    [/^sally|^you-by-sally|^cosmo-prof/, 'Sally Beauty', 'sally-os'],
    [/^arc$/, 'A.R.C.', 'arc'],
    [/^dsc$/, 'Dallas Sport Collective', 'dsc'],
    [/^robert-rodriguez/, 'Robert Rodriguez x Neiman’s', 'robert-rodriguez'],
    [/^sizzle$/, 'Faux Reel', 'sizzle'],
    [/^hill-country|^fairview|^chalet|^floor-and-decor/, 'Homes', 'hill-country-kitchen'],
    [/^black-white-type|^branding-graphics/, 'Print and branding', 'black-white-type'],
    [/^about:/, 'Career', null],
  ];
  const ownerOf = (e) => { const s = e.studies.find((k) => !k.startsWith('about:')) || e.studies[0] || ''; return OWNER.find(([re]) => re.test(s)) || ['', 'Other', null]; };
  B.figures = (H) => {
    const html = figs0(H), i = html.indexOf('<div class="td-fc">'); if (i < 0) return html;
    const lead = new Set(H.T.figureLeads.map((e) => e.key)), rows = new Map();
    H.T.figures.filter((e) => !lead.has(e.key)).forEach((e) => { const o = ownerOf(e); if (!rows.has(o[1])) rows.set(o[1], { o, list: [] }); rows.get(o[1]).list.push(e); });
    const order = OWNER.map((o) => o[1]).concat(['Other']);
    const row = ({ o, list }) => `<div class="ol-fr rw">${o[2] && H.S(o[2]) ? H.th(o[2], 'ol-fp') : '<i class="ol-fp ol-fp0"></i>'}<b class="ol-fn">${H.esc(o[1])}</b>
      <div class="ol-fl">${list.map((e) => H.en(e, 'ol-fi', H.figure(e))).join('')}</div></div>`;
    /* a lead-in above the figures (3 Dec 2026, his "do we need a little lead in of what these numbers are and why we're
       even displaying them? what's the significance to someone and how does it sell me?"): ink for what they are,
       grey for where they come from. ?lead=2 and ?lead=3 are the other drafts. */
    const LEADS = [
      // plainer (3 Dec 2026, his "it does sound a little AI ... can it just be plain english a little more?")
      ['I like knowing whether a project actually worked, so I keep track of what changed after it shipped.', 'Every figure comes from a project you can open.'],
      ['Every number here comes from shipped work.', 'Time saved, money saved, people reached, and the project behind each one.'],
      ['Measured results from client and product work.', 'Hover any figure to see the project it came from.'],
    ];
    const L = LEADS[(+new URLSearchParams(location.search).get('lead') || 1) - 1] || LEADS[0];
    const leadHtml = `<p class="ol-lead rw"><b>${H.esc(L[0])}</b> <span>${H.esc(L[1])}</span></p>`;
    const top = html.indexOf('<div class="td-fl">');
    const withLead = top < 0 || new URLSearchParams(location.search).get('lead') === '0' ? html : html.slice(0, top) + leadHtml + html.slice(top);
    const j = withLead.indexOf('<div class="td-fc">');
    return withLead.slice(0, j) + `<div class="ol-figs">${[...rows.values()].sort((a, b) => order.indexOf(a.o[1]) - order.indexOf(b.o[1])).map(row).join('')}</div></div>`;
  };
  /* Range (29 Nov 2026), his "with the range card we should probably take the opportunity to show images here vs just
     lists/text. maybe highlighting a handful...it could be a list with a handful or larger cards mixed in - masonry or
     bento style almost": eight capabilities as picture tiles of mixed sizes, each showing one study it runs through, then
     the other 55 as a running list. A tile is the capability's entry, so it hovers and opens like its word. */
  const caps0 = B.capabilities;
  const FEAT = [ // [capability, study for its picture, size: big 2x2, wide 2x1, tall 1x2, one 1x1]
    ['cap/art-direction', 'robert-rodriguez', 'big'],
    ['cap/ai-strategy', 'sally-os', 'one'],
    ['cap/ai-integration', 'dsc', 'one'],
    ['cap/interior-design', 'hill-country-kitchen', 'tall'],
    ['cap/engineering-ai-assisted', 'arc', 'wide'],
    ['cap/creative-direction', 'ivy-park', 'tall'],
    ['cap/ecommerce-design', 'jeffrey-ecommerce', 'wide'],
    ['cap/product-design', 'sizzle', 'wide'],
  ];
  B.capabilities = (H) => {
    const feat = FEAT.map(([k, st, sz]) => [H.T.capabilities.find((e) => e.key === k), st, sz]).filter(([e, st]) => e && H.S(st));
    if (feat.length < 4) return caps0(H);
    const fk = new Set(feat.map(([e]) => e.key));
    const rest = H.T.capabilities.filter((e) => !fk.has(e.key)).sort((a, b) => b.count - a.count || a.label.localeCompare(b.label));
    const pic = (st, sz) => { const s = H.S(st), src = sz === 'one' ? H.sm(s.pic) : (s.pic2 || s.pic); return `<img class="oc-im" alt="" loading="lazy" src="${H.esc(src)}">`; };
    // the label sits under the picture, as on the opened Work card, not on it (29 Nov 2026, his "this is the only
    // section with type on an image which feels off - let's pull it off/below")
    const tile = ([e, st, sz]) => H.en(e, `oc-t oc-${sz} rw`, `<span class="oc-pic">${pic(st, sz)}</span><span class="oc-l"><b>${H.esc(e.label)}</b><em>${H.esc(H.S(st).title)}</em></span>`);
    /* the other 55 in groups, each a small bar chart (his "other lists we have now are more structured ... can we look at
       something like that for range too? is there a way to give it graph or chart feel as well?"): a row a capability,
       its bar as many dots as projects it runs through, the closed card's dot rows at chart size. The groups are a
       reading of the list, like the Tools groups */
    const GROUPS = [
      ['Brand and type', /^(graphic-design|brand-design|typography|brand-system|logo-design|brand-identity|typography-design|brand-development|logo-system|naming|poster-design|pattern-design|apparel-graphics|album-art)$/],
      ['Digital and product', /^(digital-design|visual-design|design-systems|web-design|email-web-templates|ux-design|experience-design|ux-architecture|product-applications|email-design|homepage-design)$/],
      ['Campaigns and photo', /^(photo-direction|photography-direction|campaign-design|campaign-direction|colorway-development|product-photography-direction|story-development|retail-signage|photo-compositing|photography)$/],
      ['Spaces', /^(art-selection|construction-documentation|finish-coordination|finish-selection|fixture-selection|fixture-sourcing|furniture-curation|material-selection|material-specification|space-planning|exterior-direction)$/],
      ['Content and strategy', /^(copywriting|content-strategy|digital-strategy|editorial-design|editorial-templates|go-to-market-strategy|product-management)$/],
      ['Build', /^(engineering|full-stack-engineering)$/],
    ];
    const MAXK = Math.max(...H.T.capabilities.map((e) => e.count));
    const groups = GROUPS.map(([name, re]) => [name, rest.filter((e) => re.test(e.key.slice(4)))]);
    const placed = new Set(groups.flatMap((g) => g[1].map((e) => e.key))), loose = rest.filter((e) => !placed.has(e.key));
    if (loose.length) groups.push(['More', loose]);
    const row = (e) => `<div class="oc-r">${H.en(e, 'oc-w', H.esc(e.label))}<i class="oc-bar" style="--k:${e.count};--m:${MAXK}" aria-hidden="true"><b></b></i></div>`;
    const group = ([name, list], gi) => `<div class="oc-g rw"><div class="ol-th"><i class="bu" style="${KN((gi % 6) + 1)}">${H.esc(name[0])}</i><b>${H.esc(name)}</b></div>${list.map(row).join('')}</div>`;
    return `<div class="td-b td-bc ol-caps"><div class="oc-grid">${feat.map(tile).join('')}</div>
      <div class="oc-groups">${groups.filter((g) => g[1].length).map(group).join('')}</div></div>`;
  };


  /* a plain lead-in on every opened card (3 Dec 2026, his "they probably all need a little lead in now that i think
     about it!"), after the Figures one: one sentence, ink then grey, said the way he'd say it */
  const LEADS = { // one plain sentence with the why in it, as the case studies have (30 Dec 2026). Before: firm voice, 13 Dec 2026 (his "confident, but humble and doesnt take it TOO seriously. my bento design is fun")
    lines: ['An app and a kitchen share the same principles: they should be simple to use, and people should want to use them.', ''],
    work: ['My design work runs from strategic thinking and AI development to interiors and art.', ''],
    capabilities: ['Working across this many disciplines keeps an idea from getting lost between the strategy and the build.', ''],
    tools: ['I pick the tool to suit the idea: AutoCAD for a house, a camera for a campaign, Claude Code for an app.', ''],
    credits: ['I’ve worked with some of these names, and others made the pieces that went into the homes I designed.', ''],
    about: ['I like deciding what to make, and I still like making it.', ''],
  };
  /* What I Make opens on a paragraph set like a case study's opening (12 Dec 2026, his "let's try maybe writing a bit
     MORE ... and then style like we do on the case studies so it has a consistent feel"): black then grey, a small
     picture of the work before each sentence. ?flow=0 brings back the one-line lead-in */
  const FLOW = [ // shorter, no pictures (12 Dec 2026, his "2-3 lines total and we drop the images")
    [null, 'I design for screens, stores and homes,', 'and build the apps myself.'],
  ];
  const lines0 = B.lines;
  if (lines0 && new URLSearchParams(location.search).get('flow') === '1') B.lines = (H) => {
    const html = lines0(H), m = /^\s*<div class="td-b[^"]*">/.exec(html);
    if (!m) return html;
    const th = (st) => { const s = H.S(st); return s && s.pic ? `<span class="ol-th"><img alt="" loading="lazy" src="${H.esc(H.sm(s.pic))}"></span>` : ''; };
    const p = FLOW.map(([st, ink, grey]) => `<span class="ol-fs">${th(st)}<b>${H.esc(ink)}</b> <span>${H.esc(grey)}</span></span>`).join(' ');
    return m[0] + `<p class="ol-lead ol-flow rw">${p}</p>` + html.slice(m[0].length);
  };

  /* no headline on an opened card (12 Dec 2026): it only captioned what the card already shows, his "if i'm a user i
     click on the card with a list of categories and we restate there is 6". ?lead=1 brings them back */
  const LEAD_ON = new URLSearchParams(location.search).get('lead') !== '0';
  if (LEAD_ON) Object.entries(LEADS).forEach(([g, [ink, grey]]) => {
    const f = B[g]; if (!f) return;
    B[g] = (H) => {
      const html = f(H), m = /^\s*<div class="td-b[^"]*">/.exec(html);
      if (!m || html.includes('class="ol-lead')) return html;
      return m[0] + `<p class="ol-lead rw"><b>${H.esc(ink)}</b> <span>${H.esc(grey)}</span></p>` + html.slice(m[0].length);
    };
  });
})();
