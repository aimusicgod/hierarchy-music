import type { Metadata } from "next";
import Link from "next/link";
import { getArtists } from "@/lib/content";
import { NotYet } from "@/components/empty";
export const metadata: Metadata = { title: "Artists", description: "Artists in the Hierarchy Music network, by invitation only." };
export default function Page() {
  const artists = getArtists();
  if (!artists.length) return <NotYet title="Artists by Invitation Only." text="Official artist profiles will appear here as each one is approved." />;
  return <div className="wrap page"><h1>Artists by Invitation Only.</h1><ul className="roster">{artists.map((a) => <li key={a.slug}><Link href={`/artists/${a.slug}`}>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src={a.image} alt="" width={1280} height={720} /><div><h2>{a.name}</h2><p>{a.summary}</p></div></Link></li>)}</ul>
    <p className="after">Making music of your own? <Link href="/submit">Submit for consideration</Link></p></div>;
}
