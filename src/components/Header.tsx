"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeftRight,
  ArrowRight,
  Calculator,
  ChevronDown,
  FileText,
  Globe,
  Menu,
  ShieldCheck,
  Tag,
  Wrench,
  X,
} from "lucide-react";
import { SITE_CONFIG } from "@/lib/site";
import { LOCALE_META, SUPPORTED_LOCALES, type Locale } from "@/lib/locales";
import { useLanguage } from "@/lib/i18n";
import { CURRENCIES, useCurrency, type CurrencyCode } from "@/lib/currency";
import { PLATFORMS_CORE } from "@/data/platformsCore";
import { COMPARISONS_CORE } from "@/data/comparisonsCore";
import type { PlatformId } from "@/lib/fees";
import { ProReportButton } from "@/components/ProReportButton";
import { trackTelemetry } from "@/lib/analytics";

const HEADER_UI_LABELS: Record<
  Locale,
  {
    platforms: string;
    freeTools: string;
    morGroup: string;
    creatorGroup: string;
    directGroup: string;
    allDuels: string;
    menuAria: string;
  }
> = {
  en: {
    platforms: "Platforms",
    freeTools: "Free Tools",
    morGroup: "Merchant of Record (6)",
    creatorGroup: "Creator & Membership (7)",
    directGroup: "Direct Processors (2)",
    allDuels: "View all 13 duels",
    menuAria: "Toggle navigation menu",
  },
  zh: {
    platforms: "15 平台",
    freeTools: "免费工具",
    morGroup: "Merchant of Record (6)",
    creatorGroup: "创作者与会员平台 (7)",
    directGroup: "直连支付通道 (2)",
    allDuels: "查看全部 13 组对决",
    menuAria: "切换导航菜单",
  },
  es: {
    platforms: "Plataformas",
    freeTools: "Herramientas",
    morGroup: "Merchant of Record (6)",
    creatorGroup: "Creadores y Membresías (7)",
    directGroup: "Pasarelas Directas (2)",
    allDuels: "Ver las 13 comparativas",
    menuAria: "Abrir menú de navegación",
  },
  ja: {
    platforms: "サービス一覧",
    freeTools: "無料ツール",
    morGroup: "Merchant of Record (6)",
    creatorGroup: "クリエイター・会員制 (7)",
    directGroup: "直接決済 (2)",
    allDuels: "全13組の比較を見る",
    menuAria: "ナビゲーションメニューを開閉",
  },
  de: {
    platforms: "Plattformen",
    freeTools: "Gratis-Tools",
    morGroup: "Merchant of Record (6)",
    creatorGroup: "Creator & Mitgliedschaft (7)",
    directGroup: "Direkt-Zahlungsanbieter (2)",
    allDuels: "Alle 13 Vergleiche",
    menuAria: "Navigationsmenü öffnen",
  },
  fr: {
    platforms: "Plateformes",
    freeTools: "Outils Gratuits",
    morGroup: "Merchant of Record (6)",
    creatorGroup: "Créateurs & Abonnements (7)",
    directGroup: "Processeurs Directs (2)",
    allDuels: "Voir les 13 comparatifs",
    menuAria: "Ouvrir le menu",
  },
  pt: {
    platforms: "Plataformas",
    freeTools: "Ferramentas",
    morGroup: "Merchant of Record (6)",
    creatorGroup: "Criadores e Assinaturas (7)",
    directGroup: "Processadores Diretos (2)",
    allDuels: "Ver todos os 13 comparativos",
    menuAria: "Abrir menu de navegação",
  },
};

const FREE_TOOL_ITEMS = [
  {
    href: "/tools",
    slug: "tools-hub",
    title: "All Free Tools",
    desc: "Quote, invoice, and migrate without fee drag",
    icon: "hub" as const,
  },
  {
    href: "/tools/lemon-squeezy-migration-calculator",
    slug: "lemon-squeezy-migration",
    title: "Lemon Squeezy 2027 Migration",
    desc: "Compare 6 MoR replacements before March 31, 2027",
    icon: "t1" as const,
  },
  {
    href: "/tools/sponsorship-rate-calculator",
    slug: "sponsorship-rate",
    title: "Sponsorship & UGC Rate Card",
    desc: "Price brand deals with usage rights + PNG export",
    icon: "t2" as const,
  },
  {
    href: "/tools/creator-invoice-generator",
    slug: "creator-invoice",
    title: "Creator Invoice Generator",
    desc: "Free A4 PDF invoice with PayPal/Stripe fee gross-up",
    icon: "t3" as const,
  },
];

const SHORT_RATE_MAP: Record<PlatformId, string> = {
  creem: "3.9% + $0.40",
  paddle: "5% + $0.50",
  polar: "5%–3.4%",
  dodo: "4.0% + $0.40",
  "lemon-squeezy": "5% + $0.50",
  gumroad: "10% + $0.50",
  "stan-store": "0% ($29+/mo)",
  payhip: "5% / 2% / 0%",
  whop: "2.7% + $0.30",
  kofi: "0%–5% + card",
  buymeacoffee: "5% + Stripe",
  patreon: "10% + card",
  substack: "10% + Stripe",
  stripe: "2.9% + $0.30",
  paypal: "3.49% + $0.49",
};

const MOR_IDS: PlatformId[] = [
  "creem",
  "paddle",
  "polar",
  "dodo",
  "lemon-squeezy",
  "gumroad",
];
const CREATOR_IDS: PlatformId[] = [
  "stan-store",
  "payhip",
  "whop",
  "kofi",
  "buymeacoffee",
  "patreon",
  "substack",
];
const DIRECT_IDS: PlatformId[] = ["stripe", "paypal"];

type OpenMenu = "none" | "platforms" | "comparisons" | "tools" | "lang";

export function Header() {
  const { locale, setLocale, lp, t } = useLanguage();
  const { currency, setCurrency } = useCurrency();
  const [openMenu, setOpenMenu] = useState<OpenMenu>("none");
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [mobileGroup, setMobileGroup] = useState<
    "tools" | "platforms" | "comparisons" | null
  >("tools");
  const headerRef = useRef<HTMLElement | null>(null);

  const labels = HEADER_UI_LABELS[locale] ?? HEADER_UI_LABELS.en;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenMenu("none");
        setMobileDrawerOpen(false);
      }
    };
    const onMouseDown = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenMenu("none");
      }
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onMouseDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onMouseDown);
    };
  }, []);

  const handleNavClick = (
    optionKey: "platform_switch" | "duel_switch" | "hub" | "formulas" | "free_tool",
    optionValue: string,
    targetPath: string
  ) => {
    setOpenMenu("none");
    setMobileDrawerOpen(false);
    trackTelemetry("nav_route_click", {
      option_key: optionKey,
      option_value: optionValue,
      target_path: targetPath,
      placement: "header_mega",
    });
  };

  return (
    <header
      ref={headerRef}
      className="no-print sticky top-0 z-40 h-14 sm:h-[60px] border-b border-[#0B1320]/[0.08] bg-white/95 backdrop-blur-md"
    >
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-2 px-3 sm:px-6">
        {/* Brand (never truncated) */}
        <Link
          href={lp("/")}
          onClick={() => handleNavClick("hub", "home", lp("/"))}
          className="flex items-center gap-2 shrink-0 whitespace-nowrap group"
        >
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] bg-[#0F3D5E] text-white shadow-xs group-hover:bg-[#0A2B43] transition-colors">
            <Calculator className="h-4 w-4" />
          </span>
          <span
            data-brand-name="1"
            className="text-[15px] sm:text-base font-bold tracking-[-0.02em] text-[#0B1320] whitespace-nowrap"
          >
            {SITE_CONFIG.name}
          </span>
        </Link>

        {/* Center 5-item Clean Navigation (Desktop >= lg) */}
        <nav
          aria-label="Primary"
          className="hidden lg:flex items-center gap-0.5 xl:gap-2 text-[13px] xl:text-[13.5px] font-medium text-[#475569]"
        >
          <Link
            href={lp("/")}
            onClick={() => handleNavClick("hub", "home", lp("/"))}
            className="whitespace-nowrap rounded-[10px] px-2 xl:px-2.5 py-1.5 hover:bg-[#EEF2F6] hover:text-[#0B1320] transition-colors"
          >
            {t.navAll}
          </Link>

          {/* Platforms Mega-Menu */}
          <div className="relative">
            <button
              type="button"
              data-nav-platforms-trigger="1"
              aria-expanded={openMenu === "platforms"}
              onClick={() =>
                setOpenMenu((prev) => (prev === "platforms" ? "none" : "platforms"))
              }
              className={`inline-flex items-center gap-1 whitespace-nowrap rounded-[10px] px-2 xl:px-2.5 py-1.5 transition-colors ${
                openMenu === "platforms"
                  ? "bg-[#EEF2F6] text-[#0F3D5E] font-semibold"
                  : "hover:bg-[#EEF2F6] hover:text-[#0B1320]"
              }`}
            >
              <span>{labels.platforms}</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform ${
                  openMenu === "platforms" ? "rotate-180 text-[#0F3D5E]" : "text-[#64748B]"
                }`}
              />
            </button>

            {openMenu === "platforms" && (
              <div
                data-nav-platforms-menu="1"
                className="absolute left-1/2 top-full mt-2 w-[730px] max-w-[94vw] -translate-x-1/2 rounded-[16px] border border-[#0B1320]/10 bg-white p-4 shadow-xl"
              >
                <div className="grid grid-cols-3 gap-4">
                  {/* Column 1: MoR (6) */}
                  <div>
                    <p className="mb-2 flex items-center gap-1.5 px-2 text-[10.5px] font-bold uppercase tracking-wider text-[#047857] whitespace-nowrap">
                      <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
                      <span>{labels.morGroup}</span>
                    </p>
                    <ul className="space-y-0.5">
                      {MOR_IDS.map((id) => {
                        const p = PLATFORMS_CORE[id];
                        const href = lp(`/${p.slug}`);
                        return (
                          <li key={id}>
                            <Link
                              href={href}
                              data-track-event="platform_switch"
                              onClick={() => handleNavClick("platform_switch", p.slug, href)}
                              className="flex items-center justify-between gap-2 rounded-[10px] px-2 py-1.5 text-xs hover:bg-[#F5F7FA] transition-colors group"
                            >
                              <span className="font-semibold text-[#0B1320] group-hover:text-[#0F3D5E] truncate">
                                {p.shortName}
                              </span>
                              <span className="font-mono text-[10px] text-[#64748B] whitespace-nowrap">
                                {SHORT_RATE_MAP[id]}
                              </span>
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </div>

                  {/* Column 2: Creator & Membership (7) */}
                  <div>
                    <p className="mb-2 px-2 text-[10.5px] font-bold uppercase tracking-wider text-[#475569] whitespace-nowrap">
                      {labels.creatorGroup}
                    </p>
                    <ul className="space-y-0.5">
                      {CREATOR_IDS.map((id) => {
                        const p = PLATFORMS_CORE[id];
                        const href = lp(`/${p.slug}`);
                        return (
                          <li key={id}>
                            <Link
                              href={href}
                              data-track-event="platform_switch"
                              onClick={() => handleNavClick("platform_switch", p.slug, href)}
                              className="flex items-center justify-between gap-2 rounded-[10px] px-2 py-1.5 text-xs hover:bg-[#F5F7FA] transition-colors group"
                            >
                              <span className="font-semibold text-[#0B1320] group-hover:text-[#0F3D5E] truncate">
                                {p.shortName}
                              </span>
                              <span className="font-mono text-[10px] text-[#64748B] whitespace-nowrap">
                                {SHORT_RATE_MAP[id]}
                              </span>
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </div>

                  {/* Column 3: Direct Processors (2) + Quick Hub Link */}
                  <div className="flex flex-col justify-between">
                    <div>
                      <p className="mb-2 px-2 text-[10.5px] font-bold uppercase tracking-wider text-[#475569] whitespace-nowrap">
                        {labels.directGroup}
                      </p>
                      <ul className="space-y-0.5">
                        {DIRECT_IDS.map((id) => {
                          const p = PLATFORMS_CORE[id];
                          const href = lp(`/${p.slug}`);
                          return (
                            <li key={id}>
                              <Link
                                href={href}
                                data-track-event="platform_switch"
                                onClick={() => handleNavClick("platform_switch", p.slug, href)}
                                className="flex items-center justify-between gap-2 rounded-[10px] px-2 py-1.5 text-xs hover:bg-[#F5F7FA] transition-colors group"
                              >
                                <span className="font-semibold text-[#0B1320] group-hover:text-[#0F3D5E] truncate">
                                  {p.shortName}
                                </span>
                                <span className="font-mono text-[10px] text-[#64748B] whitespace-nowrap">
                                  {SHORT_RATE_MAP[id]}
                                </span>
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    </div>

                    <div className="mt-4 rounded-[12px] bg-[#F5F7FA] p-3 border border-[#0B1320]/[0.06]">
                      <p className="text-[11px] font-semibold text-[#0B1320]">
                        15-Platform Hub
                      </p>
                      <p className="mt-0.5 text-[11px] leading-snug text-[#64748B]">
                        {t.navComparisons} · {SITE_CONFIG.verifiedIsoDate}
                      </p>
                      <Link
                        href={lp("/")}
                        onClick={() => handleNavClick("hub", "compare-all", lp("/"))}
                        className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#0F3D5E] hover:underline"
                      >
                        {t.navAll}
                        <ArrowRight className="h-3 w-3" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Comparisons Dropdown */}
          <div className="relative">
            <button
              type="button"
              data-nav-comparisons-trigger="1"
              aria-expanded={openMenu === "comparisons"}
              onClick={() =>
                setOpenMenu((prev) => (prev === "comparisons" ? "none" : "comparisons"))
              }
              className={`inline-flex items-center gap-1 whitespace-nowrap rounded-[10px] px-2 xl:px-2.5 py-1.5 transition-colors ${
                openMenu === "comparisons"
                  ? "bg-[#EEF2F6] text-[#0F3D5E] font-semibold"
                  : "hover:bg-[#EEF2F6] hover:text-[#0B1320]"
              }`}
            >
              <span>{t.navComparisons}</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform ${
                  openMenu === "comparisons" ? "rotate-180 text-[#0F3D5E]" : "text-[#64748B]"
                }`}
              />
            </button>

            {openMenu === "comparisons" && (
              <div className="absolute left-1/2 top-full mt-2 w-[500px] max-w-[92vw] -translate-x-1/2 rounded-[16px] border border-[#0B1320]/10 bg-white p-3.5 shadow-xl">
                <div className="grid grid-cols-2 gap-1">
                  {COMPARISONS_CORE.map((c) => {
                    const left = PLATFORMS_CORE[c.leftId];
                    const right = PLATFORMS_CORE[c.rightId];
                    const href = lp(`/compare/${c.slug}`);
                    return (
                      <Link
                        key={c.slug}
                        href={href}
                        data-track-event="duel_switch"
                        onClick={() => handleNavClick("duel_switch", c.slug, href)}
                        className="flex items-center justify-between gap-2 rounded-[10px] px-2.5 py-1.5 text-xs font-semibold text-[#0B1320] hover:bg-[#F5F7FA] hover:text-[#0F3D5E] transition-colors"
                      >
                        <span className="truncate">
                          {left.shortName} vs {right.shortName}
                        </span>
                        <ArrowRight className="h-3 w-3 text-[#94A3B8] shrink-0" />
                      </Link>
                    );
                  })}
                </div>
                <div className="mt-2.5 border-t border-[#0B1320]/[0.08] pt-2 px-2 flex justify-end">
                  <Link
                    href={lp("/")}
                    onClick={() => handleNavClick("duel_switch", "all", lp("/"))}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F3D5E] hover:underline"
                  >
                    {labels.allDuels}
                    <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* Free Tools Dropdown */}
          <div className="relative">
            <button
              type="button"
              data-nav-tools-trigger="1"
              aria-expanded={openMenu === "tools"}
              onClick={() =>
                setOpenMenu((prev) => (prev === "tools" ? "none" : "tools"))
              }
              className={`inline-flex items-center gap-1 whitespace-nowrap rounded-[10px] px-2 xl:px-2.5 py-1.5 transition-colors ${
                openMenu === "tools"
                  ? "bg-[#EBF3F9] text-[#0F3D5E] font-semibold"
                  : "hover:bg-[#EEF2F6] hover:text-[#0B1320]"
              }`}
            >
              <span>{labels.freeTools}</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform ${
                  openMenu === "tools" ? "rotate-180 text-[#0F3D5E]" : "text-[#64748B]"
                }`}
              />
            </button>

            {openMenu === "tools" && (
              <div
                data-nav-tools-menu="1"
                className="absolute left-1/2 top-full mt-2 w-[360px] max-w-[92vw] -translate-x-1/2 rounded-[16px] border border-[#0B1320]/10 bg-white p-2.5 shadow-xl"
              >
                <div className="flex items-center justify-between border-b border-[#0B1320]/[0.08] px-2.5 pb-2 mb-1.5 text-[11px] font-medium text-[#64748B]">
                  <span>100% Free · Browser-Local</span>
                  <span>No Signup</span>
                </div>
                <div className="space-y-0.5">
                  {FREE_TOOL_ITEMS.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      data-track-event="free_tool_nav"
                      onClick={() => handleNavClick("free_tool", item.slug, item.href)}
                      className="flex items-start gap-2.5 rounded-[10px] px-2.5 py-2 hover:bg-[#F5F7FA] transition-colors group"
                    >
                      <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-[8px] bg-[#EEF2F6] text-[#0F3D5E] group-hover:bg-[#EBF3F9]">
                        {item.icon === "hub" && <Wrench className="h-3.5 w-3.5" />}
                        {item.icon === "t1" && <ArrowLeftRight className="h-3.5 w-3.5" />}
                        {item.icon === "t2" && <Tag className="h-3.5 w-3.5" />}
                        {item.icon === "t3" && <FileText className="h-3.5 w-3.5" />}
                      </span>
                      <span className="min-w-0">
                        <span className="block text-[13px] font-semibold text-[#0B1320] group-hover:text-[#0F3D5E] leading-snug">
                          {item.title}
                        </span>
                        <span className="block text-[11.5px] text-[#64748B] leading-snug mt-0.5">
                          {item.desc}
                        </span>
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <Link
            href={lp("/methodology")}
            onClick={() => handleNavClick("formulas", "methodology", lp("/methodology"))}
            className="whitespace-nowrap rounded-[10px] px-2 xl:px-2.5 py-1.5 hover:bg-[#EEF2F6] hover:text-[#0B1320] transition-colors"
          >
            {t.navMethodology}
          </Link>
        </nav>

        {/* Right Utility Strip (Currency + Compact Language + PRO + Mobile Hamburger) */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {/* Global Currency Selector */}
          <select
            aria-label={t.displayCurrencyAria}
            data-track-option="currency"
            value={currency}
            onChange={(e) => {
              const next = e.target.value as CurrencyCode;
              setCurrency(next);
              trackTelemetry("tool_option_changed", {
                option_key: "currency_changed",
                option_value: next,
                placement: "header",
              });
            }}
            className="h-8 rounded-[10px] border border-[#0B1320]/10 bg-[#EEF2F6] px-2 font-mono text-xs font-bold text-[#0B1320] hover:border-[#0B1320]/20 focus:border-[#0F3D5E] focus:outline-none cursor-pointer"
          >
            {CURRENCIES.map((c) => (
              <option key={c.code} value={c.code}>
                {c.symbol} {c.code}
              </option>
            ))}
          </select>

          {/* Compact 7-Language Switcher (always short code in trigger to prevent German/French overflow) */}
          <div className="relative">
            <button
              type="button"
              aria-label={t.langSwitcherAria}
              aria-expanded={openMenu === "lang"}
              onClick={() => setOpenMenu((prev) => (prev === "lang" ? "none" : "lang"))}
              className="inline-flex h-8 items-center gap-1 rounded-[10px] border border-[#0B1320]/10 bg-[#EEF2F6] px-2 text-xs font-bold text-[#0B1320] hover:border-[#0B1320]/20 transition-colors whitespace-nowrap"
            >
              <Globe className="h-3.5 w-3.5 text-[#475569] shrink-0" />
              <span>{LOCALE_META[locale].shortLabel}</span>
              <ChevronDown className="h-3 w-3 text-[#64748B] shrink-0" />
            </button>

            {openMenu === "lang" && (
              <div className="absolute right-0 top-full mt-2 w-40 rounded-[12px] border border-[#0B1320]/10 bg-white p-1.5 shadow-xl z-50">
                {SUPPORTED_LOCALES.map((code) => {
                  const active = code === locale;
                  return (
                    <button
                      key={code}
                      type="button"
                      onClick={() => {
                        setOpenMenu("none");
                        setLocale(code);
                      }}
                      className={`flex w-full items-center justify-between rounded-[8px] px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                        active
                          ? "bg-[#EFF6FF] text-[#1D4ED8]"
                          : "text-[#0B1320] hover:bg-[#F5F7FA]"
                      }`}
                    >
                      <span>{LOCALE_META[code].nativeName}</span>
                      <span className="font-mono text-[10px] text-[#64748B]">
                        {LOCALE_META[code].shortLabel}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Subtle PRO Report Trigger */}
          <ProReportButton
            locale={locale}
            contextKey="header"
            variant="header"
            triggerPlacement="header"
          />

          {/* Mobile Hamburger (< lg) */}
          <button
            type="button"
            aria-label={labels.menuAria}
            aria-expanded={mobileDrawerOpen}
            onClick={() => setMobileDrawerOpen((v) => !v)}
            className="inline-flex lg:hidden h-8 w-8 items-center justify-center rounded-[10px] border border-[#0B1320]/10 bg-[#EEF2F6] text-[#0B1320]"
          >
            {mobileDrawerOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer (< lg) */}
      {mobileDrawerOpen && (
        <div className="lg:hidden border-b border-[#0B1320]/10 bg-white shadow-xl max-h-[80vh] overflow-y-auto px-4 py-3 space-y-3">
          <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#0B1320]/[0.08]">
            <Link
              href={lp("/")}
              onClick={() => handleNavClick("hub", "home", lp("/"))}
              className="text-sm font-bold text-[#0F3D5E]"
            >
              {t.navAll}
            </Link>
            <Link
              href={lp("/methodology")}
              onClick={() => handleNavClick("formulas", "methodology", lp("/methodology"))}
              className="text-xs font-semibold text-[#475569] hover:text-[#0B1320]"
            >
              {t.navMethodology}
            </Link>
          </div>

          {/* Collapsible Free Tools */}
          <div>
            <button
              type="button"
              onClick={() =>
                setMobileGroup((g) => (g === "tools" ? null : "tools"))
              }
              className="flex w-full items-center justify-between py-1.5 text-xs font-bold uppercase tracking-wider text-[#0F3D5E]"
            >
              <span>{labels.freeTools} (3)</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform ${
                  mobileGroup === "tools" ? "rotate-180" : ""
                }`}
              />
            </button>
            {mobileGroup === "tools" && (
              <div className="mt-1 grid grid-cols-1 gap-1.5">
                {FREE_TOOL_ITEMS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => handleNavClick("free_tool", item.slug, item.href)}
                    className="rounded-[10px] border border-[#0B1320]/[0.08] bg-[#F5F7FA] px-3 py-2 text-xs font-semibold text-[#0B1320] flex items-center justify-between gap-2 min-h-[44px]"
                  >
                    <span>{item.title}</span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#64748B] shrink-0" />
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Collapsible 15 Platforms */}
          <div className="border-t border-[#0B1320]/[0.08] pt-2">
            <button
              type="button"
              onClick={() =>
                setMobileGroup((g) => (g === "platforms" ? null : "platforms"))
              }
              className="flex w-full items-center justify-between py-1.5 text-xs font-bold uppercase tracking-wider text-[#475569]"
            >
              <span>{labels.platforms} (15)</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform ${
                  mobileGroup === "platforms" ? "rotate-180" : ""
                }`}
              />
            </button>
            {mobileGroup === "platforms" && (
              <div className="mt-1 grid grid-cols-2 gap-1.5">
                {[...MOR_IDS, ...CREATOR_IDS, ...DIRECT_IDS].map((id) => {
                  const p = PLATFORMS_CORE[id];
                  const href = lp(`/${p.slug}`);
                  return (
                    <Link
                      key={id}
                      href={href}
                      onClick={() => handleNavClick("platform_switch", p.slug, href)}
                      className="rounded-[10px] border border-[#0B1320]/[0.08] bg-[#F5F7FA] px-2.5 py-1.5 text-xs font-semibold text-[#0B1320] flex items-center justify-between gap-1"
                    >
                      <span className="truncate">{p.shortName}</span>
                      {p.isMoR && (
                        <span className="text-[9px] font-bold text-[#047857] shrink-0">MoR</span>
                      )}
                    </Link>
                  );
                })}
              </div>
            )}
          </div>

          {/* Collapsible 13 Comparisons */}
          <div className="border-t border-[#0B1320]/[0.08] pt-2">
            <button
              type="button"
              onClick={() =>
                setMobileGroup((g) => (g === "comparisons" ? null : "comparisons"))
              }
              className="flex w-full items-center justify-between py-1.5 text-xs font-bold uppercase tracking-wider text-[#475569]"
            >
              <span>{t.navComparisons} (13)</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform ${
                  mobileGroup === "comparisons" ? "rotate-180" : ""
                }`}
              />
            </button>
            {mobileGroup === "comparisons" && (
              <div className="mt-1 grid grid-cols-1 gap-1">
                {COMPARISONS_CORE.map((c) => {
                  const left = PLATFORMS_CORE[c.leftId];
                  const right = PLATFORMS_CORE[c.rightId];
                  const href = lp(`/compare/${c.slug}`);
                  return (
                    <Link
                      key={c.slug}
                      href={href}
                      onClick={() => handleNavClick("duel_switch", c.slug, href)}
                      className="rounded-[10px] bg-[#F5F7FA] px-2.5 py-1.5 text-xs font-semibold text-[#0B1320]"
                    >
                      {left.shortName} vs {right.shortName}
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
          {/* Mobile PRO Report Trigger */}
          <div className="border-t border-[#0B1320]/[0.08] pt-2.5">
            <ProReportButton
              locale={locale}
              contextKey="header_mobile"
              variant="contextual"
              triggerPlacement="header"
            />
          </div>
        </div>
      )}
    </header>
  );
}
