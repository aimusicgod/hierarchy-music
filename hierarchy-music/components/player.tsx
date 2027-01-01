"use client";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { Captions, CaptionsOff, Cast, Maximize, Minimize, Pause, Play, Volume2, VolumeX } from "lucide-react";
import { update, useLibrary } from "@/lib/library";
import { Watermark } from "./brand";

const time = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
type Props = {
  id: string; title: string; src: string; poster: string; captions: string | null; shape?: "wide" | "upright";
  overlay?: ReactNode; extra?: ReactNode;
  /** A scheduled channel: joins in progress, loops and cannot be scrubbed. */
  linear?: { startedAt: number };
};

export function Player({ id, title, src, poster, captions, shape = "wide", overlay, extra, linear }: Props) {
  const box = useRef<HTMLDivElement>(null), video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false), [muted, setMuted] = useState(false), [full, setFull] = useState(false);
  const [pos, setPos] = useState(0), [length, setLength] = useState(0), [canCast, setCanCast] = useState(false);
  const [state, setState] = useState<"ready" | "waiting" | "failed">("ready");
  const lib = useLibrary();
  const saved = useRef(0);

  useEffect(() => { const t = video.current?.textTracks[0]; if (t) t.mode = lib.captions ? "showing" : "hidden"; }, [lib.captions, src]);
  useEffect(() => { const f = () => setFull(document.fullscreenElement === box.current); document.addEventListener("fullscreenchange", f); return () => document.removeEventListener("fullscreenchange", f); }, []);
  useEffect(() => {
    const r = video.current?.remote; if (!r) return;
    let watch: number | undefined; r.watchAvailability((a) => setCanCast(a)).then((n) => { watch = n; }).catch(() => {});
    return () => { if (watch !== undefined) r.cancelWatchAvailability(watch).catch(() => {}); };
  }, []);

  const play = useCallback(() => {
    const v = video.current; if (!v) return;
    if (v.paused) v.play().catch((e: Error) => { if (e.name !== "AbortError") setState("failed"); }); else v.pause();
  }, []);
  const fullscreen = () => {
    if (document.fullscreenElement) return void document.exitFullscreen();
    if (box.current?.requestFullscreen) return void box.current.requestFullscreen().catch(() => {});
    (video.current as (HTMLVideoElement & { webkitEnterFullscreen?: () => void }) | null)?.webkitEnterFullscreen?.(); // iPhone
  };
  const loaded = () => {
    const v = video.current!; setLength(v.duration);
    if (linear) v.currentTime = ((Date.now() - linear.startedAt) / 1000) % v.duration;
    else { const p = lib.progress[id]; if (p && p < v.duration - 2) v.currentTime = p; }
  };
  // The file can load or fail before this component is interactive, so its events alone are not enough.
  useEffect(() => { const v = video.current; if (v?.error) setState("failed"); else if (v && v.readyState >= 1) loaded(); }, [src]); // eslint-disable-line react-hooks/exhaustive-deps
  const tick = () => {
    const v = video.current!; setPos(v.currentTime);
    if (!linear && Math.abs(v.currentTime - saved.current) > 4) { saved.current = v.currentTime; update((l) => ({ progress: { ...l.progress, [id]: v.currentTime } })); }
  };
  const keys = (e: React.KeyboardEvent) => {
    if ((e.target as HTMLElement).closest("button, input, a")) return;
    const v = video.current!;
    if (e.key === " " || e.key === "k") { e.preventDefault(); play(); }
    else if (e.key === "f") fullscreen();
    else if (e.key === "m") setMuted(!muted);
    else if (e.key === "c") update((l) => ({ captions: !l.captions }));
    else if (!linear && e.key === "ArrowRight") v.currentTime += 5;
    else if (!linear && e.key === "ArrowLeft") v.currentTime -= 5;
  };

  return (
    <div ref={box} className="player" data-shape={shape} data-playing={playing} role="region" aria-label={`Player: ${title}`} tabIndex={0} onKeyDown={keys}>
      <video ref={video} key={src} src={src} poster={poster} muted={muted} loop={!!linear} playsInline preload="metadata" onClick={play}
        onLoadedMetadata={loaded} onTimeUpdate={tick} onPlay={() => { setPlaying(true); setState("ready"); }} onPause={() => setPlaying(false)} onWaiting={() => setState("waiting")} onPlaying={() => setState("ready")} onError={() => setState("failed")}>
        {captions && <track kind="captions" src={captions} srcLang="en" label="English" />}
      </video>
      <Watermark />
      {state === "failed" ? (
        <div className="player-message" role="alert"><p>This video did not load.</p><button className="button" onClick={() => { setState("ready"); video.current?.load(); }}>Try again</button></div>
      ) : !playing && <button className="big-play" onClick={play} aria-label={`Play ${title}`}><Play fill="currentColor" /></button>}
      <div className="player-bottom">
        {overlay}
        {!linear && <input type="range" className="seek" aria-label="Position" min={0} max={length || 1} step={0.1} value={pos} aria-valuetext={`${time(pos)} of ${time(length)}`} style={{ "--at": `${length ? (pos / length) * 100 : 0}%` } as React.CSSProperties} onChange={(e) => { video.current!.currentTime = +e.target.value; setPos(+e.target.value); }} />}
        <div className="player-controls">
          <button className="icon-button" onClick={play} aria-label={playing ? "Pause" : "Play"}>{playing ? <Pause /> : <Play />}</button>
          <button className="icon-button" onClick={() => setMuted(!muted)} aria-label={muted ? "Turn sound on" : "Mute"}>{muted ? <VolumeX /> : <Volume2 />}</button>
          {extra}
          {!linear && <span className="time">{time(pos)} / {time(length)}</span>}
          <span className="grow" />
          {captions && <button className="icon-button" aria-pressed={lib.captions} onClick={() => update((l) => ({ captions: !l.captions }))} aria-label="Captions">{lib.captions ? <Captions /> : <CaptionsOff />}</button>}
          {canCast && <button className="icon-button" onClick={() => video.current?.remote.prompt().catch(() => {})} aria-label="Play on another screen"><Cast /></button>}
          <button className="icon-button" onClick={fullscreen} aria-label={full ? "Leave full screen" : "Full screen"}>{full ? <Minimize /> : <Maximize />}</button>
        </div>
      </div>
    </div>
  );
}
