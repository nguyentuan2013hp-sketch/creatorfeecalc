import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LOCALE_META, type Locale } from "@/lib/locales";
import { getComparisonBySlug } from "@/data/comparisons";
import { getLocalizedComparison } from "@/data/locales";
import { UI_COPY } from "@/data/locales/ui";
import { ComparePageView } from "@/components/ComparePageView";
import { buildLocalizedMetadata, fullPageUrl } from "@/lib/builders/meta";

export function buildCompareMetadata(slug: string, locale: Locale): Metadata {
  const comp = getComparisonBySlug(slug);
  if (!comp) return {};
  const locComp = getLocalizedComparison(comp.slug, locale) ?? comp;
  return buildLocalizedMetadata(
    `/compare/${comp.slug}`,
    locale,
    locComp.seoTitle,
    locComp.seoDescription
  );
}

export function renderComparePage(slug: string, locale: Locale) {
  const comp = getComparisonBySlug(slug);
  if (!comp) notFound();

  const locComp = getLocalizedComparison(comp.slug, locale) ?? comp;
  const homeUrl = fullPageUrl("/", locale);
  const pageUrl = fullPageUrl(`/compare/${comp.slug}`, locale);

  const webAppJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: locComp.title,
    url: pageUrl,
    inLanguage: LOCALE_META[locale].htmlLang,
    applicationCategory: "FinanceApplication",
    operatingSystem: "Any",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    description: locComp.seoDescription,
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: UI_COPY[locale].homeCrumb,
        item: homeUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: UI_COPY[locale].navComparisons,
        item: `${homeUrl}#comparisons`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: locComp.title,
        item: pageUrl,
      },
    ],
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: LOCALE_META[locale].htmlLang,
    mainEntity: locComp.faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  return (
    <div className="mx-auto max-w-7xl px-3.5 py-4 sm:px-6 sm:py-10 space-y-5 sm:space-y-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <ComparePageView comp={comp} locale={locale} />
    </div>
  );
}
