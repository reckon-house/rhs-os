/* the concepts the comparison room steps through, in order (29 Oct 2026):
   two per lane, editorial, Dieter Rams and systems, then the unexpected */
window.TOC_CONCEPTS = [
  { id: 'ed-contents', name: 'Contents', lane: 'Editorial', idea: 'The contents spread of a monthly: eight numbered departments on one grid, three type sizes, the studies with folio numbers, pictures placed in the margin.' },
  { id: 'ed-almanac', name: 'Almanac', lane: 'Editorial', idea: 'The back of the book: everything at one size, every entry prints the numbers of the studies it touches, and the 31 studies sit beside it as numbered plates.' },
  { id: 'dr-braun', name: 'Panel', lane: 'Dieter Rams', idea: 'An instrument panel: six identical keys for the disciplines, counts as tick meters, one module for every section, and Braun green only on what you rest on.' },
  { id: 'dr-timetable', name: 'Timetable', lane: 'Systems', idea: 'The studies are columns, every other entry a row, and a square marks where they meet, so the cross-reference is visible before you hover.' },
  { id: 'wild-paragraph', name: 'Paragraph', lane: 'Unexpected', idea: 'The whole index as one justified paragraph in one size, all 31 pictures laid above it; hover pulls the threads through both.' },
  { id: 'wild-house', name: 'House plan', lane: 'Unexpected', idea: 'A floor plan: the disciplines are rooms with their work hung on the walls, and doors open only between rooms that share a study.' },
  { id: 'clean-1', name: 'Tidy', lane: 'Clean-up', src: 'cleanup/index.html?level=1', idea: 'Today’s TOC, same sections and hover, set more quietly: four type sizes instead of ten, every picture at 3:2, the air on one step.' },
  { id: 'clean-2', name: 'Clean', lane: 'Clean-up', src: 'cleanup/index.html?level=2&grid=off', idea: 'Tidy, with fewer marks: the cell grid’s rules off, no leaders in the work list, hairline tool bars, smaller year dots.' },
  // rounds two to seven (29 Oct 2026), from his seven inspiration boards; see BRIEF-2.md
  { id: 'sc-ruler', name: 'Ruler', lane: 'Scale', idea: 'The years are a vertical ruler and the 31 studies are its ticks, with the fourteen year numerals turned 90° along one ink edge, and every count drawn as a band of ticks.' },
  { id: 'sc-barcode', name: 'Barcode', lane: 'Scale', idea: 'Every entry is a hairline bar whose height is how many studies it touches, the words beneath are the key, and a black panel holds the Work barcode on a year axis with a readout for whatever you rest on.' },
  { id: 'dl-wheel', name: 'Click wheel', lane: 'Dial', idea: 'The six disciplines sit around one black click wheel whose scale is the work itself, one tick per study, with the hub as a viewfinder; underneath, the whole index runs as a single quiet “01 /31” register.' },
  { id: 'dl-knobs', name: 'Knobs', lane: 'Dial', idea: 'Every section is a knob on a warm grey tile whose scale is its own entries; rest on anything and the knobs turn, the one you are in going orange and swinging to that entry’s tick.' },
  { id: 'gr-matrix', name: 'Matrix', lane: 'Grille', idea: 'The whole index as one perforated panel, 31 study columns by 233 entry rows, a hole punched wherever an entry touches a study, so the cross-reference is drawn once as the grille itself.' },
  { id: 'gr-hex', name: 'Hex', lane: 'Grille', idea: 'A hexagonal speaker grille of 37 holes: the six corners are the disciplines’ lead pictures, the 31 inside are the numbered studies, and whatever you rest on turns its holes into black knobs.' },
  { id: 'sf-slab', name: 'Slab', lane: 'Soft', idea: 'The index moulded from one grey material: each section a plate raised from the slab or a well pressed into it, the years a clock pressed into the surface, and whatever you rest on presses in.' },
  { id: 'sf-window', name: 'Window', lane: 'Soft', idea: 'One picture window pressed into a putty slab, with a readout and a two-button pill that steps the 31 studies, and the window shows whichever study the entry you rest on touches.' },
  { id: 'sm-list', name: 'The list', lane: 'Small', idea: 'The whole index is one numbered list, 001 to 233, set at eleven point and folded into three columns, under a single picture window that steps through the studies with P. and N.' },
  { id: 'sm-galley', name: 'Galley', lane: 'Small', idea: 'Five narrow columns of ten-point type that all start on one line and end on one line, and the pictures fill whatever each column has left down to the common foot.' },
  { id: 'nu-readout', name: 'Readout', lane: 'Numeral', idea: 'The eight counts of the index sit huge in a black readout that never scrolls away, and they are the tabs; below, every section is the number big and the words tiny.' },
  { id: 'nu-tally', name: 'Tally', lane: 'Numeral', idea: 'Every one of the 233 entries is a number over a tiny name on one nine-column grid, each section opening with its own count set huge in pale grey, so the whole index reads as a tally.' },
  // 21, the recommendation he asked for (29 Oct 2026, BRIEF-3.md)
  { id: 'my-legend', name: 'Legend', lane: 'My pick', idea: 'The cross-reference shown at rest, not only on hover: six disciplines with their pictures, a legend proving they share the same 31 studies, the eighteen years it took, and everything else as one quiet register.' },

  // Round three (29 Oct 2026, BRIEF-4.md): the live layout kept, instruments and life worked into it.
  // Each is an add-on module the live rig loads (live/index.html?mod=<id>); nothing in crossref2.* changed.
  { id: 'mo-rule', name: 'Rule', lane: 'Motion', src: 'live/index.html?mod=mo-rule', idea: 'Scroll, and a ruler in the gutter reads where you are in the index and how much there is; rest on an entry and the ruler shows how far its web reaches, below the fold too.' },
  { id: 'mo-walk', name: 'Walk', lane: 'Motion', src: 'live/index.html?mod=mo-walk', idea: 'Wait ten seconds and the index shows itself round: a soft cursor walks from entry to entry along its own wires, lighting the web as it goes; move the mouse and it stops.' },
  { id: 'in-scale', name: 'Scale', lane: 'Instruments', src: 'live/index.html?mod=in-scale', idea: 'Rest on anything and every count reads as an instrument: the years’ pips become ticks on a ruler, the disciplines’ counts a band of ticks, the tool bars graduated meters, and only the ticks you share go ink.' },
  { id: 'in-panel', name: 'Panel', lane: 'Instruments', src: 'live/index.html?mod=in-panel', idea: 'Rest on anything and a small Rams panel at the head reads it back: a dial of the six disciplines whose needle swings to where it belongs, a counter rolling to its studies over 31, a clock of the years.' },
  { id: 'ch-legend', name: 'Legend', lane: 'Charts', src: 'live/index.html?mod=ch-legend', idea: 'Rest on anything and concept 21’s legend, now at the foot of What I Make, lights the columns of the studies in play; sweep across the legend itself and the index steps through the 31 studies in order.' },
  { id: 'ch-minimap', name: 'Shadow', lane: 'Charts', src: 'live/index.html?mod=ch-minimap', idea: 'Rest on anything and a barcode of the whole index beside the mark shows every related entry, including the two screens you would have to scroll to; scroll and the window travels along it; click to go there.' },
  { id: 'hv-viewfinder', name: 'Viewfinder', lane: 'Hover', src: 'live/index.html?mod=hv-viewfinder', idea: 'Rest on anything and the six lead pictures become viewfinders, each frame swapping to a related study’s picture, so the index’s pictures turn into a contact sheet of whatever you are on.' },
  { id: 'hv-recount', name: 'Recount', lane: 'Hover', src: 'live/index.html?mod=hv-recount', idea: 'Rest on anything and every count in the index re-tallies on counter wheels to its share of what you are on, then rolls back when you leave.' },
  { id: 'cl-sort', name: 'Keys', lane: 'Clever', src: 'live/index.html?mod=cl-sort', idea: 'Click a section head and the whole index re-sorts by that key, every row and word sliding to its new place (Work in time, by discipline, by how many capabilities each study carries); click it again and it slides back.' },
  { id: 'cl-hold', name: 'Hold', lane: 'Clever', src: 'live/index.html?mod=cl-hold', idea: 'Press and hold any entry and the index folds to what it touches, the related gathering under their own heads in the same four columns; P. and N. step through them, Escape unfolds.' },

  // Round four (29 Oct 2026, BRIEF-5.md): one of each, for fun. How a fashion house, Dieter Rams,
  // a designer at Anthropic and someone at Nike would do the whole left side, each in its own grammar.
  // Extra faces in kit/fonts.css (Bodoni Moda, Newsreader, Anton, Oswald).
  { id: 'fh-house', name: 'Lookbook', lane: 'Fashion house', idea: 'A fashion house’s lookbook: the 31 studies walked as looks 01 to 31, newest season first under a Bodoni numeral, the six disciplines as the house’s lines, everything else a credits page at the foot; the hover edits the book instead of drawing wires.' },
  { id: 'rm-rams', name: 'Specification', lane: 'Rams', idea: 'Dieter Rams the editor sets the index as the back page of a Braun manual: one specification table of the 31 studies numbered in the order they were made, every other entry an index term referring back by number, six catalogue photographs in one frame, and a hover that is a readout with a square in the margin, not a show.' },
  { id: 'an-paper', name: 'Paper', lane: 'Anthropic', idea: 'A designer at Anthropic sets the index as a document on warm paper: seven questions in a serif, every answer in his own words as prose, pictures as numbered figures, and the cross-reference kept as notes and terracotta marks in the margin; rest on or tab to anything.' },
  { id: 'nk-drop', name: 'The wall', lane: 'Nike', idea: 'A designer at Nike picks a hero: the statement shouted in condensed caps, his numbers as an athlete’s stat line, the newest work as the 2026 drop on Nike grey, the six disciplines as the sports, Work as a product wall, the long sets as the black block at the foot; rest on anything and the hover is a punch, not a wire.' },

  // Round five (29 Oct 2026, BRIEF-6.md): the wall refined from his notes on 35. nk-drop stays as it was.
  { id: 'wall-2', name: 'Wall II', lane: 'Wall', idea: 'The wall in his own type: the stat line as the head, the six with their words under the pictures, the clients as the rail, the pair big and the rest five across, corners rounded; rest on any discipline, client, year, capability or number and hairlines run out to every piece of work it touches, nothing else moves.' },
  { id: 'wall-2-3', name: 'Wall II, three across', lane: 'Wall', src: 'wall-2/index.html?sports=3', idea: 'The same wall with the six disciplines three across and their words at 25px, at the cost of a third of a screen.' },
  // round six (31 Oct 2026, BRIEF-7.md): fine-tuning the live page itself,
  // css-only tunes on the live rig, one knob family each
  { id: 'tn-loud', name: 'Loud', lane: 'Size', src: 'live/index.html?mod=tn-loud',
    idea: 'More scale difference. The live page read at two distances: the six words, the four lead figures, the years and the lead names a size up and bold; everything you read up close a step smaller and quieter. The six words fill their column (28px here, 31 on a wide desk), figures 34 to 42, years 21 to 24. 2.5 screens.' },
  { id: 'tn-quiet', name: 'Quiet', lane: 'Size', src: 'live/index.html?mod=tn-quiet',
    idea: 'The other end: the live page at one size, 12 on 16, with only weight saying what is what. 700 for the six words, 600 for a name that stands alone, 400 for the rest; counts and labels at the same size, on the baseline; the greys where they were. Pictures and gutters untouched. 2.45 screens.' },
  { id: 'tn-weight', name: 'Weight', lane: 'Hierarchy', src: 'live/index.html?mod=tn-weight',
    idea: 'Subtle weight changes as the only clue: every size pulled inside one 1.4 ratio (15 / 13 / 11) and weight alone says what leads, Heavy for what led by size, DemiBold for the names that follow, Regular for everything read. Five weights were tried; three is the fewest that read. 2.61 screens.' },
  { id: 'tn-ink', name: 'Ink', lane: 'Hierarchy', src: 'live/index.html?mod=tn-ink',
    idea: 'Sizes close (18 / 13 / 11), weights close (DemiBold names, Medium the rest) and three greys carry the hierarchy: names in ink, sentences mid, labels and counts light, every hairline a shade lighter. The index as tone rather than scale. 2.66 screens.' },
  { id: 'tn-air', name: 'Air', lane: 'Space', src: 'live/index.html?mod=tn-air',
    idea: 'The live page with its negative space widened and shaped: gutters 20 to 30, sections 50 to 72 apart, every picture with more air, sentences set to a 12em measure with a pretty rag so the white falls down the right of each block, not just under it. Nothing moves but the air. 3.1 screens.' },
  { id: 'tn-tight', name: 'Dense', lane: 'Space', src: 'live/index.html?mod=tn-tight',
    idea: 'The other end: the live page packed. Gutters 20 to 14, sections 50 to 30 apart, leading 1.45 to 1.32, hairlines lighter so the extra edges do not add up. The whole index in 2.25 screens instead of 2.7, more of it beside the cover at once.' },
  { id: 'tn-rhythm', name: 'Baseline', lane: 'Rhythm', src: 'live/index.html?mod=tn-rhythm',
    idea: 'The live page set on one 8px baseline: a section label, a work row, a year and a figure’s sentence in four different columns sit on the same lines, pictures and reels rounded to the grid, so the masonry reads as cut from one cloth. Same sizes, same packing, 2.66 screens.' },
  { id: 'tn-pull', name: 'Squares', lane: 'Rhythm', src: 'live/index.html?mod=tn-pull',
    idea: 'Push pull: every lead picture and reel fills its column as a square, half again as tall as today, and the words step down a size and close up around them so the type reads as caption to the picture. Six words 26 to 22, lead names 17, lists 10.5. 2.35 screens.' },
  { id: 'tn-mixer', name: 'Mixer', lane: 'Mixer', src: 'live/index.html?mod=tn-mixer',
    idea: 'The live page as the base model: its type sizes, weight, leading and spacing are thirteen sliders on a small panel (bottom right, H hides it). Presets Live, Loud, Quiet, Air, Tight; a tick on each track marks the live value. Copy link sends a tune as a URL, Copy CSS hands it over as the live selectors with real values, ready to port.' },
  // Jeremy's own tune (31 Oct 2026 evening), set on the mixer and saved as a module
  { id: 'tn-jeremy', name: 'Yours', lane: 'Yours', src: 'live/index.html?mod=tn-jeremy',
    idea: 'Jeremy\u2019s tune of the live page, set on the mixer: the big words all at 20 in Medium, labels at 8, a 48px gutter, and air under every row (work 20, years 13, about 32, capabilities 17, runs at 2.09 leading). Also the Yours preset on the mixer. 3.07 screens.' },
  // round eight (7 Nov 2026, BRIEF-8.md): the index as magazine spreads, the
  // opposite of dense, from his three references in inspo-8/; ?r=8 shows only these
  // ROUND8
  { id: 'vg-numeral', round: 8, name: 'Numeral', lane: 'Didone',
    idea: 'Each section opens on its count as one Didone numeral taller than the screen, and its entries scroll over it in small type that turns white where it crosses. Rest on an entry and the numeral becomes its count. Bodoni Moda and Avenir Next. 14.5 screens.' },
  { id: 'vg-credits', round: 8, name: 'Chamberí', lane: 'Didone',
    idea: 'Every section is one centred block of type like the Vogue credits list, each entry taking the next style in turn (roman, capitals, bold italic), under its name broken across lines in Didone capitals with pictures tucked into the gaps. Bodoni Moda and Avenir Next. 12.9 screens.' },
  { id: 'np-stack', round: 8, name: 'Broken words', lane: 'Newsprint',
    idea: 'Each section name set huge in a condensed grotesque and broken mid-word across stacked lines (RECK / ON* / HOUSE, CAPA / BILI / TIES), with its entries in narrow columns of tiny type set hard against the letters; the lead figures as pull quotes. Avenir Next Condensed (a Mac face) and Avenir Next. 9.8 screens.' },
  { id: 'np-ledger', round: 8, name: 'Ledger', lane: 'Newsprint',
    idea: 'Every entry a numbered line with a thin leader out to a small caption, the lead studies and figures as numbered features with small pictures, and one giant word standing up the left gutter of each spread. Avenir Next Condensed (a Mac face) and Avenir Next. 8.7 screens.' },
  { id: 'bk-centred', round: 8, name: 'Leaves', lane: 'Book',
    idea: 'Twenty pages of mostly white, each with one bold serif headline centred near the top, one small picture under it and folio marks in the corners. Newsreader with Avenir Next. 20 screens.' },
  { id: 'bk-folio', round: 8, name: 'Folio', lane: 'Book',
    idea: 'A bound book paged by scrolling: two pages to a screen, a contents page, page numbers counting to 34, the work as numbered plates and the big lists as the back of the book. Big Caslon (a Mac face) and Newsreader. 17 screens.' },
  { id: 'av-scale', round: 8, name: 'Display', lane: 'Avenir only',
    idea: 'Every section is its own spread with one thing set enormous (WHAT I MAKE, the numeral 31, $3M, CREATIVE running off the edge, TOOLS turned up the gutter) and everything else small and exact. Avenir Next only. 8.8 screens.' },
  { id: 'av-mixed', round: [8, 9], name: 'Credits', lane: 'Avenir only',
    idea: 'Every list set like the Vogue credits block, one run where each entry changes treatment (regular, capitals, heavy, italic, condensed), with the six disciplines as big stacked heads between the blocks. Avenir Next only. 7.4 screens.' },
  { id: 'is-issue', round: 8, name: 'The issue', lane: 'Scroll',
    idea: 'The whole index read as one issue of a magazine, seven spreads with their own treatments, and the scroll choreographed: the masthead shrinks into the running head, the 31 holds while the studies pass, the four lead figures stack up as the rest scroll by. Bodoni, Avenir Next, Avenir Next Condensed (a Mac face). 10.9 screens.' },
  { id: 'is-pinned', round: 8, name: 'Held', lane: 'Scroll',
    idea: 'One thing holds per section while its small type scrolls past: the six words, each year over its own studies, the lead figure, the lead capability, Claude Code, Nordstrom. Bodoni and Avenir Next. 9.7 screens.' },
  // round nine (8 Nov 2026, BRIEF-9.md): Credits (av-mixed) pushed, with what he
  // liked from the other nine; every one works flipped (F in the room). ?r=9
  { id: 'cr-serif', round: 9, name: 'Duet', lane: 'Serif',
    idea: 'Credits’ lists change family as well as weight: Bodoni walks into Avenir as the index goes down, one in six in Work, half in Capabilities, until the closing credits are all serif. The focus sets each name in the cut you rested on. 7.5 screens.' },
  { id: 'cr-numeral', round: 9, name: 'Count', lane: 'Serif',
    idea: 'Avenir says the words and Bodoni counts them: each block’s count a numeral taller than the screen with Credits’ run set over it; rest on an entry and the numeral inks in and becomes its count. 10.7 screens.' },
  { id: 'cr-count2', round: 9, name: 'Count II', lane: 'Serif',
    idea: 'Count with his two notes: the byline and the statement leave the cover and open the index together, and the six discipline heads are whole words on one line at one size, fitted so Campaigns fills the measure. ?say=serif sets the grey half in Bodoni italic. 11 screens.' },
  { id: 'cr-scale', round: 9, name: 'Moment', lane: 'Scale',
    idea: 'Credits’ runs set small against one enormous thing per spread: a Bodoni word cut by the spine, the 31 cut by the top of the page, a 640px numeral; on Years, Figures, Capabilities and Tools the giant becomes the entry you rest on. 13 screens.' },
  { id: 'cr-vertical', round: 9, name: 'Spine', lane: 'Scale',
    idea: 'Every section’s name stands up the outer edge as one vertical word fitted to the full height of the screen, cropped or pinned, with Credits’ runs beside it; the opening turns the six disciplines into a row of spines. 8.4 screens.' },
  { id: 'cr-roll', round: 9, name: 'Roll', lane: 'Motion',
    idea: 'Credits rolled by the scroll: the lists run through held Bodoni numerals most of a screen tall, the heads open on their own planes, the years travel sideways in two lines, and a running head answers the hover. 8.6 screens.' },
  { id: 'cr-deal', round: 9, name: 'Deal', lane: 'Motion',
    idea: 'Credits as a hand that re-deals when you touch it: every lit entry turns serif and the rest sans, the count rises as a Bodoni numeral in the corner, and a click holds the deal while you scroll. The scroll itself stays calm. 7.2 screens.' },
  { id: 'cr-bound', round: 9, name: 'Bound', lane: 'All in',
    idea: 'Credits’ run of changing treatments as the thread through a whole issue: six spreads composed differently, a Bodoni 31 taller than the screen and SYSTEMS standing up the gutter, both holding while their lists scroll past. Avenir Next and Bodoni. 9.7 screens.' },
  { id: 'cr-keyed', round: 9, name: 'Keyed', lane: 'All in',
    idea: 'Credits’ runs with every treatment read off the entry’s own data: size from how much work it touches, weight from its latest year, Bodoni or Avenir from what the work is, italic when it touches an app; a key at the foot lights up on hover. 7.8 screens.' },
  // round ten (8 Nov 2026, BRIEF-10.md): the index and the case studies as one
  // system (rows, block sections, big type, full bleeds) with app UI and motion,
  // Count II's settled calls carried over. ?r=10
  // ROUND10
  { id: 'rm-room', round: 10, name: 'One room', lane: 'Rooms',
    idea: 'The index built as one long case-study room in the rooms’ own type, pictures and running head: a cover plate, Reckon*House as the room’s name, the statement with pictures inline, each discipline a room section, Figures as a black band. 17.6 screens.' },
  { id: 'rm-chapters', round: 10, name: 'Chapters', lane: 'Rooms',
    idea: 'The index as thirteen chapter rows that unfold into room sections; rest on any entry and every closed chapter’s numeral becomes how many of its entries light. Selected work open on arrival. 6.3 screens closed.' },
  { id: 'ap-filter', round: 10, name: 'Filter', lane: 'App',
    idea: 'The disciplines and years are a filter bar you use, and the index narrows in place under it: List or Grid for Work, More on the long tag sets, counts that count. 12.6 screens.' },
  { id: 'ap-rows', round: 10, name: 'Rows', lane: 'App',
    idea: 'The whole index as numbered result rows under a running head, connector tags on every study, accordions for the long lists and a scrubber for the years. 14.9 screens.' },
  { id: 'mo-bleed', round: 10, name: 'Bleeds', lane: 'Motion',
    idea: 'Each discipline opens on its lead study’s picture full across the half, on the study’s own colour, with the discipline word huge over it, picture and word moving at different speeds; a small picture follows the cursor over Work. 18 screens.' },
  { id: 'mo-parallax', round: 10, name: 'Handover', lane: 'Motion',
    idea: 'The index choreographed by the scroll: the six lead pictures fly out of the statement into plates, section heads stick and hand over, counts count up, lines draw in; Work has filter tags, Grid or List and arrows that slide. 14.8 screens.' },
  { id: 'bl-rows', round: 10, name: 'Roster', lane: 'Big lists',
    idea: 'Every section one big list, a bracketed label and its count then the names one per line at the rooms’ title size; Selected work as six huge rows that open into full-bleed plates, Work with List or Grid. 17.9 screens.' },
  { id: 'bl-bands', round: 10, name: 'Bands', lane: 'Big lists',
    idea: 'Black bands carry each section’s word huge in white with its count in Bodoni, the lists between them big and centred, the first band holding Selected work as full-bleed plates with their names in black bars; More opens the long lists in place. 15.7 screens.' },
  // round eleven (8 Nov 2026): the exact live homepage, index in three columns
  // and a size up (three/, a lab fork of crossref2.html and .js). ?r=11
  { id: 'three', round: 11, name: 'Three columns', lane: 'Live', src: 'three/index.html',
    idea: 'Today’s live homepage with the index in three columns instead of four and everything a step larger: the big words, lead titles, years and figures 20 to 24, sentences and lists 11 to 13, labels 8 to 10. 3.9 screens against 2.9.' },
  { id: 'three-w', round: 11, name: 'Three, weights', lane: 'Live', src: 'three/index.html?weights=on',
    idea: 'Three columns, with the runs (figures, capabilities, tools) in three Avenir cuts taking turns: Regular, Capitals, Condensed. No Heavy, no italics. ?weights=all for the first try.' },
  { id: 'three-c', round: 11, name: 'Three, cloud', lane: 'Live', src: 'three/index.html?weights=cloud',
    idea: 'Three columns, with the runs (figures, capabilities, tools) set like Chapters’ cloud: one cut, ink and grey by turns, a small picture of a study it touches every fourth entry.' },
  { id: 'two', round: 11, name: 'Two columns', lane: 'Live', src: 'three/index.html?cols=2',
    idea: 'The live homepage with the index in two columns, one rule down the middle, a further step up: the big words and titles 28, sentences and lists 14, labels 11. 5.7 screens against 2.9.' },
  { id: 'two-c', round: 11, name: 'Two, cloud', lane: 'Live', src: 'three/index.html?cols=2&weights=cloud',
    idea: 'Two columns with the runs set as the cloud: one cut, ink and grey by turns, a small picture every fourth entry.' },
  { id: 'two-acc', round: 11, name: 'Two, accordions', lane: 'Live', src: 'three/index.html?cols=2&weights=cloud&acc=on',
    idea: 'Two columns, cloud runs, and every section head an accordion row: the small label and a plus, the count as a big light Bodoni number; every section open on load so the columns pack naturally; press a head to fold it. ?num=sans for Avenir numbers, ?acc=shut to start folded.' },

  /* ── Round 12 (10 Nov 2026): Fable 5.2 on his two columns with accordions, his "what changes would it make to
     continue to elevate, refine, more negative space, more editorial". Lab fork twelve/ (three/ plus twelve.css and
     the ?t=, ?fold= and ?ed= flags in its crossref2.js). The four other approaches he asked for first are a board
     of working models, not pages here: https://claude.ai/artifact/CBtQAKqE71mThv8TYnVeks ── */
  { id: 'tw-base', round: 12, name: 'Two, accordions', lane: 'Where it stands', src: 'three/index.html?cols=2&weights=cloud&acc=on',
    idea: 'Round eleven’s two columns with accordions, unchanged, to compare against.' },
  { id: 'tw-tuned', round: 12, name: 'Tuned', lane: 'Refine', src: 'twelve/index.html?t=tuned',
    idea: 'The same page with nothing moved. Five type sizes where one did every job (words 36, titles 22, lists 15, sentences 13, labels 11), the row hairlines and the middle rule gone, an ink rule over each head, the years as one run. 6.4 screens.' },
  { id: 'tw-order', round: 12, name: 'In order', lane: 'Restructure', src: 'twelve/index.html?t=order',
    idea: 'One reading order. Each section is a band across the index with its count at 128, and its body sits in two columns of its own: plates, then leads, then the cloud. Nothing is packed by height, so folding a section never moves another. Years last. 8.4 screens.' },
  { id: 'tw-fold', round: 12, name: 'In order, folded', lane: 'Restructure', src: 'twelve/index.html?t=order&fold=ref',
    idea: 'In order, opening on What I Make and Work only. The six sections under them start folded, so the page ends as a contents page of rules, labels and counts. 4.2 screens.' },
  { id: 'tw-editions', round: 12, name: 'Editions', lane: 'Concept one, built', src: 'twelve/index.html?t=order&ed=all',
    idea: 'In order, with the first of the four other approaches working. All, Brand, Product and Place beside the mark, and the three words in the cover statement, re-edit the index: six leads of its own, only what its projects reach, counts to match, its own section after Work. Each has an address (?ed=place). The leads are my picks.' },

  /* ── round thirteen, 10 Nov 2026: the section head without the big serif number (his "are the big script
     numbers too 'typical'? is there another element that could be interesting, make sense, be clever and add a
     little flare? some sort of tab? tag? could be a san serif too"). Four heads on twelve/ behind ?hd=
     (tab, tag, marks, figure; dressHeads and headLit in its crossref2.js), shown on In order folded, where the
     heads stack, and again on the two-column page ── */
  { id: 'hd-serif', round: 13, name: 'Serif count', lane: 'Where it stands', src: 'twelve/index.html?t=order&fold=ref',
    idea: 'In order, folded, with the big Bodoni counts, to compare against. Each head is 134 tall.' },
  { id: 'hd-tab', round: 13, name: 'Tabs', lane: 'The head', src: 'twelve/index.html?t=order&fold=ref&hd=tab',
    idea: 'Each head is an index divider. The label and its count sit on a tab above the section’s rule, and each tab steps along the rule by the section’s place, so the folded index is a staircase of tabs. An open section’s tab is black, a folded one outlined. 29 tall.' },
  { id: 'hd-tag', round: 13, name: 'Tag', lane: 'The head', src: 'twelve/index.html?t=order&fold=ref&hd=tag',
    idea: 'The count in a small pill at the right of the rule. Rest on anything and each pill fills and reads its section’s share (11/63), folded or not. 53 tall.' },
  { id: 'hd-marks', round: 13, name: 'Marks', lane: 'The head', src: 'twelve/index.html?t=order&fold=ref&hd=marks',
    idea: 'The count as tally marks, four strokes and a slash to the five, one stroke for each entry, the number small after them. Rest on anything and the strokes of the entries in play go black, in folded sections too. 48 tall.' },
  { id: 'hd-figure', round: 13, name: 'Figure', lane: 'The head', src: 'twelve/index.html?t=order&fold=ref&hd=figure',
    idea: 'The count set the way the index sets its figures: Avenir Medium at 40, black, at the right of the rule. No second typeface, and the folded index reads as a column of figures. 62 tall.' },
  { id: 'hd2-tab', round: 13, name: 'Tabs, two columns', lane: 'On two columns', src: 'twelve/index.html?t=tuned&hd=tab',
    idea: 'The tabs on the two-column page (Tuned).' },
  { id: 'hd2-tag', round: 13, name: 'Tag, two columns', lane: 'On two columns', src: 'twelve/index.html?t=tuned&hd=tag',
    idea: 'The tag on the two-column page (Tuned).' },
  { id: 'hd2-marks', round: 13, name: 'Marks, two columns', lane: 'On two columns', src: 'twelve/index.html?t=tuned&hd=marks',
    idea: 'The marks on the two-column page (Tuned), on a row of their own under the label.' },
  { id: 'hd2-figure', round: 13, name: 'Figure, two columns', lane: 'On two columns', src: 'twelve/index.html?t=tuned&hd=figure',
    idea: 'The figure on the two-column page (Tuned).' },
  /* ── round fourteen, 14 Nov 2026: the index as a bento of tiles, from his four dashboard references (his
     "maybe each is it's own expandable mini section and opens up with the dense info? instead of just an
     accordion maybe there some really fun/interesting animation to open it and the other elements move around
     it"). One page, bento/, with eight open animations behind ?v= (moves.js), palettes behind ?pal= (P cycles),
     and a motion deck on every one that slows the open to ½, ¼ or ⅒, replays it, loops it and scrubs it frame
     by frame (motion.js) ── */
  { id: 'bt-grid', round: 14, name: 'Grid', lane: 'Grow in place', src: 'bento/index.html?v=grid',
    idea: 'Each section is a tile, the way a dashboard shows one figure per tile: its label, its count and a few entries as a chart or a short list. The whole index fits one screen. Click a tile and it grows to the full width with every entry while the others slide round it into the gaps. The deck at the top right slows, scrubs and replays the motion.' },
  { id: 'bt-count', round: 14, name: 'Count out', lane: 'Grow in place', src: 'bento/index.html?v=count',
    idea: 'Each tile at rest is its label and one big count. Opened, the count flies up to the head and counts the entries in as they land, 0 to 31 for Work, while the tiles below are pushed down. Greys, from the instrument board.' },
  { id: 'bt-spring', round: 14, name: 'Springs', lane: 'Grow in place', src: 'bento/index.html?v=spring',
    idea: 'Everything moves on springs. The tile swells as it opens and the others are pushed out in a ripple from where you pressed, the nearest first. Soft, from the light board.' },
  { id: 'bt-dock', round: 14, name: 'Dock', lane: 'Move the others', src: 'bento/index.html?v=dock',
    idea: 'Opening a tile sends the other seven up into a row of small tiles across the top, each its count and label, and the one you opened fills the index under them. Click any small tile to swap. Night, from the saving board.' },
  { id: 'bt-wallet', round: 14, name: 'Wallet', lane: 'Move the others', src: 'bento/index.html?v=wallet',
    idea: 'The sections as a stack of cards, each band its label and count, the front card showing its entries. Pick a card and it is pulled out to the top while the rest drop to a pile of edges at the foot. Wallet, from the trading cards.' },
  { id: 'bt-turn', round: 14, name: 'Turn', lane: 'Turn and fold', src: 'bento/index.html?v=turn',
    idea: 'The tile turns over as it grows, with the dense side on its back. The others lift a little and settle round it. Mono, the site as it is.' },
  { id: 'bt-fold', round: 14, name: 'Fold', lane: 'Turn and fold', src: 'bento/index.html?v=fold',
    idea: 'The tile is folded like a map. It spreads to the full width, then each panel swings down from the one above; closing folds them back up, last first. Field, from the saving board.' },
  { id: 'bt-dive', round: 14, name: 'Dive', lane: 'Fly in', src: 'bento/index.html?v=dive',
    idea: 'Each tile is a picture from the studies with its count. Opening flies the camera into the tile until it is the whole index, and its picture becomes the head of the section, like opening a study.' },
  /* ── round fifteen, 14 Nov 2026: looks for the Grid, every card its own small world and alive at rest, from his
     fold-phone screens, dot poster, pill dashboard and hi-fi player (his "it would be itneresting if they all felt
     alive in a sense - their own little worlds. layout wise i think i am liking the 'grid'"). One page, bento/,
     with ?v=grid&look= (looks/). P on the motion deck steps through the looks; Still (or H) stops the cards ── */
  { id: 'lk-transit', round: 15, name: 'Transit', lane: 'Cards as screens', src: 'bento/index.html?v=grid&look=transit',
    idea: 'From the fold-phone screens. Big two-tone type with round coloured letters for the disciplines, the figures on a black box with two tape reels, a red Years list whose arrows flip in a wave, a red capability panel with a yellow count, a sunburst behind Claude Code, a watch for the partners. Each card changes what it shows on its own clock.' },
  { id: 'lk-hifi', round: 15, name: 'Hi-fi', lane: 'Cards as instruments', src: 'bento/index.html?v=grid&look=hifi',
    idea: 'From the hi-fi player. A speaker grille that breathes beside the disciplines, a figure readout on a ruler of all 60 figures, Work as a player with a counter and a strip of the 31 studies, the years as a tuning scale with a needle, level meters and a knob for capabilities, a jog dial ringed with all 41 tools.' },
  { id: 'lk-dots', round: 15, name: 'Dots', lane: 'Cards as instruments', src: 'bento/index.html?v=grid&look=dots',
    idea: 'From the dot-matrix poster, on a black page. The disciplines as a dot equalizer, the lead figure spelled in dots that re-form for the next one, the years as columns of dots, Claude Code on a dot ticker, the partners in a checker of dots that twinkle, About set huge and cropped.' },
  { id: 'lk-sleeves', round: 15, name: 'Sleeves', lane: 'Cards as pictures', src: 'bento/index.html?v=grid&look=sleeves',
    idea: 'Every card a study picture to its edges, like a record sleeve, with the entry it shows set big in white over it, the biggest cropped by the foot. Each card plays its own entries one picture after another, at its own pace, so they never change together.' },
  { id: 'lk-mix', round: 15, name: 'Mix', lane: 'Cards as screens', src: 'bento/index.html?v=grid&look=mix',
    idea: 'One card from each look on the same Grid, the way the fold-phone screens mix a picture card, a black box and a red list: What I Make, Years and Worked With from Transit, Figures and About from Dots, Work from Sleeves, Capabilities and Tools from Hi-fi.' },
  /* ── round sixteen, 14 Nov 2026: Transit and Dots as one look, from his note on round fifteen ("i like transit and dots
     both a ton and wondering what a combo of just those two would look like?! ... i wonder for that one if there's one
     larger circle in the middle and it moves like the apple watch ios ... is there a HINT of theme we work in? ... when
     the cards open - i think we carry mroe of the theme inside of those"). bento/?v=grid&look=td ── */
  { id: 'lk-td', round: 16, name: 'Transit × Dots', lane: 'One look', src: 'bento/index.html?v=grid&look=td',
    idea: 'Transit\'s paper and two-tone type with the Dots boards: the headline over a dot equalizer, the figure board, the red Work, Years as the red card holding the year board, the big About word. Worked With is a watch face that slides to each partner in turn. With the hint on, figures generate out of noise, pictures sharpen through a dot screen, About is typed behind a caret, and the ground is a cutting mat. Opened cards carry the theme: bullets, dot meters, boards and keys.' },
  { id: 'lk-td-plain', round: 16, name: 'Transit × Dots, no hint', lane: 'One look', src: 'bento/index.html?v=grid&look=td&hint=0',
    idea: 'The same look with the hint off, to compare: plain ground, no caret, and the figures and pictures change the way Dots does.' },
  /* ── round seventeen, 15 Nov 2026: Transit × Dots in quieter colours, from his note on round sixteen ("can we try a
     less 'pop' palette? attached you'll see to knobs and dots have a less bright tone to them ... i love all the affects
     in the first version but maybe we drop the textures in the background"). bento/?v=grid&look=td&tone=rams ── */
  { id: 'lk-td-rams', round: 17, name: 'Transit × Dots, Rams tones', lane: 'One look', src: 'bento/index.html?v=grid&look=td&tone=rams',
    idea: 'The same cards in the colours of his Dieter Rams palette cards: knobs in brick, burnt orange, slate, tan, olive and bone, shaded like real knobs; off-white and sage cards on a sage ground; the boards in warm charcoal with cream dots; Years in brick. Every effect stays, and the cutting mat and the grid behind opened cards are gone. Rams on the deck flips back to the pop colours.' },
  { id: 'lk-td-pop', round: 17, name: 'Transit × Dots, pop', lane: 'One look', src: 'bento/index.html?v=grid&look=td',
    idea: 'Round sixteen as it was, to compare: the bright bullets, the black boards and the cutting mat.' },
  { id: 'lk-td-accents', round: 17, name: 'Transit × Dots, pop with Rams accents', lane: 'One look', src: 'bento/index.html?v=grid&look=td&tone=accents',
    idea: 'His comment on the Rams version: the accents of the Rams palettes on the pop version. The light ground, white cards, black boards and black cover stay; the knobs, Years, the Work word, the caret, the counts and the keys take brick, burnt orange, slate, tan, olive and bone. No textures behind the cards.' }
];
