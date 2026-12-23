import type { MetadataRoute } from "next";
import { indexable, siteUrl } from "@/components/root-document";

// Prototype: disallow all crawling (PRD 2.4, rule 7) until SITE_INDEXABLE=true at launch.
export default function robots(): MetadataRoute.Robots {
  return indexable
    ? { rules: { userAgent: "*", allow: "/", disallow: ["/404-demo/", "/410-demo/", "/styleguide/"] }, sitemap: `${siteUrl}/sitemap.xml` }
    : { rules: { userAgent: "*", disallow: "/" } };
}
