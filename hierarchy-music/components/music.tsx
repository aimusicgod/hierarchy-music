"use client";
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { Bookmark, ChevronDown, Pause, Play, Repeat, Shuffle, SkipBack, SkipForward, Volume2, VolumeX } from "lucide-react";
import type { Song } from "@/lib/types";
import { toggle, useLibrary } from "@/lib/library";

type Ctx = { current: Song | null; playing: boolean; play: (s: Song, list: Song[]) => void };
const Music = createContext<Ctx>({ current: null, playing: false, play: () => {} });
export const useMusic = () => useContext(Music);
const time = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

export function MusicProvider({ children }: { children: ReactNode }) {
  const audio = useRef<HTMLAudioElement>(null), dialog = useRef<HTMLDialogElement>(null);
  const [queue, setQueue] = useState<Song[]>([]), [at, setAt] = useState(0), [playing, setPlaying] = useState(false), [failed, setFailed] = useState(false);
  const [pos, setPos] = useState(0), [len, setLen] = useState(0), [shuffle, setShuffle] = useState(false), [repeat, setRepeat] = useState(false), [muted, setMuted] = useState(false);
  const lib = useLibrary(), current = queue[at] ?? null;

  const play = (s: Song, list: Song[]) => {
    if (current?.slug === s.slug) { const a = audio.current!; if (a.paused) a.play().catch(() => setFailed(true)); else a.pause(); return; }
    setQueue(list); setAt(list.findIndex((x) => x.slug === s.slug)); setPlaying(true);
  };
  const step = (n: number) => {
    if (n < 0 && pos > 3) { audio.current!.currentTime = 0; return; }
    if (shuffle && queue.length > 1) { let r = at; while (r === at) r = Math.floor(Math.random() * queue.length); setAt(r); } else setAt((at + n + queue.length) % queue.length);
    setPlaying(true);
  };
  useEffect(() => { if (!current) return; setFailed(false); setPos(0); audio.current!.play().catch((e: Error) => { if (e.name === "NotAllowedError") setPlaying(false); else if (e.name !== "AbortError") setFailed(true); }); }, [current]);
  useEffect(() => { // A video with sound pauses the music. A silent one does not.
    const f = (e: Event) => { const v = e.target; if (v instanceof HTMLVideoElement && !v.muted && !v.paused) audio.current?.pause(); };
    document.addEventListener("play", f, true); document.addEventListener("volumechange", f, true);
    return () => { document.removeEventListener("play", f, true); document.removeEventListener("volumechange", f, true); };
  }, []);
  useEffect(() => {
    if (!current || !("mediaSession" in navigator)) return;
    navigator.mediaSession.metadata = new MediaMetadata({ title: current.title, artist: current.artistName, artwork: [{ src: current.artwork }] });
    navigator.mediaSession.setActionHandler("nexttrack", () => step(1)); navigator.mediaSession.setActionHandler("previoustrack", () => step(-1));
  }); 

  const kept = !!current && lib.songs.includes(current.slug);
  const playButton = (big = false) => <button className={big ? "play-main" : "icon-button"} onClick={() => current && play(current, queue)} aria-label={playing ? "Pause" : "Play"}>{playing ? <Pause fill="currentColor" /> : <Play fill="currentColor" />}</button>;
  return (
    <Music value={{ current, playing, play }}>
      {children}
      {current && <>
        <audio ref={audio} src={current.src} muted={muted} loop={repeat} onPlay={() => { setPlaying(true); document.querySelectorAll("video").forEach((v) => v.pause()); }} onPause={() => setPlaying(false)} onTimeUpdate={(e) => setPos(e.currentTarget.currentTime)} onLoadedMetadata={(e) => setLen(e.currentTarget.duration)} onEnded={() => step(1)} onError={() => setFailed(true)} />
        <section className="mini" aria-label="Music player">
          <i style={{ width: `${len ? (pos / len) * 100 : 0}%` }} />
          <button className="mini-open" onClick={() => dialog.current?.showModal()} aria-label={`Open player: ${current.title}, ${current.artistName}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={current.artwork} alt="" width={48} height={48} /><span><strong>{current.title}</strong><span className="muted">{failed ? "This song did not load" : current.artistName}</span></span></button>
          {playButton()}<button className="icon-button" onClick={() => step(1)} aria-label="Next song"><SkipForward /></button>
        </section>
        <dialog ref={dialog} className="now" aria-labelledby="now-h">
          <div className="now-head"><button className="icon-button" onClick={() => dialog.current?.close()} aria-label="Close player"><ChevronDown /></button><p>Now playing</p></div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="now-art" src={current.artwork} alt="" width={640} height={640} />
          <div className="now-main">
            <div className="now-title"><div><h2 id="now-h">{current.title}</h2><p className="muted">{current.artistName}</p></div><button className="icon-button" aria-pressed={kept} aria-label="Keep this song" onClick={() => toggle("songs", current.slug)}><Bookmark fill={kept ? "currentColor" : "none"} /></button></div>
            <input type="range" className="seek" aria-label="Position" min={0} max={len || 1} step={0.1} value={pos} aria-valuetext={`${time(pos)} of ${time(len)}`} style={{ "--at": `${len ? (pos / len) * 100 : 0}%` } as React.CSSProperties} onChange={(e) => { audio.current!.currentTime = +e.target.value; setPos(+e.target.value); }} />
            <p className="now-time"><span>{time(pos)}</span><span>{time(len)}</span></p>
            <div className="now-controls">
              <button className="icon-button" aria-pressed={shuffle} aria-label="Shuffle" onClick={() => setShuffle(!shuffle)}><Shuffle /></button><button className="icon-button" onClick={() => step(-1)} aria-label="Previous song"><SkipBack /></button>
              {playButton(true)}<button className="icon-button" onClick={() => step(1)} aria-label="Next song"><SkipForward /></button><button className="icon-button" aria-pressed={repeat} aria-label="Repeat this song" onClick={() => setRepeat(!repeat)}><Repeat /></button>
            </div>
            <button className="text-button" onClick={() => setMuted(!muted)}>{muted ? <VolumeX aria-hidden size={18} /> : <Volume2 aria-hidden size={18} />}{muted ? "Turn sound on" : "Mute"}</button>
            <h3>Up next</h3>
            <SongList songs={[...queue.slice(at + 1), ...queue.slice(0, at)]} queue={queue} />
          </div>
        </dialog>
      </>}
    </Music>
  );
}

export function SongList({ songs, queue }: { songs: Song[]; queue?: Song[] }) {
  const m = useMusic();
  return <ul className="songs">{songs.map((s) => { const on = m.current?.slug === s.slug; return (
    <li key={s.slug}><button onClick={() => m.play(s, queue ?? songs)} data-on={on}><span className="sr-only">{on && m.playing ? "Pause" : "Play"} </span>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={s.artwork} alt="" width={56} height={56} loading="lazy" /><span><strong>{s.title}</strong><span className="muted">{s.artistName}</span></span>{on && m.playing ? <Pause aria-hidden size={20} /> : <Play aria-hidden size={20} />}</button></li>); })}</ul>;
}
export function Songs({ songs }: { songs: Song[] }) {
  const [q, setQ] = useState("");
  const list = songs.filter((s) => `${s.title} ${s.artistName}`.toLowerCase().includes(q.trim().toLowerCase()));
  return <><div className="field"><label htmlFor="song-q">Search songs or artists</label><input id="song-q" type="search" value={q} onChange={(e) => setQ(e.target.value)} /></div>
    {list.length ? <SongList songs={list} queue={songs} /> : <p role="status">No song matches “{q}”.</p>}</>;
}
