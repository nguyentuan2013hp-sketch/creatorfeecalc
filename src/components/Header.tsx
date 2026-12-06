"use client";

import Link from "next/link";
import { Calculator, Globe } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site";
import { LOCALE_META, SUPPORTED_LOCALES, type Locale } from "@/lib/locales";
import { UI_COPY, useLanguage } from "@/lib/i18n";
import { CURRENCIES, useCurrency, type CurrencyCode } from "@/lib/currency";

export function Header() {
  const { locale, setLocale, lp } = useLanguage();
  const { currency, setCurrency } = useCurrency();
  const t = UI_COPY[locale];

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-2.5 sm:gap-3 sm:px-6">
        <Link href={lp("/")} className="flex items-center gap-2 sm:gap-2.5 group min-w-0">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-600 text-white shadow-sm group-hover:bg-emerald-700 transition-colors">
            <Calculator className="h-4 w-4" />
          </span>
          <div className="min-w-0 leading-tight">
            <span className="block truncate text-sm font-extrabold tracking-tight text-slate-950 sm:text-base">
              {SITE_CONFIG.name}
            </span>
            <span className="hidden sm:block truncate text-[11px] font-medium text-slate-500">
              {t.brandSub}
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-0.5 xl:gap-1 text-sm font-medium text-slate-600 lg:flex">
          {[
            { href: "/#compare-all", label: t.navAll },
            { href: "/creem-fee-calculator", label: "Creem" },
            { href: "/paddle-fee-calculator", label: "Paddle" },
            { href: "/polar-fee-calculator", label: "Polar.sh" },
            { href: "/dodo-payments-fee-calculator", label: "Dodo" },
            { href: "/gumroad-fee-calculator", label: "Gumroad" },
            { href: "/#comparisons", label: t.navComparisons },
            { href: "/methodology", label: t.navMethodology },
          ].map((item) => (
            <Link
              key={item.href}
              href={lp(item.href)}
              className="whitespace-nowrap rounded-lg px-2 py-1.5 xl:px-2.5 hover:bg-slate-100 hover:text-slate-950 transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {/* Global Payout Currency Selector */}
          <select
            aria-label={t.displayCurrencyAria}
            value={currency}
            onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
            className="rounded-lg border border-slate-200 bg-slate-100/90 px-1.5 py-1.5 sm:px-2 font-mono text-xs font-bold text-slate-800 hover:border-slate-300 focus:border-emerald-600 focus:outline-none"
          >
            {CURRENCIES.map((c) => (
              <option key={c.code} value={c.code}>
                {c.symbol} {c.code}
              </option>
            ))}
          </select>

          {/* 7-Language Sub-Path Switcher */}
          <div className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-100/90 pl-1.5 pr-1 py-1 sm:pl-2 text-xs font-bold text-slate-800 hover:border-slate-300">
            <Globe className="h-3.5 w-3.5 text-slate-500 shrink-0" />
            <select
              aria-label={t.langSwitcherAria}
              value={locale}
              onChange={(e) => setLocale(e.target.value as Locale)}
              className="max-w-[84px] sm:max-w-none truncate bg-transparent pr-0.5 sm:pr-1 py-0.5 text-xs font-bold text-slate-800 focus:outline-none cursor-pointer"
            >
              {SUPPORTED_LOCALES.map((code) => (
                <option key={code} value={code}>
                  {LOCALE_META[code].nativeName}
                </option>
              ))}
            </select>
          </div>

          <Link
            href={lp("/#compare-all")}
            className="hidden sm:inline-flex rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white shadow-sm hover:bg-slate-800 transition-colors sm:px-3.5 sm:py-2 whitespace-nowrap"
          >
            {t.navCta}
          </Link>
        </div>
      </div>
    </header>
  );
}
