"use client";

import { useState } from "react";
import { ArrowRightLeft, Check, Pencil, RefreshCw, Sparkles, X } from "lucide-react";
import {
  CURRENCIES,
  formatRateDisplay,
  useCurrency,
  type CurrencyCode,
} from "@/lib/currency";
import { CURRENCY_NAMES } from "@/data/locales/ui";
import {
  formatFxCustomStatus,
  formatFxHintPanelMsg,
  formatFxHintSidebarMsg,
  formatFxUpdatedStatus,
} from "@/data/locales/formatters";
import { LOCALE_META, type Locale } from "@/lib/locales";
import { UI_COPY, useLanguage } from "@/lib/i18n";

interface CurrencyConverterBoxProps {
  variant?: "sidebar" | "panel";
  locale?: Locale;
  /** Optional USD amounts to preview in panel mode */
  previewAmounts?: {
    label: string;
    usd: number;
    highlight?: boolean;
  }[];
  /** Optional callback to suggest enabling Non-USD FX fee modeling */
  isNonUsdPayout?: boolean;
  onEnableNonUsdFx?: () => void;
}

export function CurrencyConverterBox({
  variant = "sidebar",
  locale: explicitLocale,
  previewAmounts,
  isNonUsdPayout,
  onEnableNonUsdFx,
}: CurrencyConverterBoxProps) {
  const { locale: ctxLocale } = useLanguage();
  const locale = explicitLocale ?? ctxLocale;
  const t = UI_COPY[locale];

  const {
    currency,
    setCurrency,
    activeRate,
    marketRate,
    customRate,
    setCustomRate,
    status,
    source,
    fetchedAt,
    refreshRates,
    formatLocal,
  } = useCurrency();

  const [editingCustom, setEditingCustom] = useState(false);
  const [draftRate, setDraftRate] = useState("");
  const [justRefreshed, setJustRefreshed] = useState(false);

  const handleRefresh = async () => {
    setEditingCustom(false);
    const ok = await refreshRates();
    if (ok) {
      setJustRefreshed(true);
      window.setTimeout(() => setJustRefreshed(false), 2000);
    }
  };

  const handleStartEdit = () => {
    setDraftRate(formatRateDisplay(activeRate, currency));
    setEditingCustom(true);
  };

  const handleSaveCustom = () => {
    const parsed = Number(draftRate);
    if (Number.isFinite(parsed) && parsed > 0) {
      setCustomRate(parsed);
    }
    setEditingCustom(false);
  };

  const getCurrencyName = (code: CurrencyCode, fallbackEn: string, fallbackZh: string) => {
    const entry = CURRENCY_NAMES[code];
    if (entry && entry[locale]) return entry[locale];
    return locale === "zh" ? fallbackZh : fallbackEn;
  };

  const formattedTime = fetchedAt
    ? new Date(fetchedAt).toLocaleTimeString(LOCALE_META[locale].intlLocale, {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      })
    : null;

  const statusText =
    status === "loading"
      ? t.fxLoadingStatus
      : status === "error"
        ? t.fxOfflineStatus
        : customRate !== null
          ? formatFxCustomStatus(locale, formatRateDisplay(marketRate, currency))
          : formattedTime
            ? formatFxUpdatedStatus(locale, formattedTime, source)
            : t.fxBaselineHintStatus;

  const showFxHint =
    currency !== "USD" && isNonUsdPayout === false && typeof onEnableNonUsdFx === "function";

  if (variant === "panel") {
    return (
      <div className="rounded-2xl border border-slate-200/90 bg-gradient-to-br from-slate-50 via-white to-emerald-50/40 p-4 sm:p-5 shadow-sm space-y-3.5">
        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700">
              <ArrowRightLeft className="h-3.5 w-3.5" />
            </span>
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wide text-slate-800">
                {t.fxPanelTitle}
              </h3>
              <p className="text-[11px] text-slate-500">{statusText}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              aria-label={t.fxSelectAria}
              value={currency}
              onChange={(e) => {
                setEditingCustom(false);
                setCurrency(e.target.value as CurrencyCode);
              }}
              className="rounded-xl border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-900 focus:border-emerald-600 focus:outline-none"
            >
              {CURRENCIES.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.code} ({c.symbol}) · {getCurrencyName(c.code, c.nameEn, c.nameZh)}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={handleRefresh}
              disabled={status === "loading"}
              className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white shadow-sm hover:bg-emerald-700 disabled:opacity-60 transition-colors"
            >
              {justRefreshed ? (
                <Check className="h-3.5 w-3.5" />
              ) : (
                <RefreshCw
                  className={`h-3.5 w-3.5 ${status === "loading" ? "animate-spin" : ""}`}
                />
              )}
              {justRefreshed ? t.fxUpdatedBtn : t.fxRefreshBtn}
            </button>
          </div>
        </div>

        {/* Rate Strip + Custom Override */}
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200/80 bg-white px-3 py-2 text-xs">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-semibold text-slate-500">{t.fxActiveLabel}</span>
            {editingCustom && currency !== "USD" ? (
              <div className="inline-flex items-center gap-1.5">
                <span className="font-mono text-slate-700">1 USD =</span>
                <input
                  type="number"
                  step="0.0001"
                  min="0.0001"
                  value={draftRate}
                  onChange={(e) => setDraftRate(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") handleSaveCustom();
                    if (e.key === "Escape") setEditingCustom(false);
                  }}
                  className="w-24 rounded-md border border-emerald-400 px-2 py-0.5 font-mono text-xs font-bold text-slate-900 focus:outline-none"
                  autoFocus
                />
                <span className="font-mono font-semibold text-slate-700">{currency}</span>
                <button
                  type="button"
                  onClick={handleSaveCustom}
                  className="rounded-md bg-emerald-600 p-1 text-white hover:bg-emerald-700"
                  aria-label={t.fxSaveAria}
                >
                  <Check className="h-3 w-3" />
                </button>
                <button
                  type="button"
                  onClick={() => setEditingCustom(false)}
                  className="rounded-md bg-slate-100 p-1 text-slate-600 hover:bg-slate-200"
                  aria-label={t.fxCancelAria}
                >
                  <X className="h-3 w-3" />
                </button>
              </div>
            ) : (
              <span className="font-mono font-bold text-slate-950 tabular-nums">
                1 USD = {formatRateDisplay(activeRate, currency)} {currency}
              </span>
            )}
          </div>

          {currency !== "USD" && !editingCustom && (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleStartEdit}
                className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-600 hover:text-emerald-700"
              >
                <Pencil className="h-3 w-3" />
                {t.fxCustomBankBtn}
              </button>
              {customRate !== null && (
                <button
                  type="button"
                  onClick={() => setCustomRate(null)}
                  className="text-[11px] font-semibold text-emerald-700 hover:underline"
                >
                  {t.fxResetLiveText}
                </button>
              )}
            </div>
          )}
        </div>

        {/* Converted Preview Strip */}
        {previewAmounts && previewAmounts.length > 0 && currency !== "USD" && (
          <div className="grid gap-2.5 sm:grid-cols-3">
            {previewAmounts.map((item) => (
              <div
                key={item.label}
                className={`rounded-xl border px-3.5 py-2.5 ${
                  item.highlight
                    ? "border-emerald-200 bg-emerald-50/70"
                    : "border-slate-200/80 bg-white"
                }`}
              >
                <p className="text-[11px] font-medium text-slate-500">{item.label}</p>
                <p
                  className={`mt-0.5 font-mono text-base font-extrabold tabular-nums ${
                    item.highlight ? "text-emerald-800" : "text-slate-950"
                  }`}
                >
                  ≈ {formatLocal(item.usd)}
                </p>
              </div>
            ))}
          </div>
        )}

        {showFxHint && (
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-amber-200 bg-amber-50/70 px-3 py-2 text-xs text-amber-950">
            <span className="inline-flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5 text-amber-600 shrink-0" />
              {formatFxHintPanelMsg(locale, currency)}
            </span>
            <button
              type="button"
              onClick={onEnableNonUsdFx}
              className="rounded-lg bg-amber-600 px-2.5 py-1 text-[11px] font-bold text-white hover:bg-amber-700 whitespace-nowrap"
            >
              {t.fxEnableBtnFull}
            </button>
          </div>
        )}
      </div>
    );
  }

  // Sidebar compact variant (for HubComparator left rail)
  return (
    <div className="rounded-xl border border-slate-200/90 bg-slate-50/80 p-3.5 space-y-2.5">
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-slate-600">
          <ArrowRightLeft className="h-3.5 w-3.5 text-emerald-600" />
          {t.fxSidebarTitle}
        </span>
        <button
          type="button"
          onClick={handleRefresh}
          disabled={status === "loading"}
          title={t.fxRefreshTitle}
          className="inline-flex items-center gap-1 rounded-lg border border-emerald-200 bg-white px-2 py-1 text-[11px] font-semibold text-emerald-700 shadow-xs hover:bg-emerald-50 disabled:opacity-60 transition-colors"
        >
          {justRefreshed ? (
            <Check className="h-3 w-3 text-emerald-600" />
          ) : (
            <RefreshCw
              className={`h-3 w-3 ${status === "loading" ? "animate-spin" : ""}`}
            />
          )}
          {justRefreshed ? t.fxUpdatedSidebarBtn : t.fxRefreshSidebarBtn}
        </button>
      </div>

      <div className="grid grid-cols-5 gap-1">
        {(["USD", "EUR", "GBP", "CAD", "AUD"] as CurrencyCode[]).map((code) => (
          <button
            key={code}
            type="button"
            onClick={() => {
              setEditingCustom(false);
              setCurrency(code);
            }}
            className={`rounded-lg py-1.5 text-[11px] font-bold transition-all ${
              currency === code
                ? "bg-slate-900 text-white shadow-sm"
                : "bg-white text-slate-600 border border-slate-200 hover:border-slate-300"
            }`}
          >
            {code}
          </button>
        ))}
      </div>

      <select
        aria-label={t.fxAllCurrenciesAria}
        value={currency}
        onChange={(e) => {
          setEditingCustom(false);
          setCurrency(e.target.value as CurrencyCode);
        }}
        className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 focus:border-emerald-600 focus:outline-none"
      >
        {CURRENCIES.map((c) => (
          <option key={c.code} value={c.code}>
            {c.code} ({c.symbol}) — {getCurrencyName(c.code, c.nameEn, c.nameZh)}
          </option>
        ))}
      </select>

      <div className="flex items-center justify-between gap-2 text-[11px] text-slate-600">
        {editingCustom && currency !== "USD" ? (
          <div className="flex w-full items-center gap-1">
            <span className="font-mono">1$=</span>
            <input
              type="number"
              step="0.0001"
              min="0.0001"
              value={draftRate}
              onChange={(e) => setDraftRate(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleSaveCustom();
                if (e.key === "Escape") setEditingCustom(false);
              }}
              className="w-20 rounded border border-emerald-400 bg-white px-1.5 py-0.5 font-mono text-xs font-bold text-slate-900 focus:outline-none"
              autoFocus
            />
            <button
              type="button"
              onClick={handleSaveCustom}
              className="rounded bg-emerald-600 px-1.5 py-0.5 text-white font-semibold"
            >
              {t.fxOkBtn}
            </button>
            <button
              type="button"
              onClick={() => setEditingCustom(false)}
              className="rounded bg-slate-200 px-1.5 py-0.5 text-slate-700"
            >
              ×
            </button>
          </div>
        ) : (
          <>
            <span className="font-mono font-semibold text-slate-800 tabular-nums">
              1 USD = {formatRateDisplay(activeRate, currency)} {currency}
            </span>
            {currency !== "USD" && (
              <button
                type="button"
                onClick={handleStartEdit}
                className="inline-flex items-center gap-0.5 text-[11px] font-semibold text-emerald-700 hover:underline"
              >
                <Pencil className="h-2.5 w-2.5" />
                {t.fxEditBtn}
              </button>
            )}
          </>
        )}
      </div>

      <p className="text-[10px] text-slate-400 leading-tight">{statusText}</p>

      {showFxHint && (
        <button
          type="button"
          onClick={onEnableNonUsdFx}
          className="w-full rounded-lg border border-amber-200 bg-amber-50 px-2.5 py-1.5 text-left text-[11px] font-medium text-amber-900 hover:bg-amber-100 transition-colors"
        >
          ✨ {formatFxHintSidebarMsg(locale, currency)}
        </button>
      )}
    </div>
  );
}
