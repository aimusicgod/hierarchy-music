"use client";
import { useActionState, useEffect, useRef, type ReactNode } from "react";
import Link from "next/link";
import { submitInquiry, submitInvite } from "@/app/actions";
import { topics } from "@/lib/site";
import { inquiryFields, inviteFields, type Field, type FormState } from "@/lib/forms";

export function SiteForm({ kind, button, sent }: { kind: "invite" | "inquiry"; button: string; sent: string }) {
  const [state, action, pending] = useActionState<FormState, FormData>(kind === "invite" ? submitInvite : submitInquiry, { status: "idle" });
  const status = useRef<HTMLDivElement>(null);
  useEffect(() => { if (state.status !== "idle") status.current?.focus(); }, [state]);
  if (state.status === "sent") return <div className="form-status" ref={status} tabIndex={-1} role="status"><h2>Received</h2><p>{sent}</p></div>;
  const fields = kind === "invite" ? inviteFields : inquiryFields;
  const draw = (f: Field): ReactNode => {
    const err = state.errors?.[f.name], value = state.values?.[f.name] ?? "", about = [f.hint && `${f.name}-hint`, err && `${f.name}-err`].filter(Boolean).join(" ") || undefined;
    const common = { id: f.name, name: f.name, "aria-invalid": err ? true : undefined, "aria-describedby": about, "aria-required": f.required || undefined, autoComplete: f.auto };
    const error = err && <p className="field-error" id={`${f.name}-err`}>{err}</p>;
    if (f.type === "check") return <div className="field" key={f.name + value}><div className="check"><input type="checkbox" value="yes" defaultChecked={value === "yes"} {...common} /><label htmlFor={f.name}>{f.label}</label></div><p className="small"><Link href="/privacy">Read the Privacy Policy</Link></p>{error}</div>;
    return <div className="field" key={f.name + value}>
      <label htmlFor={f.name}>{f.label}{!f.required && <span className="muted"> (optional)</span>}</label>
      {f.hint && <p className="muted small" id={`${f.name}-hint`}>{f.hint}</p>}
      {f.type === "choice" ? <select defaultValue={value} {...common}><option value="">Choose one</option>{topics.map((o) => <option key={o}>{o}</option>)}</select> : f.type === "area" ? <textarea defaultValue={value} rows={4} {...common} /> : <input defaultValue={value} type={f.type ?? "text"} {...common} />}
      {error}
    </div>;
  };
  const groups = [...new Set(fields.map((f) => f.group))];
  return (
    <form action={action} noValidate className="form">
      <div ref={status} tabIndex={-1} role={state.message ? "alert" : undefined} className={state.message ? "form-status" : undefined}>{state.message}</div>
      {groups.map((g) => { const items = fields.filter((f) => f.group === g).map(draw); return g ? <fieldset key={g}><legend>{g}</legend>{items}</fieldset> : items; })}
      <div className="trap" aria-hidden><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      <button className="button" disabled={pending}>{pending ? "Sending" : button}</button>
    </form>
  );
}
