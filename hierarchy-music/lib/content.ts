import "server-only";
import * as demo from "./demo.ts";
import { isPublishable } from "./rights.ts";
import type { Artist, Channel, Song, Video } from "./types.ts";

/** Real catalogue. Replace these arrays with the content management system in Phase Two. */
const catalogue: { artists: Artist[]; videos: Video[]; songs: Song[] } = { artists: [], videos: [], songs: [] };

/** Demonstration content never appears on the production deployment, whatever DEMO_CONTENT says. */
export const demoOn =
  process.env.VERCEL_ENV !== "production" &&
  (process.env.DEMO_CONTENT === "1" || process.env.VERCEL_ENV === "preview" || process.env.NODE_ENV === "development");

const live = <T extends { demo: boolean; rights: Artist["rights"] }>(items: T[]) => items.filter((i) => isPublishable(i, { demoAllowed: demoOn }));

export const getArtists = () => live([...catalogue.artists, ...demo.artists]);
export const getArtist = (slug: string) => getArtists().find((a) => a.slug === slug);
export const getVideos = () => live([...catalogue.videos, ...demo.videos]);
export const getSongs = () => live([...catalogue.songs, ...demo.songs]);
export const getChannels = (): Channel[] => (demoOn ? demo.channels : []);
export const getComments = () => (demoOn ? demo.comments : []);
