"use client";

import { Analytics } from "@vercel/analytics/next";

/* A thread's address is the only key to it, so the count hears /thread and
   never which one. */
export function SiteAnalytics() {
  return (
    <Analytics
      beforeSend={(event) => ({ ...event, url: event.url.replace(/\/thread\/[^/?#]+/, "/thread/private") })}
    />
  );
}
