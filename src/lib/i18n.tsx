"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  DEFAULT_LOCALE,
  getLocaleFromPathname,
  isSupportedLocale,
  LOCALE_META,
  localizePath,
  stripLocalePrefix,
  type Locale,
} from "@/lib/locales";
import type { UiCopyShape } from "@/data/locales/ui";

export type { Locale } from "@/lib/locales";
export type { UiCopyShape } from "@/data/locales/ui";

export const PRESERVE_DRAFT_KEY = "cfc_preserve_draft";

interface LanguageContextValue {
  locale: Locale;
  isZh: boolean;
  t: UiCopyShape;
  setLocale: (next: Locale) => void;
  toggleLocale: () => void;
  lp: (path: string) => string;
}

const STORAGE_KEY = "creatorfeecalc_lang";

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({
  initialLocale = DEFAULT_LOCALE,
  uiCopy,
  children,
}: {
  initialLocale?: Locale;
  uiCopy: UiCopyShape;
  children: ReactNode;
}) {
  const pathname = usePathname() || "/";
  const router = useRouter();
  const detectedLocale = getLocaleFromPathname(pathname);

  // When Next.js static export serves /404.html for a localized invalid URL (e.g. /zh/foo),
  // SSR baked the 404 tree in initialLocale ("en"). Guard the first hydration pass with
  // initialLocale so React hydrates with zero mismatch, then switch to detectedLocale.
  const [isStatic404] = useState<boolean>(() => {
    if (typeof document === "undefined") return false;
    return Boolean(document.querySelector('[data-cfc-404="1"]'));
  });
  const [hydratedReady, setHydratedReady] = useState<boolean>(false);

  useEffect(() => {
    setHydratedReady(true);
  }, []);

  const locale: Locale =
    isStatic404 && !hydratedReady ? initialLocale : detectedLocale;

  useEffect(() => {
    try {
      document.documentElement.lang = LOCALE_META[locale].htmlLang;
      window.localStorage.setItem(STORAGE_KEY, locale);
    } catch {
      // Ignore storage / DOM access restrictions
    }
  }, [locale]);

  // Backward-compatible redirect for legacy `?lang=zh|es|ja|de|fr|pt|en` URLs
  useEffect(() => {
    try {
      const url = new URL(window.location.href);
      const urlLang = url.searchParams.get("lang")?.toLowerCase();
      if (urlLang && isSupportedLocale(urlLang)) {
        url.searchParams.delete("lang");
        const basePath = stripLocalePrefix(url.pathname);
        const targetPath = localizePath(basePath, urlLang);
        const qs = url.searchParams.toString();
        const targetUrl = `${targetPath}${qs ? `?${qs}` : ""}${url.hash}`;
        window.localStorage.setItem(STORAGE_KEY, urlLang);
        if (
          urlLang !== detectedLocale ||
          url.pathname !== targetPath ||
          window.location.search.includes("lang=")
        ) {
          router.replace(targetUrl);
        }
      }
    } catch {
      // Ignore URL parse restrictions
    }
  }, [detectedLocale, router]);

  const setLocale = useCallback(
    (next: Locale) => {
      try {
        window.localStorage.setItem(STORAGE_KEY, next);
        window.sessionStorage.setItem(PRESERVE_DRAFT_KEY, String(Date.now()));
        document.documentElement.lang = LOCALE_META[next].htmlLang;
        const url = new URL(window.location.href);
        url.searchParams.delete("lang");
        const basePath = stripLocalePrefix(url.pathname);
        const nextPath = localizePath(basePath, next);
        const qs = url.searchParams.toString();
        const targetUrl = `${nextPath}${qs ? `?${qs}` : ""}${url.hash}`;
        router.push(targetUrl);
      } catch {
        const basePath = stripLocalePrefix(pathname);
        router.push(localizePath(basePath, next));
      }
    },
    [pathname, router]
  );

  const value = useMemo<LanguageContextValue>(
    () => ({
      locale,
      isZh: locale === "zh",
      t: uiCopy,
      setLocale,
      toggleLocale: () => setLocale(locale === "en" ? "zh" : "en"),
      lp: (path: string) => localizePath(path, locale),
    }),
    [locale, uiCopy, setLocale]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return ctx;
}
