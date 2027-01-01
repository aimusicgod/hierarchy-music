import type { Metadata } from "next";
import { NotYet } from "@/components/empty";
import { Videos } from "@/components/videos";
import { getComments, getVideos } from "@/lib/content";
type P = { searchParams: Promise<{ v?: string | string[] }> };
export async function generateMetadata({ searchParams }: P): Promise<Metadata> {
  const { v } = await searchParams, video = getVideos().find((x) => x.slug === v);
  return video ? { title: `${video.title}, ${video.artistName}`, description: video.description, openGraph: { images: [video.poster] } } : { title: "Videos" };
}
export default async function Page({ searchParams }: P) {
  const { v } = await searchParams, videos = getVideos();
  if (!videos.length) return <NotYet title="The first videos are being cleared." text="Nothing is published here until its rights are confirmed." />;
  const start = Math.max(0, videos.findIndex((x) => x.slug === v));
  return <Videos key={videos[start].slug} videos={videos} comments={getComments()} start={start} />;
}
