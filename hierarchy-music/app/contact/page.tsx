import type { Metadata } from "next";
import Link from "next/link";
import { SiteForm } from "@/components/form";
import { formsOpen, previewOn } from "@/lib/preview";
import { invitePath, social } from "@/lib/site";
export const metadata: Metadata = { title: "Contact", description: "Contact Hierarchy Music about partnerships, advertising, licensing, investment and press.", alternates: { canonical: "/contact" } };
export default function Page() {
  const open = formsOpen(), form = open || previewOn;
  return <div className="light"><div className="wrap page form-page"><div><h1>Contact</h1><p>For brands, advertisers, investors, press and music industry professionals.</p><p>Artists, please use <Link href={invitePath}>Request an Invite</Link>.</p><p>Hierarchy Music LLC<br />Florida, USA</p></div>
    <div>{!open && <div className="notice"><p>{previewOn ? "This form is a preview and sends nothing. Until it opens, you can reach us on our official accounts." : "You can reach Hierarchy Music on its official accounts."}</p><ul className="plain">{social.map(([l, h]) => <li key={l}><a href={h} rel="noopener">{l}</a></li>)}</ul></div>}
      {form && <SiteForm kind="inquiry" button="Send message" sent="Thank you. Your message has been received." />}</div></div></div>;
}
