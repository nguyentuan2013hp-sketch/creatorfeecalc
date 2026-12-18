import { ALL_PLATFORM_IDS, type PlatformId } from "@/lib/fees";
import { PLATFORMS, STANDALONE_PLATFORMS } from "@/data/platforms";
import { COMPARISONS } from "@/data/comparisons";
import { getLocalizedComparison, getLocalizedPlatform } from "@/data/locales";
import { UI_COPY } from "@/data/locales/ui";
import { formatSunsetShortBadge } from "@/data/locales/formatters";
import { HubComparator } from "@/components/HubComparator";
import { MonetizationSlot } from "@/components/MonetizationSlot";
import {
  PlatformDirectoryGrid,
  type ComparisonDirectoryCardItem,
  type PlatformDirectoryCardItem,
  type PlatformDirectoryTab,
} from "@/components/PlatformDirectoryGrid";
import { localizePath, type Locale } from "@/lib/locales";
import { SITE_CONFIG } from "@/lib/site";

export function HomePageView({ locale = "en" }: { locale?: Locale } = {}) {
  const lp = (path: string) => localizePath(path, locale);
  const t = UI_COPY[locale];

  const localizedHeadlines: Partial<Record<PlatformId, string>> = {};
  const localizedCategories: Partial<Record<PlatformId, string>> = {};
  for (const id of ALL_PLATFORM_IDS) {
    const loc = getLocalizedPlatform(id, locale);
    localizedHeadlines[id] = loc.headlineRate;
    localizedCategories[id] = loc.category;
  }

  const directoryItems: PlatformDirectoryCardItem[] = STANDALONE_PLATFORMS.map((p) => {
    const locMeta = getLocalizedPlatform(p.id, locale);
    return {
      id: p.id,
      name: p.name,
      slug: p.slug,
      href: lp(`/${p.slug}`),
      officialUrl: p.officialUrl,
      category: p.category,
      localizedCategory: locMeta.category,
      isMoR: p.isMoR,
      monthlyPlanLabel: p.monthlyPlanLabel,
      headlineRate: locMeta.headlineRate,
      heroSummary: locMeta.heroSummary,
      sunsetBadge: p.id === "lemon-squeezy" ? formatSunsetShortBadge(locale) : undefined,
    };
  });

  const comparisonItems: ComparisonDirectoryCardItem[] = COMPARISONS.map((c) => {
    const locComp = getLocalizedComparison(c.slug, locale) ?? c;
    const left = PLATFORMS[c.leftId];
    const right = PLATFORMS[c.rightId];
    return {
      slug: c.slug,
      href: lp(`/compare/${c.slug}`),
      leftShortName: left.shortName,
      rightShortName: right.shortName,
      bothMoR: left.isMoR && right.isMoR,
      title: locComp.title,
      heroSummary: locComp.heroSummary,
    };
  });

  const dirTabs: PlatformDirectoryTab[] = [
    { id: "all", label: t.catAll, count: STANDALONE_PLATFORMS.length },
    {
      id: "Merchant of Record",
      label: t.catMor,
      count: STANDALONE_PLATFORMS.filter((p) => p.category === "Merchant of Record").length,
    },
    {
      id: "Creator Storefront",
      label: t.catStore,
      count: STANDALONE_PLATFORMS.filter((p) => p.category === "Creator Storefront").length,
    },
    {
      id: "Newsletter & Membership",
      label: t.catSub,
      count: STANDALONE_PLATFORMS.filter((p) => p.category === "Newsletter & Membership").length,
    },
    {
      id: "Payment Processor",
      label: t.catDirect,
      count: STANDALONE_PLATFORMS.filter((p) => p.category === "Payment Processor").length,
    },
  ];

  const morCount = STANDALONE_PLATFORMS.filter((p) => p.isMoR).length;
  const dynamicH2hTitle = t.h2hTitle.replace(/\b9\b/, String(COMPARISONS.length));

  return (
    <>
      {/* Compact Swiss Fintech Ledger Hero (<= 115px desktop) */}
      <section className="space-y-1.5 sm:space-y-2">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] font-medium text-[#64748B]">
          <span className="font-semibold text-[#0F3D5E]">
            {STANDALONE_PLATFORMS.length} {t.heroStatPlatforms}
          </span>
          <span aria-hidden="true">·</span>
          <span className="font-semibold text-[#047857]">
            {morCount} {t.heroStatMor}
          </span>
          <span aria-hidden="true">·</span>
          <span>
            {COMPARISONS.length} {t.heroStatComps}
          </span>
          <span aria-hidden="true">·</span>
          <span className="font-mono text-[#64748B]">{SITE_CONFIG.verifiedIsoDate}</span>
        </div>

        <h1 className="text-[20px] leading-[1.18] font-bold tracking-[-0.025em] text-[#0B1320] sm:text-[28px] lg:text-[30px]">
          {t.heroTitle}
        </h1>
        <p className="max-w-3xl text-xs leading-snug text-[#475569] line-clamp-2 sm:line-clamp-none sm:text-[14.5px] sm:leading-relaxed">
          {t.heroSub}
        </p>
      </section>

      {/* Flagship 15-Platform Split Workbench */}
      <HubComparator
        locale={locale}
        localizedHeadlines={localizedHeadlines}
        localizedCategories={localizedCategories}
      />

      {/* Hot-switchable Monetization Slot (0 DOM when disabled in /tracking.json) */}
      <MonetizationSlot placement="belowWorkbench" />

      {/* 15 Dedicated Platform Calculators + 13 Head-to-Head Comparisons */}
      <PlatformDirectoryGrid
        title={t.dedicatedTitle}
        subtitle={t.dedicatedSub}
        tabs={dirTabs}
        items={directoryItems}
        morBadgeShort={t.morBadgeShort}
        feeCalcSuffix={t.feeCalcSuffix}
        calcPayoutCta={t.calcPayoutCta}
        officialPricingLabel={t.officialPricingLabel}
        h2hTitle={dynamicH2hTitle}
        h2hSub={t.h2hSub}
        compareSideBySide={t.compareSideBySide}
        comparisons={comparisonItems}
      />

      {/* Why Fee Math Matters */}
      <section
        data-seo-zone="features"
        className="ledger-card p-5 sm:p-6"
      >
        <h2 className="text-base font-bold text-[#0B1320] sm:text-lg">{t.eduTitle}</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-3 text-sm leading-relaxed text-[#475569]">
          {[
            { num: "01", title: t.edu1Title, body: t.edu1Body },
            { num: "02", title: t.edu2Title, body: t.edu2Body },
            { num: "03", title: t.edu3Title, body: t.edu3Body },
          ].map((item) => (
            <div
              key={item.num}
              className="rounded-[12px] bg-[#F8FAFC] p-4 border border-[#0B1320]/[0.06]"
            >
              <span className="font-mono text-xs font-bold text-[#0F3D5E]">{item.num}</span>
              <h3 className="mt-1 text-sm font-bold text-[#0B1320]">{item.title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-[#475569]">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
