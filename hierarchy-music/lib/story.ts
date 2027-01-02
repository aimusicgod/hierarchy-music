import "server-only";
import { readFileSync } from "node:fs";
import { join } from "node:path";
export type Photo = { place: string; src: string; width: number; height: number; alt: string; caption?: string };
export type Block = { large: boolean; lines: string[]; photo?: Photo };
export type Chapter = { title: string; blocks: Block[] };
/** The founder's story. See content/README.md for the format. */
export function getStory(): Chapter[] {
  return readFileSync(join(process.cwd(), "content", "founder-story.md"), "utf8").split(/^## /m).slice(1).map((part) => {
    const [title, ...rest] = part.split("\n");
    const blocks = rest.join("\n").split(/\n\s*\n/).map((b) => b.trim()).filter(Boolean).map((b) => b.startsWith("@ ") ? photo(b) : ({ large: b.startsWith("! "), lines: b.split("\n").map((l) => l.replace(/^! /, "")) }));
    return { title: title.trim(), blocks };
  });
}
function photo(line: string): Block {
  const [, place, name, width, height, ...alt] = line.split(" ");
  const [text, caption] = alt.join(" ").split(" | ");
  return { large: false, lines: [], photo: { place, src: `/founder/${name}`, width: +width, height: +height, alt: text, caption } };
}
