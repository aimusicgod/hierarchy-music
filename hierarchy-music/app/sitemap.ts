import type { MetadataRoute } from "next";
import { getArtists } from "@/lib/catalogue";
import { site } from "@/lib/site";
export default function sitemap(): MetadataRoute.Sitemap { return ["", "/watch", "/discover", ...getArtists().map((a) => `/discover/${a.slug}`), "/about", "/founder", "/our-business", "/services", "/partnerships", "/request-invite", "/contact"].map((p) => ({ url: site.url + p })); }
