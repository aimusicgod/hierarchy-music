import type { Metadata } from "next";
import Link from "next/link";
import { company, services } from "@/lib/business";
export const metadata: Metadata = { title: "Our Business", description: "Music, media and technology: the integrated entertainment ecosystem of Hierarchy Music.", alternates: { canonical: "/our-business" } };
export default function Page() {
  return <div className="light"><div className="wrap page"><h1>An Integrated Entertainment Ecosystem.</h1><p className="intro">Music. Media. Technology.</p>
    <section className="division"><div><h2>The company</h2></div><div className="prose"><p>{company[0]}</p><p>{company[1]}</p><p className="creed">{company[2]}</p></div></section>
    <section className="division"><div><h2>Business areas</h2></div><div><ul className="values">{services.map((s) => <li key={s.name}>{s.name}</li>)}</ul><p className="after-form">For artists: <Link href="/services">what each service includes</Link>.</p></div></section>
    <section className="division"><div><h2>Technology</h2></div><div className="prose"><p>AI is integrated across our business infrastructure. Technology supports the entertainment experience. It does not replace human creativity or artistic expression.</p></div></section>
    <div className="actions"><Link className="button" href="/contact">Contact us</Link><Link className="button ghost" href="/partnerships">Partnerships &amp; Recognition</Link></div></div></div>;
}
