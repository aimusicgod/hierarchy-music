import type { Metadata } from "next";
import { NotYet } from "@/components/empty";
import { Songs } from "@/components/music";
import { getSongs } from "@/lib/content";
export const metadata: Metadata = { title: "Songs", description: "Songs from artists on Hierarchy Music." };
export default function Page() {
  const songs = getSongs();
  return songs.length ? <div className="wrap page narrow"><h1>Songs</h1><Songs songs={songs} /></div> : <NotYet title="Songs are not available yet." text="Streaming opens when the first licensed releases are ready." />;
}
