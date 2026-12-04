/* av-scale "Display": builds the eight spreads from window.TOC, then wires
   the hover (kit/xref.js) and the right side (kit/stage.js). */
(function () {
  const T = window.TOC, toc = document.getElementById('toc');
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const sup = (n) => `<sup>${n}</sup>`;
  const E = (e, cls, inner) => `<a class="e ${cls || ''}" data-key="${e.key}">${inner != null ? inner : esc(e.label) + sup(e.count)}</a>`;
  const folio = (left, right, pg) => `<div class="folio c">${left}<span><span class="pg">${pg} / 8</span>${right}</span></div>`;
  const byKey = (g) => Object.fromEntries(T[g].map((e) => [e.key, e]));
  const workBy = Object.fromEntries(T.work.map((w) => [w.k, w]));
  const leadText = (k) => { const f = T.featuredStudies.find((x) => x.k === k); return f ? f.text : T.studies[k].fact; };
  const pad = (i) => String(i).padStart(2, '0');
  let h = '';

  // 1 · What I Make
  h += `<section class="sp sp-make">
    ${folio(`<span class="mark">${esc(T.mark)}</span>`, `What I Make<span class="n">6</span>`, '01')}
    <h1 class="giant g-make c">What<br>I<br>Make</h1>
    <ol class="leads">${T.lines.map((l, i) => {
      const s = T.studies[l.lead], w = workBy[l.lead];
      return `<li><span class="num">${pad(i + 1)}</span><div>
        ${E(l, 'line')}
        <p class="sent c">${esc(l.sentence)}</p>
        <figure><img class="c" src="${esc(s.pic)}" width="${s.picW}" height="${s.picH}" alt="" loading="lazy">
          <figcaption>${E(w, '', esc(w.label))}<span class="kind c">${esc(s.kind)} ${s.year}</span><p class="c">${esc(leadText(l.lead))}</p></figcaption></figure>
      </div></li>`; }).join('')}</ol>
  </section>`;

  // 2 · Work
  h += `<section class="sp sp-work">
    ${folio('', `Work<span class="n">31</span>`, '02')}
    <div class="giant g-work c">31</div>
    <div class="worklist">${T.work.map((w) => { const s = T.studies[w.k];
      return `<div class="wrow">${E(w, '', esc(w.label))}<span class="yr c">${s.year}</span><span class="kind c">${esc(s.kind)}</span></div>`; }).join('')}</div>
  </section>`;

  // 3 · Years
  h += `<section class="sp sp-years">
    ${folio('', `Years<span class="n">14</span>`, '03')}
    <div class="rot c">Years</div>
    <ol class="years">${T.years.map((y) => `<li><span class="cnt c">${y.count}</span>${E(y, '', esc(y.label))}</li>`).join('')}</ol>
  </section>`;

  // 4 · About: one lede as the pull quote, the others small
  const ab = byKey('about'), Q = ab['about/ai'];
  h += `<section class="sp sp-about">
    ${folio('', `About<span class="n">5</span>`, '04')}
    <span class="qm c">&ldquo;</span>
    <a class="e quote" data-key="${Q.key}">${esc(Q.lede)}<span class="lab">${esc(Q.label)}${sup(Q.count)}</span></a>
    <div class="abouts">${T.about.filter((a) => a !== Q).map((a) => `<div>${E(a)}<p class="c">${esc(a.lede)}</p></div>`).join('')}</div>
  </section>`;

  // 5 · Figures: $3M enormous, three leads, the rest in columns
  const leads = T.figureLeads, big = leads.find((f) => f.key === 'fig/3m'), fb = byKey('figures');
  const others = leads.filter((f) => f !== big), leadKeys = new Set(leads.map((f) => f.key));
  h += `<section class="sp sp-figs">
    ${folio('', `Figures<span class="n">60</span>`, '05')}
    <div class="figtop"><div class="giant g-fig">${E(fb[big.key], '', esc(big.label))}</div>
    <p class="figsay c">${esc(big.text)}</p></div>
    <div class="figlead">${others.map((f) => `<div>${E(fb[f.key], '', esc(f.label) + sup(fb[f.key].count))}<p class="c">${esc(f.text)}</p></div>`).join('')}</div>
    <div class="figs">${T.figures.filter((f) => !leadKeys.has(f.key)).map((f) => E(f)).join('')}</div>
  </section>`;

  // 6 · Capabilities: Creative Direction enormous and broken, the two cards against it
  const cb = byKey('capabilities'), G = cb['cap/creative-direction'], cards = T.capabilityLeads.cards, leadList = new Set(T.capabilityLeads.list);
  const cardKeys = new Set(cards.map((c) => c.key));
  h += `<section class="sp sp-caps">
    ${folio('', `Capabilities<span class="n">63</span>`, '06')}
    <div class="giant g-cap">${E(G, '', 'Crea<br>tive<br>Direc<br>tion')}</div>
    <div class="capcards">${cards.map((c) => `${E(cb[c.key], '', esc(c.label) + sup(cb[c.key].count))}<p class="c">${esc(c.text)}</p>`).join('')}</div>
    <div class="caplist">${T.capabilities.filter((c) => c !== G && !cardKeys.has(c.key)).map((c) => E(c, leadList.has(c.key) ? 'lead' : '')).join('')}</div>
  </section>`;

  // 7 · Tools: the name tall up the edge, Claude Code as the card, the rest hung
  const tb = byKey('tools'), card = T.toolLeads.cards[0], bars = new Set(T.toolLeads.bars);
  h += `<section class="sp sp-tools">
    ${folio('', `Tools<span class="n">41</span>`, '07')}
    <div class="giant g-tools c">Tools</div>
    <div class="hang">
      <div class="card">${E(tb[card.key], '', esc(card.label) + sup(tb[card.key].count))}<p class="c">${esc(card.text)}</p></div>
      <div class="tools">${T.tools.filter((t) => t.key !== card.key).map((t) => E(t, bars.has(t.key) ? 'bar' : '')).join('')}</div>
    </div>
  </section>`;

  // 8 · Credits: the ampersand from the section's own name
  const cg = T.groups.find((g) => g.id === 'credits');
  h += `<section class="sp sp-cred">
    ${folio('', `Credits<span class="n">13</span>`, '08')}
    <div class="amp c">&amp;</div>
    <div class="creds">${T.credits.map((c) => E(c)).join('')}</div>
    <div class="credlab c">${esc(cg.name)}</div>
  </section>`;

  toc.innerHTML = h;
  XR.init({ root: toc, wires: false, dimDefault: false });
  STAGE.init({ toc, cover: document.querySelector('.cover'), node: 'head' });
  // the focus name steps down with its length, so a long label stays three lines at most
  toc.addEventListener('xr:show', () => {
    const n = document.querySelector('.cover .stg-n'); if (!n) return;
    const len = n.textContent.length;
    n.classList.toggle('l2', len > 11 && len <= 17); n.classList.toggle('l3', len > 17 && len <= 24); n.classList.toggle('l4', len > 24);
    STAGE.redraw();
  });
})();
