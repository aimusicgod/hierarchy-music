import type { Metadata } from "next";
import { SiteForm } from "@/components/form";
import { demoOn } from "@/lib/content";
import { tiktokApplication } from "@/lib/site";
export const metadata: Metadata = { title: "Submit for Consideration", description: "Submit an artist for consideration by Hierarchy Music." };
export default function Page() {
  const open = !!process.env.SUBMISSIONS_WEBHOOK_URL;
  return <div className="light"><div className="wrap page form-page"><div><h1>Submit for Consideration</h1><p>Artists, managers and people recommending an artist can use the same form.</p><p>A submission is not an invitation and does not make an artist part of the network. If we would like to continue, we will contact you directly.</p>
    <p>TikTok LIVE creators can also <a href={tiktokApplication} rel="noopener">apply through TikTok</a>.</p></div>
    {open || demoOn ? <div>{!open && <p className="notice">This form is a preview. It checks your answers but does not send them.</p>}<SiteForm kind="submission" button="Submit for consideration" sent="Your submission has been received for consideration. It is not an acceptance or an invitation." /></div>
      : <div className="notice"><p>The online form is not open yet. Applications are currently taken through TikTok.</p><a className="button" href={tiktokApplication} rel="noopener">Apply through TikTok</a></div>}</div></div>;
}
