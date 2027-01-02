"use server";
import { inquiryFields, inviteFields, validate, type FormState } from "@/lib/forms";
import { limiter } from "@/lib/limit";
import { topics } from "@/lib/site";
import { headers } from "next/headers";

const mayTry = limiter();

async function handle(kind: "invite-request" | "inquiry", form: FormData): Promise<FormState> {
  const fields = kind === "inquiry" ? inquiryFields : inviteFields;
  const values = Object.fromEntries(fields.map((f) => [f.name, String(form.get(f.name) ?? "").trim()]));
  if (form.get("website")) return { status: "sent" }; // hidden field that only bots fill in
  const errors = validate(fields, values);
  if (kind === "inquiry" && values.topic && !(topics as readonly string[]).includes(values.topic)) errors.topic = "Choose a subject from the list.";
  if (Object.keys(errors).length) return { status: "error", message: "Check the marked fields and send again.", errors, values };

  const from = (await headers()).get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (!mayTry(from)) return { status: "error", message: "You have sent several requests in a short time. Please wait ten minutes and try again.", values };

  const url = process.env.SUBMISSIONS_WEBHOOK_URL;
  if (!url?.startsWith("https://")) return { status: "closed", message: "This form is not connected yet, so nothing was sent.", values };
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "content-type": "application/json", ...(process.env.SUBMISSIONS_WEBHOOK_TOKEN ? { authorization: `Bearer ${process.env.SUBMISSIONS_WEBHOOK_TOKEN}` } : {}) },
      body: JSON.stringify({ kind, receivedAt: new Date().toISOString(), ...values }),
      signal: AbortSignal.timeout(8000), cache: "no-store",
    });
    if (!res.ok) throw new Error(String(res.status));
    return { status: "sent" };
  } catch {
    return { status: "error", message: "We could not receive this just now. Your answers are still here, so please try again in a few minutes.", values };
  }
}
export async function submitInvite(_: FormState, form: FormData) { return handle("invite-request", form); }
export async function submitInquiry(_: FormState, form: FormData) { return handle("inquiry", form); }
