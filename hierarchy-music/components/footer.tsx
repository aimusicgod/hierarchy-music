import Link from "next/link";
import { mediaNav, social } from "@/lib/site";

const groups: [string, readonly (readonly [string, string])[]][] = [
  ["Watch and listen", mediaNav],
  ["Company", [["About", "/about"], ["Services", "/services"], ["Press", "/about#press"], ["Partnerships", "/contact"], ["Contact", "/contact"]]],
  ["Artists", [["Artists", "/artists"], ["Submit for consideration", "/submit"], ["Artist Access", "/artist-access"]]],
  ["Follow", social],
];

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-grid">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/wordmark.webp" width={218} height={42} alt="Hierarchy Music" loading="lazy" />
          {groups.map(([title, links]) => (
            <nav key={title} aria-label={title}>
              <h2>{title}</h2>
              <ul>{links.map(([label, href]) => <li key={label}>{href.startsWith("http") ? <a href={href} rel="noopener">{label}</a> : <Link href={href}>{label}</Link>}</li>)}</ul>
            </nav>
          ))}
        </div>
        <div className="footer-end">
          <p>© {new Date().getFullYear()} Hierarchy Music LLC. Florida, USA.</p>
          <p><Link href="/legal/terms">Terms</Link><Link href="/legal/privacy">Privacy</Link></p>
        </div>
      </div>
    </footer>
  );
}
