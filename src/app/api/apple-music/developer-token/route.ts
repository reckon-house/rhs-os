/**
 * Returns a fresh Apple Music Developer Token.
 *
 * Used client-side by /admin/connect-music to initialize MusicKit JS for the
 * one-time auth flow that captures the Music User Token.
 *
 * NOTE: The Developer Token is technically intended to be public-ish (it's
 * embedded in MusicKit JS apps anywhere in the wild), but it does grant access
 * to "personalized requests for authorized users" via the same key. So it is
 * handed out on localhost only, where /admin/connect-music is used; the live
 * site answers 404 (24 Dec 2026).
 */

import { NextResponse } from "next/server";
import { generateDeveloperToken } from "@/lib/apple-music";

export async function GET() {
  if (process.env.NODE_ENV === "production") {
    return new NextResponse(null, { status: 404 });
  }
  try {
    const token = await generateDeveloperToken();
    return NextResponse.json({ token });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Unknown error" },
      { status: 500 }
    );
  }
}
