import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "@fontsource-variable/montserrat";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { MusicProvider } from "@/components/music";
import { demoOn } from "@/lib/content";
import { site } from "@/lib/site";

const description = "A curated entertainment destination connecting exceptional artists, audiences and culture.";
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name}. ${site.tagline}`, template: `%s | ${site.name}` },
  description,
  openGraph: { type: "website", siteName: site.name, title: `${site.name}. ${site.tagline}`, description, images: [{ url: "/brand/share.png", width: 1200, height: 630, alt: site.name }] },
  twitter: { card: "summary_large_image" },
  robots: demoOn ? { index: false, follow: false } : undefined,
};
export const viewport: Viewport = { themeColor: "#000000", colorScheme: "dark light" };

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en"><body>
      <MusicProvider>
        <Header demo={demoOn} />
        <main id="main" tabIndex={-1}>{children}</main>
        <Footer />
      </MusicProvider>
    </body></html>
  );
}
