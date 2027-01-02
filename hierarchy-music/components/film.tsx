"use client";
import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { Mark } from "./brand";

/** Silent film on the front page. It does not start by itself when motion or data is limited. */
export function Film() {
  const video = useRef<HTMLVideoElement>(null);
  const [src, setSrc] = useState<string>(), [playing, setPlaying] = useState(false), [failed, setFailed] = useState(false);
  const wanted = useRef(false);
  useEffect(() => {
    const saver = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    wanted.current = !saver && !matchMedia("(prefers-reduced-motion: reduce)").matches;
    setSrc("/home/wide.mp4");
  }, []);
  const start = () => video.current?.play().catch((e: Error) => { if (e.name === "NotSupportedError") setFailed(true); });
  useEffect(() => { if (src && wanted.current) start(); }, [src]);
  return (
    <div className="film">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/home/wide.webp" width={1920} height={1080} alt="Vernica Serjilus in the music video DRTY DIANA" fetchPriority="high" />
      {!failed && <video ref={video} src={src} muted loop playsInline preload="none" aria-hidden tabIndex={-1} onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onError={() => { if (src) setFailed(true); }} />}
      <Mark className="corner" />
      {!failed && <button className="icon-button" aria-label={playing ? "Pause video" : "Play video"} onClick={() => (playing ? video.current!.pause() : start())}>{playing ? <Pause aria-hidden /> : <Play aria-hidden />}</button>}
    </div>
  );
}
