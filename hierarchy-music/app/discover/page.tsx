import type { Metadata } from "next";
import { Discover } from "@/components/discover";
import { NotYet } from "@/components/empty";
import { getArtists, getSongs, getVideos } from "@/lib/content";
export const metadata: Metadata = { title: "Discover", description: "Music videos, series, concerts and interviews selected by Hierarchy Music." };
export default function Page() {
  const videos = getVideos();
  return videos.length ? <Discover videos={videos} artists={getArtists()} songs={getSongs()} /> : <NotYet title="The first selection is on its way." text="Music videos, series, concerts and interviews will be collected here once their rights are confirmed." />;
}
