import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/lib/site";
import { STANDALONE_PLATFORMS } from "@/data/platforms";
import { COMPARISONS } from "@/data/comparisons";
import {
  INDEXED_LOCALES,
  buildAlternates,
  buildCanonicalUrl,
  localizePath,
} from "@/lib/locales";

export const dynamic = "force-static";

interface RouteSpec {
  enPath: string;
  changeFrequency: "weekly" | "monthly" | "yearly";
  priority: number;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(`${SITE_CONFIG.verifiedIsoDate}T00:00:00.000Z`);

  const baseRoutes: RouteSpec[] = [
    { enPath: "/", changeFrequency: "weekly", priority: 1.0 },
    ...STANDALONE_PLATFORMS.map((p) => ({
      enPath: `/${p.slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    })),
    ...COMPARISONS.map((c) => ({
      enPath: `/compare/${c.slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.85,
    })),
    { enPath: "/methodology", changeFrequency: "monthly", priority: 0.7 },
    { enPath: "/about", changeFrequency: "monthly", priority: 0.5 },
    { enPath: "/contact", changeFrequency: "yearly", priority: 0.4 },
    { enPath: "/privacy-policy", changeFrequency: "yearly", priority: 0.3 },
    { enPath: "/terms", changeFrequency: "yearly", priority: 0.3 },
  ];

  const entries: MetadataRoute.Sitemap = [];

  for (const route of baseRoutes) {
    const alternates = buildAlternates(route.enPath, "en", SITE_CONFIG.url);
    for (const locale of INDEXED_LOCALES) {
      const locPath = localizePath(route.enPath, locale);
      const url = buildCanonicalUrl(locPath, SITE_CONFIG.url);
      entries.push({
        url,
        lastModified,
        changeFrequency: route.changeFrequency,
        priority: locale === "en" ? route.priority : Number((route.priority * 0.95).toFixed(2)),
        ...(alternates.languages ? { alternates: { languages: alternates.languages } } : {}),
      });
    }
  }

  const enOnlyToolRoutes: RouteSpec[] = [
    { enPath: "/tools", changeFrequency: "weekly", priority: 0.9 },
    {
      enPath: "/tools/lemon-squeezy-migration-calculator",
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      enPath: "/tools/sponsorship-rate-calculator",
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      enPath: "/tools/creator-invoice-generator",
      changeFrequency: "weekly",
      priority: 0.9,
    },
  ];

  for (const route of enOnlyToolRoutes) {
    entries.push({
      url: `${SITE_CONFIG.url}${route.enPath}`,
      lastModified,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    });
  }

  return entries;
}
