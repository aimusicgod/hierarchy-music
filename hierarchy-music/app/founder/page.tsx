import type { Metadata } from "next";
import Link from "next/link";
import { Lockup } from "@/components/brand";
import { invitePath, forbes, site } from "@/lib/site";
import { getStory, type Photo } from "@/lib/story";

const title = "Vernica Serjilus | Founder & CEO of Hierarchy Music", description = "Discover the personal journey of Vernica Serjilus, the artist and entrepreneur whose childhood experiences and commitment to artistic integrity inspired Hierarchy Music.";
export const metadata: Metadata = { title: { absolute: title }, description, alternates: { canonical: "/founder" }, openGraph: { type: "profile", title, description, images: ["/brand/share.png"] } };

const Picture = ({ p }: { p: Photo }) => <figure className={`photo ${p.place}`} style={p.place === "small" && p.width < 620 ? { maxWidth: p.width } : undefined}>
  {/* eslint-disable-next-line @next/next/no-img-element */}
  <img src={p.src} alt={p.alt} width={p.width} height={p.height} loading="lazy" />{p.caption && <figcaption>{p.caption}</figcaption>}</figure>;

const profile = [
  ["Executive leadership", "Founder and Chief Executive Officer of Hierarchy Music."],
  ["Music", "Singer-songwriter, composer and record producer."],
  ["Publishing and recording", "Music publisher and owner of a record label based in South Florida."],
  ["Modeling", "Entered the entertainment industry through modeling and music."],
  ["AI and music", "Interviewed by Forbes in 2021, under the artist name Verphoria, about artificial intelligence in the music industry."],
];

export default function Founder() {
  const chapters = getStory();
  const person = { "@context": "https://schema.org", "@type": "Person", name: "Vernica Serjilus", alternateName: "Verphoria", jobTitle: "Founder & Chief Executive Officer", url: site.founderUrl, mainEntityOfPage: `${site.url}/founder`, image: `${site.url}/home/vernica.webp`, worksFor: { "@type": "Organization", name: site.name, url: site.url }, sameAs: [site.founderUrl] };
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
    <section className="opening">
      <div><p className="who">Vernica Serjilus<br /><span>Founder & Chief Executive Officer</span></p><h1 id="c0">Before the World Heard Her.</h1><p className="lede">A Dream. A Journey. A Purpose.</p></div>
      {/* eslint-disable @next/next/no-img-element */}
      <img src="/founder/portrait.webp" alt="Portrait of Vernica Serjilus, smiling, in a black turtleneck" width={978} height={978} fetchPriority="high" />
    </section>
    <article className="light story">
      {chapters.map((c, i) => <section key={c.title} className="wrap chapter" aria-labelledby={`c${i}`}>
        {i > 0 && <h2 id={`c${i}`}>{c.title}</h2>}
        {c.blocks.map((b) => b.photo?.place === "side" && <Picture key={b.photo.src} p={b.photo} />)}
        <div>{c.blocks.map((b, j) => b.photo ? (b.photo.place === "tall" || b.photo.place === "small") && <Picture key={j} p={b.photo} /> : <p key={j} className={b.large ? "large" : b.lines.length > 1 ? "run" : undefined}>{b.lines.map((l, k) => <span key={k}>{l}{k < b.lines.length - 1 && " "}</span>)}</p>)}</div>
        {c.blocks.map((b) => b.photo?.place === "wide" && <Picture key={b.photo.src} p={b.photo} />)}
      </section>)}
    </article>
    <section className="closing"><div className="wrap">
      <p>She spent her childhood fighting to hear the music.</p><p>Now, she is building a future where extraordinary voices have an opportunity to be heard.</p>
      <div className="closing-logo" role="img" aria-label="Hierarchy Music"><Lockup /></div><p className="tag">The Next Era of Music Television.</p></div></section>
    <div className="light"><section className="wrap band credentials" aria-labelledby="profile"><h2 id="profile">Professional profile</h2>
      <div><dl>{profile.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}{t === "AI and music" && <> <a href={forbes.href} rel="noopener">Read the interview</a></>}</dd></div>)}</dl>
        <div className="actions"><a className="button" href={site.founderUrl} rel="noopener">Explore Vernica Serjilus</a><Link className="button ghost" href={invitePath}>Request an Invite</Link></div></div></section></div>
  </>;
}
