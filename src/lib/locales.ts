export type Locale = "en" | "zh" | "es" | "ja" | "de" | "fr" | "pt";

export const DEFAULT_LOCALE: Locale = "en";

export const SUPPORTED_LOCALES: readonly Locale[] = [
  "en",
  "zh",
  "es",
  "ja",
  "de",
  "fr",
  "pt",
] as const;

export const NON_DEFAULT_LOCALES: readonly Exclude<Locale, "en">[] = [
  "zh",
  "es",
  "ja",
  "de",
  "fr",
  "pt",
] as const;

/**
 * SEO indexing switch: while the site builds initial domain authority and steady
 * organic traffic on English core pages, keep non-English localized routes live
 * (HTTP 200) with `<meta name="robots" content="noindex, follow" />` and exclude
 * them from sitemap.xml and hreflang alternates. Add locales back here one by one
 * (e.g. `["en", "es"]`) once English pages achieve stable organic traffic.
 */
export const INDEXED_LOCALES: readonly Locale[] = ["en"] as const;

export function isIndexedLocale(locale: Locale): boolean {
  return (INDEXED_LOCALES as readonly string[]).includes(locale);
}

export interface LocaleMeta {
  code: Locale;
  shortLabel: string;
  nativeName: string;
  htmlLang: string;
  hreflang: string;
  ogLocale: string;
  intlLocale: string;
}

export const LOCALE_META: Record<Locale, LocaleMeta> = {
  en: {
    code: "en",
    shortLabel: "EN",
    nativeName: "English",
    htmlLang: "en",
    hreflang: "en",
    ogLocale: "en_US",
    intlLocale: "en-US",
  },
  zh: {
    code: "zh",
    shortLabel: "中文",
    nativeName: "简体中文",
    htmlLang: "zh-Hans",
    hreflang: "zh-Hans",
    ogLocale: "zh_CN",
    intlLocale: "zh-CN",
  },
  es: {
    code: "es",
    shortLabel: "ES",
    nativeName: "Español",
    htmlLang: "es",
    hreflang: "es",
    ogLocale: "es_ES",
    intlLocale: "es-ES",
  },
  ja: {
    code: "ja",
    shortLabel: "JA",
    nativeName: "日本語",
    htmlLang: "ja",
    hreflang: "ja",
    ogLocale: "ja_JP",
    intlLocale: "ja-JP",
  },
  de: {
    code: "de",
    shortLabel: "DE",
    nativeName: "Deutsch",
    htmlLang: "de",
    hreflang: "de",
    ogLocale: "de_DE",
    intlLocale: "de-DE",
  },
  fr: {
    code: "fr",
    shortLabel: "FR",
    nativeName: "Français",
    htmlLang: "fr",
    hreflang: "fr",
    ogLocale: "fr_FR",
    intlLocale: "fr-FR",
  },
  pt: {
    code: "pt",
    shortLabel: "PT",
    nativeName: "Português",
    htmlLang: "pt",
    hreflang: "pt",
    ogLocale: "pt_BR",
    intlLocale: "pt-BR",
  },
};

export function isSupportedLocale(value: string | null | undefined): value is Locale {
  return Boolean(value && (SUPPORTED_LOCALES as readonly string[]).includes(value));
}

export function getLocaleFromPathname(pathname: string | null | undefined): Locale {
  if (!pathname) return DEFAULT_LOCALE;
  const clean = pathname.split(/[?#]/)[0] || "/";
  const firstSegment = clean.replace(/^\/+/, "").split("/")[0]?.toLowerCase();
  if (firstSegment && firstSegment !== "en" && isSupportedLocale(firstSegment)) {
    return firstSegment;
  }
  return DEFAULT_LOCALE;
}

export function stripLocalePrefix(pathname: string | null | undefined): string {
  if (!pathname) return "/";
  const clean = pathname.startsWith("/") ? pathname : `/${pathname}`;
  const parts = clean.split("/");
  const first = parts[1]?.toLowerCase();
  if (first && first !== "en" && isSupportedLocale(first)) {
    const rest = "/" + parts.slice(2).join("/");
    return rest === "/" ? "/" : rest.replace(/\/+$/, "") || "/";
  }
  return clean === "/" ? "/" : clean.replace(/\/+$/, "") || "/";
}

export function localizePath(path: string, locale: Locale): string {
  if (!path) return locale === "en" ? "/" : `/${locale}`;
  if (/^https?:\/\//i.test(path)) return path;

  const hashIdx = path.indexOf("#");
  const queryIdx = path.indexOf("?");
  let splitIdx = -1;
  if (hashIdx >= 0 && queryIdx >= 0) splitIdx = Math.min(hashIdx, queryIdx);
  else splitIdx = Math.max(hashIdx, queryIdx);

  const rawPathname = splitIdx >= 0 ? path.slice(0, splitIdx) : path;
  const suffix = splitIdx >= 0 ? path.slice(splitIdx) : "";
  const basePath = stripLocalePrefix(rawPathname || "/");

  if (locale === "en") {
    return `${basePath}${suffix}`;
  }
  if (basePath === "/") {
    return `/${locale}${suffix}`;
  }
  return `/${locale}${basePath}${suffix}`;
}

export function buildCanonicalUrl(path: string, baseUrl: string): string {
  const cleanBase = baseUrl.replace(/\/+$/, "");
  if (!path || path === "/") {
    return `${cleanBase}/`;
  }
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${cleanBase}${normalized}`;
}

export function buildAlternates(enPath: string, currentLocale: Locale, baseUrl: string) {
  const normalized = stripLocalePrefix(enPath);
  const canonicalPath = localizePath(normalized, currentLocale);
  const canonical = buildCanonicalUrl(canonicalPath, baseUrl);

  // Only emit hreflang alternates when more than one locale is indexed;
  // never point hreflang at noindex locales.
  if (INDEXED_LOCALES.length <= 1) {
    return {
      canonical,
    };
  }

  const languages: Record<string, string> = {};
  for (const loc of INDEXED_LOCALES) {
    const meta = LOCALE_META[loc];
    const locPath = localizePath(normalized, loc);
    languages[meta.hreflang] = buildCanonicalUrl(locPath, baseUrl);
  }
  languages["x-default"] = buildCanonicalUrl(normalized, baseUrl);

  return {
    canonical,
    languages,
  };
}
