import { notFound } from "next/navigation";

// Setup pages for this Mac. On the live site every /admin page is a 404.
export default function AdminLayout({ children }: { children: React.ReactNode }) {
  if (process.env.NODE_ENV === "production") notFound();
  return children;
}
