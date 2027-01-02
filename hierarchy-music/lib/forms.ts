export type FormState = { status: "idle" | "error" | "sent" | "closed"; message?: string; errors?: Record<string, string>; values?: Record<string, string> };
export type Field = { name: string; label: string; ask?: string; required?: boolean; type?: "email" | "url" | "text" | "area" | "choice" | "check"; max?: number; hint?: string; auto?: string; group?: string };

export const inviteFields: Field[] = [
  { name: "artist", label: "Artist name", ask: "Enter the artist name.", required: true, max: 120, group: "About you" },
  { name: "email", label: "Professional email", ask: "Enter your email.", required: true, type: "email", max: 200, auto: "email", group: "About you" },
  { name: "country", label: "Country and operating market", ask: "Enter your country.", required: true, max: 160, hint: "For example: United States, touring in Canada.", group: "About you" },
  { name: "genre", label: "Music genre", ask: "Enter your genre.", required: true, max: 120, group: "Your music" },
  { name: "portfolio", label: "Music portfolio", ask: "Enter a link to your music.", required: true, type: "url", max: 500, hint: "A link that opens without a password.", group: "Your music" },
  { name: "streaming", label: "Streaming profile", type: "url", max: 500, group: "Your music" },
  { name: "video", label: "Music video link", type: "url", max: 500, group: "Your music" },
  { name: "tiktok", label: "TikTok profile", max: 200, group: "Your music" },
  { name: "instagram", label: "Instagram profile", max: 200, group: "Your music" },
  { name: "background", label: "Professional background", ask: "Tell us about your background.", required: true, type: "area", max: 2000, group: "Your career" },
  { name: "representation", label: "Current representation", max: 300, hint: "Manager, agent or lawyer, if you have one.", group: "Your career" },
  { name: "commitments", label: "Existing label or distribution commitments", max: 500, hint: "Say only that they exist. Do not send contracts or confidential terms.", group: "Your career" },
  { name: "objectives", label: "Career objectives", ask: "Tell us your objectives.", required: true, type: "area", max: 2000, group: "Your career" },
  { name: "interests", label: "Relevant business interests", type: "area", max: 1000, group: "Your career" },
  { name: "consent", label: "I agree that Hierarchy Music may use these answers to review my request, as described in the Privacy Policy.", ask: "Please agree before you send.", required: true, type: "check" },
];
export const inquiryFields: Field[] = [
  { name: "topic", label: "Subject", ask: "Choose a subject.", required: true, type: "choice" },
  { name: "name", label: "Your name", required: true, max: 120, auto: "name" },
  { name: "company", label: "Company", max: 160, auto: "organization" },
  { name: "email", label: "Email", ask: "Enter your email.", required: true, type: "email", max: 200, auto: "email" },
  { name: "message", label: "Message", ask: "Write your message.", required: true, type: "area", max: 3000 },
  { name: "consent", label: "I agree that Hierarchy Music may use these details to answer me, as described in the Privacy Policy.", ask: "Please agree before you send.", required: true, type: "check" },
];
export const inviteThanks = "Thank you for your interest in Hierarchy Music. Your request has been received and will be reviewed for consideration. Selected artists will be contacted directly.";

export function validate(fields: Field[], data: Record<string, string>) {
  const errors: Record<string, string> = {};
  for (const f of fields) {
    const v = (data[f.name] ?? "").trim();
    if (!v) { if (f.required) errors[f.name] = f.ask ?? `Enter ${f.label.charAt(0).toLowerCase() + f.label.slice(1)}.`; continue; }
    if (f.max && v.length > f.max) errors[f.name] = `Keep this under ${f.max} characters.`;
    else if (f.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) errors[f.name] = "Enter an email address like name@example.com.";
    else if (f.type === "url" && !isWebLink(v)) errors[f.name] = "Enter a full link that starts with https://.";
  }
  return errors;
}
function isWebLink(v: string) { try { return ["https:", "http:"].includes(new URL(v).protocol); } catch { return false; } }
