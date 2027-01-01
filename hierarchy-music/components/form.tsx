"use client";
import { useActionState, useEffect, useRef } from "react";
import { submitArtist, submitInquiry } from "@/app/actions";
import { topics } from "@/lib/site";
import type { FormState } from "@/lib/forms";

type F = { name: string; label: string; hint?: string; type?: string; area?: boolean; options?: readonly string[]; optional?: boolean; auto?: string };
const sets: Record<"submission" | "inquiry", F[]> = {
  submission: [
    { name: "role", label: "Who is submitting", options: ["Artist", "Manager or representative", "Someone recommending an artist"] },
    { name: "artist", label: "Artist name" },
    { name: "name", label: "Your name", auto: "name" },
    { name: "email", label: "Email", type: "email", auto: "email" },
    { name: "music", label: "Link to your music", type: "url", hint: "A playlist, portfolio or release page that opens without a password." },
    { name: "social", label: "Main social profile", type: "url", optional: true },
    { name: "audience", label: "Audience and performances", area: true, optional: true, hint: "Recent shows, releases or streams you would like us to know about." },
    { name: "note", label: "Anything else", area: true, optional: true },
  ],
  inquiry: [
    { name: "topic", label: "Subject", options: topics },
    { name: "name", label: "Your name", auto: "name" },
    { name: "company", label: "Company", optional: true, auto: "organization" },
    { name: "email", label: "Email", type: "email", auto: "email" },
    { name: "message", label: "Message", area: true },
  ],
};

export function SiteForm({ kind, button, sent }: { kind: "submission" | "inquiry"; button: string; sent: string }) {
  const [state, action, pending] = useActionState<FormState, FormData>(kind === "submission" ? submitArtist : submitInquiry, { status: "idle" });
  const status = useRef<HTMLDivElement>(null);
  useEffect(() => { if (state.status !== "idle") status.current?.focus(); }, [state]);
  if (state.status === "sent") return <div className="form-status" ref={status} tabIndex={-1} role="status"><h2>Received</h2><p>{sent}</p></div>;
  return (
    <form action={action} noValidate className="form">
      <div ref={status} tabIndex={-1} role={state.message ? "alert" : undefined} className={state.message ? "form-status" : undefined}>{state.message}</div>
      {sets[kind].map((f) => {
        const err = state.errors?.[f.name], about = [f.hint && `${f.name}-hint`, err && `${f.name}-err`].filter(Boolean).join(" ") || undefined;
        const common = { id: f.name, name: f.name, defaultValue: state.values?.[f.name] ?? "", "aria-invalid": err ? true : undefined, "aria-describedby": about, "aria-required": !f.optional, autoComplete: f.auto };
        return <div className="field" key={f.name + (state.values?.[f.name] ?? "")}>
          <label htmlFor={f.name}>{f.label}{f.optional && <span className="muted"> (optional)</span>}</label>
          {f.hint && <p className="muted small" id={`${f.name}-hint`}>{f.hint}</p>}
          {f.options ? <select {...common}><option value="">Choose one</option>{f.options.map((o) => <option key={o}>{o}</option>)}</select> : f.area ? <textarea {...common} rows={4} /> : <input {...common} type={f.type ?? "text"} />}
          {err && <p className="field-error" id={`${f.name}-err`}>{err}</p>}
        </div>;
      })}
      <div className="trap" aria-hidden><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      <button className="button" disabled={pending}>{pending ? "Sending" : button}</button>
    </form>
  );
}
