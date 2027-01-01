"use client";
import { useSyncExternalStore } from "react";

/** Fan library, kept on this device until fan accounts exist. */
export type Library = { videos: string[]; songs: string[]; artists: string[]; reminders: string[]; progress: Record<string, number>; captions: boolean };
const KEY = "hm-library";
const empty: Library = { videos: [], songs: [], artists: [], reminders: [], progress: {}, captions: false };
let cache: Library | null = null;
const subs = new Set<() => void>();

function read(): Library {
  if (cache) return cache;
  try { cache = { ...empty, ...JSON.parse(localStorage.getItem(KEY) ?? "{}") }; } catch { cache = empty; }
  return cache!;
}
export function update(change: (l: Library) => Partial<Library>) {
  cache = { ...read(), ...change(read()) };
  try { localStorage.setItem(KEY, JSON.stringify(cache)); } catch { /* private mode: keep it for this visit */ }
  subs.forEach((f) => f());
}
export function clearLibrary() { cache = empty; try { localStorage.removeItem(KEY); } catch {} subs.forEach((f) => f()); }
type List = "videos" | "songs" | "artists" | "reminders";
export const toggle = (list: List, id: string) => update((l) => ({ [list]: l[list].includes(id) ? l[list].filter((x) => x !== id) : [...l[list], id] }));
export const useLibrary = () => useSyncExternalStore((f) => { subs.add(f); return () => subs.delete(f); }, read, () => empty);
