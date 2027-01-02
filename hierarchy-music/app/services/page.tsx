import type { Metadata } from "next";
import Link from "next/link";
import { services } from "@/lib/business";
import { invitePath } from "@/lib/site";
export const metadata: Metadata = { title: "Services", description: "An integrated ecosystem designed to develop exceptional talent, protect artistic integrity and create meaningful opportunities in the global entertainment industry.", alternates: { canonical: "/services" } };
export default function Page() {
  return <><div className="light"><div className="wrap page"><h1>Beyond the Music.</h1>
    <p className="intro">An integrated ecosystem designed to develop exceptional talent, protect artistic integrity and create meaningful opportunities in the global entertainment industry.</p>
    <dl className="services">{services.map((s) => <div key={s.name}><dt>{s.name}</dt><dd>{s.text}{s.note && <strong>{s.note}</strong>}</dd></div>)}</dl></div></div>
    <section className="closing standard"><div className="wrap"><h2>Art Comes First.</h2><p className="tag">Every service is designed around the artist, supported by technology and guided by integrity.</p>
      <h2>Artists by Invitation Only.</h2><p>Can you reach the standard?</p><p>Can you carry the weight?</p>
      <Link className="button" href={invitePath}>Request an Invite</Link>
      <p className="fine">Services are subject to eligibility, availability and individual agreements. Acceptance and career outcomes are not guaranteed.</p></div></section></>;
}
