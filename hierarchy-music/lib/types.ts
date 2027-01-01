export type Rights = {
  owner: string;
  /** What permits publication: contract, license or ownership reference. Never shown publicly. */
  basis: string;
  territories: "worldwide" | string[];
  broadcast: boolean;
  expires: string | null;
  approvedBy: string | null;
  approvedAt: string | null;
  takedown?: boolean;
};

type Publishable = { demo: boolean; rights: Rights | null };

export type Category = "Music Videos" | "Series" | "Concerts" | "Interviews" | "Behind the Scenes";

export type Artist = Publishable & {
  slug: string;
  name: string;
  genre: string;
  summary: string;
  bio: string[];
  image: string;
  links: { label: string; href: string }[];
  appearances: { date: string; title: string; place: string }[];
};

export type Video = Publishable & {
  slug: string;
  title: string;
  artist: string;
  artistName: string;
  category: Category;
  genre: string;
  description: string;
  poster: string;
  /** Still for the 9:16 version, so the upright player is filled before playback. */
  posterUpright: string | null;
  wide: string | null;
  upright: string | null;
  captions: string | null;
  part?: { number: number; of: number };
  premiere?: boolean;
};

export type Song = Publishable & {
  slug: string;
  title: string;
  artist: string;
  artistName: string;
  artwork: string;
  src: string;
};

export type Program = { title: string; description: string; minutes: number; video: string };
export type Channel = { slug: string; name: string; programs: Program[] };
export type Comment = { id: string; author: string; fromArtist?: boolean; age: string; text: string; likes: number };
