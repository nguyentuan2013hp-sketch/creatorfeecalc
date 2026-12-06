import type { PlatformId } from "../../lib/fees.ts";
import type { Locale } from "../../lib/locales.ts";
import { COMPARISONS, type ComparisonMeta } from "../comparisons.ts";
import { PLATFORMS, type PlatformCategory, type PlatformMeta } from "../platforms.ts";
import { COMPARISONS_ZH, PLATFORMS_ZH } from "../zhContent.ts";
import { DE_DATA } from "./de.ts";
import { ES_DATA } from "./es.ts";
import { FR_DATA } from "./fr.ts";
import { JA_DATA } from "./ja.ts";
import { PT_DATA } from "./pt.ts";
import { TRUST_COPY, type TrustTab } from "./trust.ts";
import type { LocaleDataBundle, SeoMetaContent } from "./types.ts";
import { HOME_SEO } from "./ui.ts";
import { ZH_COMPARISON_SEO, ZH_PLATFORM_SEO } from "./zhSeo.ts";

export const LOCALE_BUNDLES: Partial<Record<Locale, LocaleDataBundle>> = {
  es: ES_DATA,
  ja: JA_DATA,
  de: DE_DATA,
  fr: FR_DATA,
  pt: PT_DATA,
};

export function getHomeSeo(locale: Locale): SeoMetaContent {
  return HOME_SEO[locale] ?? HOME_SEO.en;
}

export function getTrustSeo(tab: TrustTab, locale: Locale): SeoMetaContent {
  const bundle = TRUST_COPY[locale] ?? TRUST_COPY.en;
  return bundle[tab].seo;
}

export function getLocalizedPlatform(id: PlatformId, locale: Locale): PlatformMeta {
  const base = PLATFORMS[id];
  if (locale === "en") return base;

  if (locale === "zh") {
    const zh = PLATFORMS_ZH[id];
    const seo = ZH_PLATFORM_SEO[id];
    return {
      ...base,
      category: zh.category as PlatformCategory,
      headlineRate: zh.headlineRate,
      seoTitle: seo?.title ?? base.seoTitle,
      seoDescription: seo?.description ?? base.seoDescription,
      heroSummary: zh.heroSummary,
      feeHighlights: zh.feeHighlights,
      formulaSummary: zh.formulaSummary,
      hiddenFeeWarnings: zh.hiddenFeeWarnings,
      bestFor: zh.bestFor,
      faqs: zh.faqs,
    };
  }

  const bundle = LOCALE_BUNDLES[locale]?.platforms[id];
  if (!bundle) return base;

  return {
    ...base,
    category: bundle.category as PlatformCategory,
    headlineRate: bundle.headlineRate,
    seoTitle: bundle.seoTitle,
    seoDescription: bundle.seoDescription,
    heroSummary: bundle.heroSummary,
    feeHighlights: bundle.feeHighlights,
    formulaSummary: bundle.formulaSummary,
    hiddenFeeWarnings: bundle.hiddenFeeWarnings,
    bestFor: bundle.bestFor,
    faqs: bundle.faqs,
  };
}

export function getLocalizedComparison(
  slug: string,
  locale: Locale
): ComparisonMeta | undefined {
  const base = COMPARISONS.find((c) => c.slug === slug);
  if (!base) return undefined;
  if (locale === "en") return base;

  if (locale === "zh") {
    const zh = COMPARISONS_ZH[slug];
    const seo = ZH_COMPARISON_SEO[slug];
    if (!zh) return base;
    return {
      ...base,
      title: zh.title,
      seoTitle: seo?.title ?? base.seoTitle,
      seoDescription: seo?.description ?? base.seoDescription,
      heroSummary: zh.heroSummary,
      verdictSummary: zh.verdictSummary,
      keyDifferences: zh.keyDifferences,
      whenToPickLeft: zh.whenToPickLeft,
      whenToPickRight: zh.whenToPickRight,
      faqs: zh.faqs,
    };
  }

  const bundle = LOCALE_BUNDLES[locale]?.comparisons[slug];
  if (!bundle) return base;

  return {
    ...base,
    title: bundle.title,
    seoTitle: bundle.seoTitle,
    seoDescription: bundle.seoDescription,
    heroSummary: bundle.heroSummary,
    verdictSummary: bundle.verdictSummary,
    keyDifferences: bundle.keyDifferences,
    whenToPickLeft: bundle.whenToPickLeft,
    whenToPickRight: bundle.whenToPickRight,
    faqs: bundle.faqs,
  };
}
