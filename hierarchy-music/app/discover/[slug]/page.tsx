import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getArtist, getArtists } from "@/lib/catalogue";
type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => getArtists().map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const a = getArtist((await params).slug); if (!a) return {};
  return { title: a.name, description: `${a.name}. ${a.summary}`, alternates: { canonical: `/discover/${a.slug}` }, openGraph: { type: "profile", title: a.name, description: a.summary, images: [a.portrait] } };
}
export default async function Page({ params }: Props) {
  const a = getArtist((await params).slug); if (!a) notFound();
  return <div className="wrap page profile-page"><div className="profile-top">
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src={a.portrait} alt={a.portraitAlt} width={1600} height={2000} />
    <div><h1>{a.name}</h1><p>{a.summary}</p>{a.genre && <p className="muted">{a.genre}</p>}<div className="actions">{a.links.map((l) => <a key={l.href} className="button" href={l.href} rel="noopener">{l.label}</a>)}{a.slug === "vernica-serjilus" && <Link className="button ghost" href="/founder">Our Founder’s Story</Link>}</div></div></div>
    {a.video && <section><h2>{a.video.title}</h2><figure>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={a.video.still} alt={a.video.stillAlt} width={1600} height={900} loading="lazy" /><figcaption className="muted">From the music video. The full video will be shown when the channel starts and its permissions are complete.</figcaption></figure></section>}</div>;
}
