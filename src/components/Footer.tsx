"use client";

import Link from "next/link";
import { SITE_CONFIG } from "@/lib/site";
import { PLATFORMS_CORE, STANDALONE_PLATFORMS_CORE } from "@/data/platformsCore";
import { COMPARISONS_CORE } from "@/data/comparisonsCore";
import { useLanguage } from "@/lib/i18n";
import { openConsentPreferences } from "@/lib/consent";
import { formatCookieSettingsLabel } from "@/components/ConsentBanner";

export function Footer() {
  const { locale, lp, t } = useLanguage();

  return (
    <footer className="mt-20 border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <p className="text-base font-extrabold text-slate-950">{SITE_CONFIG.name}</p>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{t.footerDesc}</p>
            <p className="mt-3 text-xs font-medium text-emerald-700">
              {t.footerVerified} · <span className="font-mono">{SITE_CONFIG.verifiedIsoDate}</span>
            </p>
          </div>

          <div className="lg:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-900">
              {t.footerCalcHead}
            </h3>
            <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-slate-600">
              {STANDALONE_PLATFORMS_CORE.map((p) => (
                <li key={p.id}>
                  <Link href={lp(`/${p.slug}`)} className="hover:text-emerald-700 transition-colors">
                    {p.shortName} {t.footerFeeSuffix}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-900">
              {t.footerCompHead}
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              {COMPARISONS_CORE.map((c) => {
                const left = PLATFORMS_CORE[c.leftId];
                const right = PLATFORMS_CORE[c.rightId];
                return (
                  <li key={c.slug}>
                    <Link
                      href={lp(`/compare/${c.slug}`)}
                      className="hover:text-emerald-700 transition-colors"
                    >
                      {left.shortName} vs {right.shortName}
                      {t.footerCompareSuffix ? ` ${t.footerCompareSuffix}` : ""}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-900">
              {t.footerTrustHead}
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              <li>
                <Link href={lp("/methodology")} className="hover:text-emerald-700 transition-colors">
                  {t.footerMethodology}
                </Link>
              </li>
              <li>
                <Link href={lp("/about")} className="hover:text-emerald-700 transition-colors">
                  {t.footerAbout}
                </Link>
              </li>
              <li>
                <Link href={lp("/contact")} className="hover:text-emerald-700 transition-colors">
                  {t.footerContact}
                </Link>
              </li>
              <li>
                <Link href={lp("/privacy-policy")} className="hover:text-emerald-700 transition-colors">
                  {t.footerPrivacy}
                </Link>
              </li>
              <li>
                <Link href={lp("/terms")} className="hover:text-emerald-700 transition-colors">
                  {t.footerTerms}
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => openConsentPreferences()}
                  className="text-left hover:text-emerald-700 transition-colors"
                >
                  {formatCookieSettingsLabel(locale)}
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-100 pt-6 text-xs text-slate-500 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p>{t.footerDisclaimer}</p>
          <p>
            {t.footerNotAffiliated} {t.footerRankingDisclosure}
          </p>
        </div>
      </div>
    </footer>
  );
}
