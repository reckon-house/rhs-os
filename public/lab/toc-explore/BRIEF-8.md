# The index as spreads (7 Nov 2026): round eight of the TOC explorations

## The ask, in his words

Jeremy (designer and developer; reckon.house is his portfolio):

> "what if we took a completely different approach to the left side of the website - the toc. instead of it being a dense busy list...what if we did the opposite and made each section feel like beautiful typography leads spreads...well designed lists with varying type designs. big fonts, small fonts, lots of negative space and scrolling - but still use the wires to connect it to the right side. editorial in style, magazine. a scrolling experience type of vibe. same content just displayed differently."

Seven rounds before this one made the index calmer while keeping it dense. This round goes the other way on purpose: **the opposite of dense.** Each section of the index becomes its own spread, set like the lead pages of a magazine. The index is allowed to get long. Scrolling is the experience, not a cost.

## His three references (look at them first, full size, with the Read tool)

`/Volumes/ReckonHouse/RHS/OS/public/lab/toc-explore/inspo-8/`

1. `1-personajes-condensed.png`: a black-and-white magazine in a condensed grotesque. Giant words stacked and broken mid-word (PERSO / NAJES, UN / CLUB / DE / GATOS, letters running off the page edge), a huge pull quote with an oversized quote mark, tiny rotated labels running up the gutters, numbered items (01, 02) with thin leader lines out to small captions, a narrow column of tiny type set hard against the giant type, small boxed callouts.
2. `2-vogue-didone.png`: Vogue in a high-contrast Didone. "30 / 30" as numerals taller than the page; a credits list ("Chamberí") where each name changes style mid-line (roman, CAPITALS, bold italic) and the whole list is set centred as one block of type; "VIAJE / AL / CEN / TRO / DE / ROSALÍA" stacked in big Didone capitals with small portraits tucked into the gaps between words.
3. `3-book-centred.png`: a book of almost nothing: a bold serif headline of four short lines, centred, a small picture under it, then a huge field of white; tiny folio marks in the corners (a date and time, a page number, a running head).

What they share, and what he is asking for: a few big type moments per spread with huge contrast in size; small type that is really small and well set; lists as designed objects; white space as a material; pictures used small and placed, not tiled.

## What the index is (the content you are redesigning)

The homepage of reckon.house is two halves. The left half is the index (the TOC): every piece of his work, cross-referenced, scrolling on its own. The right half is the cover (a black field with a reel and his statement) that becomes a focus when you rest on an entry. All the data is in `kit/toc-data.js` (`window.TOC`; read it once, it is the whole truth):

- **What I Make**: 6 disciplines with a count and a sentence each (Digital 16, Apps 4, Systems 7, Campaigns 15, Branding 9, Interiors 8). These lead.
- **The six lead studies** (`featuredStudies`): one per discipline, with a picture and a sentence (Ivy Park, Robert Rodriguez, A.R.C., Nordstrom personalization, Sally Marketing OS, Hill Country kitchen).
- **Work**: 31 studies (title, year, kind; `studies[k].pic` and `pic2` are their pictures with sizes).
- **Years**: 14. **About**: 5, with a lede each. **Figures**: 60 (four lead figures with sentences in `figureLeads`). **Capabilities**: 63 (five leads, two cards with sentences in `capabilityLeads`). **Tools**: 41 (a Claude Code card and four bars in `toolLeads`). **Worked With, Spotted by & Featured In**: 13 (`credits`).
- **The mark** "Reckon*House" at the top left.
- **The cross-reference** is the point of the whole thing. Rest on any entry and everything that shares a study with it stays lit while the rest steps back, and curved hairlines run from every lit entry across the gutter to the focus on the right.

## What must survive

- **Same content.** Every entry, all 233, stays and stays a hover target (`data-key`). You may reorder sections, split a group across spreads, set a run tiny, or give one entry a whole screen, but nothing is dropped and no words are added. **Use only the site's own words** from `toc-data.js`; write no new sentences, taglines or descriptions. Section labels may be kept, renamed to the site's own terms, numbered or abbreviated. Small functional marks are fine: numerals, folio numbers, rules, arrows, an oversized quote mark.
- **The wires to the right side.** Use `kit/stage.js` (below). Wires are curved, never straight.
- **The left half / right half frame.** Use `kit/frame.css` so every concept compares fairly. You may change `--toc-w` if the idea needs a wider or narrower half; say so.
- **Pictures mixed in**, used editorially (small, placed, tucked into type), not as a grid of cards.

## His standing taste, and what this round changes

- **Avenir Next** is the site's face and his standing call for the index. This round he is explicitly asking for "varying type designs", and his references are a Didone and a condensed grotesque, so **other faces are allowed in the lanes that say so.** One lane stays Avenir only, so he can see whether one family can do this alone.
- Two earlier calls to respect inside that: he once rejected a heavy condensed sans as "looks like nike/futura" (that was a sports-brand pastiche). Reference 1 is newsprint, black and white and literary, so the condensed lane should read as a magazine, never as sportswear. And he asked for restraint over graphic busy-ness ("restraint is the word", Dieter Rams) for anything that moves: motion should be precise and quiet, the drama is in the type scale.
- **No colour coding of categories.** Black, white, greys; a study's own picture colours are fine.
- **Copy rules:** no em dashes anywhere a reader sees.

## The kit

Everything is on his Mac. The Next dev server is already running: `http://localhost:3000/lab/toc-explore/<id>/index.html` serves `/Volumes/ReckonHouse/RHS/OS/public/lab/toc-explore/<id>/index.html`. Do not start, stop or restart it. If it stops answering, say so in your report and stop.

- `kit/frame.css` + `kit/frame.js`: the desk frame. `.toc` is the scrolling left half, `.cover` the black panel with the statement.
- `kit/fonts.css`: lab faces (Google Fonts, OFL): **Bodoni Moda** (Didone, roman + italic, 400 to 900), **Newsreader** (warm text serif, roman + italic, 200 to 800), **Anton** and **Oswald** (condensed grotesques). Avenir Next 400/500/600/700/800 upright is loaded by frame.css.
- **macOS system faces also render** (he views this in Dia on his Mac, and the shoot tool runs on the same Mac): `Didot` (regular, bold, italic), `"Bodoni 72"` (book, bold, italic, smallcaps), `"Avenir Next Condensed"` (ultra light to heavy, with italics), `Baskerville`, `"Big Caslon"`. For Avenir italics, declare your own family, e.g. `@font-face { font-family: 'AN Italic'; src: local('Avenir Next Italic'); font-style: italic; }`, because frame.css's `Avenir Next` declaration hides the system italics. Name any system face you use in your header comment, because shipping it would need a web licence.
- `kit/xref.js`: put `data-key="<entry key>"` on any element, then `XR.init({ root: toc, wires: false })`. It adds `.xr` to the root, `.xr-self` / `.xr-hit` to entries and dims the rest (pass `dimDefault: false` to style it yourself). `XR.studiesOf(key)`, `XR.entry(key)`, `XR.study(k)`.
- `kit/stage.js`: the wired right side. `STAGE.init({ toc, cover })` after `XR.init`. Resting on an entry turns the cover into a white focus (the entry's name and sentence, its count, four pictures) and draws curved hairlines from every lit entry that is on screen to one node in the gutter. Restyle its classes (`.stg`, `.stg-t`, `.stg-n`, `.stg-s`, `.stg-c`, `.stg-pics`, `.stg-pic`, `.stg-cap`, `--stg-wire`) in your own css so the right side speaks your concept's type too; that is encouraged. It redraws on scroll. Wires leave from the end of an entry's first line of ink, so keep hover targets tight around their words.
- `_starter/index.html`: a bare page with all of the above wired. Copy it to start.
- **Shoot:** `node /private/tmp/claude-501/-Volumes-ReckonHouse-RHS-OS/f61612e1-a705-42bc-a1e7-e37f169d5f12/scratchpad/toc/shoot.mjs <id> line/digital study/arc cap/creative-direction` writes to `/private/tmp/claude-501/-Volumes-ReckonHouse-RHS-OS/f61612e1-a705-42bc-a1e7-e37f169d5f12/scratchpad/toc/shots/<id>/`: `1512.png` (first screen on his MacBook glass), `scroll-1.png` … (one per screen down the index, the way a reader scrolls, so scroll-driven css runs), `hover-<key>.png`, `tall.png` (the whole index, cover hidden) and `1920.png`; it prints the height in screens and every console error. `--src '<id>/index.html?x=1'` shoots a variant address. Look at the PNGs with the Read tool at full size.

## Rules of the house

- Write **only** inside your own concept folders: `/Volumes/ReckonHouse/RHS/OS/public/lab/toc-explore/<id>/`. Do not edit `kit/`, `_starter/`, `index.html`, `live/`, any other concept's folder, anything under `public/lab/density/` (that is the live site) or anything outside `public/lab/toc-explore/`. No git commands at all. No network: everything is local.
- The drive is an external exfat volume that sometimes degrades ("Operation not permitted" on reads or getcwd). If that happens, stop and say so; do not try to fix the mount.
- Plain HTML, CSS and JS, no libraries. Paths: `../kit/...` for the kit, `/lab/...` for pictures, `/fonts/...` for type.
- Desk only: 1512x945 first (his MacBook), then 1920x1080. No phone layout this round.
- At the top of each `index.html`, an HTML comment: the idea in two or three plain sentences, which reference it draws on and how, the faces used (and any system face that would need a licence), how every entry is still there, and what you would try next.

## How to work

Build, shoot, look at every shot at full size, fix. **At least three rounds per concept.** Check hover on a discipline (`line/digital`), a study (`study/arc`) and a capability (`cap/creative-direction`): the lit entries read, the wires run cleanly to the right side, the focus on the right looks like it belongs to your page. Judge each spread the way he will: would it hold up as a printed magazine page? Is there one clear big moment per spread, real small type, and white space that is shaped rather than left over? Is it still obviously his index, all of it, wired?

Avoid the ways this goes wrong: every section in the same template at different sizes (each spread should be designed, not stamped); type that is big everywhere (then nothing is big); decoration that is not type (no gradients, shadows, boxes for their own sake); tiny type below 9px or grey so light it cannot be read; wires that tangle because entries sit far right of their words.

## Report back

A short final message. Per concept: id, a one or two word name, the idea in one sentence (for the comparison room's caption, plain words, no em dashes), the three biggest moves, the faces, its height in screens at 1512x945, the best three shot paths, and anything rough you know about.
