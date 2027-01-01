import type { Metadata } from "next";
import Link from "next/link";
import { forbes } from "@/lib/site";
export const metadata: Metadata = { title: "About", description: "Hierarchy Music is a music and entertainment company working across music, media, technology and artist development." };
export default function Page() {
  return <div className="light"><div className="wrap page about"><h1>Where Music, Technology and Culture Converge.</h1>
    <p className="intro">Hierarchy Music is a record label, music publisher, creator network and digital entertainment company based in Florida.</p>
    <section><h2>Mission</h2><p>To identify exceptional artists, develop them with care, and give their work a stage that audiences return to every day.</p></section>
    <section><h2>Vision</h2><p>A music television destination for this generation, carried on phones, computers and the living room screen.</p></section>
    <section><h2>Leadership</h2><p><strong>Vernica Serjilus</strong><br />Founder and Chief Executive Officer</p></section>
    <section><h2>Partnerships</h2><p>Official TikTok LIVE Music Partner. AWS Partner.</p></section>
    <section id="press"><h2>Press</h2><p><a href={forbes.href} rel="noopener">{forbes.title}</a><br />Forbes, May 31, 2021</p></section>
    <section><h2>Technology</h2><p>Hierarchy Music uses AI and modern media tools in its work, with people making the editorial and artist decisions. Eterlux is an independent technology company whose software supports Hierarchy Music operations. The two are separate companies.</p></section>
    <section><h2>Contact</h2><p>Hierarchy Music LLC, Florida, USA<br /><Link href="/contact">Send an inquiry</Link></p></section></div></div>;
}
