/**
 * Artists and videos that may be shown. Every right is recorded on its own, because permission
 * for one use never covers another. An entry without an approval, or past its end date, stays off the site.
 */
export type Use = "likeness" | "recording" | "composition" | "video" | "synchronization" | "broadcast" | "distribution" | "advertising" | "merchandise";
export type Approval = { by: string; on: string; until?: string; uses: Use[] };
export type Artist = { slug: string; name: string; genre?: string; summary: string; portrait: string; portraitAlt: string; links: { label: string; href: string }[]; video?: { title: string; still: string; stillAlt: string }; approval: Approval | null };

export function allowed(approval: Approval | null, use: Use, now = new Date()) {
  if (!approval || !approval.by || !approval.uses.includes(use)) return false;
  return new Date(approval.on) <= now && (!approval.until || new Date(approval.until) > now);
}

const artists: Artist[] = [{
  slug: "vernica-serjilus", name: "Vernica Serjilus",
  summary: "Singer-songwriter, composer and record producer. Founder of Hierarchy Music.",
  portrait: "/home/vernica.webp", portraitAlt: "Portrait of Vernica Serjilus",
  links: [{ label: "Official website", href: "https://www.vernicaserjilus.com" }],
  video: { title: "DRTY DIANA", still: "/home/drty-diana.webp", stillAlt: "Vernica Serjilus singing in an arched hallway in the music video DRTY DIANA" },
  approval: { by: "Vernica Serjilus", on: "2027-01-01", uses: ["likeness"] },
}];
export const getArtists = (now?: Date) => artists.filter((a) => allowed(a.approval, "likeness", now));
export const getArtist = (slug: string) => getArtists().find((a) => a.slug === slug);
