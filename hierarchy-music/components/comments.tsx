"use client";
import { useEffect, useRef, useState } from "react";
import { ChevronLeft, Heart, X } from "lucide-react";
import type { Comment } from "@/lib/types";

const reasons = ["Harassment or hate", "Sexual content", "It involves someone under 18", "Someone may be in danger", "Spam or a scam", "Copyright", "Something else"];

export function Comments({ initial, onClose }: { initial: Comment[]; onClose: () => void }) {
  const [list, setList] = useState(initial), [liked, setLiked] = useState<string[]>([]), [blocked, setBlocked] = useState<string[]>([]);
  const [replyTo, setReplyTo] = useState<Comment | null>(null), [report, setReport] = useState<Comment | null>(null);
  const [reason, setReason] = useState(""), [done, setDone] = useState(false), [text, setText] = useState("");
  const head = useRef<HTMLHeadingElement>(null), input = useRef<HTMLInputElement>(null);
  const moved = useRef(false);
  useEffect(() => { if (moved.current) head.current?.focus({ preventScroll: true }); }, [report]);
  const shown = list.filter((c) => !blocked.includes(c.author));

  if (report) return (
    <section className="comments" aria-labelledby="comments-h">
      <div className="comments-head"><button className="icon-button" aria-label="Back to comments" onClick={() => { setReport(null); setDone(false); setReason(""); }}><ChevronLeft /></button><h2 id="comments-h" ref={head} tabIndex={-1}>Report a comment</h2></div>
      {done ? (
        <div className="comments-body" role="status"><p>In the finished platform a person reviews this report. This is a demonstration, so nothing was sent.</p>
          <button className="button" onClick={() => { setBlocked([...blocked, report.author]); setReport(null); setDone(false); setReason(""); }}>Hide comments from {report.author}</button></div>
      ) : (
        <form className="comments-body" onSubmit={(e) => { e.preventDefault(); setDone(true); }}>
          <fieldset><legend>What is wrong with the comment by {report.author}? They will not learn who reported it.</legend>
            {reasons.map((r) => <label key={r} className="choice"><input type="radio" name="reason" value={r} checked={reason === r} onChange={() => setReason(r)} required />{r}</label>)}
          </fieldset>
          <button className="button" disabled={!reason}>Send report</button>
        </form>
      )}
    </section>
  );

  return (
    <section className="comments" aria-labelledby="comments-h">
      <div className="comments-head"><h2 id="comments-h" ref={head} tabIndex={-1}>Comments ({shown.length})</h2><button className="icon-button" aria-label="Close comments" onClick={onClose}><X /></button></div>
      <ul className="comments-body">
        {shown.map((c) => { const on = liked.includes(c.id); return (
          <li key={c.id}>
            <p><strong>{c.author}</strong>{c.fromArtist && <span className="from-artist">Artist</span>} <span className="muted">{c.age}</span></p>
            <p>{c.text}</p>
            <div className="comment-actions">
              <button onClick={() => { setReplyTo(c); input.current?.focus(); }}>Reply</button>
              <button onClick={() => { moved.current = true; setReport(c); }} aria-label={`Report the comment by ${c.author}`}>Report</button>
              <button aria-pressed={on} aria-label={`${c.likes + (on ? 1 : 0)} likes. Like the comment by ${c.author}`} onClick={() => setLiked(on ? liked.filter((x) => x !== c.id) : [...liked, c.id])}><Heart size={16} fill={on ? "currentColor" : "none"} />{c.likes + (on ? 1 : 0)}</button>
            </div>
          </li>); })}
      </ul>
      <form className="comment-form" onSubmit={(e) => { e.preventDefault(); if (!text.trim()) return; setList([...list, { id: crypto.randomUUID(), author: "You", age: "now, on this device only", text: (replyTo ? `@${replyTo.author} ` : "") + text.trim(), likes: 0 }]); setText(""); setReplyTo(null); }}>
        <label htmlFor="comment">{replyTo ? `Reply to ${replyTo.author}` : "Add a comment"}</label>
        <div><input ref={input} id="comment" value={text} maxLength={500} onChange={(e) => setText(e.target.value)} autoComplete="off" /><button className="button">Post</button></div>
      </form>
    </section>
  );
}
