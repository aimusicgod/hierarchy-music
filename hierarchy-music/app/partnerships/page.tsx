import type { Metadata } from "next";
import Link from "next/link";
import { forbes } from "@/lib/site";
export const metadata: Metadata = { title: "Partnerships & Recognition", description: "The partnerships and press recognition of Hierarchy Music and its founder.", alternates: { canonical: "/partnerships" } };
export default function Page() {
  return <div className="light"><div className="wrap page"><h1>Partnerships & Recognition</h1>
    <section className="division"><div><h2>Partnerships</h2></div><dl><div><dt>TikTok LIVE</dt><dd>Hierarchy Music is an Official TikTok LIVE Partner.</dd></div><div><dt>Amazon Web Services</dt><dd>Hierarchy Music is an AWS Partner.</dd></div></dl></section>
    <section className="division"><div><h2>Press</h2></div><dl><div><dt><a href={forbes.href} rel="noopener">{forbes.text}</a></dt><dd>{forbes.by}, Forbes. An interview with Vernica Serjilus, under the artist name Verphoria, on artificial intelligence in the music industry. It introduces her as Founder and CEO of Hierarchy Music.</dd></div></dl></section>
    <p className="muted small">Company names belong to their owners. Their mention here does not mean that they endorse Hierarchy Music.</p>
    <div className="actions"><Link className="button" href="/contact">Discuss a partnership</Link></div></div></div>;
}
