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
import { ALL_PLATFORM_IDS, formatCurrency, formatPercent, type FeeResult, type PlatformId } from "@/lib/fees";
import { STANDALONE_PLATFORMS, type PlatformMeta } from "@/data/platforms";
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

  const supportsPayPal = [
    "gumroad",
    "lemon-squeezy",
    "dodo",
    "payhip",
    "stan-store",
    "kofi",
    "patreon",
    "paddle",
    "paypal",
  ].includes(meta.id);
  const supportsAch = ["stripe", "whop", "paddle"].includes(meta.id);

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
      {/* Top Breadcrumb + Quick Platform Switcher */}
      <div className="space-y-2 sm:space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <nav className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
            <Link href={lp("/")} className="hover:text-slate-900 transition-colors">
              {t.homeCrumb}
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-slate-900 font-semibold">
              {`${meta.name} ${t.feeCalcSuffix}`}
            </span>
          </nav>

          <Link
            href={lp("/#compare-all")}
            className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 hover:text-emerald-800 hover:underline"
          >
            {t.backToHub}
          </Link>
        </div>

        {/* Scrollable 15-Platform Quick Switcher */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
          {STANDALONE_PLATFORMS.map((p) => {
            const active = p.id === meta.id;
            return (
              <Link
                key={p.id}
                href={lp(`/${p.slug}`)}
                className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold transition-all ${
                  active
                    ? "bg-slate-900 text-white shadow-sm"
                    : "border border-slate-200 bg-white text-slate-600 hover:border-emerald-400 hover:text-emerald-700"
                }`}
              >
                {p.shortName}
              </Link>
            );
          })}
        </div>
      </div>

      {/* Split Hero Overview Banner — compact on mobile so calculator inputs stay above the fold */}
      <header className="grid gap-4 lg:gap-6 lg:grid-cols-12 lg:items-stretch">
        <div className="lg:col-span-8 flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-4 sm:p-6 shadow-sm space-y-2.5 sm:space-y-4">
          <div className="space-y-2 sm:space-y-3">
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
              <span className="rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-[11px] sm:text-xs font-semibold text-emerald-800">
                {t.verifiedBadge} · <span className="font-mono">{SITE_CONFIG.verifiedIsoDate}</span>
              </span>
              {!meta.isMoR && (
                <span className="hidden sm:inline-flex rounded-full bg-slate-100 px-3 py-0.5 text-xs font-semibold text-slate-700">
                  {category}
                </span>
              )}
              {meta.isMoR ? (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] sm:text-xs font-semibold text-emerald-700">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  {t.morBadgeFull}
                </span>
              ) : (
                <span className="hidden sm:inline-flex rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-600">
                  {t.selfTaxBadgeFull}
                </span>
              )}
              {meta.id === "lemon-squeezy" && (
                <span className="inline-flex items-center gap-1 rounded-full border border-amber-300 bg-amber-100 px-2.5 py-0.5 text-[11px] sm:text-xs font-semibold text-amber-950">
                  <AlertTriangle className="h-3 w-3 text-amber-700" />
                  {formatSunsetShortBadge(locale)}
                </span>
              )}
            </div>

            <h1 className="text-xl font-extrabold tracking-tight text-slate-950 sm:text-3xl lg:text-[2.15rem] lg:leading-tight">
              {`${meta.name} ${t.feeCalcSuffix}`}
            </h1>
            <p className="text-xs leading-snug text-slate-600 line-clamp-2 sm:line-clamp-none sm:text-base sm:leading-relaxed">
              {heroSummary}
            </p>
            <p className="lg:hidden font-mono text-xs font-bold text-emerald-700">
              {headlineRate} · {meta.monthlyPlanLabel}
            </p>
          </div>

          <div className="hidden sm:flex flex-wrap gap-2 pt-2 border-t border-slate-100 text-xs font-medium text-slate-600">
            <span className="inline-flex items-center gap-1 rounded-lg bg-slate-50 border border-slate-200/70 px-2.5 py-1">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
              {t.forwardReversePill}
            </span>
            <span className="inline-flex items-center gap-1 rounded-lg bg-slate-50 border border-slate-200/70 px-2.5 py-1">
              <CheckCircle2
                className={`h-3.5 w-3.5 ${supportsPayPal ? "text-emerald-600" : "text-slate-400"}`}
              />
              {supportsPayPal ? t.paypalSupportedPill : t.cardWalletOnlyPill}
            </span>
            {supportsAch && (
              <span className="inline-flex items-center gap-1 rounded-lg bg-slate-50 border border-slate-200/70 px-2.5 py-1">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                {t.usBankAchPill}
              </span>
            )}
          </div>
        </div>

        {/* Right At-a-Glance Snapshot Card (desktop only above fold; rendered below calculator on mobile) */}
        <div className="hidden lg:flex lg:col-span-4 flex-col justify-between rounded-2xl border border-slate-200/90 bg-gradient-to-br from-slate-900 via-slate-900 to-slate-800 p-6 text-white shadow-sm space-y-4">
          <div className="space-y-3">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-emerald-400">
              {t.officialScheduleSnap}
            </p>
            <p className="font-mono text-lg font-extrabold leading-snug text-white">
              {headlineRate}
            </p>
            <div className="grid grid-cols-2 gap-2.5 pt-1">
              <div className="rounded-xl bg-white/10 px-3 py-2.5">
                <p className="text-[10px] font-medium uppercase tracking-wide text-slate-300">
                  {t.monthlyPlanShort}
                </p>
                <p className="mt-0.5 font-mono text-sm font-bold text-white">
                  {meta.monthlyPlanLabel}
                </p>
              </div>
              <div className="rounded-xl bg-white/10 px-3 py-2.5">
                <p className="text-[10px] font-medium uppercase tracking-wide text-slate-300">
                  {t.globalTaxLabel}
                </p>
                <p className="mt-0.5 text-sm font-bold text-emerald-300">
                  {meta.isMoR ? t.morHandledShort : t.sellerFiledShort}
                </p>
              </div>
            </div>
          </div>

          <a
            href={meta.officialUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-partner={meta.id}
            className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-emerald-500 px-4 py-2.5 text-xs font-bold text-slate-950 shadow-sm hover:bg-emerald-400 transition-colors"
          >
            {formatOpenOfficialPlatformPage(locale, meta.name)}
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </header>

      {/* Lemon Squeezy Wind-Down Notice */}
      {sunsetBanner && (
        <div className="flex flex-col gap-3 rounded-2xl border border-amber-300 bg-amber-50/90 p-4 sm:flex-row sm:items-center sm:justify-between shadow-sm">
          <div className="flex items-start gap-3">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
            <div className="space-y-1">
              <p className="text-sm font-bold text-amber-950">{sunsetBanner.title}</p>
              <p className="text-xs leading-relaxed text-amber-900">{sunsetBanner.body}</p>
            </div>
          </div>
          <Link
            href={lp("/compare/lemon-squeezy-vs-paddle")}
            className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl border border-amber-400 bg-white px-3.5 py-2 text-xs font-bold text-amber-950 hover:bg-amber-100 transition-colors"
          >
            {sunsetBanner.cta}
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      )}

      {/* Interactive Calculator */}
      <PlatformCalculator
        platformId={meta.id}
        locale={locale}
        localizedHeadlines={localizedHeadlines}
      />

      {/* Mobile At-a-Glance Official Snapshot Card */}
      <div className="lg:hidden flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-gradient-to-br from-slate-900 via-slate-900 to-slate-800 p-5 text-white shadow-sm space-y-4">
        <div className="space-y-2.5">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-emerald-400">
            {t.officialScheduleSnap} · {SITE_CONFIG.verifiedIsoDate}
          </p>
          <p className="font-mono text-base font-extrabold leading-snug text-white">
            {headlineRate}
          </p>
          <div className="grid grid-cols-2 gap-2.5">
            <div className="rounded-xl bg-white/10 px-3 py-2">
              <p className="text-[10px] font-medium uppercase tracking-wide text-slate-300">
                {t.monthlyPlanShort}
              </p>
              <p className="mt-0.5 font-mono text-sm font-bold text-white">
                {meta.monthlyPlanLabel}
              </p>
            </div>
            <div className="rounded-xl bg-white/10 px-3 py-2">
              <p className="text-[10px] font-medium uppercase tracking-wide text-slate-300">
                {t.globalTaxLabel}
              </p>
              <p className="mt-0.5 text-sm font-bold text-emerald-300">
                {meta.isMoR ? t.morHandledShort : t.sellerFiledShort}
              </p>
            </div>
          </div>
        </div>
        <a
          href={meta.officialUrl}
          target="_blank"
          rel="noopener noreferrer"
          data-partner={meta.id}
          className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-emerald-500 px-4 py-2.5 text-xs font-bold text-slate-950 shadow-sm hover:bg-emerald-400 transition-colors"
        >
          {formatOpenOfficialPlatformPage(locale, meta.name)}
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>

      {/* Quick-Reference Payout Table */}
      <section className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm space-y-4">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <Table2 className="h-5 w-5 text-emerald-600" />
              <h2 className="text-lg font-extrabold text-slate-950 sm:text-xl">
                {`${meta.name} ${t.quickTableTitleSuffix}`}
              </h2>
            </div>
            <p className="mt-1 text-sm text-slate-600">{t.quickTableSub}</p>
          </div>
          {meta.id === "creem" ? (
            <span className="inline-flex items-center rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800 shrink-0">
              {formatCreemQuickTableBadge(locale, quickTableSales)}
            </span>
          ) : (
            quickTableRows[0]?.fwd.monthlyFixedFee > 0 && (
              <span className="inline-flex items-center rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800 shrink-0">
                {`${t.quickTableFixedNote} ${quickTableSales} ${t.salesUnit}`}
              </span>
            )
          )}
        </div>

        <div className="overflow-x-auto rounded-xl border border-slate-200/80">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/90 text-xs uppercase tracking-wide text-slate-500">
                <th className="py-3 pl-4 pr-4 font-semibold">{t.colSalePrice}</th>
                <th className="py-3 px-4 text-right font-semibold">{t.colTotalFees}</th>
                <th className="py-3 px-4 text-right font-semibold">{t.effectiveRate}</th>
                <th className="py-3 px-4 text-right font-semibold text-emerald-800">
                  {t.colYouKeep}
                </th>
                <th className="py-3 pl-4 pr-4 text-right font-semibold">{t.colChargeToNet}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {quickTableRows.map(({ price, fwd, requiredList }) => (
                <tr key={price} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-3 pl-4 pr-4 font-mono font-bold text-slate-900 tabular-nums">
                    {formatCurrency(price)}
                  </td>
                  <td className="py-3 px-4 text-right font-mono text-rose-700 tabular-nums">
                    −{formatCurrency(fwd.totalFeePerSale)}
                  </td>
                  <td className="py-3 px-4 text-right font-mono text-slate-700 tabular-nums">
                    {formatPercent(fwd.effectiveRatePct)}
                  </td>
                  <td className="py-3 px-4 text-right font-mono tabular-nums bg-emerald-50/35">
                    <span
                      className={`font-bold ${
                        fwd.netPerSale <= 0 ? "text-rose-700" : "text-emerald-700"
                      }`}
                    >
                      {formatCurrency(fwd.netPerSale)}
                    </span>
                    <LocalCurrencyHint usd={fwd.netPerSale} />
                  </td>
                  <td className="py-3 pl-4 pr-4 text-right font-mono font-semibold text-slate-900 tabular-nums">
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
      <section className="grid gap-6 lg:grid-cols-2">
        <div className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm space-y-5">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700">
                <BookOpen className="h-4 w-4" />
              </span>
              <h2 className="text-lg font-extrabold text-slate-950">{howFeesHeading}</h2>
            </div>
            <ul className="space-y-2.5 text-sm leading-relaxed text-slate-700">
              {highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl bg-slate-950 p-4 text-xs text-slate-100 font-mono space-y-1.5">
            <p className="text-[11px] uppercase tracking-wider text-emerald-400 font-sans font-semibold">
              {t.transparentFormulas}
            </p>
            {formulas.map((f) => (
              <p key={f} className="leading-relaxed">
                {f}
              </p>
            ))}
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm space-y-5">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-50 text-amber-700">
                <AlertTriangle className="h-4 w-4" />
              </span>
              <h2 className="text-lg font-extrabold text-slate-950">{t.hiddenCostsTitle}</h2>
            </div>
            <ul className="space-y-3 text-sm leading-relaxed text-slate-700">
              {warnings.map((w) => (
                <li
                  key={w}
                  className="flex items-start gap-2.5 rounded-xl border border-amber-200/90 bg-amber-50/60 p-3.5 text-amber-950"
                >
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                  <span>{w}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-emerald-200/80 bg-emerald-50/45 p-4 text-sm text-slate-700">
            <p className="font-bold text-slate-900">{t.bestFit}</p>
            <p className="mt-1 leading-relaxed">{bestFor}</p>
            <a
              href={meta.officialUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-partner={meta.id}
              className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 hover:underline"
            >
              {verifyOfficialText}
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>
      </section>

      {/* Related Comparisons */}
      {relatedComps.length > 0 && (
        <section className="space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Scale className="h-5 w-5 text-emerald-600" />
              <h2 className="text-xl font-extrabold text-slate-950">{compareSideHeading}</h2>
            </div>
            <Link
              href={lp("/#comparisons")}
              className="text-xs font-semibold text-emerald-700 hover:underline"
            >
              {t.allComparisonsLink}
            </Link>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {relatedComps.map((c) => {
              const locComp = getLocalizedComparison(c.slug, locale) ?? c;
              return (
                <Link
                  key={c.slug}
                  href={lp(`/compare/${c.slug}`)}
                  className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-emerald-400 hover:shadow-md"
                >
                  <div>
                    <span className="inline-block rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-slate-600">
                      VS
                    </span>
                    <h3 className="mt-2 font-bold text-slate-950 group-hover:text-emerald-700 transition-colors">
                      {locComp.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600 line-clamp-2">
                      {locComp.heroSummary}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center text-xs font-semibold text-emerald-700">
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
        <section className="space-y-4">
          <div className="flex items-center gap-2">
            <HelpCircle className="h-5 w-5 text-emerald-600" />
            <h2 className="text-xl font-extrabold text-slate-950">{faqHeading}</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {faqs.map((faq, idx) => (
              <div
                key={faq.question}
                className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm space-y-2"
              >
                <div className="flex items-start gap-2.5">
                  <span className="mt-0.5 inline-flex h-5 w-6 shrink-0 items-center justify-center rounded-md bg-emerald-50 font-mono text-[11px] font-bold text-emerald-700">
                    Q{idx + 1}
                  </span>
                  <h3 className="text-sm font-bold leading-snug text-slate-950 sm:text-base">
                    {faq.question}
                  </h3>
                </div>
                <p className="pl-8 text-sm leading-relaxed text-slate-600">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>
      )}
    </>
  );
}
