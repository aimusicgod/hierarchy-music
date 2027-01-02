import type { MetadataRoute } from "next";
import { previewOn } from "@/lib/preview";
import { site } from "@/lib/site";
export default function robots(): MetadataRoute.Robots { return previewOn ? { rules: { userAgent: "*", disallow: "/" } } : { rules: { userAgent: "*", allow: "/" }, sitemap: `${site.url}/sitemap.xml` }; }
