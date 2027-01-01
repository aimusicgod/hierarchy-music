import type { MetadataRoute } from "next";
import { demoOn, getArtists } from "@/lib/content";
import { site } from "@/lib/site";
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/tv", "/videos", "/discover", "/songs", "/artists", "/services", "/about", "/submit", "/contact"];
  return [...pages, ...(demoOn ? [] : getArtists().map((a) => `/artists/${a.slug}`))].map((p) => ({ url: site.url + p }));
}
