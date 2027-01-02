import Link from "next/link";
import { Lockup } from "./brand";
import { invitePath, social } from "@/lib/site";

const groups: [string, readonly (readonly [string, string])[]][] = [
  ["Entertainment", [["Watch", "/watch"], ["Discover", "/discover"]]],
  ["Company", [["About", "/about"], ["Our Founder", "/founder"], ["Our Business", "/our-business"], ["Partnerships & Recognition", "/partnerships"], ["Contact", "/contact"]]],
  ["Artists", [["Services", "/services"], ["Request an Invite", invitePath]]],
  ["Follow", social],
  ["Legal", [["Terms of Use", "/terms"], ["Privacy Policy", "/privacy"]]],
];

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-logo" role="img" aria-label="Hierarchy Music"><Lockup /></div>
          {groups.map(([title, links]) => (
            <nav key={title} aria-label={title}>
              <h2>{title}</h2>
              <ul>{links.map(([label, href]) => <li key={label}>{href.startsWith("http") ? <a href={href} rel="noopener">{label}</a> : <Link href={href}>{label}</Link>}</li>)}</ul>
            </nav>
          ))}
        </div>
        <p className="footer-end">© 2027 Hierarchy Music LLC. All rights reserved.</p>
      </div>
    </footer>
  );
}
