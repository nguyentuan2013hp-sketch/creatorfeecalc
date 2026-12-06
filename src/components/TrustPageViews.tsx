"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronRight,
  Copy,
  ExternalLink,
  FileText,
  Info,
  Lock,
  Mail,
  ShieldCheck,
} from "lucide-react";
import { SITE_CONFIG } from "@/lib/site";
import { PLATFORMS } from "@/data/platforms";
import { COMPARISONS } from "@/data/comparisons";
import { getLocalizedPlatform } from "@/data/locales";
import { TRUST_COPY, type TrustTab } from "@/data/locales/trust";
import { localizePath, type Locale } from "@/lib/locales";
import { useLanguage } from "@/lib/i18n";

function TrustPageShell({
  activeTab,
  maxWidth = "max-w-5xl",
  badge,
  title,
  subtitle,
  locale,
  children,
}: {
  activeTab: TrustTab;
  maxWidth?: string;
  badge: string;
  title: string;
  subtitle: string;
  locale: Locale;
  children: ReactNode;
}) {
  const tc = TRUST_COPY[locale] ?? TRUST_COPY.en;
  const lp = (path: string) => localizePath(path, locale);

  const navItems: { id: TrustTab; href: string; label: string }[] = [
    { id: "methodology", href: "/methodology", label: tc.nav.methodology },
    { id: "about", href: "/about", label: tc.nav.about },
    { id: "contact", href: "/contact", label: tc.nav.contact },
    { id: "privacy", href: "/privacy-policy", label: tc.nav.privacy },
    { id: "terms", href: "/terms", label: tc.nav.terms },
  ];

  const activeLabel = navItems.find((n) => n.id === activeTab)?.label ?? title;

  return (
    <div className={`mx-auto ${maxWidth} px-4 py-8 sm:px-6 sm:py-10 space-y-8`}>
      {/* Top Breadcrumb + Sub-Nav */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <nav className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
            <Link href={lp("/")} className="hover:text-slate-900 transition-colors">
              {tc.homeCrumb}
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="font-semibold text-slate-900">{activeLabel}</span>
          </nav>

          <Link
            href={lp("/#compare-all")}
            className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            {tc.backToHub}
          </Link>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {navItems.map((item) => {
            const active = item.id === activeTab;
            return (
              <Link
                key={item.id}
                href={lp(item.href)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                  active
                    ? "bg-slate-900 text-white shadow-sm"
                    : "border border-slate-200 bg-white text-slate-600 hover:border-emerald-400 hover:text-emerald-700"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
      </div>

      {/* Hero Header Card */}
      <header className="rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-7 shadow-sm space-y-2.5">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-0.5 text-xs font-semibold text-emerald-800">
          {badge}
        </span>
        <h1 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
          {title}
        </h1>
        <p className="max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base">{subtitle}</p>
      </header>

      {children}
    </div>
  );
}

export function MethodologyPageView({ locale: explicitLocale }: { locale?: Locale } = {}) {
  const { locale: ctxLocale } = useLanguage();
  const locale = explicitLocale ?? ctxLocale;
  const lp = (path: string) => localizePath(path, locale);
  const tc = TRUST_COPY[locale] ?? TRUST_COPY.en;
  const m = tc.methodology;
  const platforms = Object.values(PLATFORMS);
  const platformCount = platforms.length;

  return (
    <TrustPageShell
      activeTab="methodology"
      maxWidth="max-w-6xl"
      badge={m.badge}
      title={m.title}
      subtitle={m.subtitle(platformCount)}
      locale={locale}
    >
      {/* 2x2 Formula Grid */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <BookOpen className="h-5 w-5 text-emerald-600" />
          <h2 className="text-xl font-extrabold text-slate-950">{m.coreHeading}</h2>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {m.formulas.map((f) => (
            <div
              key={f.num}
              className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm space-y-3"
            >
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-6 w-7 items-center justify-center rounded-md bg-emerald-50 font-mono text-xs font-bold text-emerald-700">
                  {f.num}
                </span>
                <h3 className="text-base font-bold text-slate-950">{f.title}</h3>
              </div>
              <div className="rounded-xl bg-slate-950 px-3.5 py-2.5 font-mono text-xs text-emerald-300">
                {f.expr}
              </div>
              <p className="text-sm leading-relaxed text-slate-600">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 15-Platform Official Schedule Table */}
      <section className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-xl font-extrabold text-slate-950">
              {m.tableHeading(platformCount)}
            </h2>
            <p className="mt-1 text-sm text-slate-600">{m.tableSub}</p>
          </div>
          <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800">
            {m.continuouslyAudited}
          </span>
        </div>

        <div className="overflow-x-auto rounded-xl border border-slate-200/80">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/90 text-xs uppercase tracking-wide text-slate-500">
                <th className="py-3 pl-4 pr-3 font-semibold">{m.colPlatform}</th>
                <th className="py-3 px-3 font-semibold">{m.colMonthlyPlan}</th>
                <th className="py-3 px-3 font-semibold">{m.colHeadlineRate}</th>
                <th className="py-3 px-3 font-semibold">{m.colTaxMor}</th>
                <th className="py-3 pl-3 pr-4 text-right font-semibold">{m.colOfficialSource}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {platforms.map((p) => {
                const locMeta = getLocalizedPlatform(p.id, locale);
                return (
                  <tr key={p.id} className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-3 pl-4 pr-3 font-bold text-slate-900">
                      <Link href={lp(`/${p.slug}`)} className="hover:text-emerald-700 hover:underline">
                        {p.name}
                      </Link>
                    </td>
                    <td className="py-3 px-3 font-mono text-xs font-semibold text-slate-700">
                      <span className="rounded-md bg-slate-100 px-2 py-0.5">
                        {p.monthlyPlanLabel}
                      </span>
                    </td>
                    <td className="py-3 px-3 text-slate-700">{locMeta.headlineRate}</td>
                    <td className="py-3 px-3">
                      {p.isMoR ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
                          <ShieldCheck className="h-3 w-3" />
                          {m.fullMor}
                        </span>
                      ) : (
                        <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-600">
                          {m.sellerOptional}
                        </span>
                      )}
                    </td>
                    <td className="py-3 pl-3 pr-4 text-right">
                      <a
                        href={p.officialUrl}
                        target="_blank"
                        rel="noopener noreferrer nofollow"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 hover:underline"
                      >
                        {m.official}
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </TrustPageShell>
  );
}

export function AboutPageView({ locale: explicitLocale }: { locale?: Locale } = {}) {
  const { locale: ctxLocale } = useLanguage();
  const locale = explicitLocale ?? ctxLocale;
  const lp = (path: string) => localizePath(path, locale);
  const tc = TRUST_COPY[locale] ?? TRUST_COPY.en;
  const a = tc.about;
  const platformCount = Object.keys(PLATFORMS).length;
  const compCount = COMPARISONS.length;
  const pillarIcons = [ShieldCheck, Lock, CheckCircle2];

  return (
    <TrustPageShell
      activeTab="about"
      maxWidth="max-w-5xl"
      badge={a.badge}
      title={a.title(SITE_CONFIG.name)}
      subtitle={a.subtitle(SITE_CONFIG.name)}
      locale={locale}
    >
      {/* 4-Stat Strip */}
      <section className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {[
          { val: String(platformCount), label: a.statPlatforms },
          { val: String(compCount), label: a.statComparisons },
          { val: "100%", label: a.statPrivate },
          { val: "$0", label: a.statFree },
        ].map((s) => (
          <div
            key={s.label}
            className="rounded-2xl border border-slate-200/90 bg-white p-5 text-center shadow-sm"
          >
            <p className="font-mono text-2xl font-extrabold text-emerald-700 sm:text-3xl">
              {s.val}
            </p>
            <p className="mt-1 text-xs font-semibold text-slate-600">{s.label}</p>
          </div>
        ))}
      </section>

      {/* 3 Pillars */}
      <section className="grid gap-5 md:grid-cols-3">
        {a.pillars.map((p, idx) => {
          const Icon = pillarIcons[idx] ?? ShieldCheck;
          return (
            <div
              key={p.title}
              className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm space-y-3"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                <Icon className="h-5 w-5" />
              </span>
              <h2 className="text-base font-bold text-slate-950">{p.title}</h2>
              <p className="text-sm leading-relaxed text-slate-600">{p.body}</p>
            </div>
          );
        })}
      </section>

      {/* Bottom CTA Card */}
      <section className="rounded-2xl border border-emerald-200/80 bg-emerald-50/55 p-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-base font-bold text-slate-950">{a.ctaTitle}</h2>
          <p className="mt-1 text-sm text-slate-600">{a.ctaSub}</p>
        </div>
        <div className="flex flex-wrap gap-2.5 shrink-0">
          <Link
            href={lp("/methodology")}
            className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-xs font-bold text-white hover:bg-slate-800 transition-colors"
          >
            {a.ctaMethodology}
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <Link
            href={lp("/contact")}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-800 hover:border-emerald-400 hover:text-emerald-700 transition-colors"
          >
            {a.ctaContact}
          </Link>
        </div>
      </section>
    </TrustPageShell>
  );
}

export function ContactPageView({ locale: explicitLocale }: { locale?: Locale } = {}) {
  const { locale: ctxLocale } = useLanguage();
  const locale = explicitLocale ?? ctxLocale;
  const tc = TRUST_COPY[locale] ?? TRUST_COPY.en;
  const c = tc.contact;
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.contactEmail);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <TrustPageShell
      activeTab="contact"
      maxWidth="max-w-5xl"
      badge={c.badge}
      title={c.title}
      subtitle={c.subtitle}
      locale={locale}
    >
      <div className="grid gap-6 md:grid-cols-12">
        <div className="md:col-span-7 rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm flex flex-col justify-between space-y-5">
          <div className="flex items-start gap-4">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 shrink-0">
              <Mail className="h-5 w-5" />
            </span>
            <div className="space-y-2.5 min-w-0">
              <h2 className="text-lg font-bold text-slate-950">{c.teamTitle}</h2>
              <p className="text-sm leading-relaxed text-slate-600">{c.teamDesc}</p>
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={`mailto:${SITE_CONFIG.contactEmail}`}
                  className="inline-flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50/70 px-4 py-2.5 font-mono text-sm font-bold text-emerald-800 hover:bg-emerald-100 transition-colors break-all"
                >
                  {SITE_CONFIG.contactEmail}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs font-semibold text-slate-700 hover:border-emerald-400 hover:text-emerald-700 transition-colors"
                >
                  {copiedEmail ? (
                    <Check className="h-3.5 w-3.5 text-emerald-600" />
                  ) : (
                    <Copy className="h-3.5 w-3.5 text-slate-400" />
                  )}
                  {copiedEmail ? c.copiedEmail : c.copyEmail}
                </button>
              </div>
            </div>
          </div>

          <p className="border-t border-slate-100 pt-4 text-xs text-slate-500">{c.teamFooter}</p>
        </div>

        <div className="md:col-span-5 rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm space-y-4">
          <div className="flex items-center gap-2">
            <Info className="h-5 w-5 text-emerald-600" />
            <h2 className="text-base font-bold text-slate-950">{c.checklistTitle}</h2>
          </div>
          <ul className="space-y-3 text-sm text-slate-700">
            {c.checklist.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </TrustPageShell>
  );
}

export function PrivacyPolicyPageView({ locale: explicitLocale }: { locale?: Locale } = {}) {
  const { locale: ctxLocale } = useLanguage();
  const locale = explicitLocale ?? ctxLocale;
  const tc = TRUST_COPY[locale] ?? TRUST_COPY.en;
  const p = tc.privacy;
  const sections = p.sections(SITE_CONFIG.name, SITE_CONFIG.contactEmail);

  return (
    <TrustPageShell
      activeTab="privacy"
      maxWidth="max-w-4xl"
      badge={p.badge}
      title={p.title}
      subtitle={p.subtitle}
      locale={locale}
    >
      <div className="space-y-4">
        {sections.map((s) => (
          <section
            key={s.num}
            className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm space-y-2"
          >
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-6 w-7 items-center justify-center rounded-md bg-slate-100 font-mono text-xs font-bold text-slate-700">
                {s.num}
              </span>
              <h2 className="text-base font-bold text-slate-950">{s.title}</h2>
            </div>
            <p className="pl-9 text-sm leading-relaxed text-slate-600">{s.body}</p>
          </section>
        ))}
      </div>
    </TrustPageShell>
  );
}

export function TermsPageView({ locale: explicitLocale }: { locale?: Locale } = {}) {
  const { locale: ctxLocale } = useLanguage();
  const locale = explicitLocale ?? ctxLocale;
  const tc = TRUST_COPY[locale] ?? TRUST_COPY.en;
  const tm = tc.terms;
  const sections = tm.sections(SITE_CONFIG.name);

  return (
    <TrustPageShell
      activeTab="terms"
      maxWidth="max-w-4xl"
      badge={tm.badge}
      title={tm.title}
      subtitle={tm.subtitle}
      locale={locale}
    >
      <div className="space-y-4">
        {sections.map((s) => (
          <section
            key={s.num}
            className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm space-y-2"
          >
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-6 w-7 items-center justify-center rounded-md bg-slate-100 font-mono text-xs font-bold text-slate-700">
                {s.num}
              </span>
              <h2 className="text-base font-bold text-slate-950">{s.title}</h2>
            </div>
            <p className="pl-9 text-sm leading-relaxed text-slate-600">{s.body}</p>
          </section>
        ))}

        <div className="rounded-2xl border border-slate-200/80 bg-slate-50 p-5 flex items-center gap-3 text-xs text-slate-600">
          <FileText className="h-4 w-4 text-slate-400 shrink-0" />
          <span>{tm.questionsFooter(SITE_CONFIG.contactEmail)}</span>
        </div>
      </div>
    </TrustPageShell>
  );
}
