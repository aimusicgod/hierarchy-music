import type { Metadata } from "next";
import Link from "next/link";
import { Film } from "@/components/film";
import { company } from "@/lib/business";
import { forbes, invitePath, site, social } from "@/lib/site";

const description = "Hierarchy Music is an AI-integrated music television and entertainment network connecting exceptional artists, audiences and culture through curated entertainment.";
export const metadata: Metadata = { title: { absolute: "Hierarchy Music | The Next Era of Music Television" }, description, alternates: { canonical: "/" } };

export default function Home() {
  const org = { "@context": "https://schema.org", "@type": "Organization", name: site.name, legalName: "Hierarchy Music LLC", url: site.url, logo: `${site.url}/brand/icon-512.png`, slogan: site.tagline, description, sameAs: social.map(([, h]) => h), founder: { "@type": "Person", name: "Vernica Serjilus", url: site.founderUrl } };
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(org) }} />
    <section className="hero"><div className="wrap hero-main">
      <div className="hero-copy">
        <h1>The Next Era of Music Television.</h1>
        <p>An AI-integrated entertainment destination connecting exceptional artists, audiences and culture.</p>
        <p className="hero-note">Artists by Invitation Only.</p>
        <div className="actions"><Link className="button" href="/watch">Watch</Link><Link className="button ghost" href="/discover">Discover</Link><Link className="button ghost" href={invitePath}>Request an Invite</Link></div>
      </div><Film /></div></section>

    <div className="light">
      <section className="wrap band company"><h2>Where Music, Technology and Culture Converge.</h2>
        <div><p>{company[0]}</p><p>{company[1]}</p><p className="creed">{company[2]}</p>
          <div className="actions"><Link className="button" href="/about">About the company</Link><Link className="button ghost" href="/our-business">Our Business</Link></div></div></section>
    </div>

    <section className="founder-intro">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/home/vernica.webp" alt="Portrait of Vernica Serjilus" width={1600} height={2000} loading="lazy" />
      <div><h2>Before the World Heard Her.</h2><p>Born from an artist’s journey, shaped by adversity, and built to protect the integrity of music.</p><Link className="button" href="/founder">Our Founder’s Story</Link></div></section>

    <div className="light">
      <section className="wrap band company"><h2>Artists by Invitation Only.</h2>
        <div><p>Exceptional artistry deserves exceptional opportunities. Hierarchy Music selectively identifies artists with distinctive creative identities, professional ambition and a commitment to artistic excellence.</p>
          <div className="actions"><Link className="button" href={invitePath}>Request an Invite</Link></div></div></section>
      <section className="wrap band credentials" aria-labelledby="cred"><h2 id="cred"><Link href="/partnerships">Partnerships & Recognition</Link></h2>
        <dl><div><dt>TikTok LIVE</dt><dd>Official TikTok LIVE Partner</dd></div><div><dt>Amazon Web Services</dt><dd>AWS Partner</dd></div><div><dt>Forbes</dt><dd><a href={forbes.href} rel="noopener">{forbes.text}</a>, {forbes.by}</dd></div></dl></section>
    </div>
  </>;
}
