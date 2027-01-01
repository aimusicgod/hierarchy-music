"use client";
import { useEffect, useRef, useState } from "react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";

/** The official channel ident. Plays once without sound, rests on the logo, and never starts by itself when motion or data is limited. */
export function Ident() {
  const video = useRef<HTMLVideoElement>(null);
  const [src, setSrc] = useState<string>(), [playing, setPlaying] = useState(false), [muted, setMuted] = useState(true), [failed, setFailed] = useState(false);
  const wanted = useRef(false);

  useEffect(() => {
    const saver = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    wanted.current = !saver && !matchMedia("(prefers-reduced-motion: reduce)").matches;
    setSrc(matchMedia("(max-width: 720px) and (orientation: portrait)").matches ? "/ident/vertical.mp4" : "/ident/wide.mp4");
  }, []);
  const start = () => video.current?.play().catch((e: Error) => { if (e.name === "NotSupportedError") setFailed(true); });
  useEffect(() => { if (src && wanted.current) start(); }, [src]);
  const sound = () => {
    const v = video.current!; const on = muted; v.muted = !on; setMuted(!on);
    if (on) { if (v.ended || v.paused) v.currentTime = 0; start(); }
  };

  return (
    <div className="ident">
      <picture>
        <source media="(max-width: 720px) and (orientation: portrait)" srcSet="/ident/vertical.webp" width={720} height={1280} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/ident/wide.webp" width={1280} height={720} alt="Hierarchy Music" fetchPriority="high" />
      </picture>
      {!failed && <>
        <video ref={video} src={src} muted playsInline preload="none" aria-label="Hierarchy Music ident" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onEnded={() => setPlaying(false)} onError={() => setFailed(true)} />
        <div className="ident-controls">
          <button className="icon-button" aria-label={playing ? "Pause the ident" : "Play the ident"} onClick={() => (playing ? video.current!.pause() : start())}>{playing ? <Pause /> : <Play />}</button>
          <button className="icon-button" aria-label={muted ? "Turn ident sound on" : "Turn ident sound off"} onClick={sound}>{muted ? <VolumeX /> : <Volume2 />}</button>
        </div></>}
    </div>
  );
}
