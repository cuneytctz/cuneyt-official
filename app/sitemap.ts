
import type { MetadataRoute } from "next";
import { blogPosts } from "./data/blog";
import {
  siteUrl,
  localizedPath,
  languageAlternates,
  type SiteLanguage,
} from "./lib/i18n";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages: SiteLanguage[] = [
    "tr",
    "ru",
    "kz",
    "en",
  ];

  return languages.flatMap((language) => [
    {
      url: `${siteUrl}${localizedPath(language)}`,
      changeFrequency: "monthly" as const,
      priority: 1,
      alternates: {
        languages: languageAlternates("/"),
      },
    },
    {
      url: `${siteUrl}${localizedPath(language, "/blog")}`,
      changeFrequency: "weekly" as const,
      priority: 0.8,
      alternates: {
        languages: languageAlternates("/blog"),
      },
    },
    ...blogPosts.map((post) => ({
      url: `${siteUrl}${localizedPath(
        language,
        `/blog/${post.slug}`
      )}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
      alternates: {
        languages: languageAlternates(
          `/blog/${post.slug}`
        ),
      },
    })),
  ]);
}
