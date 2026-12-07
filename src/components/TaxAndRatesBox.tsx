"use client";

import { useState } from "react";
import {
  Check,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Receipt,
  RefreshCw,
  ShieldAlert,
  ShieldCheck,
} from "lucide-react";
import { ALL_PLATFORM_IDS, formatCurrency, type PlatformId } from "@/lib/fees";
import { PLATFORMS_CORE } from "@/data/platformsCore";
import { getLocalizedTaxRegion } from "@/data/locales/feesI18n";
import { formatTaxModeNotice, formatCompareMorComplianceNote } from "@/data/locales/uiHelpers";
import {
  formatAllSchedulesBtn,
  formatOpenPlatformOfficialBtn,
  formatRatesBaselineStatus,
  formatRatesSyncedStatus,
  formatTaxPerOrderLabel,
} from "@/data/locales/formatters";
import { LOCALE_META, type Locale } from "@/lib/locales";
import { useLanguage } from "@/lib/i18n";
import { useCurrency } from "@/lib/currency";
import { useRates, type TaxRegionCode } from "@/lib/rates";

const QUICK_REGIONS: Exclude<TaxRegionCode, "CUSTOM">[] = [
  "NONE",
  "US_AVG",
  "EU_AVG",
  "UK",
  "JP",
];

interface TaxPreviewData {
  listPrice: number;
  buyerPaysPerSale: number;
  taxPerSale: number;
  monthlyTax: number;
  isMoR?: boolean;
}

interface Props {
  variant?: "sidebar" | "panel";
  platformId?: PlatformId;
  locale?: Locale;
  localizedHeadlines?: Partial<Record<PlatformId, string>>;
  preview?: TaxPreviewData;
  compareMorNote?: {
    leftName: string;
    leftIsMoR: boolean;
    rightName: string;
    rightIsMoR: boolean;
  };
}

export function TaxAndRatesBox({
  variant = "sidebar",
  platformId,
  locale: explicitLocale,
  localizedHeadlines,
  preview,
  compareMorNote,
}: Props) {
  const { locale: ctxLocale, t } = useLanguage();
  const locale = explicitLocale ?? ctxLocale;
  const { currency, formatLocal } = useCurrency();
  const {
    taxRegions,
    platformRates,
    registryVersion,
    verifiedAt,
    syncedAt,
    status,
    taxRegion,
    setTaxRegion,
    taxRatePct,
    setCustomTaxRate,
    taxPricingMode,
    setTaxPricingMode,
    refreshLatestRates,
  } = useRates();

  const [justRefreshed, setJustRefreshed] = useState(false);
  const [directoryOpen, setDirectoryOpen] = useState(false);
  const [sidebarExpanded, setSidebarExpanded] = useState(false);
  const [customDraft, setCustomDraft] = useState<string | null>(null);

  const isLoading = status === "loading";
  const showLocal = currency !== "USD";

  const handleRefresh = async () => {
    const ok = await refreshLatestRates();
    if (ok) {
      setJustRefreshed(true);
      window.setTimeout(() => setJustRefreshed(false), 2400);
    }
  };

  const formattedSyncTime = syncedAt
    ? new Date(syncedAt).toLocaleTimeString(LOCALE_META[locale].intlLocale, {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      })
    : null;

  const getRegionDisplay = (item: (typeof taxRegions)[number]) =>
    getLocalizedTaxRegion(item, locale);

  const getPlatformHeadline = (id: PlatformId) => {
    const snap = platformRates[id];
    if (locale === "zh" && snap?.headlineZh) return snap.headlineZh;
    if (locale === "en" && snap?.headlineEn) return snap.headlineEn;
    return localizedHeadlines?.[id] || snap?.headlineEn || PLATFORMS_CORE[id].headlineRate;
  };

  const currentPlatformMeta = platformId ? PLATFORMS_CORE[platformId] : null;
  const currentPlatformSnap = platformId ? platformRates[platformId] : undefined;

  const statusBadge =
    status === "synced" ? (
      <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-700">
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
        {formatRatesSyncedStatus(locale, `${registryVersion} · ${verifiedAt}`, formattedSyncTime)}
      </span>
    ) : status === "loading" ? (
      <span className="inline-flex items-center gap-1 text-[11px] font-medium text-amber-700">
        <span className="h-1.5 w-1.5 rounded-full bg-amber-500 animate-pulse" />
        {t.taxSyncingStatus}
      </span>
    ) : status === "error" ? (
      <span className="inline-flex items-center gap-1 text-[11px] font-medium text-rose-700">
        <span className="h-1.5 w-1.5 rounded-full bg-rose-500" />
        {t.taxSyncErrorStatus}
      </span>
    ) : (
      <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-500">
        <span className="h-1.5 w-1.5 rounded-full bg-slate-400" />
        {formatRatesBaselineStatus(locale, `${registryVersion} · ${verifiedAt}`)}
      </span>
    );

  const displayedInputVal = customDraft !== null ? customDraft : String(taxRatePct);

  const activeRegionLabel = (() => {
    if (taxRatePct <= 0) return t.taxFreeShortLabel;
    const modeTag = taxPricingMode === "inclusive" ? t.taxInclShortTag : t.taxPlusShortTag;
    if (taxRegion !== "CUSTOM") {
      const found = taxRegions.find((r) => r.code === taxRegion);
      if (found) {
        const localized = getRegionDisplay(found);
        return `${localized.short} (${modeTag})`;
      }
    }
    return `${taxRatePct}% (${modeTag})`;
  })();

  const regionSelector = (
    <div className="space-y-2">
      {/* Quick Region Pills */}
      <div className="flex flex-wrap gap-1">
        {QUICK_REGIONS.map((code) => {
          const item = taxRegions.find((r) => r.code === code);
          if (!item) return null;
          const localized = getRegionDisplay(item);
          const active = taxRegion === code;
          return (
            <button
              key={code}
              type="button"
              onClick={() => {
                setCustomDraft(null);
                setTaxRegion(code);
              }}
              className={`rounded-lg border px-2 py-1 text-[11px] font-semibold transition-all ${
                active
                  ? "border-emerald-600 bg-emerald-600 text-white shadow-sm"
                  : "border-slate-200 bg-white text-slate-700 hover:border-emerald-400 hover:text-emerald-700"
              }`}
            >
              {localized.short}
            </button>
          );
        })}
      </div>

      {/* Full Region Dropdown + Custom % Input */}
      <div className="grid grid-cols-12 gap-2">
        <select
          aria-label={t.taxRegionAria}
          value={taxRegion}
          onChange={(e) => {
            setCustomDraft(null);
            setTaxRegion(e.target.value as TaxRegionCode);
          }}
          className="col-span-8 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-800 focus:border-emerald-500 focus:outline-none"
        >
          {taxRegions.map((r) => {
            const localized = getRegionDisplay(r);
            return (
              <option key={r.code} value={r.code}>
                {localized.name} ({r.ratePct}%)
              </option>
            );
          })}
          <option value="CUSTOM">{t.taxCustomRateOpt}</option>
        </select>

        <div className="relative col-span-4">
          <input
            aria-label={t.taxCustomPctAria}
            type="number"
            min={0}
            max={35}
            step="0.1"
            value={displayedInputVal}
            onChange={(e) => {
              setCustomDraft(e.target.value);
              const parsed = parseFloat(e.target.value);
              if (Number.isFinite(parsed)) {
                setCustomTaxRate(parsed);
              } else if (e.target.value === "") {
                setCustomTaxRate(0);
              }
            }}
            onBlur={() => setCustomDraft(null)}
            className="w-full rounded-lg border border-slate-200 bg-white py-1.5 pl-2.5 pr-6 font-mono text-xs font-bold text-slate-900 focus:border-emerald-500 focus:outline-none"
          />
          <span className="pointer-events-none absolute inset-y-0 right-2 flex items-center font-mono text-xs font-semibold text-slate-400">
            %
          </span>
        </div>
      </div>

      {/* Tax Pricing Mode Toggle */}
      <div className="grid grid-cols-2 rounded-lg bg-slate-200/70 p-0.5 text-[11px] font-semibold">
        <button
          type="button"
          onClick={() => setTaxPricingMode("exclusive")}
          className={`rounded-md py-1.5 px-2 transition-all ${
            taxPricingMode === "exclusive"
              ? "bg-white text-slate-950 shadow-sm"
              : "text-slate-600 hover:text-slate-900"
          }`}
        >
          {t.taxModeExclusiveBtn}
        </button>
        <button
          type="button"
          onClick={() => setTaxPricingMode("inclusive")}
          className={`rounded-md py-1.5 px-2 transition-all ${
            taxPricingMode === "inclusive"
              ? "bg-white text-slate-950 shadow-sm"
              : "text-slate-600 hover:text-slate-900"
          }`}
        >
          {t.taxModeInclusiveBtn}
        </button>
      </div>
    </div>
  );

  const directorySection = (
    <div className="border-t border-slate-200/80 pt-2.5">
      <button
        type="button"
        onClick={() => setDirectoryOpen((v) => !v)}
        className="flex w-full items-center justify-between gap-2 text-left text-[11px] font-semibold text-slate-700 hover:text-emerald-700 transition-colors"
      >
        <span>{formatAllSchedulesBtn(locale, ALL_PLATFORM_IDS.length)}</span>
        {directoryOpen ? (
          <ChevronUp className="h-3.5 w-3.5 shrink-0 text-slate-400" />
        ) : (
          <ChevronDown className="h-3.5 w-3.5 shrink-0 text-slate-400" />
        )}
      </button>

      {directoryOpen && (
        <div className="mt-2.5 max-h-60 overflow-y-auto divide-y divide-slate-100 rounded-lg border border-slate-200 bg-white">
          {ALL_PLATFORM_IDS.map((id) => {
            const meta = PLATFORMS_CORE[id];
            const snap = platformRates[id];
            const headline = getPlatformHeadline(id);
            const officialUrl = snap?.officialUrl || meta.officialUrl;
            const isMor = snap ? snap.isMoR : meta.isMoR;
            const rowVerified = snap?.verifiedDate || verifiedAt;

            return (
              <div
                key={id}
                className="flex items-center justify-between gap-2 px-2.5 py-2 text-[11px] hover:bg-slate-50/80"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="font-bold text-slate-900 truncate">{meta.name}</span>
                    {isMor ? (
                      <span className="rounded bg-emerald-50 px-1 py-0.5 text-[9px] font-semibold text-emerald-700 shrink-0">
                        MoR
                      </span>
                    ) : (
                      <span className="rounded bg-slate-100 px-1 py-0.5 text-[9px] font-semibold text-slate-500 shrink-0">
                        {t.selfTaxShort}
                      </span>
                    )}
                  </div>
                  <p className="text-[10px] text-slate-500 truncate">
                    {headline} · {t.taxVerifiedBadge} ({rowVerified})
                  </p>
                </div>
                <a
                  href={officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-partner={id}
                  className="inline-flex items-center gap-0.5 rounded-md border border-slate-200 bg-slate-50 px-2 py-1 text-[10px] font-semibold text-emerald-700 hover:border-emerald-400 hover:bg-emerald-50 transition-colors shrink-0"
                >
                  {t.officialShort}
                  <ExternalLink className="h-2.5 w-2.5" />
                </a>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );

  // COMPACT ACCORDION SIDEBAR VARIANT (HubComparator left rail)
  if (variant === "sidebar") {
    const isExpanded = sidebarExpanded || taxRatePct > 0;
    return (
      <div className="rounded-xl border border-emerald-200/80 bg-emerald-50/35 p-3 space-y-2">
        <div className="flex items-center justify-between gap-1.5">
          <button
            type="button"
            onClick={() => setSidebarExpanded((v) => !v)}
            className="flex min-w-0 flex-1 items-center gap-1.5 text-left text-xs font-bold text-slate-900 hover:text-emerald-800 transition-colors"
          >
            <Receipt className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
            <span className="truncate">{t.taxSidebarTitle}</span>
            <span
              className={`rounded-md px-1.5 py-0.5 font-mono text-[10px] font-semibold shrink-0 ${
                taxRatePct > 0
                  ? "bg-emerald-600 text-white"
                  : "bg-white border border-slate-200 text-slate-600"
              }`}
            >
              {activeRegionLabel}
            </span>
            {isExpanded ? (
              <ChevronUp className="h-3.5 w-3.5 text-slate-400 shrink-0 ml-auto" />
            ) : (
              <ChevronDown className="h-3.5 w-3.5 text-slate-400 shrink-0 ml-auto" />
            )}
          </button>

          <button
            type="button"
            onClick={handleRefresh}
            disabled={isLoading}
            className="inline-flex items-center gap-1 rounded-lg border border-emerald-300 bg-white px-2 py-1 text-[10px] font-bold text-emerald-800 shadow-xs hover:border-emerald-500 hover:bg-emerald-50 disabled:opacity-60 transition-colors shrink-0"
            title={t.taxRefreshTitleAttr}
          >
            {justRefreshed ? (
              <Check className="h-3 w-3 text-emerald-600" />
            ) : (
              <RefreshCw
                className={`h-3 w-3 text-emerald-600 ${isLoading ? "animate-spin" : ""}`}
              />
            )}
            {justRefreshed ? t.taxUpdatedShort : t.taxRefreshShort}
          </button>
        </div>

        {/* Quick 1-row region pills always accessible even when collapsed */}
        {!isExpanded && (
          <div className="flex flex-wrap items-center justify-between gap-1 pt-0.5">
            <div className="flex flex-wrap gap-1">
              {QUICK_REGIONS.map((code) => {
                const item = taxRegions.find((r) => r.code === code);
                if (!item) return null;
                const localized = getRegionDisplay(item);
                const active = taxRegion === code;
                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => {
                      setCustomDraft(null);
                      setTaxRegion(code);
                    }}
                    className={`rounded-md border px-1.5 py-0.5 text-[10px] font-semibold transition-all ${
                      active
                        ? "border-emerald-600 bg-emerald-600 text-white"
                        : "border-slate-200 bg-white text-slate-600 hover:border-emerald-400"
                    }`}
                  >
                    {localized.short}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {isExpanded && (
          <div className="space-y-2.5 pt-1 border-t border-emerald-100/90">
            <div className="flex items-center justify-between gap-2">{statusBadge}</div>

            {regionSelector}

            {taxRatePct > 0 && (
              <div className="rounded-lg border border-amber-200/80 bg-amber-50/80 px-2.5 py-1.5 text-[11px] leading-relaxed text-amber-950">
                <p>{formatTaxModeNotice(locale, taxRatePct, taxPricingMode)}</p>
              </div>
            )}

            {directorySection}
          </div>
        )}
      </div>
    );
  }

  const morNoteObj =
    compareMorNote && taxRatePct > 0
      ? formatCompareMorComplianceNote(
          locale,
          compareMorNote.leftName,
          compareMorNote.leftIsMoR,
          compareMorNote.rightName,
          compareMorNote.rightIsMoR,
          taxRatePct
        )
      : null;

  // PANEL VARIANT (PlatformCalculator & CompareCalculator)
  return (
    <div className="rounded-2xl border border-emerald-200/80 bg-gradient-to-br from-emerald-50/40 via-white to-white p-5 shadow-sm space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div>
          <div className="flex items-center gap-1.5 text-sm font-bold text-slate-950">
            <Receipt className="h-4 w-4 text-emerald-600" />
            <span>{t.taxPanelTitle}</span>
          </div>
          <div className="mt-1">{statusBadge}</div>
        </div>

        <button
          type="button"
          onClick={handleRefresh}
          disabled={isLoading}
          className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-300 bg-emerald-600 px-3.5 py-2 text-xs font-bold text-white shadow-sm hover:bg-emerald-700 disabled:opacity-60 transition-colors"
        >
          {justRefreshed ? (
            <Check className="h-3.5 w-3.5" />
          ) : (
            <RefreshCw className={`h-3.5 w-3.5 ${isLoading ? "animate-spin" : ""}`} />
          )}
          {justRefreshed ? t.taxSyncedFull : t.taxRefreshFull}
        </button>
      </div>

      {/* Current Platform Verified Rate Strip (on single platform calculator) */}
      {currentPlatformMeta && (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200/80 bg-white px-3.5 py-2.5 text-xs">
          <div className="flex flex-wrap items-center gap-2 min-w-0">
            {currentPlatformMeta.isMoR ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-bold text-emerald-800">
                <ShieldCheck className="h-3.5 w-3.5" />
                {t.taxMorCompliance}
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-[11px] font-bold text-amber-900">
                <ShieldAlert className="h-3.5 w-3.5" />
                {t.taxSellerFilesCompliance}
              </span>
            )}
            <span className="font-mono font-semibold text-slate-700">
              {getPlatformHeadline(currentPlatformMeta.id)}
            </span>
          </div>
          <a
            href={currentPlatformSnap?.officialUrl || currentPlatformMeta.officialUrl}
            target="_blank"
            rel="noopener noreferrer nofollow"
            className="inline-flex items-center gap-1 rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-800 hover:bg-emerald-100 transition-colors shrink-0"
          >
            {formatOpenPlatformOfficialBtn(locale, currentPlatformMeta.shortName)}
            <ExternalLink className="h-3 w-3" />
          </a>
        </div>
      )}

      {regionSelector}

      {/* Tax Preview Cards (when buyer tax > 0) */}
      {preview && taxRatePct > 0 && (
        <div className="grid gap-2.5 sm:grid-cols-3">
          <div className="rounded-xl border border-slate-200/80 bg-white px-3.5 py-2.5">
            <p className="text-[11px] font-medium text-slate-500">{t.taxBuyerPaysOrder}</p>
            <p className="mt-0.5 font-mono text-base font-extrabold text-slate-950 tabular-nums">
              {formatCurrency(preview.buyerPaysPerSale)}
            </p>
            {showLocal && (
              <p className="font-mono text-[11px] text-slate-500 tabular-nums">
                ≈ {formatLocal(preview.buyerPaysPerSale)}
              </p>
            )}
          </div>

          <div className="rounded-xl border border-amber-200/80 bg-amber-50/60 px-3.5 py-2.5">
            <p className="text-[11px] font-medium text-amber-900">
              {formatTaxPerOrderLabel(locale, taxRatePct)}
            </p>
            <p className="mt-0.5 font-mono text-base font-extrabold text-amber-950 tabular-nums">
              {formatCurrency(preview.taxPerSale)}
            </p>
            {showLocal && (
              <p className="font-mono text-[11px] text-amber-800/80 tabular-nums">
                ≈ {formatLocal(preview.taxPerSale)}
              </p>
            )}
          </div>

          <div className="rounded-xl border border-slate-200/80 bg-white px-3.5 py-2.5">
            <p className="text-[11px] font-medium text-slate-500">
              {preview.isMoR ? t.taxMonthlyMorRemits : t.taxMonthlySelfFile}
            </p>
            <p className="mt-0.5 font-mono text-base font-extrabold text-slate-950 tabular-nums">
              {formatCurrency(preview.monthlyTax)}
            </p>
            {showLocal && (
              <p className="font-mono text-[11px] text-slate-500 tabular-nums">
                ≈ {formatLocal(preview.monthlyTax, true)}
              </p>
            )}
          </div>
        </div>
      )}

      {/* Compare Page MoR vs Self-Tax Reminder */}
      {morNoteObj && (
        <div className="rounded-xl border border-slate-200/80 bg-slate-50/80 px-3.5 py-2.5 text-xs text-slate-700">
          <p>
            {morNoteObj.prefix && <strong className="text-slate-900">{morNoteObj.prefix}</strong>}
            {morNoteObj.text}
          </p>
        </div>
      )}

      {directorySection}
    </div>
  );
}
