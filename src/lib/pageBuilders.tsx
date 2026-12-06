import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SITE_CONFIG } from "@/lib/site";
import {
  LOCALE_META,
  buildAlternates,
  localizePath,
  type Locale,
} from "@/lib/locales";
import { calculatePlatformFee, calculateReversePrice } from "@/lib/fees";
import { getPlatformBySlug } from "@/data/platforms";
import { getComparisonBySlug } from "@/data/comparisons";
import {
  getHomeSeo,
  getLocalizedComparison,
  getLocalizedPlatform,
  getTrustSeo,
} from "@/data/locales";
import { UI_COPY } from "@/data/locales/ui";
import type { TrustTab } from "@/data/locales/trust";
import { localizeFeeResult } from "@/data/locales/feesI18n";
import { HomePageView } from "@/components/HomePageView";
import { PlatformPageView } from "@/components/PlatformPageView";
import { ComparePageView } from "@/components/ComparePageView";
import {
  AboutPageView,
  ContactPageView,
  MethodologyPageView,
  PrivacyPolicyPageView,
  TermsPageView,
} from "@/components/TrustPageViews";

function formatTitle(rawTitle: string): Metadata["title"] {
  return rawTitle.includes(SITE_CONFIG.name) ? { absolute: rawTitle } : rawTitle;
}

function fullPageUrl(enPath: string, locale: Locale): string {
  const locPath = localizePath(enPath, locale);
  return locPath === "/" ? SITE_CONFIG.url : `${SITE_CONFIG.url}${locPath}`;
}

function buildLocalizedMetadata(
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
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 space-y-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HomePageView locale={locale} />
    </div>
  );
}

export function buildPlatformMetadata(slug: string, locale: Locale): Metadata {
  const meta = getPlatformBySlug(slug);
  if (!meta) return {};
  const locMeta = getLocalizedPlatform(meta.id, locale);
  return buildLocalizedMetadata(
    `/${meta.slug}`,
    locale,
    locMeta.seoTitle,
    locMeta.seoDescription
  );
}

export function renderPlatformPage(slug: string, locale: Locale) {
  const meta = getPlatformBySlug(slug);
  if (!meta) notFound();

  const locMeta = getLocalizedPlatform(meta.id, locale);
  const quickTableSales = meta.id === "stan-store" || meta.id === "creem" ? 50 : 10;
  const creemOpt = meta.id === "creem" ? { creemPayout: "bank" as const } : {};

  const quickTableRows = meta.quickPrices.map((p) => {
    const fwd = localizeFeeResult(
      calculatePlatformFee(meta.id, { price: p, monthlySales: quickTableSales, ...creemOpt }),
      locale
    );
    const rev = calculateReversePrice(meta.id, p, {
      monthlySales: quickTableSales,
      ...creemOpt,
    });
    return { price: p, fwd, requiredList: rev.requiredPrice };
  });

  const relatedComps = meta.relatedComparisons
    .map((s) => getComparisonBySlug(s))
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  const pageUrl = fullPageUrl(`/${meta.slug}`, locale);
  const softwareJsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: `${meta.name} ${UI_COPY[locale].feeCalcSuffix}`,
    inLanguage: LOCALE_META[locale].htmlLang,
    applicationCategory: "FinanceApplication",
    operatingSystem: "Any",
    url: pageUrl,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    description: locMeta.seoDescription,
  };

  const faqJsonLd =
    locMeta.faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          inLanguage: LOCALE_META[locale].htmlLang,
          mainEntity: locMeta.faqs.map((f) => ({
            "@type": "Question",
            name: f.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: f.answer,
            },
          })),
        }
      : null;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 space-y-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareJsonLd) }}
      />
      {faqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      )}
      <PlatformPageView
        meta={meta}
        quickTableRows={quickTableRows}
        quickTableSales={quickTableSales}
        relatedComps={relatedComps}
        locale={locale}
      />
    </div>
  );
}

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
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 space-y-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <ComparePageView comp={comp} locale={locale} />
    </div>
  );
}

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
