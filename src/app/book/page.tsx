import type { Metadata } from "next";
import { availability } from "@/lib/booking";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { BookBoard } from "./BookBoard";

const TITLE = "Book a call";
const DESCRIPTION =
  "Thirty minutes with Jeremy Prasatik. Pick a time and tell me what you're working on.";

/* The site's own share card, as /custom's is. */
const CARD = { url: "/og-home-clean.jpg", width: 2400, height: 1260, alt: "Reckon House" };

/* Its own address in a shared link: without these it took the layout's, and
   apps that read og:url sent the click to the homepage. */
export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}/book` },
  openGraph: { title: TITLE, description: DESCRIPTION, type: "website", siteName: SITE_NAME, url: `${SITE_URL}/book`, images: [CARD] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [CARD.url] },
};

/* Availability is read per request, not baked: a slot claimed a minute
   ago has to be gone, and a statically rendered calendar is a calendar
   that lies as soon as anyone uses it. */
export const dynamic = "force-dynamic";

/* ── /book ──────────────────────────────────────────────────────────
 * Its own route rather than a block in a footer, for two reasons that
 * still hold: a calendar is a committal act that deserves the room,
 * and a URL is half of what a scheduling product is for, so this one
 * can be sent to somebody directly. What changed in September 2026 is
 * the clothes: the page is columns on the board's glass now, and the
 * week in it is the same component the board's Connect room and
 * /custom's last column use. Rendering lives in BookBoard; the grid
 * is computed here on the server, so the week is readable without a
 * script and the client only adds the ability to claim one.
 */
export default async function BookPage() {
  const days = await availability();
  return <BookBoard days={days} />;
}
