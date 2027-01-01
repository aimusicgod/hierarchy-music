import type { MetadataRoute } from "next";
import { demoOn } from "@/lib/content";
import { site } from "@/lib/site";
export default function robots(): MetadataRoute.Robots { return demoOn ? { rules: { userAgent: "*", disallow: "/" } } : { rules: { userAgent: "*", allow: "/" }, sitemap: `${site.url}/sitemap.xml` }; }
