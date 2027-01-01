"use client";
import { useEffect, useRef, useState } from "react";
import { Bell, BellRing, ChevronDown, ChevronUp } from "lucide-react";
import type { Channel, Video } from "@/lib/types";
import { clock, onNow, slots, windowStart, zone, type Slot } from "@/lib/schedule";
import { toggle, useLibrary } from "@/lib/library";
import { Player } from "./player";

const HALF = 30 * 60_000, COLS = 6;
export function useNow() {
  const [now, set] = useState<number | null>(null);
  useEffect(() => { set(Date.now()); const t = setInterval(() => set(Date.now()), 15_000); return () => clearInterval(t); }, []);
  return now;
}

export function Television({ channels, videos }: { channels: Channel[]; videos: Video[] }) {
  const now = useNow(), lib = useLibrary();
  const [ch, setCh] = useState(0), [picked, setPicked] = useState<{ ch: number; slot: Slot } | null>(null);
  const grid = useRef<HTMLDivElement>(null);
  if (now === null) return <div className="tv-loading" role="status">Loading the guide</div>;

  const current = onNow(channels[ch], now), from = windowStart(now), to = from + COLS * HALF;
  const shown = picked && picked.slot.end > now ? picked : { ch, slot: current };
  const upcoming = shown.slot.start > now, next = slots(channels[ch], current.end, current.end + 1)[0];
  const key = `${channels[shown.ch].slug}@${shown.slot.start}`, reminded = lib.reminders.includes(key);
  const film = videos.find((v) => v.slug === current.video)!;
  const tune = (n: number) => { setCh((ch + n + channels.length) % channels.length); setPicked(null); };
  const choose = (c: number, s: Slot) => { if (s.start <= now) { setCh(c); setPicked(null); } else setPicked({ ch: c, slot: s }); };

  // Arrow keys move through the guide the way a television remote does.
  const arrows = (e: React.KeyboardEvent) => {
    const el = (e.target as HTMLElement).closest<HTMLElement>("[data-row]"); if (!el || !e.key.startsWith("Arrow")) return;
    const row = +el.dataset.row!, all = [...grid.current!.querySelectorAll<HTMLElement>("[data-row]")];
    let to: HTMLElement | undefined;
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") { const r = all.filter((x) => +x.dataset.row! === row); to = r[r.indexOf(el) + (e.key === "ArrowRight" ? 1 : -1)]; }
    else { const r = all.filter((x) => +x.dataset.row! === row + (e.key === "ArrowDown" ? 1 : -1)), x = +el.dataset.start!; to = r.findLast((b) => +b.dataset.start! <= x) ?? r[0]; }
    if (to) { e.preventDefault(); to.focus(); }
  };

  return (
    <>
      <div className="tv-top wrap">
        <Player key={`${ch}-${current.start}`} id={`tv-${ch}`} title={`${channels[ch].name}, ${current.title}`} src={film.wide!} poster={film.poster} captions={film.captions} linear={{ startedAt: current.start }}
          overlay={<p className="next-up">Next at {clock(next.start)}: <strong>{next.title}</strong></p>}
          extra={<><button className="icon-button" onClick={() => tune(-1)} aria-label="Channel up"><ChevronUp /></button><button className="icon-button" onClick={() => tune(1)} aria-label="Channel down"><ChevronDown /></button></>} />
        <div className="tv-info" aria-live="polite">
          <p className="tv-channel">{channels[shown.ch].name}{!upcoming && <span className="now-tag">On now</span>}</p>
          <h1>{shown.slot.title}</h1>
          <p className="muted">{clock(shown.slot.start)} to {clock(shown.slot.end)}{!upcoming && `, ${Math.ceil((shown.slot.end - now) / 60_000)} minutes left`}</p>
          <p>{shown.slot.description}</p>
          {upcoming && <><button className="button ghost" aria-pressed={reminded} onClick={() => toggle("reminders", key)}>{reminded ? <BellRing aria-hidden size={18} /> : <Bell aria-hidden size={18} />}{reminded ? "In your reminders" : "Add to reminders"}</button>
            <p className="muted small">Listed in your library on this device. Alerts are not available yet.</p></>}
        </div>
      </div>
      <section className="guide wrap" aria-labelledby="guide-h">
        <div className="guide-title"><h2 id="guide-h">Guide</h2><p className="muted">Demonstration schedule. Times shown in {zone()}.</p></div>
        <div className="guide-scroll" ref={grid} onKeyDown={arrows}>
          <div className="guide-grid">
            <div className="guide-times" aria-hidden>{Array.from({ length: COLS }, (_, i) => <span key={i}>{clock(from + i * HALF)}</span>)}</div>
            {channels.map((c, row) => (
              <div className="guide-row" key={c.slug} role="group" aria-label={c.name}>
                <span className="guide-channel" aria-hidden>{c.name}</span>
                <div className="guide-track">
                  {slots(c, from, to).map((s) => {
                    const a = Math.max(s.start, from), b = Math.min(s.end, to), on = s.start <= now && s.end > now;
                    if (s.end <= now) return null;
                    return <button key={s.start} data-row={row} data-start={s.start} className="block" data-on={on} aria-pressed={shown.ch === row && shown.slot.start === s.start} onClick={() => choose(row, s)}
                      style={{ left: `${((a - from) / (to - from)) * 100}%`, width: `${((b - a) / (to - from)) * 100}%` }}>
                      <span>{s.title}</span><small>{clock(s.start)}{on ? ", on now" : ""}{lib.reminders.includes(`${c.slug}@${s.start}`) ? ", in reminders" : ""}</small>
                      {on && <i style={{ width: `${((now - a) / (b - a)) * 100}%` }} />}
                    </button>;
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

/** Compact guide used on the homepage. */
export function Tonight({ channel }: { channel: Channel }) {
  const now = useNow();
  if (now === null) return <ol className="tonight" aria-hidden><li /><li /><li /><li /></ol>;
  return <ol className="tonight">{slots(channel, now, now + 6 * HALF).slice(0, 4).map((s, i) => (
    <li key={s.start}><p>{i === 0 ? <span className="now-tag">On now</span> : clock(s.start)}</p><strong>{s.title}</strong></li>))}</ol>;
}
