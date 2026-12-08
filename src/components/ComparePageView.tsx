import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  ExternalLink,
  HelpCircle,
  Scale,
  ShieldCheck,
} from "lucide-react";
import { ALL_PLATFORM_IDS, type PlatformId } from "@/lib/fees";
import { COMPARISONS, type ComparisonMeta } from "@/data/comparisons";
import { PLATFORMS } from "@/data/platforms";
import { getLocalizedComparison, getLocalizedPlatform } from "@/data/locales";
import { UI_COPY } from "@/data/locales/ui";
import { formatLemonSqueezySunsetBanner } from "@/data/locales/formatters";
import { CompareCalculator } from "@/components/CompareCalculator";
import { MonetizationSlot } from "@/components/MonetizationSlot";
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
      {/* Top Breadcrumb + Quick Comparison Switcher */}
      <div className="space-y-2 sm:space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <nav className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
            <Link href={lp("/")} className="hover:text-slate-900 transition-colors">
              {t.homeCrumb}
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-slate-900 font-semibold">{locComp.title}</span>
          </nav>

          <Link
            href={lp("/#compare-all")}
            className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 hover:text-emerald-800 hover:underline"
          >
            {t.backToHub}
          </Link>
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
          {COMPARISONS.map((c) => {
            const active = c.slug === comp.slug;
            const l = PLATFORMS[c.leftId];
            const r = PLATFORMS[c.rightId];
            return (
              <Link
                key={c.slug}
                href={lp(`/compare/${c.slug}`)}
                className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold transition-all ${
                  active
                    ? "bg-slate-900 text-white shadow-sm"
                    : "border border-slate-200 bg-white text-slate-600 hover:border-emerald-400 hover:text-emerald-700"
                }`}
              >
                {l.shortName} vs {r.shortName}
              </Link>
            );
          })}
        </div>
      </div>

      {/* Split VS Hero Banner — compact on mobile so calculator inputs stay above the fold */}
      <header className="grid gap-4 lg:gap-6 lg:grid-cols-12 lg:items-stretch">
        <div className="lg:col-span-7 flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-4 sm:p-6 shadow-sm space-y-2.5 sm:space-y-4">
          <div className="space-y-2 sm:space-y-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-[11px] sm:text-xs font-semibold text-emerald-800">
              <Scale className="h-3.5 w-3.5" />
              {t.h2hBadge} · <span className="font-mono">{SITE_CONFIG.verifiedIsoDate}</span>
            </span>
            <h1 className="text-xl font-extrabold tracking-tight text-slate-950 sm:text-3xl lg:text-[2.1rem] lg:leading-tight">
              {locComp.title}
            </h1>
            <p className="text-xs leading-snug text-slate-600 line-clamp-2 sm:line-clamp-none sm:text-base sm:leading-relaxed">
              {locComp.heroSummary}
            </p>
            <p className="lg:hidden font-mono text-[11px] font-bold text-emerald-700">
              {leftMeta.shortName}: {leftMeta.headlineRate} · {rightMeta.shortName}:{" "}
              {rightMeta.headlineRate}
            </p>
          </div>
        </div>

        {/* Side-by-Side VS Snapshot Card (desktop only above fold; rendered below calculator on mobile) */}
        <div className="hidden lg:flex lg:col-span-5 rounded-2xl border border-slate-200/90 bg-slate-900 p-5 text-white shadow-sm flex-col justify-between gap-3">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-emerald-400">
              {t.sideBySideSnapshot}
            </span>
            <span className="rounded-md bg-white/10 px-2 py-0.5 font-mono text-[10px] font-bold text-slate-200">
              VS
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {[leftMeta, rightMeta].map((meta) => (
              <div
                key={meta.id}
                className="flex flex-col justify-between rounded-xl bg-white/10 p-3.5 space-y-2.5"
              >
                <div className="space-y-1">
                  <div className="flex items-center justify-between gap-1">
                    <p className="text-sm font-extrabold text-white truncate">{meta.shortName}</p>
                    {meta.isMoR && (
                      <span className="rounded bg-emerald-500/20 px-1.5 py-0.5 text-[9px] font-bold text-emerald-300 shrink-0">
                        MoR
                      </span>
                    )}
                  </div>
                  <p className="font-mono text-xs font-semibold text-emerald-300 leading-snug">
                    {meta.headlineRate}
                  </p>
                  <p className="font-mono text-[11px] text-slate-300">{meta.monthlyPlanLabel}</p>
                </div>

                <a
                  href={meta.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-partner={meta.id}
                  className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-200 hover:text-emerald-300 transition-colors"
                >
                  {t.officialPricingLabel}
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            ))}
          </div>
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
            href={lp("/#compare-all")}
            className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl border border-amber-400 bg-white px-3.5 py-2 text-xs font-bold text-amber-950 hover:bg-amber-100 transition-colors"
          >
            {sunsetBanner.cta}
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      )}

      <CompareCalculator
        comparison={coreComp}
        locale={locale}
        localizedHeadlines={localizedHeadlines}
      />

      {/* Verdict + Feature Comparison Matrix */}
      <section className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm space-y-5">
        <div className="rounded-xl border border-emerald-200/80 bg-emerald-50/55 p-4 sm:p-5">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 text-emerald-700 shrink-0" />
            <h2 className="text-lg font-extrabold text-slate-950">{t.bottomLineVerdict}</h2>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-slate-700">{locComp.verdictSummary}</p>
        </div>

        <div className="overflow-x-auto rounded-xl border border-slate-200/80">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/90 text-xs uppercase tracking-wide text-slate-500">
                <th className="py-3 pl-4 pr-4 font-semibold w-1/4">{t.colFeeDimension}</th>
                <th className="py-3 px-4 font-bold text-slate-900 w-[37.5%]">
                  <span className="inline-flex items-center gap-1.5">
                    {leftMeta.name}
                    {leftMeta.isMoR && (
                      <span className="rounded bg-emerald-100 px-1.5 py-0.5 text-[10px] font-semibold normal-case text-emerald-800">
                        MoR
                      </span>
                    )}
                  </span>
                </th>
                <th className="py-3 pl-4 pr-4 font-bold text-slate-900 w-[37.5%]">
                  <span className="inline-flex items-center gap-1.5">
                    {rightMeta.name}
                    {rightMeta.isMoR && (
                      <span className="rounded bg-emerald-100 px-1.5 py-0.5 text-[10px] font-semibold normal-case text-emerald-800">
                        MoR
                      </span>
                    )}
                  </span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {locComp.keyDifferences.map((row) => (
                <tr key={row.topic} className="hover:bg-slate-50/70 transition-colors">
                  <td className="py-3.5 pl-4 pr-4 font-semibold text-slate-900">{row.topic}</td>
                  <td className="py-3.5 px-4 text-slate-700 leading-relaxed">{row.left}</td>
                  <td className="py-3.5 pl-4 pr-4 text-slate-700 leading-relaxed">{row.right}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Hot-switchable Monetization Slot (0 DOM when disabled in /tracking.json) */}
      <MonetizationSlot placement="belowComparison" />

      {/* When to Pick Each */}
      <section className="grid gap-6 md:grid-cols-2">
        {[
          {
            meta: leftMeta,
            items: locComp.whenToPickLeft,
            accent: "border-t-emerald-600",
          },
          {
            meta: rightMeta,
            items: locComp.whenToPickRight,
            accent: "border-t-slate-800",
          },
        ].map(({ meta, items, accent }) => {
          const openCalcLabel = [t.openFullCalcPrefix, meta.name, t.openFullCalcSuffix]
            .filter(Boolean)
            .join(" ");
          return (
            <div
              key={meta.id}
              className={`flex flex-col justify-between rounded-2xl border border-slate-200/90 border-t-4 ${accent} bg-white p-6 shadow-sm space-y-5`}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-lg font-extrabold text-slate-950">
                    {locale === "ja"
                      ? `${t.whenToPick}${meta.name}`
                      : `${t.whenToPick} ${meta.name}`}
                  </h2>
                  <span className="rounded-full bg-slate-100 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-slate-700">
                    {meta.headlineRate}
                  </span>
                </div>
                <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-slate-700">
                  {items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                <Link
                  href={lp(`/${meta.slug}`)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 hover:underline"
                >
                  {openCalcLabel}
                </Link>
                <a
                  href={meta.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-partner={meta.id}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-emerald-700"
                >
                  {t.officialPricingLabel}
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>
          );
        })}
      </section>

      {/* 2-Column FAQs */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <HelpCircle className="h-5 w-5 text-emerald-600" />
          <h2 className="text-xl font-extrabold text-slate-950">{t.faqTitlePlain}</h2>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {locComp.faqs.map((faq, idx) => (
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
    </>
  );
}
