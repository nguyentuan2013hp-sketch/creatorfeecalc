import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LOCALE_META, type Locale } from "@/lib/locales";
import { calculatePlatformFee, calculateReversePrice } from "@/lib/fees";
import { getPlatformBySlug } from "@/data/platforms";
import { getComparisonBySlug } from "@/data/comparisons";
import { getLocalizedPlatform } from "@/data/locales";
import { UI_COPY } from "@/data/locales/ui";
import { localizeFeeResult } from "@/data/locales/feesI18n";
import { PlatformPageView } from "@/components/PlatformPageView";
import { buildLocalizedMetadata, fullPageUrl } from "@/lib/builders/meta";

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

  const homeUrl = fullPageUrl("/", locale);
  const pageUrl = fullPageUrl(`/${meta.slug}`, locale);
  const platformTitle = `${meta.name} ${UI_COPY[locale].feeCalcSuffix}`;

  const softwareJsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: platformTitle,
    inLanguage: LOCALE_META[locale].htmlLang,
    applicationCategory: "FinanceApplication",
    operatingSystem: "Any",
    url: pageUrl,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    description: locMeta.seoDescription,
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
        name: platformTitle,
        item: pageUrl,
      },
    ],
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
    <div className="mx-auto max-w-7xl px-3.5 py-4 sm:px-6 sm:py-10 space-y-5 sm:space-y-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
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
