import Link from "next/link";
export default function NotFound() { return <div className="wrap page empty"><h1>This page is not here.</h1><p>It may have moved, or the link may be incomplete.</p><Link className="button" href="/">Go to the homepage</Link></div>; }
