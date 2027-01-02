"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { Lockup } from "./brand";
import { aboutNav, invitePath } from "@/lib/site";

export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false), [about, setAbout] = useState(false);
  const button = useRef<HTMLButtonElement>(null), aboutButton = useRef<HTMLButtonElement>(null), box = useRef<HTMLDivElement>(null);
  useEffect(() => { setOpen(false); setAbout(false); }, [path]);
  useEffect(() => {
    if (!open && !about) return;
    const key = (e: KeyboardEvent) => { if (e.key !== "Escape") return; if (about) { setAbout(false); aboutButton.current?.focus(); } else { setOpen(false); button.current?.focus(); } };
    const away = (e: Event) => { if (!box.current?.contains(e.target as Node)) setAbout(false); };
    addEventListener("keydown", key); addEventListener("pointerdown", away); addEventListener("focusin", away);
    return () => { removeEventListener("keydown", key); removeEventListener("pointerdown", away); removeEventListener("focusin", away); };
  }, [open, about]);
  const link = (label: string, href: string, className?: string) => <Link href={href} className={className} aria-current={path === href || path.startsWith(href + "/") ? "page" : undefined}>{label}</Link>;

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="header">
        <div className="wrap header-row">
          <Link href="/" className="logo" aria-label="Hierarchy Music, home"><Lockup /></Link>
          <nav aria-label="Main" className="main-nav" id="main-nav" data-open={open}>
            {link("Watch", "/watch")}{link("Discover", "/discover")}
            <div className="sub" ref={box} data-open={about} data-here={aboutNav.some(([, h]) => h === path)}>
              <button ref={aboutButton} aria-expanded={about} aria-controls="about-nav" onClick={() => setAbout(!about)}>About<ChevronDown aria-hidden size={16} /></button>
              <ul id="about-nav" aria-label="About">{aboutNav.map(([label, href]) => <li key={href}>{link(label, href)}</li>)}</ul>
            </div>
            {link("Our Business", "/our-business")}{link("Services", "/services")}{link("Request an Invite", invitePath, "access")}
          </nav>
          <button ref={button} className="menu-button icon-button" aria-expanded={open} aria-controls="main-nav" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
        </div>
      </header>
    </>
  );
}
