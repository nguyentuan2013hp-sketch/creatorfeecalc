"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Layers,
  Scale,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { PLATFORMS, STANDALONE_PLATFORMS, type PlatformCategory } from "@/data/platforms";
import { COMPARISONS } from "@/data/comparisons";
import { getLocalizedComparison, getLocalizedPlatform } from "@/data/locales";
import { formatSunsetShortBadge } from "@/data/locales/formatters";
import { HubComparator } from "@/components/HubComparator";
import { localizePath, type Locale } from "@/lib/locales";
import { UI_COPY, useLanguage } from "@/lib/i18n";

type DirCategory = "all" | PlatformCategory;

export function HomePageView({ locale: explicitLocale }: { locale?: Locale } = {}) {
  const { locale: ctxLocale } = useLanguage();
  const locale = explicitLocale ?? ctxLocale;
  const lp = (path: string) => localizePath(path, locale);
  const t = UI_COPY[locale];
  const [dirCat, setDirCat] = useState<DirCategory>("all");

  const filteredPlatforms =
    dirCat === "all"
      ? STANDALONE_PLATFORMS
      : STANDALONE_PLATFORMS.filter((p) => p.category === dirCat);

  const dirTabs: { id: DirCategory; label: string; count: number }[] = [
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

  return (
    <>
      {/* Compact Split Hero */}
      <section className="grid gap-6 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-8 space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50/90 px-3 py-1 text-xs font-semibold text-emerald-800">
            <Sparkles className="h-3.5 w-3.5 shrink-0" />
            {t.heroBadge}
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
            {t.heroTitle}
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
            {t.heroSub}
          </p>
          <div className="flex flex-wrap gap-x-5 gap-y-2 pt-1 text-xs font-semibold text-slate-700 sm:text-sm">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" /> {t.heroPill1}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" /> {t.heroPill2}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" /> {t.heroPill3}
            </span>
          </div>
        </div>

        {/* Right Hero Overview Card */}
        <div className="lg:col-span-4 rounded-2xl border border-slate-200/90 bg-white/95 p-5 shadow-sm space-y-4">
          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="rounded-xl bg-slate-50 px-2 py-3">
              <p className="font-mono text-2xl font-extrabold text-slate-950">
                {STANDALONE_PLATFORMS.length}
              </p>
              <p className="mt-0.5 text-[11px] font-medium text-slate-500">
                {t.heroStatPlatforms}
              </p>
            </div>
            <div className="rounded-xl bg-emerald-50/80 px-2 py-3">
              <p className="font-mono text-2xl font-extrabold text-emerald-700">{morCount}</p>
              <p className="mt-0.5 text-[11px] font-medium text-emerald-800">{t.heroStatMor}</p>
            </div>
            <div className="rounded-xl bg-slate-50 px-2 py-3">
              <p className="font-mono text-2xl font-extrabold text-slate-950">
                {COMPARISONS.length}
              </p>
              <p className="mt-0.5 text-[11px] font-medium text-slate-500">{t.heroStatComps}</p>
            </div>
          </div>

          <div className="border-t border-slate-100 pt-3">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
              {t.heroQuickJump}
            </p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {[
                { href: "/creem-fee-calculator", label: "Creem 3.9%" },
                { href: "/dodo-payments-fee-calculator", label: "Dodo 4.0%" },
                { href: "/paddle-fee-calculator", label: "Paddle 5%" },
                { href: "/polar-fee-calculator", label: "Polar.sh" },
                { href: "/stan-store-fee-calculator", label: "Stan Store" },
                { href: "/paypal-fee-calculator", label: "PayPal" },
              ].map((tag) => (
                <Link
                  key={tag.href}
                  href={lp(tag.href)}
                  className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-700 hover:border-emerald-400 hover:bg-emerald-50 hover:text-emerald-800 transition-colors"
                >
                  {tag.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Flagship 15-Platform Split Workbench */}
      <HubComparator locale={locale} />

      {/* 15 Dedicated Platform Calculators Directory with Category Filter */}
      <section id="calculators" className="scroll-mt-20 space-y-5">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <Layers className="h-5 w-5 text-emerald-600" />
              <h2 className="text-xl font-extrabold tracking-tight text-slate-950 sm:text-2xl">
                {t.dedicatedTitle}
              </h2>
            </div>
            <p className="mt-1 text-sm text-slate-600">{t.dedicatedSub}</p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {dirTabs.map((tab) => {
              const active = dirCat === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setDirCat(tab.id)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-all ${
                    active
                      ? "bg-slate-900 text-white"
                      : "bg-white text-slate-600 border border-slate-200 hover:border-slate-300 hover:text-slate-950"
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`font-mono text-[10px] ${
                      active ? "text-slate-300" : "text-slate-400"
                    }`}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredPlatforms.map((p) => {
            const locMeta = getLocalizedPlatform(p.id, locale);
            return (
              <div
                key={p.id}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-emerald-400 hover:shadow-md"
              >
                <Link href={lp(`/${p.slug}`)} className="block">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                      {locMeta.category}
                    </span>
                    <div className="flex flex-wrap items-center justify-end gap-1">
                      {p.id === "lemon-squeezy" && (
                        <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-semibold text-amber-900">
                          {formatSunsetShortBadge(locale)}
                        </span>
                      )}
                      {p.isMoR && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
                          <ShieldCheck className="h-3 w-3" /> {t.morBadgeShort}
                        </span>
                      )}
                      <span className="rounded-full bg-slate-100 px-2 py-0.5 font-mono text-[10px] font-semibold text-slate-600">
                        {p.monthlyPlanLabel}
                      </span>
                    </div>
                  </div>
                  <h3 className="mt-2.5 text-base font-bold text-slate-950 group-hover:text-emerald-700 transition-colors">
                    {`${p.name} ${t.feeCalcSuffix}`}
                  </h3>
                  <p className="mt-1 font-mono text-xs font-semibold text-emerald-700">
                    {locMeta.headlineRate}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600 line-clamp-2 sm:text-sm">
                    {locMeta.heroSummary}
                  </p>
                </Link>

                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-2 text-xs font-semibold">
                  <Link
                    href={lp(`/${p.slug}`)}
                    className="inline-flex items-center text-slate-800 hover:text-emerald-700 transition-colors"
                  >
                    {t.calcPayoutCta}{" "}
                    <ArrowRight className="ml-1 h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                  <a
                    href={p.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer nofollow"
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-500 hover:text-emerald-700 transition-colors"
                  >
                    {t.officialPricingLabel}
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 9 Head-to-Head Comparisons */}
      <section id="comparisons" className="scroll-mt-20 space-y-5">
        <div>
          <div className="flex items-center gap-2">
            <Scale className="h-5 w-5 text-emerald-600" />
            <h2 className="text-xl font-extrabold tracking-tight text-slate-950 sm:text-2xl">
              {t.h2hTitle}
            </h2>
          </div>
          <p className="mt-1 text-sm text-slate-600">{t.h2hSub}</p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {COMPARISONS.map((c) => {
            const locComp = getLocalizedComparison(c.slug, locale) ?? c;
            const left = PLATFORMS[c.leftId];
            const right = PLATFORMS[c.rightId];
            return (
              <Link
                key={c.slug}
                href={lp(`/compare/${c.slug}`)}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-emerald-400 hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-600">
                      <span className="rounded-md bg-slate-100 px-2 py-0.5 text-slate-800">
                        {left.shortName}
                      </span>
                      <span className="font-mono text-[10px] font-bold text-slate-400">VS</span>
                      <span className="rounded-md bg-slate-100 px-2 py-0.5 text-slate-800">
                        {right.shortName}
                      </span>
                    </div>
                    {left.isMoR && right.isMoR && (
                      <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
                        MoR
                      </span>
                    )}
                  </div>
                  <h3 className="mt-3 text-base font-bold text-slate-950 group-hover:text-emerald-700 transition-colors">
                    {locComp.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600 line-clamp-2 sm:text-sm">
                    {locComp.heroSummary}
                  </p>
                </div>
                <p className="mt-4 pt-3 border-t border-slate-100 inline-flex items-center text-xs font-semibold text-emerald-700">
                  {t.compareSideBySide}{" "}
                  <ArrowRight className="ml-1 h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Why Fee Math Matters */}
      <section className="rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-sm">
        <h2 className="text-lg font-extrabold text-slate-950 sm:text-xl">{t.eduTitle}</h2>
        <div className="mt-5 grid gap-5 md:grid-cols-3 text-sm leading-relaxed text-slate-600">
          {[
            { num: "01", title: t.edu1Title, body: t.edu1Body },
            { num: "02", title: t.edu2Title, body: t.edu2Body },
            { num: "03", title: t.edu3Title, body: t.edu3Body },
          ].map((item) => (
            <div key={item.num} className="rounded-xl bg-slate-50/80 p-4 border border-slate-100">
              <span className="font-mono text-xs font-bold text-emerald-600">{item.num}</span>
              <h3 className="mt-1 font-bold text-slate-950">{item.title}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
