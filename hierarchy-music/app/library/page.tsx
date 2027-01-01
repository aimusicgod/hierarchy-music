import type { Metadata } from "next";
import { LibraryView } from "@/components/library";
import { getArtists, getChannels, getSongs, getVideos } from "@/lib/content";
export const metadata: Metadata = { title: "Library", robots: { index: false } };
export default function Page() {
  return <div className="wrap page"><h1>Library</h1><p className="muted">Kept on this device. Fan accounts are not open yet.</p><LibraryView videos={getVideos()} songs={getSongs()} artists={getArtists()} channels={getChannels()} /></div>;
}
