import Link from "next/link";
import { Mark } from "./brand";
export function NotYet({ title, text }: { title: string; text: string }) {
  return <div className="wrap page empty"><Mark className="empty-mark" /><h1>{title}</h1><p>{text}</p><Link className="button" href="/about">About Hierarchy Music</Link></div>;
}
