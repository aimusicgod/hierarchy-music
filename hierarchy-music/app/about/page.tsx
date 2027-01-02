import type { Metadata } from "next";
import Link from "next/link";
export const metadata: Metadata = { title: "About", description: "Hierarchy Music is an AI-integrated music television and entertainment network founded by Vernica Serjilus.", alternates: { canonical: "/about" } };
import { company } from "@/lib/business";
const principles = [
  ["Art Comes First.", "Music is not simply a commercial product. It represents human expression, identity, culture and lived experience. Business and technology should support artistic expression rather than compromise it."],
  ["Integrity Is Non-Negotiable.", "We seek to help artists navigate the entertainment industry through education, transparency, responsible professional relationships and carefully evaluated opportunities."],
  ["Excellence Carries Responsibility.", "We hold high standards for artists, employees, contractors, vendors and commercial partners. Talent must be accompanied by professionalism, integrity, discipline and accountability."],
];
const values = ["Artistic integrity", "Excellence", "Education", "Accountability", "Innovation", "Authenticity", "Responsible artist development", "Ethical professional relationships"];
export default function Page() {
  return <><div className="light"><div className="wrap page about"><h1>Where Music, Technology and Culture Converge.</h1>
    <p className="intro">{company[0]}</p>
    <p className="wide">{company[1]}</p><p className="creed">{company[2]}</p>
    <section><h2>Mission</h2><p>To shape the future of music entertainment by discovering exceptional artists, amplifying creative expression and connecting talent with audiences through innovative technology, artistic integrity and curated programming.</p></section>
    <section><h2>Vision</h2><p>To establish Hierarchy Music as a globally recognized destination for music, entertainment, artistic discovery and cultural innovation.</p></section>
    <section><h2>Values</h2><ul className="values">{values.map((v) => <li key={v}>{v}</li>)}</ul></section></div></div>
    <section className="principles"><div className="wrap">{principles.map(([t, d]) => <div key={t}><h2>{t}</h2><p>{d}</p></div>)}</div></section>
    <div className="light"><section className="wrap band leader" aria-labelledby="lead">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/home/vernica.webp" alt="Portrait of Vernica Serjilus" width={1600} height={2000} loading="lazy" />
      <div><h2 id="lead">Vernica Serjilus</h2><p>Founder & Chief Executive Officer</p><div className="actions"><Link className="button" href="/founder">Our Founder’s Story</Link></div></div></section></div></>;
}
