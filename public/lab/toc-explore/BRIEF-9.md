# Credits, pushed (8 Nov 2026): round nine of the TOC explorations

Read `BRIEF-8.md` in this folder first, in full: what the index is, what must survive, the kit, the shoot tool, the house rules. Everything there still holds unless this brief changes it. Then read this.

## What happened in round eight

Ten concepts turned the index (the left half of reckon.house) into magazine spreads, from his three references in `inspo-8/`. They are all live in the comparison room: `http://localhost:3000/lab/toc-explore/index.html?r=8`. Open every one in a browser-sized shot before you start (the shots are in `/private/tmp/claude-501/-Volumes-ReckonHouse-RHS-OS/f61612e1-a705-42bc-a1e7-e37f169d5f12/scratchpad/toc/shots/<id>/`), and read the header comment of each `index.html`.

## His reaction, in his words (8 Nov)

> "there is SO MUCH goodness in here - impossible to pick! i've scrolled them a handful of times - here's my initial thoughts:
> i love the big serif numbers from numeral as an element somewhere or mixed in
> chamberi - i like the lists and the serif use
> broken words - probably the hardest for me to see using and didnt find any elements i right away thought "that's a keeper"
> ledger - i like the vertical headline use
> leaves - i liked the idea of some of it here but didnt think it was pushed as some of the other concepts
> folio - same as leaves
> display - loved the big type use and the negative space
> credits - one of my favs. the lists and vary fonts/weights is super fun
> issue - really like mixing serif and sans serif like the user of parallax and mixing in interactivity
> held - same as issue
> ...credits is probably my fav on it's own if i had to pick one but i think maybe we take it as the base and dig into it - REALLY push it with some of the other comments and see what else we can do with it."
>
> "i have wondered if we flip the left and right sides too as an option?"

So this round has one base: **`av-mixed` ("Credits")**. Every concept starts as a copy of `av-mixed/` and pushes it hard, folding in what he liked elsewhere:

| From | What he liked | Where it lives |
|---|---|---|
| Credits (`av-mixed`) | the lists, the varied fonts and weights, "super fun" | the base |
| Numeral (`vg-numeral`) | the big serif numbers, "as an element somewhere or mixed in" | Bodoni Moda numerals taller than the screen |
| Chamberí (`vg-credits`) | the lists and the serif use | Bodoni Moda roman, italic and capitals inside the runs |
| Ledger (`np-ledger`) | the vertical headline | the giant word standing up the gutter |
| Display (`av-scale`) | the big type and the negative space | one enormous moment per spread, white shaped around it |
| The issue, Held (`is-issue`, `is-pinned`) | mixing serif and sans, parallax, interactivity | sticky and scroll-driven css, hover that does something |
| Leaves, Folio | liked the idea, "not pushed" | the book's folios and calm, if you use them, push them |
| Broken words (`np-stack`) | no keepers | do not lean on heavy condensed stacks |

"REALLY push it" is the instruction. Credits is the floor, not the ceiling. A concept that looks like Credits with a few extras has missed; one that a reader would recognise as Credits' grandchild, louder, stranger and better composed, has landed.

## New this round

- **Faces:** Avenir Next (all the cuts av-mixed uses) and **Bodoni Moda** (kit/fonts.css) are the pair, because he named the serif and sans mix twice. Other faces only if you can say why. Keep the Mac system cuts av-mixed already uses (Avenir Next Italic, Condensed); name them in the header.
- **The flip.** He asked whether the halves could swap. The kit now does it: `?flip=1` on any concept sets `html[data-flip]`, `.toc` moves to the right half and `.cover` to the left, and `kit/stage.js` turns the wires round (they leave from the start of an entry's first line and run left to a node at the cover's right edge). **Every concept must work both ways.** Anything you place against a side (fixed folios, a vertical headline in the left gutter, text that bleeds off an edge, a numeral that runs off the page) must mirror under `html[data-flip]` so the composition reads as designed on both sides, not just shifted. Shoot both: the shoot tool writes a flipped run to `shots/<id>-flip/` when you pass `--src '<id>/index.html?flip=1'`.
- **Work labels, not study titles.** Five studies share a house's name in `studies[k].title` ("The Fairview" for both the foyer and the sitting room, "Hill Country home" for three rooms). Always print the Work label (`T.work[].label`, or `XR.entry('study/' + k).label`). av-mixed already does; keep it that way.
- **Interactivity is welcome** beyond the cross-reference: an entry that changes treatment when you rest on it, a count that becomes a giant numeral, a run that re-deals its styles, parallax between a head, a block and a picture. It must stay quiet and precise ("restraint" is his word for motion), never fight the hover, and respect prefers-reduced-motion. If your own motion moves a lit entry, call `STAGE.redraw()`.

## House rules (unchanged, repeated because they matter)

Write only inside your own concept folders under `/Volumes/ReckonHouse/RHS/OS/public/lab/toc-explore/`. Do not edit `kit/`, `_starter/`, `av-mixed/`, `index.html`, `live/`, another concept's folder or anything under `public/lab/density/` (the live site). No git. No network. Only the site's own words from `kit/toc-data.js`: no new sentences, no taglines; small functional marks are fine. Every one of the 233 entries stays a `data-key` hover target. No em dashes anywhere a reader sees. Nothing under 9px. The dev server at `localhost:3000` is already running: do not start, stop or restart it.

## How to work

Copy `av-mixed/` into your folder, rename what needs renaming, then build, shoot, look at every shot at full size, fix. **At least three rounds per concept**, each round shooting both normal and flipped, and hovering `line/digital`, `study/arc`, `cap/creative-direction` and one figure. Check the count of data-key entries by script (233 unique) before you report.

## Report back

A short final message. Per concept: id, a one or two word name, the idea in one plain sentence for the room's caption (no em dashes), what it took from which concept, the three biggest moves, the faces, its height in screens at 1512x945, the best three shot paths (at least one flipped), and anything rough you know about.
