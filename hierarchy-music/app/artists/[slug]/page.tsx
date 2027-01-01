import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { VideoCard } from "@/components/discover";
import { Follow } from "@/components/library";
import { SongList } from "@/components/music";
import { getArtist, getArtists, getSongs, getVideos } from "@/lib/content";
type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => getArtists().map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const a = getArtist((await params).slug); if (!a) return {};
  return { title: a.name, description: a.summary, alternates: { canonical: `/artists/${a.slug}` }, openGraph: { type: "profile", title: a.name, description: a.summary, images: [a.image] } };
}
export default async function Page({ params }: P) {
  const a = getArtist((await params).slug); if (!a) notFound();
  const videos = getVideos().filter((v) => v.artist === a.slug), songs = getSongs().filter((s) => s.artist === a.slug);
  return <article>
    <header className="profile">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={a.image} alt="" /><div className="wrap"><h1>{a.name}</h1><p>{a.demo ? "Demonstration profile" : "Official Hierarchy Music artist"}, {a.genre}</p><Follow slug={a.slug} name={a.name} /></div></header>
    <div className="wrap profile-body"><div>{videos.length > 0 && <section><h2>Videos</h2><div className="cards two">{videos.map((v) => <VideoCard key={v.slug} v={v} />)}</div></section>}
      {songs.length > 0 && <section><h2>Songs</h2><SongList songs={songs} /></section>}</div>
      <aside><section><h2>About</h2>{a.bio.map((p) => <p key={p}>{p}</p>)}</section>
        {a.links.length > 0 && <section><h2>Official links</h2><ul className="plain">{a.links.map((l) => <li key={l.href}><a href={l.href} rel="noopener">{l.label}</a></li>)}</ul></section>}
        {a.appearances.length > 0 && <section><h2>Appearances</h2><ul className="plain">{a.appearances.map((x) => <li key={x.date + x.title}>{x.date}, {x.title}, {x.place}</li>)}</ul></section>}</aside></div>
  </article>;
}
