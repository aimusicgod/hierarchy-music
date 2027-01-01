import type { Metadata } from "next";
import { NotYet } from "@/components/empty";
import { Television } from "@/components/tv";
import { getChannels, getVideos } from "@/lib/content";
export const metadata: Metadata = { title: "Hierarchy Music TV", description: "The Hierarchy Music television channel and program guide." };
export default function Page() {
  const channels = getChannels();
  return channels.length ? <div className="page-tv"><Television channels={channels} videos={getVideos()} /></div>
    : <NotYet title="Hierarchy Music TV is off air." text="The channel is being prepared and has not started broadcasting. The guide will appear here with the first schedule." />;
}
