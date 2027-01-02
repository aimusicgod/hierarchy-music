import type { Metadata } from "next";
import { SiteForm } from "@/components/form";
import { inviteThanks } from "@/lib/forms";
import { formsOpen, previewOn } from "@/lib/preview";
import { disclaimer, tiktokApplication } from "@/lib/site";
export const metadata: Metadata = { title: "Request an Invite", description: "Artists may request consideration for an invitation to Hierarchy Music.", alternates: { canonical: "/request-invite" } };
export default function Page() {
  const open = formsOpen(), form = open || previewOn;
  const tiktok = <a className="button" href={tiktokApplication} rel="noopener">Request on TikTok</a>;
  return <div className="light"><div className="wrap page form-page"><div><h1>Artists by Invitation Only.</h1><p className="lead-in">Exceptional artistry deserves exceptional opportunities.</p>
    <p>Hierarchy Music selectively identifies artists who demonstrate distinctive creative identities, professional ambition, integrity and a commitment to excellence.</p><p>Artists may request consideration for an invitation. All requests are subject to professional and editorial review.</p>
    <p className="challenge">Can you reach the standard?<br />Can you carry the weight?</p><p className="muted small">{disclaimer}</p></div>
    <div><h2>Request an Invite</h2>{!open && <div className="notice"><p>{previewOn ? "This form is a preview and sends nothing. Until it opens, requests go through our TikTok application." : "We take requests through our TikTok application."}</p>{tiktok}</div>}
      {form && <SiteForm kind="invite" button="Request an Invite" sent={inviteThanks} />}</div></div></div>;
}
