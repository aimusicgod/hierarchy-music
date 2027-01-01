import type { Metadata } from "next";
import { SiteForm } from "@/components/form";
import { demoOn } from "@/lib/content";
import { social, topics } from "@/lib/site";
export const metadata: Metadata = { title: "Partnerships and Inquiries", description: "Brand, advertising, licensing, distribution, production, press and corporate inquiries." };
export default function Page() {
  const open = !!process.env.SUBMISSIONS_WEBHOOK_URL;
  return <div className="light"><div className="wrap page form-page"><div><h1>Partnerships and Inquiries</h1><p>Choose a subject so your message reaches the right person.</p><ul className="plain">{topics.map((t) => <li key={t}>{t}</li>)}</ul></div>
    {open || demoOn ? <div>{!open && <p className="notice">This form is a preview. It checks your answers but does not send them.</p>}<SiteForm kind="inquiry" button="Send inquiry" sent="Your inquiry has been received." /></div>
      : <div className="notice"><p>The inquiry form is not open yet. You can reach Hierarchy Music on its official accounts.</p><ul className="plain">{social.map(([l, h]) => <li key={l}><a href={h} rel="noopener">{l}</a></li>)}</ul></div>}</div></div>;
}
