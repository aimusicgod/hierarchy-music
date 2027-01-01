import type { Metadata } from "next";
import Link from "next/link";
import { Mark } from "@/components/brand";
import { VideoCard } from "@/components/discover";
import { Tonight } from "@/components/tv";
import { getArtists, getChannels, getVideos } from "@/lib/content";
import { forbes, site } from "@/lib/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  const videos = getVideos(), artists = getArtists(), [channel] = getChannels();
  const [first, ...rest] = videos.filter((v) => v.category !== "Concerts" && v.category !== "Series");
  const [lead, ...others] = [...artists].reverse();
  const org = { "@context": "https://schema.org", "@type": "Organization", name: site.name, url: site.url, logo: `${site.url}/brand/badge-512.png`, slogan: site.tagline, founder: { "@type": "Person", name: "Vernica Serjilus" } };
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(org) }} />
    <section className="hero" data-plain={!channel}>
      {channel
        // eslint-disable-next-line @next/next/no-img-element
        ? <img className="hero-image" src="/demo/stage.webp" srcSet="/demo/stage-800.webp 800w, /demo/stage.webp 1600w" sizes="100vw" alt="" fetchPriority="high" />
        : <Mark className="hero-mark" />}
      <div className="wrap hero-copy">
        <h1>The Next Era of Music Television.</h1>
        <p>A curated entertainment destination connecting exceptional artists, audiences and culture.</p>
        <div className="actions"><Link className="button" href="/tv">Watch</Link><Link className="button ghost" href="/discover">Discover</Link><Link className="quiet" href="/submit">Submit for consideration</Link></div>
      </div>
      {channel && <section className="wrap hero-guide" aria-labelledby="tonight"><h2 id="tonight"><Link href="/tv">{channel.name}</Link><small>Demonstration schedule</small></h2><Tonight channel={channel} /></section>}
    </section>

    {first && <section className="wrap band"><div className="band-head"><h2>Selected videos</h2><Link href="/discover">All videos</Link></div>
      <div className="feature"><VideoCard v={first} lead /><div>{rest.slice(0, 2).map((v) => <VideoCard key={v.slug} v={v} />)}</div></div></section>}

    <section className="wrap band channel"><h2>One channel, on all day.</h2>
      <div><p>Hierarchy Music TV is being prepared as a 24-hour channel: music videos in continuous rotation, premieres, artist interviews, original series, live performances and special broadcasts.</p>
        <p>It has not started broadcasting. When it does, it will say so here.</p></div></section>

    {lead && <section className="wrap band artists"><div className="band-head"><h2>Artists on the channel</h2><Link href="/artists">All artists</Link></div>
      <div className="artist-feature"><Link href={`/artists/${lead.slug}`} className="artist-lead">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={lead.image} alt="" width={1280} height={720} loading="lazy" /><h3>{lead.name}</h3><p>{lead.summary}</p></Link>
        <ul>{others.map((a) => <li key={a.slug}><Link href={`/artists/${a.slug}`}><h3>{a.name}</h3><p className="muted">{a.summary}</p></Link></li>)}</ul></div></section>}

    <div className="light">
      <section className="wrap band invite"><h2>Artists by Invitation Only.</h2><div><p>Hierarchy Music identifies, develops and supports exceptional talent through a selective artist development and entertainment network.</p>
        <p>Anyone may submit for consideration. A submission is not an invitation, and an invitation always comes from us directly.</p><Link className="button" href="/submit">Submit for Consideration</Link></div></section>
      <section className="wrap band credentials" aria-labelledby="cred"><h2 id="cred">Partners and press</h2>
        <dl><div><dt>TikTok LIVE</dt><dd>Official TikTok LIVE Music Partner</dd></div><div><dt>Amazon Web Services</dt><dd>AWS Partner</dd></div><div><dt>Forbes</dt><dd><a href={forbes.href} rel="noopener">{forbes.title}</a>, May 31, 2021</dd></div></dl></section>
    </div>
  </>;
}
