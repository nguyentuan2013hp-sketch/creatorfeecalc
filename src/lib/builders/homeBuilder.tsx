import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/site";
import { LOCALE_META, type Locale } from "@/lib/locales";
import { getHomeSeo } from "@/data/locales";
import { HomePageView } from "@/components/HomePageView";
import { buildLocalizedMetadata, fullPageUrl } from "@/lib/builders/meta";

export function buildHomeMetadata(locale: Locale): Metadata {
  const seo = getHomeSeo(locale);
  return buildLocalizedMetadata("/", locale, seo.title, seo.description);
}

export function renderHomePage(locale: Locale) {
  const seo = getHomeSeo(locale);
  const pageUrl = fullPageUrl("/", locale);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: SITE_CONFIG.name,
    url: pageUrl,
    inLanguage: LOCALE_META[locale].htmlLang,
    applicationCategory: "FinanceApplication",
    operatingSystem: "Any",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    description: seo.description,
  };

  return (
    <div className="mx-auto max-w-7xl px-3.5 py-3 sm:px-6 sm:py-5 space-y-4 sm:space-y-6">
      {locale === "en" && (
        <link rel="canonical" href={`${SITE_CONFIG.url}/`} />
      )}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HomePageView locale={locale} />
    </div>
  );
}
