/* ── Signal ─────────────────────────────────────────────────────────
   The AI Jeremy uses at work, with a short note on each one.

   ONE NOTE IS ONE THING HE USES. It says where it runs in his work, what
   he thinks of it and one fact, and links to the maker's own page.

   REWRITTEN 27 Dec 2026 with the restyle (his "It would need design and
   voice"). Before, a note had a headline, what it is, three to five lines
   of what it does, how he uses it and what he thinks, 120 to 200 words.
   Now it is a line, a second line and a fact: his 26 Dec note on the case
   studies ("we're focusing on too many details ... instead of being high
   level") applies here too. The long versions are in git before this date.

   NO FABRICATION. A note states what he did with the thing, or what he
   thinks of it. Numbers come from his own work, never from a press release.

   Dates are absolute and authored: the day he posted it. Newest first
   (scripts/build-signal.mjs; run npm run signal after an edit). The cards on
   a desk (public/lab/study-bento/s-signal.js) and the page on a phone both
   read what that script writes, so every word is here and nowhere else. A
   new note needs a drawing in s-signal.js; until it has one the card shows
   the maker's name. */

export interface SignalEntry {
  /** Stable slug. The room names the entry's section from it. */
  id: string;
  /** ISO date he posted it. Sorting and grouping both key off this. */
  date: string;
  /** The thing's own name, short enough for a small card. */
  name?: string;
  /** The rest of the note (27 Dec 2026): what he thinks, or what he does with
   *  it, in one or two short sentences. Set in grey after the headline. */
  more?: string;
  /** One fact, as [label, fact]. */
  fact?: [string, string];
  /** What the thing is, for a reader who has never heard of it. */
  about?: string;
  /** The post's headline: one ordinary sentence from his own words about
   *  how he uses the thing (11 Oct 2026, his "do all nineteen that way").
   *  Never a composed twist; it has to pass VOICE.md's read-aloud test. */
  headline: string;
  /** The source's own title, set in the link line ("Read it at Anthropic:
   *  Introducing Claude Opus 5.5"). A product page with no title of its
   *  own leaves it out. */
  sourceTitle?: string;
  /** Who published it. */
  source: string;
  sourceUrl: string;
  /** The pages the post stands on (12 Oct 2026, his "i do like the
   *  sources...can we link out? ... logos for the sources is nice"), the
   *  first the one the headline answers: each the page's own title, who
   *  published it, its address and the parts it backs. Under
   *  ?signal=news they set as cards with the publisher's mark under the
   *  headline, and as a small tag after each part they back, each a link
   *  out. Without them the post's one source stands for all. */
  sources?: { url: string; title: string; by: string; backs?: ("what" | "does" | "use" | "think")[] }[];
  /** His note: first person, conversational, one opinion. A post in the
   *  four-part format (SIGNAL.md, 11 Oct 2026) keeps a short take for the
   *  index and lists, and the room sets the parts below instead. */
  take?: string | string[];
  /** What it is: one plain sentence, from the source. */
  what?: string;
  /** What it does: three to five lines from the source's own
   *  announcement, each a short sentence with a verb. */
  does?: string[];
  /** How I use it: where it runs in his work, the job, one specific.
   *  `useLabel` renames the part ("How I tested it", "What I'd try first"). */
  use?: string | string[];
  useLabel?: string;
  /** What I think: his take, in his words. */
  think?: string | string[];
  /** Topics. Title case, reused across entries. */
  tags: string[];
  /** The study the post touches, by its room key ("arc", "sally-os"):
   *  the room shows "See it in" under the note. */
  study?: string;
}

/* The page's own words: the line, the half that recedes, then the short story. */
export const SIGNAL_SUB = "The AI I use at work";
export const SIGNAL_LEDE = "This is the AI I use at work, and what I think of it.";
export const SIGNAL_DIM = "Each one is in something I built or part of how I work.";
/** [sentence, grey, the note it opens] */
export const SIGNAL_STORY: [string, 0 | 1, string?][] = [
  ["When a new model or tool comes out, I test it against what I already use.", 0],
  ["These are my notes on the ones I kept.", 1],
  ["TinyFish and Opus 5.5 run in Sally Marketing OS.", 0, "tinyfish"],
  ["Perceptron Mk1 reads the video in A.R.C.", 1, "perceptron-mk1"],
  ["Sonnet 5 answers questions on this site.", 1, "claude-sonnet-5"],
  ["Dia is my browser.", 0, "dia-browser"],
  ["Dispatch is for when I’m away from the desk.", 1, "claude-dispatch"],
];
export const SIGNAL_NOTE: [string, string] = ["Sources", "Every note links to the maker’s own page"];

export const SIGNAL: SignalEntry[] = [
  {
    /* cleared by him to share on 12 Oct 2026; "better" and the cost are his words */
    id: "tinyfish",
    date: "2026-10-12",
    name: "TinyFish",
    headline: "TinyFish reads the live web for Sally Marketing OS.",
    more: "In my tests it did better than an LLM with a headless browser, and the cost is fantastic.",
    fact: ["The first sweep", "13 stories Gemini and Perplexity hadn’t found"],
    about: "Web search and browsing for AI agents",
    source: "TinyFish",
    sourceUrl: "https://www.tinyfish.ai/",
    tags: ["TinyFish", "Agents", "Sally Marketing OS"],
    study: "sally-os",
  },
  {
    /* the test's numbers are his, from Sally Marketing OS, cleared on 8 Oct 2026: 18 briefs, the audit needed six fixes on
       Opus 4.6, one on Opus 5, none on 5.5; a blind read picked 5.5 over Opus 5 thirteen times out of sixteen */
    id: "claude-opus-5-5",
    date: "2026-10-11",
    name: "Opus 5.5",
    headline: "Opus 5.5 is my daily workhorse.",
    more: "It’s the best model I’ve used to date, and somehow it feels stronger a few weeks after launch.",
    fact: ["In Sally Marketing OS", "Strategy moved to it the day it came out, and copy three days later"],
    about: "The first of Anthropic’s Claude 5.5 models",
    source: "Anthropic",
    sourceTitle: "Introducing Claude Opus 5.5",
    sourceUrl: "https://www.anthropic.com/claude-opus-5-5",
    tags: ["Claude", "Models", "Sally Marketing OS"],
    study: "sally-os",
  },
  {
    id: "claude-dispatch",
    date: "2026-10-06",
    name: "Dispatch",
    headline: "I send Claude a task from my phone, and it gets done on my Mac.",
    more: "Usually it’s this site, my email or an app I need checked.",
    about: "One conversation with Claude across your phone and your computer",
    source: "Anthropic",
    sourceTitle: "Put Claude to work on your computer",
    sourceUrl: "https://claude.com/blog/dispatch-and-computer-use",
    tags: ["Claude Code", "Agents", "Claude"],
  },
  {
    id: "perceptron-mk1",
    date: "2026-10-05",
    name: "Perceptron",
    headline: "A.R.C. reads its room videos with Perceptron Mk1.",
    more: "It picks up the spatial context a single photo misses.",
    fact: ["In the app", "Walk a room with your phone and it follows each object through the space"],
    about: "A model built to understand video and the physical world",
    source: "Perceptron",
    sourceTitle: "Introducing Perceptron Mk1",
    sourceUrl: "https://www.perceptron.inc/blog/introducing-perceptron-mk1",
    tags: ["Models", "Video", "A.R.C."],
    study: "arc",
  },
  {
    /* his words on the review page, 8 Oct 2026: "you name a browser and i've used it - like REALLY given them a week or so
       of real daily use. i kept finding myself coming back to Dia - not really because of the AI but as a true creative
       person...it just looks and works so damn good. every pixel, every micro animation...loads smooth in all the right
       places and ways." */
    id: "dia-browser",
    date: "2026-10-05",
    name: "Dia",
    headline: "You name a browser and I’ve used it, and I keep coming back to Dia.",
    more: "It’s not really because of the AI. It just looks and works so damn good.",
    fact: ["Every browser gets", "A week or so of real daily use"],
    about: "A browser with AI built in",
    source: "The Browser Company",
    sourceUrl: "https://www.diabrowser.com",
    tags: ["Browsers", "Tools"],
  },
  {
    id: "claude-sonnet-5",
    date: "2026-09-06",
    name: "Sonnet 5",
    headline: "I moved the Ask on this site to Sonnet 5.",
    more: "In my test Haiku made up a reason for A.R.C. Sonnet answered from the case study.",
    fact: ["The test", "Twelve why questions to Sonnet 5 and Haiku 4.5"],
    about: "Anthropic’s mid-sized Claude model",
    source: "Anthropic",
    sourceTitle: "Introducing Claude Sonnet 5",
    sourceUrl: "https://www.anthropic.com/news/claude-sonnet-5",
    tags: ["Models", "Claude"],
  },
];

/* ── Helpers ──────────────────────────────────────────────────────── */

const MONTH = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

/** "October 6", over its entry in the room. */
export function dayHead(iso: string): string {
  const [, m, d] = iso.split("-");
  return `${MONTH[Number(m) - 1]} ${Number(d)}`;
}

/** The entries newest first, whatever order the file holds them in.
 *  Stable, so two on one day keep the order they were written in. */
export const NEWEST: SignalEntry[] = [...SIGNAL].sort((a, b) =>
  a.date < b.date ? 1 : a.date > b.date ? -1 : 0
);
