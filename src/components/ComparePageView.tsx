import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  Calculator,
  CheckCircle2,
  ChevronRight,
  ExternalLink,
  HelpCircle,
  ShieldCheck,
} from "lucide-react";
import { ALL_PLATFORM_IDS, type PlatformId } from "@/lib/fees";
import { type ComparisonMeta } from "@/data/comparisons";
import { getLocalizedComparison, getLocalizedPlatform } from "@/data/locales";
import { UI_COPY } from "@/data/locales/ui";
import { formatLemonSqueezySunsetBanner } from "@/data/locales/formatters";
import { CompareCalculator } from "@/components/CompareCalculator";
import { MonetizationSlot } from "@/components/MonetizationSlot";
import { RouteSwitcher } from "@/components/RouteSwitcher";
import { localizePath, type Locale } from "@/lib/locales";
import { SITE_CONFIG } from "@/lib/site";

export function ComparePageView({
  comp,
  locale = "en",
}: {
  comp: ComparisonMeta;
  locale?: Locale;
}) {
  const lp = (path: string) => localizePath(path, locale);
  const t = UI_COPY[locale];

  const locComp = getLocalizedComparison(comp.slug, locale) ?? comp;
  const leftMeta = getLocalizedPlatform(comp.leftId, locale);
  const rightMeta = getLocalizedPlatform(comp.rightId, locale);
  const localizedHeadlines: Partial<Record<PlatformId, string>> = {};
  for (const id of ALL_PLATFORM_IDS) {
    localizedHeadlines[id] = getLocalizedPlatform(id, locale).headlineRate;
  }

  const includesLemonSqueezy =
    comp.leftId === "lemon-squeezy" || comp.rightId === "lemon-squeezy";
  const sunsetBanner = includesLemonSqueezy ? formatLemonSqueezySunsetBanner(locale) : null;

  const coreComp = {
    slug: comp.slug,
    leftId: comp.leftId,
    rightId: comp.rightId,
    defaultPrice: comp.defaultPrice,
    defaultSales: comp.defaultSales,
    defaultIntl: comp.defaultIntl,
    defaultSub: comp.defaultSub,
  };

  return (
    <>
      {/* Compact Header (<= 95px desktop; Switch Duel dropdown replaces truncated 13-pill bar & dark card) */}
      <header className="space-y-1.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <nav className="flex items-center gap-1.5 text-xs font-medium text-[#64748B] min-w-0">
            <Link href={lp("/")} className="hover:text-[#0B1320] transition-colors shrink-0">
              {t.homeCrumb}
            </Link>
            <ChevronRight className="h-3.5 w-3.5 shrink-0" />
            <Link
              href={lp("/#comparisons")}
              className="hidden sm:inline hover:text-[#0B1320] transition-colors shrink-0"
            >
              {t.navComparisons}
            </Link>
            <ChevronRight className="hidden sm:inline h-3.5 w-3.5 shrink-0" />
            <span className="text-[#0B1320] font-semibold truncate">
              {leftMeta.shortName} vs {rightMeta.shortName}
            </span>
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <RouteSwitcher kind="duel" currentSlug={comp.slug} locale={locale} />
            <Link
              href={lp("/#compare-all")}
              className="hidden sm:inline-flex items-center gap-1 text-xs font-semibold text-[#0F3D5E] hover:underline whitespace-nowrap"
            >
              {t.backToHub}
            </Link>
          </div>
        </div>

        <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
          <h1 className="text-[20px] font-bold tracking-[-0.025em] text-[#0B1320] sm:text-[26px] leading-tight">
            {locComp.title}
          </h1>
          <p className="font-mono text-[11px] font-medium text-[#64748B] shrink-0">
            {leftMeta.shortName}: {leftMeta.headlineRate} · {rightMeta.shortName}:{" "}
            {rightMeta.headlineRate}
          </p>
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
              href={lp("/#compare-all")}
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

      {/* Interactive Scenario Bar + Winner Verdict Banner + 50/50 Side-by-Side Cards */}
      <CompareCalculator
        comparison={coreComp}
        locale={locale}
        localizedHeadlines={localizedHeadlines}
      />

      {/* Verdict + Feature Comparison Matrix */}
      <section data-seo-zone="features" className="ledger-card p-5 space-y-4">
        <div className="rounded-[12px] border border-[#0B1320]/[0.08] bg-[#F8FAFC] p-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-[#047857] shrink-0" />
              <h2 className="text-base font-bold text-[#0B1320]">{t.bottomLineVerdict}</h2>
            </div>
            <span className="font-mono text-[11px] text-[#64748B]">
              {SITE_CONFIG.verifiedIsoDate}
            </span>
          </div>
          <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#475569]">
            {locComp.verdictSummary}
          </p>
        </div>

        <div className="overflow-x-auto rounded-[12px] border border-[#0B1320]/[0.08]">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-[#0B1320]/[0.08] bg-[#EEF2F6]/55 text-[11px] uppercase tracking-wider text-[#64748B]">
                <th className="py-2.5 pl-4 pr-4 font-semibold w-1/4">{t.colFeeDimension}</th>
                <th className="py-2.5 px-4 font-bold text-[#0B1320] w-[37.5%]">
                  <span className="inline-flex items-center gap-1.5">
                    {leftMeta.name}
                    {leftMeta.isMoR && (
                      <span className="rounded bg-[#ECFDF5] px-1.5 py-0.5 text-[10px] font-semibold normal-case text-[#047857]">
                        MoR
                      </span>
                    )}
                  </span>
                </th>
                <th className="py-2.5 pl-4 pr-4 font-bold text-[#0B1320] w-[37.5%]">
                  <span className="inline-flex items-center gap-1.5">
                    {rightMeta.name}
                    {rightMeta.isMoR && (
                      <span className="rounded bg-[#ECFDF5] px-1.5 py-0.5 text-[10px] font-semibold normal-case text-[#047857]">
                        MoR
                      </span>
                    )}
                  </span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#0B1320]/[0.06]">
              {locComp.keyDifferences.map((row) => (
                <tr key={row.topic} className="hover:bg-[#F8FAFC] transition-colors">
                  <td className="py-3 pl-4 pr-4 font-semibold text-[#0B1320] text-xs sm:text-sm">
                    {row.topic}
                  </td>
                  <td className="py-3 px-4 text-[#475569] text-xs sm:text-sm leading-relaxed">
                    {row.left}
                  </td>
                  <td className="py-3 pl-4 pr-4 text-[#475569] text-xs sm:text-sm leading-relaxed">
                    {row.right}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Hot-switchable Monetization Slot (0 DOM when disabled in /tracking.json) */}
      <MonetizationSlot placement="belowComparison" />

      {/* When to Pick Each */}
      <section className="grid gap-5 md:grid-cols-2">
        {[
          {
            meta: leftMeta,
            items: locComp.whenToPickLeft,
            accent: "border-t-[#0F3D5E]",
          },
          {
            meta: rightMeta,
            items: locComp.whenToPickRight,
            accent: "border-t-[#475569]",
          },
        ].map(({ meta, items, accent }) => {
          const openCalcLabel = [t.openFullCalcPrefix, meta.name, t.openFullCalcSuffix]
            .filter(Boolean)
            .join(" ");
          return (
            <div
              key={meta.id}
              className={`flex flex-col justify-between ledger-card border-t-[3px] ${accent} p-5 space-y-4`}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-base font-bold text-[#0B1320]">
                    {locale === "ja"
                      ? `${t.whenToPick}${meta.name}`
                      : `${t.whenToPick} ${meta.name}`}
                  </h2>
                  <span className="rounded bg-[#EEF2F6] px-2 py-0.5 font-mono text-[11px] font-semibold text-[#475569]">
                    {meta.headlineRate}
                  </span>
                </div>
                <ul className="mt-3 space-y-2 text-xs sm:text-sm leading-relaxed text-[#475569]">
                  {items.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0F3D5E]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-3 border-t border-[#0B1320]/[0.06] flex items-center justify-between gap-2">
                <Link
                  href={lp(`/${meta.slug}`)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F3D5E] hover:underline"
                >
                  {openCalcLabel}
                </Link>
                <a
                  href={meta.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-partner={meta.id}
                  data-track-placement="when_to_pick"
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#64748B] hover:text-[#0F3D5E]"
                >
                  {t.officialPricingLabel}
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>
          );
        })}
      </section>

      {/* Independent Reproducible Worked Example (EN GEO Ledger Module) */}
      {locale === "en" && comp.workedExample && (
        <section
          id="worked-example"
          data-seo-zone="worked-example"
          className="ledger-card p-5 space-y-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Calculator className="h-4 w-4 text-[#0F3D5E] shrink-0" />
              <h2 className="text-base sm:text-lg font-bold text-[#0B1320]">
                {comp.workedExample.heading}
              </h2>
            </div>
            <span className="rounded bg-[#EEF2F6] px-2.5 py-1 font-mono text-[11px] font-medium text-[#475569]">
              Fee schedules verified {comp.workedExample.verifiedDate}
            </span>
          </div>

          <p className="text-xs sm:text-sm leading-relaxed text-[#475569]">
            <strong className="font-semibold text-[#0B1320]">
              {comp.workedExample.heading}.
            </strong>{" "}
            {comp.workedExample.summary}
          </p>

          <div className="overflow-x-auto rounded-[12px] border border-[#0B1320]/[0.08]">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-[#0B1320]/[0.08] bg-[#EEF2F6]/55 text-[11px] uppercase tracking-wider text-[#64748B]">
                  <th className="py-2.5 pl-4 pr-3 font-semibold">Plan</th>
                  <th className="py-2.5 px-3 font-semibold">Modeled Fee Schedule</th>
                  <th className="py-2.5 px-3 font-semibold text-right">Gross (50 × $19)</th>
                  <th className="py-2.5 px-3 font-semibold text-right">Est. Fees</th>
                  <th className="py-2.5 pl-3 pr-4 font-semibold text-right">Est. Proceeds</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#0B1320]/[0.06]">
                {comp.workedExample.rows.map((row) => (
                  <tr
                    key={row.plan}
                    className={
                      row.highlight
                        ? "bg-[#ECFDF5]/45 hover:bg-[#ECFDF5]/70 transition-colors"
                        : "hover:bg-[#F8FAFC] transition-colors"
                    }
                  >
                    <td className="py-2.5 pl-4 pr-3 font-semibold text-[#0B1320] whitespace-nowrap">
                      {row.plan}
                    </td>
                    <td className="py-2.5 px-3 text-[#475569]">{row.modeledRate}</td>
                    <td className="py-2.5 px-3 text-right font-mono tabular-nums text-[#475569]">
                      {row.grossSales}
                    </td>
                    <td className="py-2.5 px-3 text-right font-mono tabular-nums text-[#64748B]">
                      {row.estimatedFees}
                    </td>
                    <td
                      className={`py-2.5 pl-3 pr-4 text-right font-mono tabular-nums font-bold ${
                        row.highlight ? "text-[#047857]" : "text-[#0B1320]"
                      }`}
                    >
                      {row.estimatedProceeds}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            <div className="rounded-[12px] border border-[#0B1320]/[0.08] bg-[#F8FAFC] p-3.5 space-y-1">
              <h3 className="text-xs sm:text-sm font-bold text-[#0B1320]">
                {comp.workedExample.roundingTitle}
              </h3>
              <p className="text-xs leading-relaxed text-[#475569]">
                {comp.workedExample.roundingBody}
              </p>
            </div>
            <div className="rounded-[12px] border border-[#0B1320]/[0.08] bg-[#F8FAFC] p-3.5 space-y-1">
              <h3 className="text-xs sm:text-sm font-bold text-[#0B1320]">
                {comp.workedExample.taxTitle}
              </h3>
              <p className="text-xs leading-relaxed text-[#475569]">
                {comp.workedExample.taxBody}
              </p>
            </div>
          </div>

          {comp.workedExample.sources.length > 0 && (
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-2 border-t border-[#0B1320]/[0.06] text-xs text-[#64748B]">
              <span className="font-semibold text-[#475569]">Official references:</span>
              {comp.workedExample.sources.map((src) => (
                <a
                  key={src.url}
                  href={src.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-[#0F3D5E] hover:underline"
                >
                  {src.label}
                  <ExternalLink className="h-3 w-3" />
                </a>
              ))}
            </div>
          )}
        </section>
      )}

      {/* 2-Column FAQs */}
      <section data-seo-zone="faq" className="space-y-3.5">
        <div className="flex items-center gap-2">
          <HelpCircle className="h-4 w-4 text-[#0F3D5E]" />
          <h2 className="text-lg font-bold text-[#0B1320]">{t.faqTitlePlain}</h2>
        </div>
        <div className="grid gap-3.5 md:grid-cols-2">
          {locComp.faqs.map((faq, idx) => (
            <div key={faq.question} className="ledger-card p-4 space-y-1.5">
              <div className="flex items-start gap-2">
                <span className="mt-0.5 inline-flex h-5 w-6 shrink-0 items-center justify-center rounded bg-[#EEF2F6] font-mono text-[10px] font-bold text-[#0F3D5E]">
                  Q{idx + 1}
                </span>
                <h3 className="text-sm font-bold leading-snug text-[#0B1320]">{faq.question}</h3>
              </div>
              <p className="pl-8 text-xs sm:text-sm leading-relaxed text-[#475569]">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
