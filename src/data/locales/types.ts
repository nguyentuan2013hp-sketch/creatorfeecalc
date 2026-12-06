import type { PlatformId } from "@/lib/fees";
import type { Locale } from "@/lib/locales";

export interface PlatformFaq {
  question: string;
  answer: string;
}

export interface PlatformLocaleContent {
  category: string;
  headlineRate: string;
  seoTitle: string;
  seoDescription: string;
  heroSummary: string;
  feeHighlights: string[];
  formulaSummary: string[];
  hiddenFeeWarnings: string[];
  bestFor: string;
  faqs: PlatformFaq[];
}

export interface ComparisonLocaleContent {
  title: string;
  seoTitle: string;
  seoDescription: string;
  heroSummary: string;
  verdictSummary: string;
  keyDifferences: { topic: string; left: string; right: string }[];
  whenToPickLeft: string[];
  whenToPickRight: string[];
  faqs: PlatformFaq[];
}

export interface SeoMetaContent {
  title: string;
  description: string;
}

export interface TrustFormulaItem {
  num: string;
  title: string;
  expr: string;
  desc: string;
}

export interface TrustPillarItem {
  title: string;
  body: string;
}

export interface TrustSectionItem {
  num: string;
  title: string;
  body: string;
}

export interface LocaleDataBundle {
  locale: Locale;
  platforms: Record<PlatformId, PlatformLocaleContent>;
  comparisons: Record<string, ComparisonLocaleContent>;
}
