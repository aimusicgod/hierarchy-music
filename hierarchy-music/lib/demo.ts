import type { Artist, Channel, Comment, Song, Video } from "./types.ts";

/* Demonstration content. Every name below is invented and comes from the approved
   design reference. It is shown only where DEMO_CONTENT is on, always with a label. */

const d = { demo: true, rights: null } as const;
const img = (n: string) => `/demo/${n}.webp`;

export const artists: Artist[] = [
  { ...d, slug: "amara-cole", name: "Amara Cole", genre: "Soul", image: img("booth"),
    summary: "Studio Night follows one song from a first take to a finished record.",
    bio: ["Amara Cole is an invented artist, written to show how an official profile reads.", "A real profile carries an approved biography, professional photography and releases cleared for publication."],
    links: [], appearances: [] },
  { ...d, slug: "leo-whitfield", name: "Leo Whitfield", genre: "Alternative", image: img("train"),
    summary: "Late Train Home was written between two cities and filmed on the last train.",
    bio: ["Leo Whitfield is an invented artist, written to show how an official profile reads."], links: [], appearances: [] },
  { ...d, slug: "kira-sandoval", name: "Kira Sandoval", genre: "Folk", image: img("rooftop"),
    summary: "Road to the Showcase: six parts, one guitar, and a first headline set.",
    bio: ["Kira Sandoval is an invented artist, written to show how an official profile reads."], links: [], appearances: [] },
];

const v = (slug: string, title: string, artist: string, artistName: string, category: Video["category"], genre: string, poster: string, description: string, extra: Partial<Video> = {}): Video => ({
  ...d, slug, title, artist, artistName, category, genre, description, poster: img(poster), posterUpright: img(`${poster}-upright`),
  wide: `/demo/${poster}-wide.mp4`, upright: `/demo/${poster}-upright.mp4`, captions: "/demo/captions.vtt", ...extra,
});

export const videos: Video[] = [
  v("studio-night-4", "Studio Night", "amara-cole", "Amara Cole", "Series", "Soul", "booth", "Recording the second verse, live in the studio.", { part: { number: 4, of: 8 } }),
  v("late-train-home", "Late Train Home", "leo-whitfield", "Leo Whitfield", "Music Videos", "Alternative", "train", "Filmed in one night on the last service out of the city."),
  v("road-to-the-showcase-2", "Road to the Showcase", "kira-sandoval", "Kira Sandoval", "Series", "Folk", "rooftop", "A rooftop rehearsal, three weeks before the show.", { part: { number: 2, of: 6 } }),
  v("winter-showcase", "Winter Showcase", "", "Hierarchy Music", "Concerts", "Live", "stage", "The full concert, from the first light cue to the last.", { premiere: true, upright: null, posterUpright: null }),
  v("meet-the-producer", "Meet the Producer", "amara-cole", "Amara Cole", "Interviews", "Soul", "console", "How a rough demo becomes a mix, one fader at a time."),
  v("after-the-show", "After the Show", "", "Hierarchy Music", "Behind the Scenes", "Live", "loadout", "What a stage looks like once the audience has gone home.", { upright: null, posterUpright: null }),
];

const s = (slug: string, title: string, artist: string, artistName: string, art: string, n: number): Song => ({ ...d, slug, title, artist, artistName, artwork: img(art), src: `/demo/song-${n}.m4a` });
export const songs: Song[] = [
  s("late-train-home", "Late Train Home", "leo-whitfield", "Leo Whitfield", "train", 1),
  s("second-verse", "Second Verse", "amara-cole", "Amara Cole", "booth", 2),
  s("salt-and-static", "Salt and Static", "kira-sandoval", "Kira Sandoval", "rooftop", 3),
  s("north-window", "North Window", "amara-cole", "Amara Cole", "console", 4),
];

const p = (title: string, minutes: number, video: string, description: string) => ({ title, minutes, video, description });
export const channels: Channel[] = [
  { slug: "hierarchy-music-tv", name: "Hierarchy Music TV", programs: [
    p("Studio Night, Part 4", 30, "studio-night-4", "Recording the second verse, live in the studio."),
    p("New Videos This Week", 30, "late-train-home", "First plays, back to back."),
    p("Winter Showcase", 90, "winter-showcase", "The full concert, from the first light cue to the last."),
    p("Late Session", 30, "meet-the-producer", "Quiet performances for the end of the night.")] },
  { slug: "music-videos", name: "Music Videos", programs: [
    p("Evening Mix", 30, "late-train-home", "An hour-by-hour selection."),
    p("Artist Picks: Kira Sandoval", 60, "road-to-the-showcase-2", "The videos one artist returns to."),
    p("Late Mix", 90, "late-train-home", "Slower, darker, later.")] },
  { slug: "concerts", name: "Concerts", programs: [
    p("Summer Rooftop", 30, "road-to-the-showcase-2", "A short set above the street."),
    p("The Acoustic Hour", 60, "studio-night-4", "One microphone and no overdubs."),
    p("Winter Showcase: Rehearsal", 90, "winter-showcase", "The afternoon before the doors opened.")] },
  { slug: "behind-the-music", name: "Behind the Music", programs: [
    p("Road to the Showcase, Part 2", 30, "road-to-the-showcase-2", "A rooftop rehearsal, three weeks before the show."),
    p("How a Song Is Made", 30, "meet-the-producer", "From voice memo to master."),
    p("Meet the Producer", 60, "meet-the-producer", "A conversation at the desk."),
    p("After the Show", 60, "after-the-show", "Load-out, and what gets said during it.")] },
];

export const comments: Comment[] = [
  { id: "1", author: "Mika T.", age: "2 hours ago", text: "That second verse gave me chills.", likes: 48 },
  { id: "2", author: "riverlane", age: "3 hours ago", text: "Please release this version too.", likes: 31 },
  { id: "3", author: "Amara Cole", fromArtist: true, age: "2 hours ago", text: "We are thinking about it. Thank you for listening.", likes: 112 },
  { id: "4", author: "Jo Park", age: "5 hours ago", text: "What microphone is that?", likes: 9 },
];
