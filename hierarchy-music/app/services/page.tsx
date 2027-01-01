import type { Metadata } from "next";
import Link from "next/link";
export const metadata: Metadata = { title: "Services", description: "Record label, music publishing, creator network, marketing, partnerships and production from Hierarchy Music." };
const services = [
  ["Record label", "Music development, release strategy, distribution coordination and commercial opportunities."],
  ["Music publishing", "Songwriter development, publishing administration, licensing and synchronization opportunities."],
  ["Creator network", "TikTok LIVE creator development, audience growth, livestream strategy and monetization support."],
  ["Marketing and creative development", "Brand identity, campaign strategy, commercial production, social media, publicity and promotional activations."],
  ["Commercial partnerships", "Sponsorships, brand partnerships, merchandise and strategic collaborations."],
  ["Production services", "Access to approved recording studios, creative professionals, production partners and other industry resources."],
];
export default function Page() {
  return <div className="light"><div className="wrap page"><h1>Everything around the music.</h1><p className="intro">Hierarchy Music works with invited artists from first development through release, audience and commercial growth.</p>
    <dl className="services">{services.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl>
    <section className="in-work"><h2>In preparation</h2><p>The 24-hour music channel, fan accounts, song streaming and the online Artist Access portal are being built and are not available yet.</p></section>
    <p className="muted small">Services are offered to invited artists and differ by agreement. Nothing here promises income, placement or acceptance.</p>
    <div className="actions"><Link className="button" href="/submit">Submit for Consideration</Link><Link className="quiet" href="/contact">Discuss a partnership</Link></div></div></div>;
}
