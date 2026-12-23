import type { MetadataRoute } from "next";
import { siteUrl } from "@/components/root-document";
import { posts } from "@/lib/content/insights";
import { locales } from "@/lib/i18n";
import { languageAlternates, pages, type PageKey } from "@/lib/routes";

/** Every page in every language, each with its hreflang alternates. */
export default function sitemap(): MetadataRoute.Sitemap {
  const abs = (path: string) => `${siteUrl}${path}`;
  const absMap = (map: Record<string, string>) => Object.fromEntries(Object.entries(map).map(([k, v]) => [k, abs(v)]));
  const pageEntries = (Object.keys(pages) as PageKey[]).flatMap((key) =>
    locales.map((l) => ({
      url: abs(pages[key][l]),
      changeFrequency: "monthly" as const,
      priority: key === "home" ? 1 : 0.7,
      alternates: { languages: absMap(languageAlternates(key)) },
    })),
  );
  const postEntries = posts.flatMap((post) =>
    locales.map((l) => ({
      url: abs(`${pages.insights[l]}${post.slug[l]}/`),
      changeFrequency: "yearly" as const,
      priority: 0.5,
      alternates: {
        languages: {
          ...Object.fromEntries(locales.map((x) => [x, abs(`${pages.insights[x]}${post.slug[x]}/`)])),
          "x-default": abs(`${pages.insights.en}${post.slug.en}/`),
        },
      },
    })),
  );
  return [...pageEntries, ...postEntries];
}
