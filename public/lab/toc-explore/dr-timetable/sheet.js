/* dr-timetable: builds the sheet from TOC. Columns are the 31 studies, newest
   first; rows are every other entry; data-wire marks the primary entries
   that wires may run between. */
(function () {
  const T = window.TOC, S = T.studies;
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const group = (id) => T.groups.find((g) => g.id === id);
  const gh = (id) => `<div class="gh"><span>${esc(group(id).name)}</span><b>${group(id).count}</b></div>`;
  const CELL = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--cell')) || 14;

  const work = [...T.work].sort((a, b) => S[b.k].year - S[a.k].year);   /* stable: the data's order within a year holds */
  const cols = work.map((w) => w.k), N = cols.length, colOf = new Map(cols.map((k, i) => [k, i]));
  const marks = (studies) => `<span class="cells">` + studies.map((k) => colOf.has(k) ? `<i style="--i:${colOf.get(k)}"></i>` : '').join('') + `</span>`;
  const row = (e, cls, inner, wire) => `<div class="row ${cls}" data-key="${e.key}"${wire ? ' data-wire' : ''}><span class="gut">${inner}</span>${marks(e.studies)}</div>`;
  const plain = (list, cls, wire) => list.map((e) => row(e, cls, `<span class="t">${esc(e.label)}</span><span class="n">${e.count}</span>`, wire)).join('');

  let h = `<a class="mark" href="/">Reckon<i>*</i>House</a><div class="sheet">`;
  h += `<div class="colband"><span class="cb">${'<i></i>'.repeat(N)}</span></div>`;

  /* the heads: the work, as a staircase */
  h += gh('work') + `<div class="grp heads">`;
  work.forEach((w, i) => {
    const s = S[w.k], first = i === 0 || S[work[i - 1].k].year !== s.year, last = i === N - 1 || S[work[i + 1].k].year !== s.year;
    const yr = first ? `<span class="yr" data-key="year/${s.year}">${s.year}</span>` : `<span class="yr"></span>`;
    const est = s.kind.length * 5.9 + 10, side = (N - i - 1) * CELL >= est ? 'r' : 'l';
    h += `<div class="row hd${last ? ' yl' : ''}" data-key="${w.key}" data-wire><span class="gut"><span class="t">${esc(w.label)}</span>${yr}</span>
      <span class="cells"><i style="--i:${i}"></i><em class="kind ${side}" style="--i:${i}">${esc(s.kind)}</em></span></div>`;
  });
  h += `</div>`;

  /* the ruler: the column positions, a stronger tick at each year group, the lit heads named on hover */
  h += `<div class="ruler"><span class="rg"><span class="who"></span><span class="how"></span></span><span class="rc">` +
    work.map((w, i) => `<i${i === 0 || S[work[i - 1].k].year !== S[w.k].year ? ' class="yg"' : ''}></i>`).join('') + `</span></div>`;

  /* the disciplines, with their lead pictures */
  const windowPic = { arc: 2 };
  h += gh('lines') + `<div class="grp lines">`;
  T.lines.forEach((l) => { const s = S[l.lead], pic = windowPic[s.k] === 2 && s.pic2 ? s.pic2 : s.pic;
    h += row(l, 'ln', `<a class="pic" data-key="study/${s.k}" data-wire><img src="${pic}" alt=""></a><span class="txt"><span class="t">${esc(l.label)}<span class="n">${l.count}</span></span><span class="say">${esc(l.sentence)}</span></span>`, true); });
  h += `</div>`;

  /* about, with its sentences */
  h += gh('about') + `<div class="grp about">`;
  T.about.forEach((a) => { h += row(a, 'ab', `<span class="t">${esc(a.label)}<span class="n">${a.count}</span></span><span class="say">${esc(a.lede)}</span>`, true); });
  h += `</div>`;

  /* capabilities, tools, credits: plain rows */
  h += gh('capabilities') + `<div class="grp">` + plain(T.capabilities, 'cap', false) + `</div>`;
  h += gh('tools') + `<div class="grp">` + plain(T.tools, 'tool', false) + `</div>`;
  h += gh('credits') + `<div class="grp">` + plain(T.credits, 'cr', true) + `</div>`;
  h += `</div>`;  /* .sheet */

  /* the notes: figures */
  const leads = new Set(T.figureLeads.map((f) => f.key));
  h += gh('figures') + `<p class="notes">` + T.figures.map((f) => `<a data-key="${f.key}"${leads.has(f.key) ? ' class="lead"' : ''}>${esc(f.label)}</a>`).join(' ') + `</p>`;

  document.getElementById('sheet').innerHTML = h;

  const cb = [...document.querySelectorAll('.colband .cb i')], rc = [...document.querySelectorAll('.ruler .rc i')];
  const who = document.querySelector('.ruler .who'), how = document.querySelector('.ruler .how');
  const titleOf = (k) => work.find((w) => w.k === k).label;
  XR.init({
    root: document.querySelector('.toc'), wires: true, bow: 'left', bowMax: 14,
    wireTo: (self, hit) => hit.hasAttribute('data-wire'),
    anchor: (el, r, rb, sy, sx) => [r.left - rb.left + sx - 6, r.top - rb.top + sy + 8],
    onShow: (key, studies) => { const lit = new Set(studies);
      cb.forEach((c, i) => c.classList.toggle('lit', lit.has(cols[i]))); rc.forEach((c, i) => c.classList.toggle('lit', lit.has(cols[i])));
      const named = cols.filter((k) => lit.has(k)); who.textContent = named.map(titleOf).join(' · '); how.textContent = named.length; },
    onClear: () => { cb.forEach((c) => c.classList.remove('lit')); rc.forEach((c) => c.classList.remove('lit')); who.textContent = ''; how.textContent = ''; },
  });
})();
