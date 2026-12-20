import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  ExternalLink,
  HelpCircle,
  Scale,
  ShieldCheck,
  Table2,
} from "lucide-react";
import {
  ALL_PLATFORM_IDS,
  formatCurrency,
  formatPercent,
  type FeeResult,
  type PlatformId,
} from "@/lib/fees";
import { type PlatformMeta } from "@/data/platforms";
import type { ComparisonMeta } from "@/data/comparisons";
import { getLocalizedComparison, getLocalizedPlatform } from "@/data/locales";
import { UI_COPY } from "@/data/locales/ui";
import { formatOpenOfficialPlatformPage } from "@/data/locales/uiHelpers";
import {
  formatCreemQuickTableBadge,
  formatLemonSqueezySunsetBanner,
  formatSunsetShortBadge,
} from "@/data/locales/formatters";
import { PlatformCalculator } from "@/components/PlatformCalculator";
import { LocalCurrencyHint } from "@/components/LocalCurrencyHint";
import { MonetizationSlot } from "@/components/MonetizationSlot";
import { RouteSwitcher } from "@/components/RouteSwitcher";
import { localizePath, type Locale } from "@/lib/locales";
import { SITE_CONFIG } from "@/lib/site";

interface QuickTableRow {
  price: number;
  fwd: FeeResult;
  requiredList: number;
}

interface PlatformPageViewProps {
  meta: PlatformMeta;
  quickTableRows: QuickTableRow[];
  quickTableSales?: number;
  relatedComps: ComparisonMeta[];
  locale?: Locale;
}

export function PlatformPageView({
  meta,
  quickTableRows,
  quickTableSales = 10,
  relatedComps,
  locale = "en",
}: PlatformPageViewProps) {
  const lp = (path: string) => localizePath(path, locale);
  const t = UI_COPY[locale];

  const locMeta = getLocalizedPlatform(meta.id, locale);
  const localizedHeadlines: Partial<Record<PlatformId, string>> = {};
  for (const id of ALL_PLATFORM_IDS) {
    localizedHeadlines[id] = getLocalizedPlatform(id, locale).headlineRate;
  }

  const category = locMeta.category;
  const headlineRate = locMeta.headlineRate;
  const heroSummary = locMeta.heroSummary;
  const highlights = locMeta.feeHighlights;
  const formulas = locMeta.formulaSummary;
  const warnings = locMeta.hiddenFeeWarnings;
  const bestFor = locMeta.bestFor;
  const faqs = locMeta.faqs;
  const sunsetBanner =
    meta.id === "lemon-squeezy" ? formatLemonSqueezySunsetBanner(locale) : null;

  const howFeesHeading = [t.howFeesWorkPrefix, meta.name, t.howFeesWorkSuffix]
    .filter(Boolean)
    .join(" ");
  const verifyOfficialText = [t.verifyOfficialPrefix, meta.name, t.verifyOfficialSuffix]
    .filter(Boolean)
    .join(" ");
  const compareSideHeading = [t.compareSideTitlePrefix, meta.name, t.compareSideTitleSuffix]
    .filter(Boolean)
    .join(" ");
  const faqHeading = [t.faqTitlePrefix.trim(), meta.name, t.faqTitleSuffix]
    .filter(Boolean)
    .join(" ");

  return (
    <>
      {/* Compact White-Canvas Header (<= 115px desktop; no dark snapshot card, no 15-pill wall) */}
      <header className="space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <nav className="flex items-center gap-1.5 text-xs font-medium text-[#64748B] min-w-0">
            <Link href={lp("/")} className="hover:text-[#0B1320] transition-colors shrink-0">
              {t.homeCrumb}
            </Link>
            <ChevronRight className="h-3.5 w-3.5 shrink-0" />
            <span className="text-[#0B1320] font-semibold truncate">
              {`${meta.name} ${t.feeCalcSuffix}`}
            </span>
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <RouteSwitcher kind="platform" currentId={meta.id} locale={locale} />
            <Link
              href={lp("/#compare-all")}
              className="hidden sm:inline-flex items-center gap-1 text-xs font-semibold text-[#0F3D5E] hover:underline whitespace-nowrap"
            >
              {t.backToHub}
            </Link>
          </div>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0 space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-[20px] font-bold tracking-[-0.025em] text-[#0B1320] sm:text-[26px] lg:text-[28px] leading-tight">
                {`${meta.name} ${t.feeCalcSuffix}`}
              </h1>
              {meta.isMoR ? (
                <span className="inline-flex items-center gap-1 rounded-md bg-[#ECFDF5] px-2 py-0.5 text-[11px] font-semibold text-[#047857]">
                  <ShieldCheck className="h-3 w-3" />
                  {t.morBadgeFull}
                </span>
              ) : (
                <span className="rounded-md bg-[#EEF2F6] px-2 py-0.5 text-[11px] font-semibold text-[#475569]">
                  {category}
                </span>
              )}
              <span className="rounded-md border border-[#0B1320]/10 bg-white px-2 py-0.5 font-mono text-[11px] font-semibold text-[#0F3D5E]">
                {headlineRate}
              </span>
              {meta.id === "lemon-squeezy" && (
                <span className="inline-flex items-center gap-1 rounded-md bg-[#FFFBEB] border border-[#B45309]/25 px-2 py-0.5 text-[11px] font-semibold text-[#B45309]">
                  <AlertTriangle className="h-3 w-3" />
                  {formatSunsetShortBadge(locale)}
                </span>
              )}
            </div>
            <p className="text-xs leading-snug text-[#475569] line-clamp-2 sm:line-clamp-1 sm:text-sm">
              {heroSummary}
            </p>
          </div>

          {/* Single clean secondary official link in Hero (eliminates 3 duplicate links) */}
          <a
            href={meta.officialUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-partner={meta.id}
            data-track-placement="hero"
            className="hidden sm:inline-flex h-8 shrink-0 items-center gap-1.5 rounded-[10px] border border-[#0B1320]/15 bg-white px-3 text-xs font-semibold text-[#0B1320] hover:border-[#0F3D5E] hover:text-[#0F3D5E] transition-colors whitespace-nowrap"
          >
            <span>{formatOpenOfficialPlatformPage(locale, meta.shortName)}</span>
            <ExternalLink className="h-3.5 w-3.5 text-[#64748B]" />
          </a>
        </div>
      </header>

      {/* Lemon Squeezy Official 2027-03-31 Wind-Down & Migration Notice */}
      {sunsetBanner && (
        <aside
          aria-label={sunsetBanner.title}
          data-seo-zone="sunset-migration-notice"
          className="rounded-[14px] border border-[#B45309]/35 bg-[#FFFBEB] p-4 space-y-3"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex items-start gap-2.5">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#B45309]" />
              <div className="space-y-1">
                <p className="text-xs sm:text-sm font-bold text-[#0B1320]">{sunsetBanner.title}</p>
                <p className="text-xs leading-relaxed text-[#475569]">{sunsetBanner.body}</p>
              </div>
            </div>
            <Link
              href={lp("/compare/lemon-squeezy-vs-paddle")}
              className="inline-flex shrink-0 items-center justify-center gap-1 rounded-[10px] border border-[#B45309]/35 bg-white px-3 py-1.5 text-xs font-bold text-[#B45309] hover:bg-[#FEF3C7] transition-colors"
            >
              {sunsetBanner.cta}
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {sunsetBanner.milestones.map((m) => (
              <div
                key={m.date}
                className="rounded-[10px] border border-[#B45309]/20 bg-white/85 px-2.5 py-2"
              >
                <div className="font-mono text-[11px] font-bold text-[#B45309]">{m.date}</div>
                <div className="mt-0.5 text-[11.5px] leading-snug text-[#334155]">{m.label}</div>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#B45309]/15 text-[11.5px] text-[#475569]">
            <span>{sunsetBanner.benchmarkNote}</span>
            <a
              href={sunsetBanner.officialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-[#0F3D5E] hover:underline shrink-0"
            >
              {sunsetBanner.officialLinkLabel}
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </aside>
      )}

      {/* Interactive Calculator (immediately above the fold!) */}
      <PlatformCalculator
        platformId={meta.id}
        locale={locale}
        localizedHeadlines={localizedHeadlines}
      />

      {/* Quick-Reference Payout Table */}
      <section data-seo-zone="howto" className="ledger-card p-5 space-y-3.5">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <Table2 className="h-4 w-4 text-[#0F3D5E]" />
              <h2 className="text-base font-bold text-[#0B1320] sm:text-lg">
                {`${meta.name} ${t.quickTableTitleSuffix}`}
              </h2>
            </div>
            <p className="mt-0.5 text-xs sm:text-sm text-[#475569]">{t.quickTableSub}</p>
          </div>
          <div className="flex items-center gap-2">
            {meta.id === "creem" ? (
              <span className="inline-flex items-center rounded-md bg-[#EEF2F6] px-2.5 py-1 text-xs font-semibold text-[#0F3D5E]">
                {formatCreemQuickTableBadge(locale, quickTableSales)}
              </span>
            ) : (
              quickTableRows[0]?.fwd.monthlyFixedFee > 0 && (
                <span className="inline-flex items-center rounded-md bg-[#EEF2F6] px-2.5 py-1 text-xs font-semibold text-[#0F3D5E]">
                  {`${t.quickTableFixedNote} ${quickTableSales} ${t.salesUnit}`}
                </span>
              )
            )}
            <span className="font-mono text-[11px] text-[#64748B]">
              {SITE_CONFIG.verifiedIsoDate}
            </span>
          </div>
        </div>

        <div className="overflow-x-auto rounded-[12px] border border-[#0B1320]/[0.08]">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-[#0B1320]/[0.08] bg-[#EEF2F6]/55 text-[11px] uppercase tracking-wider text-[#64748B]">
                <th className="py-2.5 pl-4 pr-4 font-semibold">{t.colSalePrice}</th>
                <th className="py-2.5 px-4 text-right font-semibold">{t.colTotalFees}</th>
                <th className="py-2.5 px-4 text-right font-semibold">{t.effectiveRate}</th>
                <th className="py-2.5 px-4 text-right font-semibold text-[#047857]">
                  {t.colYouKeep}
                </th>
                <th className="py-2.5 pl-4 pr-4 text-right font-semibold">{t.colChargeToNet}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#0B1320]/[0.06]">
              {quickTableRows.map(({ price, fwd, requiredList }) => (
                <tr key={price} className="hover:bg-[#F8FAFC] transition-colors">
                  <td className="py-2.5 pl-4 pr-4 fin-num font-bold text-[#0B1320]">
                    {formatCurrency(price)}
                  </td>
                  <td className="py-2.5 px-4 text-right fin-num text-[#BE123C]">
                    −{formatCurrency(fwd.totalFeePerSale)}
                  </td>
                  <td className="py-2.5 px-4 text-right fin-num text-[#475569]">
                    {formatPercent(fwd.effectiveRatePct)}
                  </td>
                  <td className="py-2.5 px-4 text-right fin-num bg-[#ECFDF5]/35">
                    <span
                      className={`font-bold ${
                        fwd.netPerSale <= 0 ? "text-[#BE123C]" : "text-[#047857]"
                      }`}
                    >
                      {formatCurrency(fwd.netPerSale)}
                    </span>
                    <LocalCurrencyHint usd={fwd.netPerSale} />
                  </td>
                  <td className="py-2.5 pl-4 pr-4 text-right fin-num font-semibold text-[#0B1320]">
                    {formatCurrency(requiredList)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Hot-switchable Monetization Slot (0 DOM when disabled in /tracking.json) */}
      <MonetizationSlot placement="belowComparison" />

      {/* Educational Content Grid */}
      <section data-seo-zone="features" className="grid gap-5 lg:grid-cols-2">
        <div className="flex flex-col justify-between ledger-card p-5 space-y-4">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-[8px] bg-[#EEF2F6] text-[#0F3D5E]">
                <BookOpen className="h-4 w-4" />
              </span>
              <h2 className="text-base font-bold text-[#0B1320]">{howFeesHeading}</h2>
            </div>
            <ul className="space-y-2 text-sm leading-relaxed text-[#475569]">
              {highlights.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0F3D5E]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[12px] bg-[#0B1320] p-4 text-xs text-slate-100 font-mono space-y-1.5">
            <p className="text-[10px] uppercase tracking-wider text-slate-400 font-sans font-semibold">
              {t.transparentFormulas}
            </p>
            {formulas.map((f) => (
              <p key={f} className="leading-relaxed">
                {f}
              </p>
            ))}
          </div>
        </div>

        <div className="flex flex-col justify-between ledger-card p-5 space-y-4">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-[8px] bg-[#FFFBEB] text-[#B45309]">
                <AlertTriangle className="h-4 w-4" />
              </span>
              <h2 className="text-base font-bold text-[#0B1320]">{t.hiddenCostsTitle}</h2>
            </div>
            <ul className="space-y-2.5 text-sm leading-relaxed text-[#475569]">
              {warnings.map((w) => (
                <li
                  key={w}
                  className="flex items-start gap-2 rounded-[10px] border border-[#B45309]/20 bg-[#FFFBEB]/65 p-3 text-[#0B1320]"
                >
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#B45309]" />
                  <span className="text-xs sm:text-sm leading-relaxed">{w}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[12px] border border-[#0B1320]/[0.08] bg-[#F8FAFC] p-4 text-sm text-[#475569]">
            <p className="font-bold text-[#0B1320]">{t.bestFit}</p>
            <p className="mt-1 text-xs sm:text-sm leading-relaxed">{bestFor}</p>
            <a
              href={meta.officialUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-partner={meta.id}
              data-track-placement="best_fit"
              className="mt-2.5 inline-flex items-center gap-1 text-xs font-semibold text-[#0F3D5E] hover:underline"
            >
              {verifyOfficialText}
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>
      </section>

      {/* Related Comparisons */}
      {relatedComps.length > 0 && (
        <section className="space-y-3.5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Scale className="h-4 w-4 text-[#0F3D5E]" />
              <h2 className="text-lg font-bold text-[#0B1320]">{compareSideHeading}</h2>
            </div>
            <Link
              href={lp("/#comparisons")}
              className="text-xs font-semibold text-[#0F3D5E] hover:underline"
            >
              {t.allComparisonsLink}
            </Link>
          </div>
          <div className="grid gap-3.5 md:grid-cols-2 lg:grid-cols-3">
            {relatedComps.map((c) => {
              const locComp = getLocalizedComparison(c.slug, locale) ?? c;
              return (
                <Link
                  key={c.slug}
                  href={lp(`/compare/${c.slug}`)}
                  className="group flex flex-col justify-between ledger-card p-4 transition-all hover:border-[#0F3D5E]/35"
                >
                  <div>
                    <span className="inline-block rounded bg-[#EEF2F6] px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-[#475569]">
                      VS
                    </span>
                    <h3 className="mt-2 font-bold text-[#0B1320] group-hover:text-[#0F3D5E] transition-colors">
                      {locComp.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#475569] line-clamp-2">
                      {locComp.heroSummary}
                    </p>
                  </div>
                  <span className="mt-3 inline-flex items-center text-xs font-semibold text-[#0F3D5E]">
                    {t.runComparison}{" "}
                    <ArrowRight className="ml-1 h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              );
            })}
          </div>
        </section>
      )}

      {/* 2-Column FAQ Grid */}
      {faqs.length > 0 && (
        <section data-seo-zone="faq" className="space-y-3.5">
          <div className="flex items-center gap-2">
            <HelpCircle className="h-4 w-4 text-[#0F3D5E]" />
            <h2 className="text-lg font-bold text-[#0B1320]">{faqHeading}</h2>
          </div>
          <div className="grid gap-3.5 md:grid-cols-2">
            {faqs.map((faq, idx) => (
              <div
                key={faq.question}
                className="ledger-card p-4 space-y-1.5"
              >
                <div className="flex items-start gap-2">
                  <span className="mt-0.5 inline-flex h-5 w-6 shrink-0 items-center justify-center rounded bg-[#EEF2F6] font-mono text-[10px] font-bold text-[#0F3D5E]">
                    Q{idx + 1}
                  </span>
                  <h3 className="text-sm font-bold leading-snug text-[#0B1320]">
                    {faq.question}
                  </h3>
                </div>
                <p className="pl-8 text-xs sm:text-sm leading-relaxed text-[#475569]">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}
    </>
  );
}
