import type { Rights } from "./types.ts";

type Item = { demo: boolean; rights: Rights | null };
type Context = { demoAllowed: boolean; now?: Date; territory?: string; forBroadcast?: boolean };

/**
 * The only gate between the catalogue and the public. Anything missing, expired,
 * taken down or unapproved stays off the site. Demonstration items never pass
 * unless the environment explicitly allows them.
 */
export function isPublishable(item: Item, { demoAllowed, now = new Date(), territory, forBroadcast }: Context): boolean {
  if (item.demo) return demoAllowed;
  const r = item.rights;
  if (!r || r.takedown || !r.owner || !r.basis || !r.approvedBy || !r.approvedAt) return false;
  if (new Date(r.approvedAt) > now) return false;
  if (r.expires && new Date(r.expires) <= now) return false;
  if (r.territories !== "worldwide" && (!territory || !r.territories.includes(territory))) return false;
  if (forBroadcast && !r.broadcast) return false;
  return true;
}
