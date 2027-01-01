export type FormState = { status: "idle" | "error" | "sent" | "closed"; message?: string; errors?: Record<string, string>; values?: Record<string, string> };
type Field = { name: string; label: string; required?: boolean; type?: "email" | "url" | "text"; max?: number };

export const submissionFields: Field[] = [
  { name: "role", label: "Who is submitting", required: true },
  { name: "artist", label: "Artist name", required: true, max: 120 },
  { name: "name", label: "Your name", required: true, max: 120 },
  { name: "email", label: "Email", required: true, type: "email", max: 200 },
  { name: "music", label: "Link to your music", required: true, type: "url", max: 500 },
  { name: "social", label: "Main social profile", type: "url", max: 500 },
  { name: "audience", label: "Audience and performances", max: 1500 },
  { name: "note", label: "Anything else", max: 1500 },
];
export const inquiryFields: Field[] = [
  { name: "topic", label: "Subject", required: true },
  { name: "name", label: "Your name", required: true, max: 120 },
  { name: "company", label: "Company", max: 160 },
  { name: "email", label: "Email", required: true, type: "email", max: 200 },
  { name: "message", label: "Message", required: true, max: 3000 },
];

export function validate(fields: Field[], data: Record<string, string>) {
  const errors: Record<string, string> = {};
  for (const f of fields) {
    const v = (data[f.name] ?? "").trim();
    if (!v) { if (f.required) errors[f.name] = `Enter ${f.label.charAt(0).toLowerCase() + f.label.slice(1)}.`; continue; }
    if (f.max && v.length > f.max) errors[f.name] = `Keep this under ${f.max} characters.`;
    else if (f.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) errors[f.name] = "Enter an email address like name@example.com.";
    else if (f.type === "url" && !isWebLink(v)) errors[f.name] = "Enter a full link that starts with https://.";
  }
  return errors;
}
function isWebLink(v: string) { try { return ["https:", "http:"].includes(new URL(v).protocol); } catch { return false; } }
