import type { Metadata } from "next";
import Link from "next/link";
import { getArtists } from "@/lib/catalogue";
export const metadata: Metadata = { title: "Discover", description: "Meet the artists presented by Hierarchy Music.", alternates: { canonical: "/discover" } };
export default function Page() {
  return <div className="wrap page"><p className="state">Prelaunch</p><h1>Discover the artists.</h1><p className="intro">A curated selection, chosen by people. Each artist appears here only with their approval.</p>
    <ul className="artists">{getArtists().map((a) => <li key={a.slug}><Link href={`/discover/${a.slug}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={a.portrait} alt={a.portraitAlt} width={1600} height={2000} /><div><h2>{a.name}</h2><p>{a.summary}</p></div></Link></li>)}</ul>
    <p className="muted">New artists join this page by invitation.</p></div>;
}
