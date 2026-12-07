import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/site";
import {
  LOCALE_META,
  buildAlternates,
  localizePath,
  type Locale,
} from "@/lib/locales";

export function formatTitle(rawTitle: string): Metadata["title"] {
  return rawTitle.includes(SITE_CONFIG.name) ? { absolute: rawTitle } : rawTitle;
}

export function fullPageUrl(enPath: string, locale: Locale): string {
  const locPath = localizePath(enPath, locale);
  return locPath === "/" ? SITE_CONFIG.url : `${SITE_CONFIG.url}${locPath}`;
}

export function buildLocalizedMetadata(
  enPath: string,
  locale: Locale,
  rawTitle: string,
  description: string
): Metadata {
  const pageUrl = fullPageUrl(enPath, locale);
  const fullDisplayTitle = rawTitle.includes(SITE_CONFIG.name)
    ? rawTitle
    : `${rawTitle} | ${SITE_CONFIG.name}`;

  return {
    title: formatTitle(rawTitle),
    description,
    alternates: buildAlternates(enPath, locale, SITE_CONFIG.url),
    openGraph: {
      type: "website",
      siteName: SITE_CONFIG.name,
      locale: LOCALE_META[locale].ogLocale,
      title: fullDisplayTitle,
      description,
      url: pageUrl,
      images: [
        {
          url: "/og-image.jpg",
          width: 1280,
          height: 720,
          alt: fullDisplayTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullDisplayTitle,
      description,
      images: ["/og-image.jpg"],
    },
  };
}
