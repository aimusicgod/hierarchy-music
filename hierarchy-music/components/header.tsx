"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Bookmark, LayoutGrid, Menu, Music2, Play, Tv, X } from "lucide-react";
import { mediaNav, primaryNav } from "@/lib/site";

const icons = { Videos: Play, TV: Tv, Discover: LayoutGrid, Songs: Music2, Library: Bookmark };
const under = (path: string, href: string) => (href === "/" ? path === "/" : path === href || path.startsWith(href + "/"));
const mediaPath = (path: string) => mediaNav.some(([, h]) => under(path, h)) || path === "/account";

export function Header({ demo }: { demo: boolean }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    if (!open) return;
    const close = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); button.current?.focus(); } };
    addEventListener("keydown", close);
    return () => removeEventListener("keydown", close);
  }, [open]);
  const media = mediaPath(path);

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      {demo && <p className="demo-bar">Demonstration. Artists, videos, songs and schedules shown here are invented.</p>}
      <header className="header">
        <div className="wrap header-row">
          <Link href="/" className="logo" aria-label="Hierarchy Music, home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/badge-192.webp" width={44} height={44} alt="" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/wordmark.webp" width={150} height={29} alt="" />
          </Link>
          <nav aria-label="Main" className="main-nav" id="main-nav" data-open={open}>
            {primaryNav.map(([label, href]) => {
              const current = label === "Watch" ? under(path, "/tv") || under(path, "/videos") : under(path, href);
              return <Link key={href} href={href} aria-current={current ? "page" : undefined}>{label}</Link>;
            })}
            <Link href="/artist-access" className="access" aria-current={under(path, "/artist-access") ? "page" : undefined}>Artist Access</Link>
          </nav>
          <button ref={button} className="menu-button icon-button" aria-expanded={open} aria-controls="main-nav" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </header>
      {media && (
        <nav aria-label="Entertainment" className="media-nav">
          <div className="wrap">
            {mediaNav.map(([label, href]) => {
              const Icon = icons[label];
              return <Link key={href} href={href} aria-current={under(path, href) ? "page" : undefined}><Icon aria-hidden size={20} />{label}</Link>;
            })}
            <Link href="/account" className="media-account" aria-current={path === "/account" ? "page" : undefined}>Settings</Link>
          </div>
        </nav>
      )}
    </>
  );
}
