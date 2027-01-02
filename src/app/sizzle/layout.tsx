import { notFound } from "next/navigation";

// The capture page is for scripts/export-sizzle-gif.mjs on this Mac. It loads
// 7.8 MB of originals, so the live site answers 404, as /admin does.
export default function SizzleLayout({ children }: { children: React.ReactNode }) {
  if (process.env.NODE_ENV === "production") notFound();
  return children;
}
