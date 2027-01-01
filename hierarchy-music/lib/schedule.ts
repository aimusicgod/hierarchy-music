import type { Channel, Program } from "./types.ts";

export type Slot = Program & { start: number; end: number };
const MIN = 60_000;

/** Lays each channel's programs end to end, repeating, across the window asked for. */
export function slots(channel: Channel, from: number, to: number): Slot[] {
  const total = channel.programs.reduce((n, p) => n + p.minutes, 0) * MIN;
  if (!total) return [];
  const out: Slot[] = [];
  let t = Math.floor(from / total) * total;
  while (t < to) {
    for (const p of channel.programs) {
      const end = t + p.minutes * MIN;
      if (end > from && t < to) out.push({ ...p, start: t, end });
      t = end;
    }
  }
  return out;
}
export const onNow = (c: Channel, now: number) => slots(c, now, now + 1)[0];
export const windowStart = (now: number) => Math.floor(now / (30 * MIN)) * 30 * MIN;
export const clock = (t: number) => new Intl.DateTimeFormat(undefined, { hour: "numeric", minute: "2-digit" }).format(t);
export const zone = () => new Intl.DateTimeFormat(undefined, { timeZoneName: "short" }).formatToParts().find((p) => p.type === "timeZoneName")?.value ?? "";
