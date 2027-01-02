import type { Metadata } from "next";
import Link from "next/link";
export const metadata: Metadata = { title: "Watch", description: "Hierarchy Music television is in prelaunch. See what the channel will bring.", alternates: { canonical: "/watch" } };
const plan = [
  ["Music videos, all day", "Continuous programming, with the artist and the song named on screen."],
  ["Premieres", "New videos shown here first, at a time you can plan for."],
  ["Original programming", "Series, performances and conversations made for the channel."],
  ["Artist interviews", "The people behind the songs, in their own words."],
  ["A schedule you can follow", "What is on now and what comes next, in your own time zone."],
  ["Made for every viewer", "Captions, full-screen viewing and controls that work with a keyboard."],
];
export default function Page() {
  return <><div className="wrap page"><p className="state">Prelaunch</p><h1>Music television is coming here.</h1><p className="intro">Hierarchy Music is preparing a curated channel that will run day and night. It has not started broadcasting.</p>
    <dl className="services">{plan.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl>
    <p className="muted">Every video will be shown with the permission it needs. The start date will be announced on this page.</p>
    <div className="actions"><Link className="button" href="/discover">Discover our artists</Link></div></div></>;
}
