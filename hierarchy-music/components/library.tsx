"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { Artist, Channel, Song, Video } from "@/lib/types";
import { clock, slots } from "@/lib/schedule";
import { clearLibrary, toggle, update, useLibrary } from "@/lib/library";
import { VideoCard } from "./discover";
import { SongList } from "./music";

export function LibraryView({ videos, songs, artists, channels }: { videos: Video[]; songs: Song[]; artists: Artist[]; channels: Channel[] }) {
  const l = useLibrary();
  const [now, setNow] = useState(0); useEffect(() => setNow(Date.now()), []);
  const kept = videos.filter((v) => l.videos.includes(v.slug)), tracks = songs.filter((s) => l.songs.includes(s.slug)), people = artists.filter((a) => l.artists.includes(a.slug));
  const going = videos.filter((v) => l.progress[v.slug] > 1);
  const reminders = l.reminders.flatMap((r) => { const [c, t] = r.split("@"), ch = channels.find((x) => x.slug === c), s = ch && slots(ch, +t, +t + 1)[0]; return ch && s && s.end > now ? [{ r, ch, s }] : []; }).sort((a, b) => a.s.start - b.s.start);
  if (!kept.length && !tracks.length && !people.length && !reminders.length && !going.length) return <div className="empty"><h2>Nothing kept yet</h2><p>Videos and songs you keep, artists you follow and programs you want to catch will be listed here.</p><Link className="button" href="/discover">Discover</Link></div>;
  return <>
    {going.length > 0 && <section><h2>Continue watching</h2><div className="cards">{going.map((v) => <VideoCard key={v.slug} v={v} />)}</div></section>}
    {reminders.length > 0 && <section><h2>Reminders</h2><ul className="plain">{reminders.map(({ r, ch, s }) => <li key={r}><strong>{s.title}</strong> <span className="muted">{ch.name}, {clock(s.start)}</span><button className="text-button" onClick={() => toggle("reminders", r)} aria-label={`Remove the reminder for ${s.title}`}>Remove</button></li>)}</ul></section>}
    {kept.length > 0 && <section><h2>Videos</h2><div className="cards">{kept.map((v) => <VideoCard key={v.slug} v={v} />)}</div></section>}
    {tracks.length > 0 && <section><h2>Songs</h2><SongList songs={tracks} /></section>}
    {people.length > 0 && <section><h2>Following</h2><ul className="plain">{people.map((a) => <li key={a.slug}><Link href={`/artists/${a.slug}`}>{a.name}</Link></li>)}</ul></section>}
  </>;
}

export function DeviceSettings() {
  const l = useLibrary(), [cleared, setCleared] = useState(false);
  return <><label className="choice"><input type="checkbox" checked={l.captions} onChange={(e) => update(() => ({ captions: e.target.checked }))} />Show captions when a video has them</label>
    <p>Motion follows the reduced motion setting on your device.</p>
    <button className="button ghost" onClick={() => { clearLibrary(); setCleared(true); }}>Clear library and viewing history</button><p role="status">{cleared && "Everything kept on this device has been cleared."}</p></>;
}
export function Follow({ slug, name }: { slug: string; name: string }) {
  const on = useLibrary().artists.includes(slug);
  return <button className="button" aria-pressed={on} onClick={() => toggle("artists", slug)}>{on ? `Following ${name}` : `Follow ${name}`}</button>;
}
