import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/site";
import {
  LOCALE_META,
  buildAlternates,
  buildCanonicalUrl,
  isIndexedLocale,
  localizePath,
  type Locale,
} from "@/lib/locales";

export function formatTitle(rawTitle: string): Metadata["title"] {
  return rawTitle.includes(SITE_CONFIG.name) ? { absolute: rawTitle } : rawTitle;
}

export function fullPageUrl(enPath: string, locale: Locale): string {
  const locPath = localizePath(enPath, locale);
  return buildCanonicalUrl(locPath, SITE_CONFIG.url);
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
  const indexed = isIndexedLocale(locale);

  const alternates = buildAlternates(enPath, locale, SITE_CONFIG.url);
  // Next.js 15's Metadata API strips the trailing slash from root canonical URLs
  // when trailingSlash is false, causing a mismatch with Google's selected
  // canonical ("https://www.creatorfeecalc.com/"). For the EN homepage we omit
  // alternates.canonical here and emit <link rel="canonical" href=".../" />
  // directly in renderHomePage (hoisted to <head> by React 19 verbatim).
  const isEnHome = enPath === "/" && locale === "en";
  const resolvedAlternates = isEnHome
    ? alternates.languages
      ? { languages: alternates.languages }
      : undefined
    : alternates;

  return {
    title: formatTitle(rawTitle),
    description,
    ...(resolvedAlternates ? { alternates: resolvedAlternates } : {}),
    robots: indexed
      ? { index: true, follow: true }
      : { index: false, follow: true },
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
