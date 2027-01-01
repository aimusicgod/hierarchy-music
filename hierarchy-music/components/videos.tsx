"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUp, Bookmark, MessageSquare, RectangleHorizontal, RectangleVertical, Share2 } from "lucide-react";
import type { Comment, Video } from "@/lib/types";
import { toggle, useLibrary } from "@/lib/library";
import { Player } from "./player";
import { Comments } from "./comments";

export function Videos({ videos, comments, start }: { videos: Video[]; comments: Comment[]; start: number }) {
  const [at, setAt] = useState(start), [open, setOpen] = useState(false), [sideways, setSideways] = useState(!videos[start].upright), [note, setNote] = useState("");
  const lib = useLibrary(), commentButton = useRef<HTMLButtonElement>(null);
  const v = videos[at];
  const shape = sideways || !v.upright ? "wide" : "upright";
  const go = (n: number) => { const next = (at + n + videos.length) % videos.length; setAt(next); history.replaceState(null, "", `/videos?v=${videos[next].slug}`); };
  useEffect(() => { if (matchMedia("(min-width: 1000px)").matches) setOpen(true); }, []);
  useEffect(() => { if (!note) return; const t = setTimeout(() => setNote(""), 4000); return () => clearTimeout(t); }, [note]);
  const share = async () => {
    const url = `${location.origin}/videos?v=${v.slug}`;
    try { if (navigator.share) await navigator.share({ title: v.title, url }); else { await navigator.clipboard.writeText(url); setNote("Link copied"); } }
    catch (e) { if ((e as Error).name !== "AbortError") setNote("The link could not be copied"); }
  };
  const kept = lib.videos.includes(v.slug), following = lib.artists.includes(v.artist);

  return (
    <div className="watch" data-shape={shape} data-comments={open}>
      <h1 className="sr-only">Videos</h1>
      <Player key={v.slug + shape} id={v.slug} title={v.title} src={(shape === "wide" ? v.wide : v.upright) ?? v.wide!} poster={(shape === "upright" && v.posterUpright) || v.poster} captions={v.captions} shape={shape}
        overlay={<div className="caption">
          <p className="caption-artist">{v.artist ? <Link href={`/artists/${v.artist}`}>{v.artistName}</Link> : v.artistName}
            {v.artist && <button className="small-button" aria-pressed={following} aria-label={`Follow ${v.artistName}`} onClick={() => toggle("artists", v.artist)}>{following ? "Following" : "Follow"}</button>}</p>
          <h2>{v.title}{v.part && <span>Part {v.part.number} of {v.part.of}</span>}</h2>
          <p>{v.description}</p>
        </div>} />
      <div className="rail" role="group" aria-label="Video actions">
        <button onClick={() => go(-1)}><ArrowUp aria-hidden />Previous</button>
        <button onClick={() => go(1)}><ArrowDown aria-hidden />Next</button>
        <button aria-pressed={kept} onClick={() => toggle("videos", v.slug)}><Bookmark aria-hidden fill={kept ? "currentColor" : "none"} />{kept ? "Kept" : "Keep"}</button>
        {comments.length > 0 && <button ref={commentButton} aria-expanded={open} onClick={() => setOpen(!open)}><MessageSquare aria-hidden />Comments</button>}
        {v.upright && <button onClick={() => setSideways(!sideways)}>{shape === "upright" ? <RectangleHorizontal aria-hidden /> : <RectangleVertical aria-hidden />}{shape === "upright" ? "Sideways" : "Upright"}</button>}
        <button onClick={share}><Share2 aria-hidden />Share</button>
      </div>
      {open && comments.length > 0 && <Comments key={v.slug} initial={comments} onClose={() => { setOpen(false); commentButton.current?.focus(); }} />}
      <p className="toast" role="status">{note}</p>
    </div>
  );
}
