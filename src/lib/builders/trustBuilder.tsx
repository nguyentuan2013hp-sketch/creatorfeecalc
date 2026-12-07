import type { Metadata } from "next";
import type { Locale } from "@/lib/locales";
import { getTrustSeo } from "@/data/locales";
import type { TrustTab } from "@/data/locales/trust";
import {
  AboutPageView,
  ContactPageView,
  MethodologyPageView,
  PrivacyPolicyPageView,
  TermsPageView,
} from "@/components/TrustPageViews";
import { buildLocalizedMetadata } from "@/lib/builders/meta";

export function buildTrustMetadata(
  tab: TrustTab,
  enPath: string,
  locale: Locale
): Metadata {
  const seo = getTrustSeo(tab, locale);
  return buildLocalizedMetadata(enPath, locale, seo.title, seo.description);
}

export function renderTrustPage(tab: TrustTab, locale: Locale) {
  switch (tab) {
    case "methodology":
      return <MethodologyPageView locale={locale} />;
    case "about":
      return <AboutPageView locale={locale} />;
    case "contact":
      return <ContactPageView locale={locale} />;
    case "privacy":
      return <PrivacyPolicyPageView locale={locale} />;
    case "terms":
      return <TermsPageView locale={locale} />;
  }
}
