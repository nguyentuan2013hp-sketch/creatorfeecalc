"use client";

import { useEffect } from "react";
import Link from "next/link";
import { ArrowRight, Compass, Home, Scale } from "lucide-react";
import { PLATFORMS_CORE } from "@/data/platformsCore";
import { COMPARISONS_CORE } from "@/data/comparisonsCore";
import { formatNotFoundCopy } from "@/data/locales/formatters";
import type { Locale } from "@/lib/locales";
import { useLanguage } from "@/lib/i18n";

const FEATURED_PLATFORM_IDS = [
  "creem",
  "paddle",
  "polar",
  "dodo",
  "stripe",
  "gumroad",
  "stan-store",
  "kofi",
] as const;

const FEE_SUFFIX_BY_LOCALE: Record<Locale, string> = {
  en: "Fees",
  zh: "费率",
  es: "Comisiones",
  ja: "手数料",
  de: "Gebühren",
  fr: "Frais",
  pt: "Taxas",
};

export function NotFoundView() {
  const { locale, lp } = useLanguage();
  const copy = formatNotFoundCopy(locale);
  const feeSuffix = FEE_SUFFIX_BY_LOCALE[locale] ?? "Fees";

  useEffect(() => {
    try {
      document.title = copy.seoTitle;
    } catch {
      // Ignore DOM restrictions
    }
  }, [copy.seoTitle]);

  const featuredPlatforms = FEATURED_PLATFORM_IDS.map((id) => PLATFORMS_CORE[id]);
  const featuredComparisons = COMPARISONS_CORE.slice(0, 4);

  return (
    <div
      data-cfc-404="1"
      className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 space-y-8"
    >
      <section className="rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-sm space-y-4 text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 font-mono text-xs font-bold text-emerald-800">
          {copy.badge}
        </span>
        <h1 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
          {copy.title}
        </h1>
        <p className="mx-auto max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
          {copy.desc}
        </p>

        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          <Link
            href={lp("/#compare-all")}
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-emerald-700 transition-colors"
          >
            <Home className="h-4 w-4" />
            {copy.ctaHome}
          </Link>
          <Link
            href={lp("/#comparisons")}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-bold text-slate-800 hover:border-emerald-400 hover:text-emerald-700 transition-colors"
          >
            <Scale className="h-4 w-4" />
            {copy.ctaCompare}
          </Link>
        </div>
      </section>

      <div className="grid gap-6 md:grid-cols-2">
        <section className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm space-y-3.5">
          <div className="flex items-center gap-2">
            <Compass className="h-4 w-4 text-emerald-600" />
            <h2 className="text-sm font-extrabold uppercase tracking-wide text-slate-800">
              {copy.popularCalcs}
            </h2>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {featuredPlatforms.map((p) => (
              <Link
                key={p.id}
                href={lp(`/${p.slug}`)}
                className="group flex items-center justify-between gap-1 rounded-xl border border-slate-200 bg-slate-50/70 px-3 py-2 text-xs font-semibold text-slate-800 hover:border-emerald-400 hover:bg-emerald-50/60 hover:text-emerald-800 transition-colors"
              >
                <span className="truncate">
                  {p.shortName} {feeSuffix}
                </span>
                <ArrowRight className="h-3 w-3 shrink-0 text-slate-400 group-hover:text-emerald-600" />
              </Link>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm space-y-3.5">
          <div className="flex items-center gap-2">
            <Scale className="h-4 w-4 text-emerald-600" />
            <h2 className="text-sm font-extrabold uppercase tracking-wide text-slate-800">
              {copy.popularComps}
            </h2>
          </div>
          <div className="space-y-2">
            {featuredComparisons.map((c) => {
              const left = PLATFORMS_CORE[c.leftId];
              const right = PLATFORMS_CORE[c.rightId];
              return (
                <Link
                  key={c.slug}
                  href={lp(`/compare/${c.slug}`)}
                  className="group flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-xs font-semibold text-slate-800 hover:border-emerald-400 hover:bg-emerald-50/60 hover:text-emerald-800 transition-colors"
                >
                  <span className="truncate">
                    {left.shortName} vs {right.shortName}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0 text-slate-400 group-hover:text-emerald-600" />
                </Link>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
