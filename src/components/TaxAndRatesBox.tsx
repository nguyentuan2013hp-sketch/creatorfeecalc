"use client";

import { useEffect, useRef, useState } from "react";
import {
  Check,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  ExternalLink,
  Receipt,
  RefreshCw,
} from "lucide-react";
import { ALL_PLATFORM_IDS, formatCurrency, type PlatformId } from "@/lib/fees";
import { PLATFORMS_CORE } from "@/data/platformsCore";
import { getLocalizedTaxRegion } from "@/data/locales/feesI18n";
import { formatTaxModeNotice, formatCompareMorComplianceNote } from "@/data/locales/uiHelpers";
import {
  formatAllSchedulesBtn,
  formatRatesBaselineStatus,
  formatRatesSyncedStatus,
  formatTaxPerOrderLabel,
} from "@/data/locales/formatters";
import { LOCALE_META, type Locale } from "@/lib/locales";
import { useLanguage } from "@/lib/i18n";
import { useCurrency } from "@/lib/currency";
import { useRates, type TaxRegionCode } from "@/lib/rates";
import { trackTelemetry } from "@/lib/analytics";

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
  variant?: "sidebar" | "panel" | "popover";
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
  const [expanded, setExpanded] = useState(false);
  const [customDraft, setCustomDraft] = useState<string | null>(null);
  const popoverRef = useRef<HTMLDivElement | null>(null);

  const isLoading = status === "loading";
  const showLocal = currency !== "USD";

  useEffect(() => {
    if (variant !== "popover" || !expanded) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setExpanded(false);
    };
    const onMouseDown = (e: MouseEvent) => {
      if (popoverRef.current && !popoverRef.current.contains(e.target as Node)) {
        setExpanded(false);
      }
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onMouseDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onMouseDown);
    };
  }, [variant, expanded]);

  const handleRefresh = async () => {
    const ok = await refreshLatestRates();
    if (ok) {
      setJustRefreshed(true);
      window.setTimeout(() => setJustRefreshed(false), 2400);
    }
  };

  const handleRegionChange = (code: TaxRegionCode) => {
    setCustomDraft(null);
    setTaxRegion(code);
    trackTelemetry("tool_option_changed", {
      option_key: "tax_rate",
      option_value: code,
    });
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

  const statusBadge =
    status === "synced" ? (
      <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#047857]">
        <span className="h-1.5 w-1.5 rounded-full bg-[#047857]" />
        {formatRatesSyncedStatus(locale, `${registryVersion} · ${verifiedAt}`, formattedSyncTime)}
      </span>
    ) : status === "loading" ? (
      <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#B45309]">
        <span className="h-1.5 w-1.5 rounded-full bg-[#B45309] animate-pulse" />
        {t.taxSyncingStatus}
      </span>
    ) : status === "error" ? (
      <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#BE123C]">
        <span className="h-1.5 w-1.5 rounded-full bg-[#BE123C]" />
        {t.taxSyncErrorStatus}
      </span>
    ) : (
      <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#64748B]">
        <span className="h-1.5 w-1.5 rounded-full bg-[#94A3B8]" />
        {formatRatesBaselineStatus(locale, `${registryVersion} · ${verifiedAt}`)}
      </span>
    );

  const displayedInputVal = customDraft !== null ? customDraft : String(taxRatePct);

  const activeRegionLabel = (() => {
    if (taxRatePct <= 0) return "0%";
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
              onClick={() => handleRegionChange(code)}
              className={`rounded-[8px] border px-2 py-1 text-[11px] font-semibold transition-colors ${
                active
                  ? "border-[#0F3D5E] bg-[#0F3D5E] text-white"
                  : "border-[#0B1320]/10 bg-white text-[#475569] hover:border-[#0F3D5E]/40 hover:text-[#0B1320]"
              }`}
            >
              {localized.short}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-12 gap-2">
        <select
          aria-label={t.taxRegionAria}
          value={taxRegion}
          onChange={(e) => handleRegionChange(e.target.value as TaxRegionCode)}
          className="col-span-8 rounded-[8px] border border-[#0B1320]/10 bg-white px-2 py-1.5 text-xs font-medium text-[#0B1320] focus:border-[#0F3D5E] focus:outline-none"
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
                trackTelemetry("tool_option_changed", {
                  option_key: "tax_rate",
                  option_value: `custom_${Math.round(parsed)}`,
                });
              } else if (e.target.value === "") {
                setCustomTaxRate(0);
              }
            }}
            onBlur={() => setCustomDraft(null)}
            className="w-full rounded-[8px] border border-[#0B1320]/10 bg-white py-1.5 pl-2.5 pr-6 fin-num text-xs font-bold text-[#0B1320] focus:border-[#0F3D5E] focus:outline-none"
          />
          <span className="pointer-events-none absolute inset-y-0 right-2 flex items-center text-xs font-semibold text-[#64748B]">
            %
          </span>
        </div>
      </div>

      <div className="grid grid-cols-2 rounded-[8px] bg-[#EEF2F6] p-0.5 text-[11px] font-semibold">
        <button
          type="button"
          onClick={() => {
            setTaxPricingMode("exclusive");
            trackTelemetry("tool_option_changed", {
              option_key: "tax_rate",
              option_value: "mode_exclusive",
            });
          }}
          className={`rounded-[6px] py-1 px-2 transition-colors ${
            taxPricingMode === "exclusive"
              ? "bg-white text-[#0B1320] shadow-xs"
              : "text-[#64748B] hover:text-[#0B1320]"
          }`}
        >
          {t.taxModeExclusiveBtn}
        </button>
        <button
          type="button"
          onClick={() => {
            setTaxPricingMode("inclusive");
            trackTelemetry("tool_option_changed", {
              option_key: "tax_rate",
              option_value: "mode_inclusive",
            });
          }}
          className={`rounded-[6px] py-1 px-2 transition-colors ${
            taxPricingMode === "inclusive"
              ? "bg-white text-[#0B1320] shadow-xs"
              : "text-[#64748B] hover:text-[#0B1320]"
          }`}
        >
          {t.taxModeInclusiveBtn}
        </button>
      </div>
    </div>
  );

  const directorySection = (
    <div className="border-t border-[#0B1320]/[0.08] pt-2">
      <button
        type="button"
        onClick={() => setDirectoryOpen((v) => !v)}
        className="flex w-full items-center justify-between gap-2 text-left text-[11px] font-semibold text-[#475569] hover:text-[#0F3D5E] transition-colors"
      >
        <span>{formatAllSchedulesBtn(locale, ALL_PLATFORM_IDS.length)}</span>
        {directoryOpen ? (
          <ChevronUp className="h-3.5 w-3.5 shrink-0 text-[#64748B]" />
        ) : (
          <ChevronDown className="h-3.5 w-3.5 shrink-0 text-[#64748B]" />
        )}
      </button>

      {directoryOpen && (
        <div className="mt-2 max-h-52 overflow-y-auto divide-y divide-[#0B1320]/[0.06] rounded-[10px] border border-[#0B1320]/[0.08] bg-white">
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
                className="flex items-center justify-between gap-2 px-2.5 py-1.5 text-[11px] hover:bg-[#F8FAFC]"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="font-semibold text-[#0B1320] truncate">{meta.name}</span>
                    {isMor ? (
                      <span className="rounded bg-[#ECFDF5] px-1 py-0.5 text-[9px] font-bold text-[#047857] shrink-0">
                        MoR
                      </span>
                    ) : (
                      <span className="rounded bg-[#EEF2F6] px-1 py-0.5 text-[9px] font-semibold text-[#64748B] shrink-0">
                        {t.selfTaxShort}
                      </span>
                    )}
                  </div>
                  <p className="text-[10px] text-[#64748B] truncate font-mono">
                    {headline} · {rowVerified}
                  </p>
                </div>
                <a
                  href={officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-partner={id}
                  data-track-placement="tax_schedule"
                  className="inline-flex items-center gap-0.5 text-[10px] font-semibold text-[#0F3D5E] hover:underline shrink-0"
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

  // POPOVER VARIANT (CompareCalculator Row 2 compact trigger)
  if (variant === "popover") {
    return (
      <div ref={popoverRef} className="relative inline-block">
        <button
          type="button"
          aria-expanded={expanded}
          data-track-option="tax_rate_toggle"
          onClick={() => setExpanded((v) => !v)}
          className={`inline-flex h-7 items-center gap-1.5 rounded-[8px] border px-2.5 text-xs font-semibold transition-colors whitespace-nowrap ${
            taxRatePct > 0
              ? "border-[#B45309]/35 bg-[#FFFBEB] text-[#B45309]"
              : "border-[#0B1320]/10 bg-white text-[#475569] hover:border-[#0F3D5E]/40 hover:text-[#0B1320]"
          }`}
        >
          <Receipt className="h-3.5 w-3.5 shrink-0" />
          <span>VAT/Tax: {activeRegionLabel}</span>
          <ChevronDown
            className={`h-3 w-3 shrink-0 transition-transform ${expanded ? "rotate-180" : ""}`}
          />
        </button>

        {expanded && (
          <div className="absolute right-0 top-full mt-2 z-30 w-[340px] max-w-[90vw] rounded-[14px] border border-[#0B1320]/12 bg-white p-3.5 shadow-xl space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <div className="min-w-0">{statusBadge}</div>
              <button
                type="button"
                onClick={handleRefresh}
                disabled={isLoading}
                className="inline-flex items-center gap-1 rounded-[8px] border border-[#0B1320]/10 bg-[#F5F7FA] px-2 py-1 text-[10px] font-semibold text-[#0F3D5E] hover:bg-[#EEF2F6] disabled:opacity-60 shrink-0"
                title={t.taxRefreshTitleAttr}
              >
                {justRefreshed ? (
                  <Check className="h-3 w-3 text-[#047857]" />
                ) : (
                  <RefreshCw className={`h-3 w-3 ${isLoading ? "animate-spin" : ""}`} />
                )}
                {justRefreshed ? t.taxUpdatedShort : t.taxRefreshShort}
              </button>
            </div>

            {regionSelector}

            {preview && taxRatePct > 0 && (
              <div className="grid grid-cols-2 gap-2 text-[11px]">
                <div className="rounded-[8px] bg-[#F5F7FA] px-2.5 py-1.5">
                  <span className="text-[#64748B] block">{t.taxBuyerPaysOrder}</span>
                  <span className="fin-num font-bold text-[#0B1320]">
                    {formatCurrency(preview.buyerPaysPerSale)}
                  </span>
                </div>
                <div className="rounded-[8px] bg-[#FFFBEB] px-2.5 py-1.5">
                  <span className="text-[#B45309] block">
                    {formatTaxPerOrderLabel(locale, taxRatePct)}
                  </span>
                  <span className="fin-num font-bold text-[#B45309]">
                    {formatCurrency(preview.taxPerSale)}
                  </span>
                </div>
              </div>
            )}

            {morNoteObj && (
              <p className="rounded-[8px] bg-[#F5F7FA] px-2.5 py-1.5 text-[11px] leading-snug text-[#475569]">
                {morNoteObj.prefix && (
                  <strong className="text-[#0B1320]">{morNoteObj.prefix}</strong>
                )}
                {morNoteObj.text}
              </p>
            )}

            {directorySection}
          </div>
        )}
      </div>
    );
  }

  // SIDEBAR / COMPACT COLLAPSIBLE SINGLE-LINE VARIANT (default collapsed!)
  const isExpanded = expanded;
  return (
    <div className="rounded-[10px] border border-[#0B1320]/[0.08] bg-[#F8FAFC] transition-colors">
      <button
        type="button"
        aria-expanded={isExpanded}
        data-track-option="tax_rate_toggle"
        onClick={() => setExpanded((v) => !v)}
        className="flex w-full items-center justify-between gap-2 px-3 py-2 text-left text-xs font-semibold text-[#0B1320] hover:text-[#0F3D5E] transition-colors"
      >
        <span className="inline-flex items-center gap-1.5 min-w-0">
          {isExpanded ? (
            <ChevronDown className="h-3.5 w-3.5 text-[#64748B] shrink-0" />
          ) : (
            <ChevronRight className="h-3.5 w-3.5 text-[#64748B] shrink-0" />
          )}
          <span className="truncate">{t.taxSidebarTitle}</span>
        </span>
        <span
          className={`rounded-md px-1.5 py-0.5 font-mono text-[10px] font-semibold shrink-0 ${
            taxRatePct > 0
              ? "bg-[#FFFBEB] text-[#B45309] border border-[#B45309]/25"
              : "bg-white border border-[#0B1320]/10 text-[#64748B]"
          }`}
        >
          {activeRegionLabel}
        </span>
      </button>

      {isExpanded && (
        <div className="space-y-2.5 border-t border-[#0B1320]/[0.08] px-3 py-2.5">
          <div className="flex items-center justify-between gap-2">
            <div className="min-w-0">{statusBadge}</div>
            <button
              type="button"
              onClick={handleRefresh}
              disabled={isLoading}
              className="inline-flex items-center gap-1 rounded-[8px] border border-[#0B1320]/10 bg-white px-2 py-1 text-[10px] font-semibold text-[#0F3D5E] hover:bg-[#EEF2F6] disabled:opacity-60 shrink-0"
              title={t.taxRefreshTitleAttr}
            >
              {justRefreshed ? (
                <Check className="h-3 w-3 text-[#047857]" />
              ) : (
                <RefreshCw className={`h-3 w-3 ${isLoading ? "animate-spin" : ""}`} />
              )}
              {justRefreshed ? t.taxUpdatedShort : t.taxRefreshShort}
            </button>
          </div>

          {regionSelector}

          {taxRatePct > 0 && (
            <div className="rounded-[8px] border border-[#B45309]/20 bg-[#FFFBEB] px-2.5 py-1.5 text-[11px] leading-snug text-[#B45309]">
              <p>{formatTaxModeNotice(locale, taxRatePct, taxPricingMode)}</p>
              {preview && (
                <p className="mt-1 fin-num font-semibold text-[#0B1320]">
                  {t.taxBuyerPaysOrder}: {formatCurrency(preview.buyerPaysPerSale)}
                  {showLocal ? ` (≈ ${formatLocal(preview.buyerPaysPerSale)})` : ""}
                </p>
              )}
            </div>
          )}

          {directorySection}
        </div>
      )}
    </div>
  );
}
