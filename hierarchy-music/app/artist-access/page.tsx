import type { Metadata } from "next";
import Link from "next/link";
import { Mark } from "@/components/brand";
export const metadata: Metadata = { title: "Artist Access", robots: { index: false } };
export default function Page() {
  return <div className="wrap page empty"><Mark className="empty-mark" /><h1>Artist Access</h1><p>A private space for invited artists. Sign-in is not open yet. Invited artists will receive access from their Hierarchy Music contact.</p>
    <p className="muted">Hierarchy Music will never ask for your password by message.</p><Link className="button ghost" href="/submit">Submit for Consideration</Link></div>;
}
