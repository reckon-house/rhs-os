/* ── A ROOM'S CHAPTERS (4 Oct 2026) ──────────────────────────────────────
   His "do we have a format opportunity here? are there tabs or sections a
   user can easily navigate to with simple yet powerful sections names",
   then "go ahead and make them what you think best and we can go from
   there". A long room gets a short contents under its title, each line
   what one part of the work does, in his figures where he has them, and
   each line opens that part (pic, where named, is the part's picture for
   the contents that show one, a file of the study's own; 6 Oct, the
   thumbnails in Flow's lines). study-panel.js sets them, and keeps their
   numbers in the running head, the one the reader is in opened to its
   line. A chapter names its section by the first words of that section's
   head, which survive fragments.js being built again (its ids do not).
   Only the long studies have chapters. A line is set as the room's
   subtitle is, one size in two tones: what the part does in ink (t), the
   rest in grey (g); app names the part of the work it is. */
window.DENSITY_CHAPTERS = {
  /* his figures (4 Oct, "yes, those numbers ARE real!"): 30 hours a week
     on watching competitors, and 40 a week across the teams that write,
     design and code the campaigns. The lines after his "do these 'sell'
     more? I also think it's a miss to NOT mention this was built with AI
     more in these lists" ("love this!"): AI said where it is specific,
     never at the head of two lines running, and a sixth line for how it
     was built. The half day to three minutes is the deck builder's, in the
     study's utilities section; four months and AI as the engineering
     partner are its closing's */
  /* 11 Dec 2026: the rebuild's order (Intelligence, Campaign Studio, Asset Hub, Chat, Apps, Built); the earlier sections stay in the study, unchaptered, until he is happy with the new */
  "sally-os": [
    { head: "Intelligence keeps up", t: "Intelligence reads the market each week,", g: "and six competitors' homepages", app: "Intelligence", pic: "sally-os-platform-hero.jpg" },
    { head: "Campaign Studio lays out", t: "Campaign Studio lays out the work,", g: "from the team's briefs", app: "Campaign Studio", pic: "sally-os-brand-brain-hero.jpg" },
    { head: "Sally's old asset library", t: "AI finds any asset", g: "by what's in it", app: "Asset Hub", pic: "sally-os-asset-hub-hero.jpg" },
    { head: "Teammates and the agent work", t: "Teammates and the agent work", g: "in the same thread", app: "Chat" },
    { head: "Fourteen apps each handle a job", t: "Custom apps built for individual teams,", g: "one turns half a day of deck work into three minutes", app: "Apps", pic: "sally-os-utilities-marketplace-hero.jpg" },
    { head: "The team that needed the Marketing OS", t: "Built in about four months,", g: "with AI as the engineering partner", app: "" },
  ],
};
