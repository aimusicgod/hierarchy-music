"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import type { Artist, Song, Video } from "@/lib/types";

const fold = (s: string) => s.toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "");

export function VideoCard({ v, lead }: { v: Video; lead?: boolean }) {
  return (
    <Link href={`/videos?v=${v.slug}`} className="card" data-lead={lead}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={v.poster} alt="" width={1280} height={720} loading={lead ? "eager" : "lazy"} />
      <strong>{v.title}</strong>
      <span className="muted">{v.artistName}{v.part ? `, ${v.part.of} parts` : `, ${v.category}`}</span>
    </Link>
  );
}

export function Discover({ videos, artists, songs }: { videos: Video[]; artists: Artist[]; songs: Song[] }) {
  const [q, setQ] = useState(""), [cat, setCat] = useState("All"), [genre, setGenre] = useState("All");
  const cats = ["All", ...new Set(videos.map((v) => v.category))], genres = ["All", ...new Set(videos.map((v) => v.genre))];
  const needle = fold(q.trim());
  const hit = (...s: string[]) => !needle || s.some((x) => fold(x).includes(needle));
  const found = useMemo(() => videos.filter((v) => (cat === "All" || v.category === cat) && (genre === "All" || v.genre === genre) && hit(v.title, v.artistName, v.genre, v.category)), [videos, cat, genre, needle]); // eslint-disable-line react-hooks/exhaustive-deps
  const people = needle ? artists.filter((a) => hit(a.name, a.genre)) : [], tracks = needle ? songs.filter((s) => hit(s.title, s.artistName)) : [];
  const open = cat === "All" && genre === "All" && !needle, premiere = videos.find((v) => v.premiere);
  const total = found.length + people.length + tracks.length;

  return (
    <div className="wrap page">
      <h1>Discover</h1>
      <div className="filters">
        <div className="field"><label htmlFor="q">Search videos, artists and songs</label><input id="q" type="search" value={q} onChange={(e) => setQ(e.target.value)} /></div>
        <div className="field"><label htmlFor="genre">Genre</label><select id="genre" value={genre} onChange={(e) => setGenre(e.target.value)}>{genres.map((g) => <option key={g}>{g}</option>)}</select></div>
      </div>
      <div className="tabs" role="group" aria-label="Category">{cats.map((c) => <button key={c} aria-pressed={cat === c} onClick={() => setCat(c)}>{c}</button>)}</div>
      <p className="sr-only" role="status">{open ? "" : `${total} ${total === 1 ? "result" : "results"}`}</p>
      {open && premiere ? (
        <><section className="lead"><VideoCard v={premiere} lead /><div><h2>Premiere: {premiere.title}</h2><p>{premiere.description}</p><Link className="button" href={`/videos?v=${premiere.slug}`}>Watch</Link></div></section>
          <section><h2>Music videos and series</h2><div className="cards">{videos.filter((v) => v !== premiere && ["Music Videos", "Series"].includes(v.category)).map((v) => <VideoCard key={v.slug} v={v} />)}</div></section>
          <section><h2>Conversations and backstage</h2><div className="cards two">{videos.filter((v) => ["Interviews", "Behind the Scenes"].includes(v.category)).map((v) => <VideoCard key={v.slug} v={v} />)}</div></section></>
      ) : total ? (
        <>{found.length > 0 && <section><h2>Videos</h2><div className="cards">{found.map((v) => <VideoCard key={v.slug} v={v} />)}</div></section>}
          {people.length > 0 && <section><h2>Artists</h2><ul className="plain">{people.map((a) => <li key={a.slug}><Link href={`/artists/${a.slug}`}>{a.name}</Link></li>)}</ul></section>}
          {tracks.length > 0 && <section><h2>Songs</h2><ul className="plain">{tracks.map((s) => <li key={s.slug}><Link href="/songs">{s.title}</Link> <span className="muted">{s.artistName}</span></li>)}</ul></section>}</>
      ) : <div className="empty"><h2>Nothing matches</h2><p>Try a different word, or clear the filters.</p><button className="button" onClick={() => { setQ(""); setCat("All"); setGenre("All"); }}>Clear filters</button></div>}
    </div>
  );
}
