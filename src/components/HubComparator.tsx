"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  AlertTriangle,
  ArrowDown,
  ArrowRightLeft,
  ArrowUp,
  ArrowUpDown,
  ArrowUpRight,
  Award,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  Download,
  Link2,
  Pencil,
  RefreshCw,
  RotateCcw,
  Search,
  ShieldCheck,
  Sparkles,
  TrendingDown,
  TrendingUp,
  X,
} from "lucide-react";
import {
  ALL_PLATFORM_IDS,
  calculateBreakEvenCrossover,
  calculateReversePrice,
  comparePlatforms,
  formatCurrency,
  formatPercent,
  type FeeResult,
  type PaymentMethod,
} from "@/lib/fees";
import { PLATFORMS_CORE as PLATFORMS } from "@/data/platformsCore";
import type { PlatformCategory } from "@/data/platforms";
import { localizeTierLabel } from "@/data/locales/feesI18n";
import {
  formatHubBreakEvenText,
  formatMixedSplitText,
  formatTestOrdersBtn,
} from "@/data/locales/uiHelpers";
import {
  formatAchIntlConflictNotice,
  formatFilterMorBtn,
  formatFxResetLiveTitle,
  formatHubMobileEditInputs,
  formatHubMobileResultsJump,
  formatHubNonMorWarning,
  formatHubReverseLabels,
  formatHubReverseShareHeader,
  formatHubReverseShareLine,
  formatHubShareSummaryHeader,
  formatHubShareSummaryLine,
  formatHubTaxFormulaNote,
  formatHubTaxStripLine,
  formatLocalInputUsdEquiv,
  formatNegativeNetNotice,
  formatOpenPlatformCalcTitle,
  formatOpenPlatformOfficialTitle,
  formatPartnerDisclosure,
  formatStartWithCta,
  formatSunsetShortBadge,
  formatTurnOffIntlBtn,
} from "@/data/locales/formatters";
import { ProReportButton } from "@/components/ProReportButton";
import { getLocalizedCategoryLabel, matchesPlatformSearch } from "@/lib/platformSearch";
import { localizePath, type Locale } from "@/lib/locales";
import { PRESERVE_DRAFT_KEY, useLanguage } from "@/lib/i18n";
import { buildLocalQuickPrices, formatRateDisplay, useCurrency } from "@/lib/currency";
import { buildCalcHref } from "@/lib/queryParams";
import { useRates } from "@/lib/rates";
import { TaxAndRatesBox } from "@/components/TaxAndRatesBox";
import {
  bucketPrice,
  bucketSavings,
  bucketVolume,
  trackDebouncedOption,
  trackEvent,
  trackTelemetry,
} from "@/lib/analytics";
import { parsePriceInput, parseSalesInput } from "@/lib/inputValidation";
import { useValidatedNumericField, validationBorderClass } from "@/lib/useValidatedField";
import { InputValidationNotice } from "@/components/InputValidationNotice";

type CategoryFilter = "all" | PlatformCategory;
type SortKey =
  | "annualNet"
  | "monthlyNet"
  | "effectiveRatePct"
  | "totalFeePerSale"
  | "requiredPrice";
type SortDir = "asc" | "desc";
type HubRow = FeeResult & { requiredPrice: number };

const QUICK_PRICES = [9, 19, 29, 49, 99];
const QUICK_VOLUMES = [20, 50, 100, 300];
const HUB_DRAFT_KEY = "cfc_draft:hub";

const PRO_CONTEXTUAL_LABELS: Record<Locale, (amt: string) => string> = {
  en: (amt) => `Tax & FX Audit (${amt})`,
  zh: (amt) => `财税与 FX 报表 (${amt})`,
  es: (amt) => `Auditoría FX (${amt})`,
  ja: (amt) => `税務・FXレポート (${amt})`,
  de: (amt) => `Steuer- & FX-Audit (${amt})`,
  fr: (amt) => `Audit fiscal & FX (${amt})`,
  pt: (amt) => `Relatório FX (${amt})`,
};

function splitCurrencyParts(formatted: string): { main: string; cents: string } {
  const dotIdx = formatted.lastIndexOf(".");
  if (dotIdx > 0 && dotIdx >= formatted.length - 4) {
    return { main: formatted.slice(0, dotIdx), cents: formatted.slice(dotIdx) };
  }
  return { main: formatted, cents: "" };
}

export function HubComparator({
  locale: explicitLocale,
  localizedHeadlines,
  localizedCategories,
}: {
  locale?: Locale;
  localizedHeadlines?: Partial<Record<import("@/lib/fees").PlatformId, string>>;
  localizedCategories?: Partial<Record<import("@/lib/fees").PlatformId, string>>;
} = {}) {
  const { locale: ctxLocale, t } = useLanguage();
  const locale = explicitLocale ?? ctxLocale;
  const {
    currency,
    currencyMeta,
    activeRate,
    marketRate,
    customRate,
    setCustomRate,
    status: fxStatus,
    refreshRates: refreshFxRates,
    formatLocal,
  } = useCurrency();
  const {
    taxRatePct,
    taxPricingMode,
    setTaxRegion,
    setTaxPricingMode,
    platformRates,
    rateOverrides,
  } = useRates();
  const revLabels = useMemo(() => formatHubReverseLabels(locale), [locale]);

  const [mode, setMode] = useState<"forward" | "reverse">("forward");
  const priceField = useValidatedNumericField("price", "29", locale);
  const salesField = useValidatedNumericField("sales", "100", locale);
  const price = priceField.raw;
  const sales = salesField.raw;
  const { setProgrammatic: setPrice } = priceField;
  const { setProgrammatic: setSales } = salesField;

  const [priceInputCur, setPriceInputCur] = useState<"USD" | "LOCAL">("USD");
  const [localPriceDraft, setLocalPriceDraft] = useState<string>("");

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("card");
  const [paypalSharePct, setPaypalSharePct] = useState<number>(25);
  const [isInternational, setIsInternational] = useState<boolean>(true);
  const [isSubscription, setIsSubscription] = useState<boolean>(true);
  const [isNonUsdPayout, setIsNonUsdPayout] = useState<boolean>(false);
  const [autoOptimizeTier, setAutoOptimizeTier] = useState<boolean>(true);
  const [onlyPaypalSupported, setOnlyPaypalSupported] = useState<boolean>(false);
  const [onlyAchSupported, setOnlyAchSupported] = useState<boolean>(false);
  const [category, setCategory] = useState<CategoryFilter>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [sortKey, setSortKey] = useState<SortKey>("annualNet");
  const [sortDir, setSortDir] = useState<SortDir>("desc");
  const [activePreset, setActivePreset] = useState<string>("saas");
  const [copiedMode, setCopiedMode] = useState<"none" | "link" | "summary" | "csv">("none");

  const [advancedOpen, setAdvancedOpen] = useState<boolean>(false);
  const [editingFx, setEditingFx] = useState<boolean>(false);
  const [draftFx, setDraftFx] = useState<string>("");

  const showLocal = currency !== "USD";
  const isLocalInput = showLocal && priceInputCur === "LOCAL";
  const priceDecimals = currencyMeta.decimals;
  const priceInputFocusedRef = useRef(false);
  const prevLocalSyncRef = useRef({ currency, activeRate, isLocalInput: false });
  const draftHydratedRef = useRef(false);

  useEffect(() => {
    try {
      const preserveTs = window.sessionStorage.getItem(PRESERVE_DRAFT_KEY);
      const isPreserveFresh =
        preserveTs !== null && Date.now() - Number(preserveTs) < 15_000;
      if (isPreserveFresh) {
        const rawDraft = window.sessionStorage.getItem(HUB_DRAFT_KEY);
        if (rawDraft) {
          const d = JSON.parse(rawDraft);
          if (d && typeof d === "object") {
            if (d.mode === "forward" || d.mode === "reverse") setMode(d.mode);
            if (typeof d.price === "string") setPrice(d.price);
            if (typeof d.sales === "string") setSales(d.sales);
            if (d.priceInputCur === "USD" || d.priceInputCur === "LOCAL") {
              setPriceInputCur(d.priceInputCur);
            }
            if (typeof d.localPriceDraft === "string") setLocalPriceDraft(d.localPriceDraft);
            if (
              d.paymentMethod === "card" ||
              d.paymentMethod === "paypal" ||
              d.paymentMethod === "mixed" ||
              d.paymentMethod === "ach"
            ) {
              setPaymentMethod(d.paymentMethod);
            }
            if (typeof d.paypalSharePct === "number") setPaypalSharePct(d.paypalSharePct);
            if (typeof d.isInternational === "boolean") setIsInternational(d.isInternational);
            if (typeof d.isSubscription === "boolean") setIsSubscription(d.isSubscription);
            if (typeof d.isNonUsdPayout === "boolean") setIsNonUsdPayout(d.isNonUsdPayout);
            if (typeof d.autoOptimizeTier === "boolean") setAutoOptimizeTier(d.autoOptimizeTier);
            if (typeof d.onlyPaypalSupported === "boolean") setOnlyPaypalSupported(d.onlyPaypalSupported);
            if (typeof d.onlyAchSupported === "boolean") setOnlyAchSupported(d.onlyAchSupported);
            if (typeof d.category === "string") setCategory(d.category as CategoryFilter);
            if (typeof d.searchQuery === "string") setSearchQuery(d.searchQuery);
            if (typeof d.sortKey === "string") setSortKey(d.sortKey as SortKey);
            if (d.sortDir === "asc" || d.sortDir === "desc") setSortDir(d.sortDir);
            if (typeof d.activePreset === "string") setActivePreset(d.activePreset);
            window.setTimeout(() => {
              try {
                window.sessionStorage.removeItem(PRESERVE_DRAFT_KEY);
              } catch {}
            }, 400);
            return;
          }
        }
      }

      const params = new URLSearchParams(window.location.search);
      const qPrice = params.get("price");
      const qSales = params.get("sales");
      const qPm = params.get("pm") || params.get("pay");
      const qPp = params.get("pp");
      const qIntl = params.get("intl");
      const qSub = params.get("sub");
      const qFx = params.get("fx");
      const qOpt = params.get("opt");
      const qCat = params.get("cat") as CategoryFilter | null;
      const qMode = params.get("mode");
      const qCurIn = params.get("curIn");

      if (qMode === "reverse") {
        setMode("reverse");
        setSortKey("requiredPrice");
        setSortDir("asc");
      }
      if (qPrice !== null && qPrice.trim() !== "" && Number.isFinite(Number(qPrice))) {
        setPrice(parsePriceInput(qPrice).normalized);
        setActivePreset("");
      }
      if (qSales !== null && qSales.trim() !== "" && Number.isFinite(Number(qSales))) {
        setSales(parseSalesInput(qSales).normalized);
        setActivePreset("");
      }
      if (qPm === "card" || qPm === "paypal" || qPm === "mixed" || qPm === "ach") {
        setPaymentMethod(qPm);
      }
      if (qPp && !Number.isNaN(Number(qPp))) {
        setPaypalSharePct(Math.max(5, Math.min(95, Math.round(Number(qPp)))));
      }
      if (qIntl === "0" || qIntl === "1") {
        setIsInternational(qIntl === "1");
        setActivePreset("");
      }
      if (qSub === "0" || qSub === "1") {
        setIsSubscription(qSub === "1");
        setActivePreset("");
      }
      if (qFx === "0" || qFx === "1") setIsNonUsdPayout(qFx === "1");
      if (qOpt === "0" || qOpt === "1") setAutoOptimizeTier(qOpt === "1");
      if (qCurIn === "local") setPriceInputCur("LOCAL");
      if (
        qCat &&
        (qCat === "all" ||
          qCat === "Merchant of Record" ||
          qCat === "Creator Storefront" ||
          qCat === "Newsletter & Membership" ||
          qCat === "Payment Processor")
      ) {
        setCategory(qCat);
      }
    } catch {
      // Ignore URL/storage parsing issues
    } finally {
      draftHydratedRef.current = true;
    }
  }, [setPrice, setSales]);

  useEffect(() => {
    const prev = prevLocalSyncRef.current;
    if (
      isLocalInput &&
      !priceInputFocusedRef.current &&
      (!prev.isLocalInput ||
        prev.currency !== currency ||
        Math.abs(prev.activeRate - activeRate) > 1e-6)
    ) {
      setLocalPriceDraft((priceField.numericValue * activeRate).toFixed(priceDecimals));
    }
    prevLocalSyncRef.current = { currency, activeRate, isLocalInput };
  }, [isLocalInput, currency, activeRate, priceField.numericValue, priceDecimals]);

  useEffect(() => {
    if (!draftHydratedRef.current) return;
    try {
      window.sessionStorage.setItem(
        HUB_DRAFT_KEY,
        JSON.stringify({
          mode,
          price,
          sales,
          priceInputCur,
          localPriceDraft,
          paymentMethod,
          paypalSharePct,
          isInternational,
          isSubscription,
          isNonUsdPayout,
          autoOptimizeTier,
          onlyPaypalSupported,
          onlyAchSupported,
          category,
          searchQuery,
          sortKey,
          sortDir,
          activePreset,
        })
      );
    } catch {
      // Ignore storage errors
    }
  }, [
    mode,
    price,
    sales,
    priceInputCur,
    localPriceDraft,
    paymentMethod,
    paypalSharePct,
    isInternational,
    isSubscription,
    isNonUsdPayout,
    autoOptimizeTier,
    onlyPaypalSupported,
    onlyAchSupported,
    category,
    searchQuery,
    sortKey,
    sortDir,
    activePreset,
  ]);

  const numericPrice = priceField.numericValue;
  const numericSales = salesField.numericValue;
  const monthlyGross = numericPrice * numericSales;

  const sharedCalcInput = useMemo(
    () => ({
      price: numericPrice,
      monthlySales: numericSales,
      paymentMethod,
      paypalSharePct,
      isInternational,
      isSubscription,
      isNonUsdPayout,
      taxRatePct,
      taxPricingMode,
      autoOptimizeTier,
      creemPayout: "bank" as const,
      rateOverrides,
    }),
    [
      numericPrice,
      numericSales,
      paymentMethod,
      paypalSharePct,
      isInternational,
      isSubscription,
      isNonUsdPayout,
      taxRatePct,
      taxPricingMode,
      autoOptimizeTier,
      rateOverrides,
    ]
  );

  const carryParams = useMemo(
    () => ({
      price: numericPrice,
      sales: numericSales,
      pay: paymentMethod,
      pp: paymentMethod === "mixed" ? paypalSharePct : undefined,
      intl: isInternational,
      sub: isSubscription,
      fx: isNonUsdPayout,
      tax: taxRatePct,
      taxMode: taxPricingMode,
      cur: currency,
      curIn: isLocalInput ? ("local" as const) : undefined,
      lang: locale,
      mode: mode === "reverse" ? ("reverse" as const) : undefined,
    }),
    [
      numericPrice,
      numericSales,
      paymentMethod,
      paypalSharePct,
      isInternational,
      isSubscription,
      isNonUsdPayout,
      taxRatePct,
      taxPricingMode,
      currency,
      isLocalInput,
      locale,
      mode,
    ]
  );

  const switchMode = (nextMode: "forward" | "reverse") => {
    setMode(nextMode);
    trackTelemetry("tool_option_changed", {
      option_key: "calc_mode",
      option_value: nextMode === "reverse" ? "reverse_price" : "net_payout",
    });
    if (nextMode === "reverse") {
      trackEvent("pricing_mode", { plat: "hub", val: "reverse" });
      if (sortKey === "annualNet" || sortKey === "monthlyNet") {
        setSortKey("requiredPrice");
        setSortDir("asc");
      }
    } else if (sortKey === "requiredPrice") {
      setSortKey("annualNet");
      setSortDir("desc");
    }
  };

  const applyPreset = (
    key: string,
    nextPrice: number,
    nextSales: number,
    intl: boolean,
    sub: boolean,
    method: PaymentMethod = "card"
  ) => {
    setActivePreset(key);
    trackTelemetry("sample_preset_clicked", {
      option_key: "scenario",
      option_value: key,
      price_bucket: bucketPrice(nextPrice),
      volume_bucket: bucketVolume(nextSales),
    });
    setPrice(String(nextPrice));
    if (isLocalInput) {
      setLocalPriceDraft((nextPrice * activeRate).toFixed(priceDecimals));
    }
    setSales(String(nextSales));
    setIsInternational(intl);
    setIsSubscription(sub);
    setIsNonUsdPayout(false);
    setPaymentMethod(method);
  };

  const handleReset = () => {
    setMode("forward");
    setPriceInputCur("USD");
    applyPreset("saas", 29, 100, true, true, "card");
    setAutoOptimizeTier(true);
    setOnlyPaypalSupported(false);
    setOnlyAchSupported(false);
    setPaypalSharePct(25);
    setCategory("all");
    setSearchQuery("");
    setSortKey("annualNet");
    setSortDir("desc");
    setTaxRegion("NONE");
    setTaxPricingMode("exclusive");
  };

  const toggleSort = (nextKey: SortKey) => {
    if (sortKey === nextKey) {
      setSortDir((prev) => (prev === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(nextKey);
      setSortDir(
        nextKey === "effectiveRatePct" ||
          nextKey === "totalFeePerSale" ||
          nextKey === "requiredPrice"
          ? "asc"
          : "desc"
      );
    }
  };

  const emitPriceChanged = (val: number, source: "typed" | "preset") => {
    trackDebouncedOption("hub_price", {
      option_key: "price_changed",
      price_bucket: bucketPrice(val),
      input_source: source,
    });
  };

  const emitVolumeChanged = (val: number, source: "typed" | "preset") => {
    trackDebouncedOption("hub_volume", {
      option_key: "volume_changed",
      volume_bucket: bucketVolume(val),
      input_source: source,
    });
  };

  const handleLocalPriceChange = (rawLocal: string) => {
    setActivePreset("");
    setLocalPriceDraft(rawLocal);
    if (rawLocal.trim() === "") {
      priceField.handleChange("");
      return;
    }
    const parsed = Number(rawLocal);
    if (Number.isFinite(parsed)) {
      const usdVal = parsed <= 0 ? 0 : Math.round((parsed / activeRate) * 100) / 100;
      priceField.handleChange(usdVal.toFixed(2));
      emitPriceChanged(usdVal, "typed");
    }
  };

  const handleLocalPriceCommit = () => {
    const parsed = Number(localPriceDraft);
    const usdRaw =
      Number.isFinite(parsed) && parsed > 0
        ? (Math.round((parsed / activeRate) * 100) / 100).toFixed(2)
        : "0.00";
    const res = parsePriceInput(usdRaw);
    priceField.commit();
    setLocalPriceDraft((res.value * activeRate).toFixed(priceDecimals));
  };

  const allRanked: HubRow[] = useMemo(() => {
    if (mode === "reverse") {
      const rows = ALL_PLATFORM_IDS.map((id) => {
        const { requiredPrice, result } = calculateReversePrice(id, numericPrice, sharedCalcInput);
        return { ...result, requiredPrice };
      });
      return rows.sort((a, b) => {
        if (a.paymentMethodSupported !== b.paymentMethodSupported) {
          return a.paymentMethodSupported ? -1 : 1;
        }
        if (Math.abs(a.requiredPrice - b.requiredPrice) > 0.005) {
          return a.requiredPrice - b.requiredPrice;
        }
        return a.totalFeePerSale - b.totalFeePerSale;
      });
    }
    return comparePlatforms(ALL_PLATFORM_IDS, sharedCalcInput).map((row) => ({
      ...row,
      requiredPrice: row.grossPerSale,
    }));
  }, [mode, numericPrice, sharedCalcInput]);

  const filteredPool = useMemo(() => {
    let list = allRanked;
    if (category !== "all") {
      list = list.filter((row) => PLATFORMS[row.platformId].category === category);
    }
    if (paymentMethod === "paypal" && onlyPaypalSupported) {
      list = list.filter((row) => row.supportsPayPal);
    }
    if (paymentMethod === "ach" && onlyAchSupported) {
      list = list.filter((row) => row.supportsAch);
    }
    if (searchQuery.trim()) {
      list = list.filter((row) => matchesPlatformSearch(row.platformId, searchQuery, locale));
    }
    return list;
  }, [allRanked, category, paymentMethod, onlyPaypalSupported, onlyAchSupported, searchQuery, locale]);

  const eligiblePool = useMemo(() => {
    const supported = filteredPool.filter((r) => r.paymentMethodSupported);
    return supported.length > 0 ? supported : filteredPool;
  }, [filteredPool]);

  const bestRow = eligiblePool[0];
  const worstRow = eligiblePool[eligiblePool.length - 1];
  const bestAnnual = bestRow?.annualNet ?? 0;
  const bestRequiredPrice = bestRow?.requiredPrice ?? 0;
  const maxSpread =
    bestRow && worstRow
      ? mode === "reverse"
        ? Math.max(0, worstRow.requiredPrice - bestRow.requiredPrice)
        : Math.max(0, bestRow.annualNet - worstRow.annualNet)
      : 0;

  const ranked = useMemo(() => {
    const copy = [...filteredPool];
    copy.sort((a, b) => {
      if (a.paymentMethodSupported !== b.paymentMethodSupported) {
        return a.paymentMethodSupported ? -1 : 1;
      }
      const diff = a[sortKey] - b[sortKey];
      return sortDir === "asc" ? diff : -diff;
    });
    return copy;
  }, [filteredPool, sortKey, sortDir]);

  const bestMorRow = useMemo(() => {
    const supported = allRanked.filter((r) => r.paymentMethodSupported);
    const pool = supported.length > 0 ? supported : allRanked;
    return pool.find((r) => PLATFORMS[r.platformId].isMoR);
  }, [allRanked]);

  const breakEvenInsight = useMemo(() => {
    if (mode === "reverse" || eligiblePool.length < 2) return null;
    const top1 = eligiblePool[0].platformId;
    for (let i = 1; i < Math.min(eligiblePool.length, 6); i++) {
      const challenger = eligiblePool[i].platformId;
      const cross = calculateBreakEvenCrossover(top1, challenger, sharedCalcInput);
      if (cross.hasCrossover && cross.crossoverSales && cross.crossoverMonthlyGross) {
        return {
          ...cross,
          challengerId: challenger,
          top1Id: top1,
        };
      }
    }
    return null;
  }, [mode, eligiblePool, sharedCalcInput]);

  const negativeBestAlert =
    mode === "forward" && bestRow && bestRow.netPerSale <= 0
      ? formatNegativeNetNotice(
          locale,
          formatCurrency(bestRow.grossPerSale),
          formatCurrency(bestRow.totalFeePerSale + bestRow.taxPerSale)
        )
      : null;

  const handleSaveFx = () => {
    const parsed = Number(draftFx);
    if (Number.isFinite(parsed) && parsed > 0) {
      setCustomRate(parsed);
    }
    setEditingFx(false);
  };

  const buildHubShareUrl = () => {
    const url = new URL(window.location.href);
    url.pathname = localizePath("/", locale);
    if (mode === "reverse") url.searchParams.set("mode", "reverse");
    else url.searchParams.delete("mode");
    url.searchParams.set("price", String(numericPrice));
    url.searchParams.set("sales", String(numericSales));
    url.searchParams.set("pm", paymentMethod);
    if (paymentMethod === "mixed") url.searchParams.set("pp", String(paypalSharePct));
    else url.searchParams.delete("pp");
    url.searchParams.set("intl", isInternational ? "1" : "0");
    url.searchParams.set("sub", isSubscription ? "1" : "0");
    url.searchParams.set("fx", isNonUsdPayout ? "1" : "0");
    url.searchParams.set("opt", autoOptimizeTier ? "1" : "0");
    url.searchParams.set("tax", String(taxRatePct));
    if (taxRatePct > 0 && taxPricingMode === "inclusive") {
      url.searchParams.set("taxMode", "inclusive");
    } else {
      url.searchParams.delete("taxMode");
    }
    url.searchParams.set("cur", currency);
    if (isLocalInput) url.searchParams.set("curIn", "local");
    else url.searchParams.delete("curIn");
    if (category !== "all") url.searchParams.set("cat", category);
    else url.searchParams.delete("cat");
    url.searchParams.delete("lang");
    url.hash = "compare-all";
    return url.toString();
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(buildHubShareUrl());
    } catch {
      // Clipboard may be restricted in headless mode
    }
    setCopiedMode("link");
    trackTelemetry("result_copied", {
      format: "share_url",
      calc_mode: mode === "reverse" ? "reverse_price" : "net_payout",
      currency,
    });
    window.setTimeout(() => setCopiedMode("none"), 2200);
  };

  const handleCopySummary = async () => {
    try {
      const top3 = filteredPool.slice(0, 3);
      const fxNote = showLocal
        ? ` (1 USD = ${formatRateDisplay(activeRate, currency)} ${currency})`
        : "";
      const header =
        mode === "reverse"
          ? formatHubReverseShareHeader({
              locale,
              targetNet: numericPrice,
              sales: numericSales,
              taxRatePct,
              taxPricingMode,
              fxNote,
            })
          : formatHubShareSummaryHeader({
              locale,
              price: numericPrice,
              sales: numericSales,
              monthlyGrossStr: formatCurrency(monthlyGross),
              taxRatePct,
              taxPricingMode,
              fxNote,
            });
      const lines = top3.map((r, i) => {
        const name = PLATFORMS[r.platformId].name;
        const localizedTier = localizeTierLabel(r.appliedTierLabel, locale);
        const tierSuffix = localizedTier ? ` [${localizedTier}]` : "";
        if (mode === "reverse") {
          const localStr = showLocal ? ` (≈ ${formatLocal(r.requiredPrice)})` : "";
          return formatHubReverseShareLine({
            locale,
            index: i,
            name,
            tierSuffix,
            requiredPriceStr: formatCurrency(r.requiredPrice),
            effRateStr: formatPercent(r.effectiveRatePct),
            localStr,
          });
        }
        const localStr = showLocal ? ` (≈ ${formatLocal(r.annualNet, true)})` : "";
        return formatHubShareSummaryLine({
          locale,
          index: i,
          name,
          tierSuffix,
          effRateStr: formatPercent(r.effectiveRatePct),
          annualNetStr: formatCurrency(r.annualNet),
          localStr,
        });
      });
      const fullUrl = buildHubShareUrl();
      const text = `${header}\n${lines.join("\n")}\n${fullUrl}`;
      await navigator.clipboard.writeText(text);
    } catch {
      // Clipboard may be restricted in headless mode
    }
    setCopiedMode("summary");
    trackTelemetry("result_copied", {
      format: "text_summary",
      calc_mode: mode === "reverse" ? "reverse_price" : "net_payout",
      currency,
    });
    window.setTimeout(() => setCopiedMode("none"), 2200);
  };

  const handleExportCsv = () => {
    try {
      const headers = [
        t.csvRank,
        t.csvPlatform,
        t.csvCategory,
        t.csvTaxModel,
        t.csvPlanTier,
        ...(mode === "reverse" ? [revLabels.csvColRequired] : []),
        t.csvEffRate,
        t.csvFeeOrder,
        t.csvMonthlyNet,
        t.csvAnnualNet,
        ...(showLocal
          ? [
              ...(mode === "reverse" ? [`${revLabels.colRequiredPrice} (${currency})`] : []),
              `${t.monthlyNetLabel} (${currency})`,
              `${t.colAnnualNet} (${currency})`,
              `${t.csvFxRate}`,
            ]
          : []),
        ...(taxRatePct > 0 ? [t.csvBuyerTax, t.csvTaxMode, t.csvTaxOrder] : []),
        t.csvOfficialUrl,
      ];

      const esc = (v: string | number) => `"${String(v).replace(/"/g, '""')}"`;
      trackTelemetry("result_exported", {
        format: "csv",
        row_count: ranked.length,
        currency,
      });
      const rows = ranked.map((r, i) => {
        const meta = PLATFORMS[r.platformId];
        const base: (string | number)[] = [
          i + 1,
          meta.name,
          getLocalizedCategoryLabel(meta.category, locale),
          meta.isMoR ? t.fullMor : t.selfManaged,
          localizeTierLabel(r.appliedTierLabel, locale) || "-",
          ...(mode === "reverse" ? [r.requiredPrice.toFixed(2)] : []),
          r.effectiveRatePct.toFixed(2),
          r.totalFeePerSale.toFixed(2),
          r.monthlyNet.toFixed(2),
          r.annualNet.toFixed(2),
        ];
        if (showLocal) {
          if (mode === "reverse") {
            base.push((r.requiredPrice * activeRate).toFixed(2));
          }
          base.push(
            (r.monthlyNet * activeRate).toFixed(2),
            (r.annualNet * activeRate).toFixed(2),
            formatRateDisplay(activeRate, currency)
          );
        }
        if (taxRatePct > 0) {
          base.push(
            r.taxRatePct.toFixed(1),
            r.taxPricingMode === "inclusive" ? t.csvModeInclusive : t.csvModeExclusive,
            r.taxPerSale.toFixed(2)
          );
        }
        base.push(platformRates[r.platformId]?.officialUrl || meta.officialUrl);
        return base.map(esc).join(",");
      });

      const csv = "\uFEFF" + [headers.map(esc).join(","), ...rows].join("\n");
      const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `creatorfeecalc-${mode}-${numericPrice}x${numericSales}-${currency}.csv`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      setCopiedMode("csv");
      window.setTimeout(() => setCopiedMode("none"), 2200);
    } catch {
      // Ignore download errors
    }
  };

  const presets = [
    { key: "saas", label: t.presetSaas, p: 29, s: 100, intl: true, sub: true },
    { key: "digital", label: t.presetDigital, p: 19, s: 50, intl: false, sub: false },
    { key: "course", label: t.presetCourse, p: 199, s: 20, intl: false, sub: false },
    { key: "tips", label: t.presetTips, p: 5, s: 200, intl: false, sub: false },
  ];

  const categoryTabs: { id: CategoryFilter; label: string; count: number }[] = [
    { id: "all", label: t.catAll, count: ALL_PLATFORM_IDS.length },
    {
      id: "Merchant of Record",
      label: t.catMor,
      count: ALL_PLATFORM_IDS.filter((id) => PLATFORMS[id].category === "Merchant of Record").length,
    },
    {
      id: "Creator Storefront",
      label: t.catStore,
      count: ALL_PLATFORM_IDS.filter((id) => PLATFORMS[id].category === "Creator Storefront").length,
    },
    {
      id: "Newsletter & Membership",
      label: t.catSub,
      count: ALL_PLATFORM_IDS.filter((id) => PLATFORMS[id].category === "Newsletter & Membership")
        .length,
    },
    {
      id: "Payment Processor",
      label: t.catDirect,
      count: ALL_PLATFORM_IDS.filter((id) => PLATFORMS[id].category === "Payment Processor").length,
    },
  ];

  const renderSortIcon = (key: SortKey) => {
    if (sortKey !== key) {
      return <ArrowUpDown className="h-3 w-3 text-[#94A3B8]" />;
    }
    return sortDir === "asc" ? (
      <ArrowUp className="h-3 w-3 text-[#0F3D5E]" />
    ) : (
      <ArrowDown className="h-3 w-3 text-[#0F3D5E]" />
    );
  };

  const savingsDisplayShort =
    mode === "reverse"
      ? formatCurrency(maxSpread)
      : `$${Math.round(maxSpread).toLocaleString("en-US")}${t.yrSuffix}`;
  const proContextualLabel = (PRO_CONTEXTUAL_LABELS[locale] ?? PRO_CONTEXTUAL_LABELS.en)(
    savingsDisplayShort
  );
  const savingsBucketStr = bucketSavings(maxSpread);

  const bestMainAmount = bestRow
    ? splitCurrencyParts(
        mode === "reverse" ? formatCurrency(bestRow.requiredPrice) : formatCurrency(bestRow.annualNet)
      )
    : null;
  const morMainAmount = bestMorRow
    ? splitCurrencyParts(
        mode === "reverse"
          ? formatCurrency(bestMorRow.requiredPrice)
          : formatCurrency(bestMorRow.annualNet)
      )
    : null;
  const spreadParts = splitCurrencyParts(formatCurrency(maxSpread));

  return (
    <section id="compare-all" className="scroll-mt-20 space-y-3">
      {/* Slim Mobile Winner Bar (< xl) */}
      {bestRow && (
        <a
          href="#hub-results"
          className="xl:hidden sticky top-14 z-20 flex items-center justify-between gap-2 rounded-[12px] border border-[#047857]/25 bg-[#ECFDF5]/95 backdrop-blur-sm px-3 py-2 text-xs font-semibold text-[#0B1320] shadow-xs"
        >
          <span className="inline-flex items-center gap-1.5 min-w-0">
            <Award className="h-3.5 w-3.5 text-[#047857] shrink-0" />
            <span className="truncate fin-num">
              {formatHubMobileResultsJump(
                locale,
                PLATFORMS[bestRow.platformId].shortName,
                mode === "reverse"
                  ? formatCurrency(bestRow.requiredPrice)
                  : `${formatCurrency(bestRow.monthlyNet)}${t.moSuffix}`,
                mode === "reverse"
              )}
            </span>
          </span>
          <span className="shrink-0 font-mono text-[11px] font-bold text-[#047857]">
            +{formatCurrency(maxSpread)}
            {mode === "forward" ? t.yrSuffix : ""}
          </span>
        </a>
      )}

      {/* Main Split Workbench: Fixed 320px Parameter Rail + Fluid Ledger Stage */}
      <div className="grid gap-4 xl:grid-cols-[320px_minmax(0,1fr)] items-start">
        {/* LEFT RAIL: Compact Swiss Ledger Parameter Panel */}
        <aside
          id="hub-inputs"
          className="min-w-0 scroll-mt-20 xl:sticky xl:top-[72px] ledger-card p-3.5 sm:p-4 space-y-3"
        >
          {/* Mode Switch: Forward Net Payout vs Reverse Target Price */}
          <div className="grid grid-cols-2 rounded-[10px] bg-[#EEF2F6] p-1 text-xs font-semibold">
            <button
              type="button"
              data-track-option="calc_mode"
              onClick={() => switchMode("forward")}
              className={`min-w-0 rounded-[8px] py-1.5 px-2 transition-colors truncate ${
                mode === "forward"
                  ? "bg-white text-[#0B1320] shadow-xs"
                  : "text-[#475569] hover:text-[#0B1320]"
              }`}
            >
              {t.modeNetPayout}
            </button>
            <button
              type="button"
              data-track-option="calc_mode"
              onClick={() => switchMode("reverse")}
              className={`min-w-0 rounded-[8px] py-1.5 px-2 transition-colors truncate ${
                mode === "reverse"
                  ? "bg-white text-[#0B1320] shadow-xs"
                  : "text-[#475569] hover:text-[#0B1320]"
              }`}
            >
              {t.modeReverse}
            </button>
          </div>

          {/* Compact Single-Row Scenario Selector + Reset */}
          <div className="flex items-center gap-1.5">
            <select
              aria-label={t.scenariosLabel}
              data-track-option="scenario_flag"
              value={activePreset || "custom"}
              onChange={(e) => {
                const chosen = presets.find((p) => p.key === e.target.value);
                if (chosen) {
                  applyPreset(chosen.key, chosen.p, chosen.s, chosen.intl, chosen.sub);
                }
              }}
              className="flex-1 min-w-0 h-8 rounded-[10px] border border-[#0B1320]/10 bg-[#F8FAFC] px-2.5 text-xs font-semibold text-[#0B1320] focus:border-[#0F3D5E] focus:outline-none cursor-pointer"
            >
              {presets.map((preset) => (
                <option key={preset.key} value={preset.key}>
                  {preset.label}
                </option>
              ))}
              {!activePreset && <option value="custom">Custom</option>}
            </select>
            <button
              type="button"
              onClick={handleReset}
              title={t.resetLabel}
              aria-label={t.resetLabel}
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] border border-[#0B1320]/10 bg-white text-[#64748B] hover:border-[#0F3D5E]/40 hover:text-[#0F3D5E] transition-colors"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Side-by-Side Price & Monthly Orders (kept high above the fold!) */}
          <div className="grid grid-cols-2 gap-2.5">
            <div className="min-w-0">
              <div className="flex items-center justify-between gap-1">
                <label
                  htmlFor="hub-price"
                  className="block truncate text-[11px] font-semibold uppercase tracking-wide text-[#475569]"
                >
                  {mode === "reverse" ? revLabels.targetNetLabel : t.productPrice}
                </label>
                {showLocal && (
                  <button
                    type="button"
                    onClick={() => {
                      if (isLocalInput) {
                        setPriceInputCur("USD");
                      } else {
                        setLocalPriceDraft((numericPrice * activeRate).toFixed(priceDecimals));
                        setPriceInputCur("LOCAL");
                      }
                    }}
                    className="shrink-0 rounded border border-[#0B1320]/10 bg-[#EEF2F6] px-1 py-0.5 font-mono text-[9px] font-bold text-[#0F3D5E] hover:bg-[#EFF6FF]"
                  >
                    {isLocalInput ? `${currency}→$` : `$⇄${currency}`}
                  </button>
                )}
              </div>
              <div className="relative mt-1">
                <span
                  className={`pointer-events-none absolute inset-y-0 left-0 flex items-center pl-2.5 text-[#64748B] font-semibold ${
                    isLocalInput && currencyMeta.symbol.length > 2 ? "text-[11px]" : "text-sm"
                  }`}
                >
                  {isLocalInput ? currencyMeta.symbol : "$"}
                </span>
                <input
                  id="hub-price"
                  data-track-option="price"
                  type="number"
                  min={isLocalInput ? undefined : 0.5}
                  step={isLocalInput && priceDecimals === 0 ? "1" : "0.01"}
                  value={isLocalInput ? localPriceDraft : price}
                  aria-invalid={priceField.isInvalid || undefined}
                  onChange={(e) => {
                    if (isLocalInput) {
                      handleLocalPriceChange(e.target.value);
                    } else {
                      setActivePreset("");
                      priceField.handleChange(e.target.value);
                      const num = Number(e.target.value);
                      if (Number.isFinite(num) && num > 0) emitPriceChanged(num, "typed");
                    }
                  }}
                  onFocus={() => {
                    priceInputFocusedRef.current = true;
                  }}
                  onBlur={() => {
                    priceInputFocusedRef.current = false;
                    if (isLocalInput) handleLocalPriceCommit();
                    else priceField.commit();
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      if (isLocalInput) handleLocalPriceCommit();
                      else priceField.commit();
                    }
                  }}
                  className={`w-full rounded-[10px] border py-1.5 pr-2 fin-num text-[15px] font-bold text-[#0B1320] focus:outline-none focus:ring-2 focus:ring-[#0F3D5E]/15 ${
                    isLocalInput && currencyMeta.symbol.length > 1 ? "pl-9" : "pl-6"
                  } ${validationBorderClass(priceField.isInvalid)}`}
                />
              </div>
              {isLocalInput && (
                <p className="mt-0.5 font-mono text-[10px] text-[#64748B] truncate">
                  {formatLocalInputUsdEquiv(locale, formatCurrency(numericPrice))}
                </p>
              )}
              <div className="mt-1.5 flex flex-wrap gap-1">
                {isLocalInput
                  ? buildLocalQuickPrices(
                      QUICK_PRICES,
                      currencyMeta.symbol,
                      activeRate,
                      priceDecimals
                    ).map((lqp) => (
                      <button
                        key={lqp.localVal}
                        type="button"
                        onClick={() => {
                          setActivePreset("");
                          setLocalPriceDraft(lqp.draftStr);
                          setPrice(lqp.usdStr);
                          emitPriceChanged(Number(lqp.usdStr), "preset");
                        }}
                        className={`rounded-[6px] border px-1.5 py-0.5 fin-num text-[10px] font-semibold transition-colors ${
                          Number(localPriceDraft) === lqp.localVal
                            ? "border-[#0F3D5E] bg-[#0F3D5E] text-white"
                            : "border-[#0B1320]/10 bg-[#F8FAFC] text-[#475569] hover:border-[#0F3D5E]/40"
                        }`}
                      >
                        {lqp.label}
                      </button>
                    ))
                  : QUICK_PRICES.map((qp) => (
                      <button
                        key={qp}
                        type="button"
                        onClick={() => {
                          setActivePreset("");
                          setPrice(String(qp));
                          emitPriceChanged(qp, "preset");
                        }}
                        className={`rounded-[6px] border px-1.5 py-0.5 fin-num text-[10px] font-semibold transition-colors ${
                          Number(price) === qp
                            ? "border-[#0F3D5E] bg-[#0F3D5E] text-white"
                            : "border-[#0B1320]/10 bg-[#F8FAFC] text-[#475569] hover:border-[#0F3D5E]/40"
                        }`}
                      >
                        ${qp}
                      </button>
                    ))}
              </div>
            </div>

            <div className="min-w-0">
              <label
                htmlFor="hub-sales"
                className="block truncate text-[11px] font-semibold uppercase tracking-wide text-[#475569]"
              >
                {t.monthlySales}
              </label>
              <input
                id="hub-sales"
                data-track-option="volume"
                type="number"
                min={1}
                step={1}
                value={sales}
                aria-invalid={salesField.isInvalid || undefined}
                onChange={(e) => {
                  setActivePreset("");
                  salesField.handleChange(e.target.value);
                  const num = Number(e.target.value);
                  if (Number.isFinite(num) && num >= 1) emitVolumeChanged(num, "typed");
                }}
                onBlur={salesField.commit}
                onKeyDown={(e) => {
                  if (e.key === "Enter") salesField.commit();
                }}
                className={`mt-1 w-full rounded-[10px] border py-1.5 px-2.5 fin-num text-[15px] font-bold text-[#0B1320] focus:outline-none focus:ring-2 focus:ring-[#0F3D5E]/15 ${validationBorderClass(
                  salesField.isInvalid
                )}`}
              />
              <div className="mt-1.5 flex flex-wrap gap-1">
                {QUICK_VOLUMES.map((qv) => (
                  <button
                    key={qv}
                    type="button"
                    onClick={() => {
                      setActivePreset("");
                      setSales(String(qv));
                      emitVolumeChanged(qv, "preset");
                    }}
                    className={`rounded-[6px] border px-1.5 py-0.5 fin-num text-[10px] font-semibold transition-colors ${
                      Number(sales) === qv
                        ? "border-[#0F3D5E] bg-[#0F3D5E] text-white"
                        : "border-[#0B1320]/10 bg-[#F8FAFC] text-[#475569] hover:border-[#0F3D5E]/40"
                    }`}
                  >
                    {qv}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <InputValidationNotice fields={[priceField, salesField]} />

          {/* Compact Checkout Selector */}
          <div>
            <label
              htmlFor="hub-payment-method"
              className="block text-[11px] font-semibold uppercase tracking-wide text-[#475569]"
            >
              {t.buyerPayment}
            </label>
            <select
              id="hub-payment-method"
              data-track-option="checkout_method"
              value={paymentMethod}
              onChange={(e) => {
                const next = e.target.value as PaymentMethod;
                setPaymentMethod(next);
                trackTelemetry("tool_option_changed", {
                  option_key: "checkout_method",
                  option_value: next,
                });
              }}
              className="mt-1 w-full h-8 rounded-[10px] border border-[#0B1320]/10 bg-white px-2.5 text-xs font-semibold text-[#0B1320] focus:border-[#0F3D5E] focus:outline-none cursor-pointer"
            >
              <option value="card">{t.card}</option>
              <option value="mixed">{t.mixed}</option>
              <option value="paypal">{t.paypal}</option>
              <option value="ach">{t.ach}</option>
            </select>

            {paymentMethod === "mixed" && (
              <div className="mt-2 rounded-[10px] border border-[#0B1320]/[0.08] bg-[#F8FAFC] p-2.5 space-y-1.5">
                <div className="flex items-center justify-between text-[11px] font-semibold text-[#0B1320]">
                  <span>{formatMixedSplitText(paypalSharePct, locale)}</span>
                  <span className="fin-num text-[#0F3D5E]">PayPal {paypalSharePct}%</span>
                </div>
                <input
                  aria-label={t.paypalShareAria}
                  type="range"
                  min={5}
                  max={95}
                  step={5}
                  value={paypalSharePct}
                  onChange={(e) => setPaypalSharePct(Number(e.target.value))}
                  className="w-full accent-[#0F3D5E] cursor-pointer"
                />
                <div className="flex items-center justify-between gap-1">
                  <span className="text-[10px] text-[#64748B]">{t.quickSplitLabel}</span>
                  <div className="flex gap-1">
                    {[20, 30, 50].map((pct) => (
                      <button
                        key={pct}
                        type="button"
                        onClick={() => setPaypalSharePct(pct)}
                        className={`rounded border px-1.5 py-0.5 font-mono text-[10px] font-semibold ${
                          paypalSharePct === pct
                            ? "border-[#0F3D5E] bg-[#0F3D5E] text-white"
                            : "border-[#0B1320]/10 bg-white text-[#475569]"
                        }`}
                      >
                        {pct}% PP
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {paymentMethod === "paypal" && (
              <label className="mt-2 flex items-center justify-between gap-2 rounded-[10px] border border-[#B45309]/25 bg-[#FFFBEB] px-2.5 py-1.5 text-xs font-medium text-[#B45309] cursor-pointer">
                <span>{t.onlyPaypalSupported}</span>
                <input
                  type="checkbox"
                  checked={onlyPaypalSupported}
                  onChange={(e) => setOnlyPaypalSupported(e.target.checked)}
                  className="h-3.5 w-3.5 rounded accent-[#0F3D5E]"
                />
              </label>
            )}

            {paymentMethod === "ach" && (
              <div className="mt-2 space-y-1.5">
                <label className="flex items-center justify-between gap-2 rounded-[10px] border border-[#1D4ED8]/20 bg-[#EFF6FF] px-2.5 py-1.5 text-xs font-medium text-[#1D4ED8] cursor-pointer">
                  <span>{t.onlyAchSupported}</span>
                  <input
                    type="checkbox"
                    checked={onlyAchSupported}
                    onChange={(e) => setOnlyAchSupported(e.target.checked)}
                    className="h-3.5 w-3.5 rounded accent-[#0F3D5E]"
                  />
                </label>
                {isInternational && (
                  <div className="rounded-[10px] border border-[#B45309]/25 bg-[#FFFBEB] px-2.5 py-2 text-[11px] text-[#B45309] space-y-1">
                    <p className="flex items-start gap-1.5 leading-snug">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0 mt-0.5" />
                      <span>{formatAchIntlConflictNotice(locale)}</span>
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setActivePreset("");
                        setIsInternational(false);
                      }}
                      className="rounded border border-[#B45309]/30 bg-white px-2 py-0.5 text-[10px] font-bold text-[#B45309]"
                    >
                      {formatTurnOffIntlBtn(locale)}
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Inline Core Flags + Collapsible Advanced Rules */}
          <div className="space-y-2 border-t border-[#0B1320]/[0.08] pt-2.5">
            <div className="grid grid-cols-2 gap-2 text-xs text-[#0B1320]">
              <label className="inline-flex items-center gap-1.5 cursor-pointer min-w-0">
                <input
                  type="checkbox"
                  data-track-option="intl_card"
                  checked={isInternational}
                  onChange={(e) => {
                    setActivePreset("");
                    setIsInternational(e.target.checked);
                    trackTelemetry("tool_option_changed", {
                      option_key: "intl_card",
                      option_value: String(e.target.checked),
                    });
                  }}
                  className="h-3.5 w-3.5 rounded accent-[#0F3D5E] shrink-0"
                />
                <span className="truncate font-medium">{t.pillIntlCards}</span>
              </label>
              <label className="inline-flex items-center gap-1.5 cursor-pointer min-w-0">
                <input
                  type="checkbox"
                  data-track-option="recurring"
                  checked={isSubscription}
                  onChange={(e) => {
                    setActivePreset("");
                    setIsSubscription(e.target.checked);
                    trackTelemetry("tool_option_changed", {
                      option_key: "recurring",
                      option_value: String(e.target.checked),
                    });
                  }}
                  className="h-3.5 w-3.5 rounded accent-[#0F3D5E] shrink-0"
                />
                <span className="truncate font-medium">{t.pillRecurringSub}</span>
              </label>
            </div>

            <button
              type="button"
              onClick={() => setAdvancedOpen((v) => !v)}
              className="flex w-full items-center justify-between text-[11px] font-semibold text-[#64748B] hover:text-[#0F3D5E] transition-colors"
            >
              <span>{t.scenarioTierRules}</span>
              {advancedOpen ? (
                <ChevronUp className="h-3.5 w-3.5" />
              ) : (
                <ChevronDown className="h-3.5 w-3.5" />
              )}
            </button>

            {advancedOpen && (
              <div className="space-y-2 rounded-[10px] bg-[#F8FAFC] p-2.5 border border-[#0B1320]/[0.06] text-xs text-[#475569]">
                <label className="flex items-center justify-between gap-2 cursor-pointer">
                  <span>{t.nonUsdFx}</span>
                  <input
                    type="checkbox"
                    data-track-option="fx_spread"
                    checked={isNonUsdPayout}
                    onChange={(e) => {
                      setIsNonUsdPayout(e.target.checked);
                      trackTelemetry("tool_option_changed", {
                        option_key: "fx_spread",
                        option_value: String(e.target.checked),
                      });
                    }}
                    className="h-3.5 w-3.5 rounded accent-[#0F3D5E]"
                  />
                </label>
                <label
                  title={t.autoOptimizeHint}
                  className="flex items-center justify-between gap-2 cursor-pointer"
                >
                  <span className="inline-flex items-center gap-1 font-medium text-[#0B1320]">
                    <Sparkles className="h-3 w-3 text-[#0F3D5E] shrink-0" />
                    {t.autoOptimizeTier}
                  </span>
                  <input
                    type="checkbox"
                    checked={autoOptimizeTier}
                    onChange={(e) => setAutoOptimizeTier(e.target.checked)}
                    className="h-3.5 w-3.5 rounded accent-[#0F3D5E]"
                  />
                </label>
              </div>
            )}
          </div>

          {/* Default-Collapsed Single-Line Tax & Rates Drawer */}
          <TaxAndRatesBox
            variant="sidebar"
            locale={locale}
            localizedHeadlines={localizedHeadlines}
          />

          {/* Inline FX Strip when Non-USD currency active */}
          {showLocal && (
            <div className="rounded-[10px] border border-[#0B1320]/[0.08] bg-[#F8FAFC] px-2.5 py-2 text-[11px] space-y-1">
              <div className="flex flex-wrap items-center justify-between gap-1.5">
                <span className="inline-flex items-center gap-1 font-semibold text-[#0B1320]">
                  <ArrowRightLeft className="h-3 w-3 text-[#0F3D5E]" />
                  {editingFx ? (
                    <span className="inline-flex items-center gap-1">
                      <span className="font-mono">1$=</span>
                      <input
                        type="number"
                        step="0.0001"
                        min="0.0001"
                        value={draftFx}
                        onChange={(e) => setDraftFx(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") handleSaveFx();
                          if (e.key === "Escape") setEditingFx(false);
                        }}
                        className="w-16 rounded border border-[#0F3D5E] bg-white px-1 py-0.5 font-mono text-[11px] font-bold text-[#0B1320] focus:outline-none"
                        autoFocus
                      />
                      <button
                        type="button"
                        onClick={handleSaveFx}
                        className="rounded bg-[#0F3D5E] p-0.5 text-white"
                      >
                        <Check className="h-2.5 w-2.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditingFx(false)}
                        className="rounded bg-[#EEF2F6] p-0.5 text-[#475569]"
                      >
                        <X className="h-2.5 w-2.5" />
                      </button>
                    </span>
                  ) : (
                    <span className="font-mono font-semibold text-[#0B1320]">
                      1 USD = {formatRateDisplay(activeRate, currency)} {currency}
                    </span>
                  )}
                </span>

                {!editingFx && (
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        setDraftFx(formatRateDisplay(activeRate, currency));
                        setEditingFx(true);
                      }}
                      className="inline-flex items-center gap-0.5 font-semibold text-[#475569] hover:text-[#0F3D5E]"
                    >
                      <Pencil className="h-2.5 w-2.5" />
                      {t.fxEditBtn}
                    </button>
                    {customRate !== null && (
                      <button
                        type="button"
                        onClick={() => setCustomRate(null)}
                        title={formatFxResetLiveTitle(
                          locale,
                          formatRateDisplay(marketRate, currency),
                          currency
                        )}
                        className="font-semibold text-[#0F3D5E] hover:underline"
                      >
                        {t.fxResetLiveBtn}
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => void refreshFxRates()}
                      disabled={fxStatus === "loading"}
                      title={t.fxRefreshTitle}
                      className="rounded border border-[#0B1320]/10 bg-white p-1 text-[#0F3D5E]"
                    >
                      <RefreshCw
                        className={`h-2.5 w-2.5 ${fxStatus === "loading" ? "animate-spin" : ""}`}
                      />
                    </button>
                  </div>
                )}
              </div>
              {!isNonUsdPayout && (
                <div className="flex items-center justify-between gap-2 text-[10px] text-[#B45309]">
                  <span>{t.fxSpreadOffMsg}</span>
                  <button
                    type="button"
                    onClick={() => setIsNonUsdPayout(true)}
                    className="font-bold text-[#0F3D5E] hover:underline shrink-0"
                  >
                    {t.fxEnableBtn}
                  </button>
                </div>
              )}
              {isNonUsdPayout && (
                <div className="flex items-center justify-between gap-2 text-[10px] text-[#475569]">
                  <span>{t.fxWiseTipMsg}</span>
                  <a
                    href="https://wise.com/us/business/"
                    target="_blank"
                    rel="noopener noreferrer"
                    data-partner="wise"
                    data-track-placement="fx_tip"
                    className="inline-flex items-center gap-0.5 font-bold text-[#0F3D5E] hover:underline shrink-0"
                  >
                    {t.fxWiseLinkText}
                  </a>
                </div>
              )}
            </div>
          )}

          {/* Subtle Gross Volume Footer */}
          <div className="rounded-[10px] bg-[#EEF2F6]/80 px-3 py-2 text-xs">
            <div className="flex items-center justify-between gap-2">
              <div>
                <span className="text-[10px] font-medium text-[#64748B] block">
                  {mode === "reverse" ? revLabels.monthlyTarget : t.monthlyGross}
                </span>
                <span className="fin-num text-sm font-bold text-[#0B1320]">
                  {formatCurrency(monthlyGross)}
                </span>
                {showLocal && (
                  <span className="block fin-num text-[10px] text-[#64748B]">
                    ≈ {formatLocal(monthlyGross, true)}
                  </span>
                )}
              </div>
              <div className="text-right">
                <span className="text-[10px] font-medium text-[#64748B] block">
                  {mode === "reverse" ? revLabels.annualTarget : t.annualGross}
                </span>
                <span className="fin-num text-sm font-bold text-[#0F3D5E]">
                  {formatCurrency(monthlyGross * 12)}
                </span>
                {showLocal && (
                  <span className="block fin-num text-[10px] text-[#64748B]">
                    ≈ {formatLocal(monthlyGross * 12, true)}
                  </span>
                )}
              </div>
            </div>
            {taxRatePct > 0 && bestRow && mode === "forward" && (
              <div className="mt-1.5 border-t border-[#0B1320]/[0.08] pt-1 font-mono text-[10px] text-[#B45309]">
                {formatHubTaxStripLine({
                  locale,
                  taxRatePct,
                  taxPricingMode,
                  taxMonthlyStr: formatCurrency(bestRow.monthlyTax),
                  secondaryAmountStr:
                    taxPricingMode === "inclusive"
                      ? formatCurrency(Math.max(0, monthlyGross - bestRow.monthlyTax))
                      : formatCurrency(bestRow.buyerPaysPerSale * numericSales),
                })}
              </div>
            )}
          </div>
        </aside>

        {/* RIGHT STAGE: 3 Crisp KPI Cards + Compact Tip + 15-Platform Ledger Table */}
        <div id="hub-results" className="min-w-0 scroll-mt-20 space-y-3">
          {/* Mobile Back-to-Inputs */}
          <div className="xl:hidden flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                data-track-action="copy_share"
                onClick={handleCopyLink}
                className="inline-flex h-7 items-center gap-1 rounded-[8px] border border-[#0B1320]/10 bg-white px-2 text-[11px] font-semibold text-[#475569]"
              >
                {copiedMode === "link" ? (
                  <Check className="h-3 w-3 text-[#047857]" />
                ) : (
                  <Link2 className="h-3 w-3" />
                )}
                {copiedMode === "link" ? t.copiedLink : t.copyShareLink}
              </button>
              <button
                type="button"
                data-track-action="export_csv"
                onClick={handleExportCsv}
                className="inline-flex h-7 items-center gap-1 rounded-[8px] border border-[#0B1320]/10 bg-white px-2 text-[11px] font-semibold text-[#475569]"
              >
                <Download className="h-3 w-3" />
                CSV
              </button>
            </div>
            <a
              href="#hub-inputs"
              className="inline-flex h-7 items-center gap-1 rounded-[8px] border border-[#0B1320]/10 bg-white px-2.5 text-[11px] font-semibold text-[#475569]"
            >
              {formatHubMobileEditInputs(locale)}
            </a>
          </div>

          {/* 3-Card Live Financial KPI Strip */}
          <div className="grid gap-3 sm:grid-cols-3">
            {/* Card 1: #1 Lowest Fee — ONLY Solid Primary CTA on screen */}
            {bestRow && bestMainAmount && (
              <div className="min-w-0 ledger-card border-t-[3px] border-t-[#047857] p-3.5 flex flex-col justify-between gap-2.5">
                <div>
                  <div className="flex items-center justify-between gap-1.5">
                    <span className="inline-flex items-center gap-1 rounded-md bg-[#ECFDF5] px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#047857]">
                      <Award className="h-3 w-3 shrink-0" />
                      {mode === "reverse" ? revLabels.kpiBest : t.kpiCheapest}
                    </span>
                    <span className="fin-num text-xs font-bold text-[#047857]">
                      {formatPercent(bestRow.effectiveRatePct)}
                    </span>
                  </div>

                  <Link
                    href={buildCalcHref(`/${PLATFORMS[bestRow.platformId].slug}`, carryParams)}
                    className="mt-1.5 block text-sm font-bold text-[#0B1320] hover:text-[#0F3D5E] truncate transition-colors"
                  >
                    {PLATFORMS[bestRow.platformId].name}
                  </Link>

                  <p
                    className={`mt-0.5 fin-num text-[22px] sm:text-[24px] leading-tight font-bold ${
                      mode === "forward" && bestRow.annualNet <= 0
                        ? "text-[#BE123C]"
                        : "text-[#0B1320]"
                    }`}
                  >
                    {bestMainAmount.main}
                    <span className="text-[14px] font-medium text-[#64748B]">
                      {bestMainAmount.cents}
                      {mode === "forward" ? t.yrSuffix : ""}
                    </span>
                  </p>
                  {showLocal && (
                    <p className="fin-num text-[11px] font-medium text-[#047857]">
                      ≈{" "}
                      {mode === "reverse"
                        ? formatLocal(bestRow.requiredPrice)
                        : `${formatLocal(bestRow.annualNet, true)}${t.yrSuffix}`}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5 pt-2 border-t border-[#0B1320]/[0.06]">
                  <a
                    href={
                      platformRates[bestRow.platformId]?.officialUrl ||
                      PLATFORMS[bestRow.platformId].officialUrl
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                    data-partner={bestRow.platformId}
                    data-track-outbound="affiliate"
                    data-track-placement="winner_card"
                    data-savings-bucket={savingsBucketStr}
                    className="inline-flex w-full h-8 items-center justify-center gap-1 rounded-[10px] bg-[#0F3D5E] px-3 text-xs font-semibold text-white hover:bg-[#0A2B43] transition-colors"
                  >
                    <span className="truncate">
                      {formatStartWithCta(locale, PLATFORMS[bestRow.platformId].shortName)}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                  </a>
                  <p className="text-[10px] leading-tight text-[#64748B] line-clamp-1">
                    {formatPartnerDisclosure(locale)}
                  </p>
                </div>
              </div>
            )}

            {/* Card 2: Best Tax-Handled MoR — Outlined Secondary Button */}
            {bestMorRow && morMainAmount && (
              <div className="min-w-0 ledger-card p-3.5 flex flex-col justify-between gap-2.5">
                <div>
                  <div className="flex items-center justify-between gap-1.5">
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-[#475569]">
                      <ShieldCheck className="h-3.5 w-3.5 text-[#047857] shrink-0" />
                      {mode === "reverse" ? revLabels.kpiBestMor : t.kpiBestMor}
                    </span>
                    <span className="fin-num text-xs font-semibold text-[#475569]">
                      {formatPercent(bestMorRow.effectiveRatePct)}
                    </span>
                  </div>

                  <Link
                    href={buildCalcHref(`/${PLATFORMS[bestMorRow.platformId].slug}`, carryParams)}
                    className="mt-1.5 block text-sm font-bold text-[#0B1320] hover:text-[#0F3D5E] truncate transition-colors"
                  >
                    {PLATFORMS[bestMorRow.platformId].name}
                  </Link>

                  <p
                    className={`mt-0.5 fin-num text-[22px] sm:text-[24px] leading-tight font-bold ${
                      mode === "forward" && bestMorRow.annualNet <= 0
                        ? "text-[#BE123C]"
                        : "text-[#0B1320]"
                    }`}
                  >
                    {morMainAmount.main}
                    <span className="text-[14px] font-medium text-[#64748B]">
                      {morMainAmount.cents}
                      {mode === "forward" ? t.yrSuffix : ""}
                    </span>
                  </p>
                  {showLocal && (
                    <p className="fin-num text-[11px] font-medium text-[#64748B]">
                      ≈{" "}
                      {mode === "reverse"
                        ? formatLocal(bestMorRow.requiredPrice)
                        : `${formatLocal(bestMorRow.annualNet, true)}${t.yrSuffix}`}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5 pt-2 border-t border-[#0B1320]/[0.06]">
                  <a
                    href={
                      platformRates[bestMorRow.platformId]?.officialUrl ||
                      PLATFORMS[bestMorRow.platformId].officialUrl
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                    data-partner={bestMorRow.platformId}
                    data-track-outbound="affiliate"
                    data-track-placement="mor_card"
                    data-savings-bucket={savingsBucketStr}
                    className="inline-flex w-full h-8 items-center justify-center gap-1 rounded-[10px] border border-[#0B1320]/15 bg-white px-3 text-xs font-semibold text-[#0B1320] hover:border-[#0F3D5E] hover:text-[#0F3D5E] transition-colors"
                  >
                    <span className="truncate">
                      {formatStartWithCta(locale, PLATFORMS[bestMorRow.platformId].shortName)}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                  </a>
                  <div className="flex items-center justify-between text-[10px] text-[#64748B]">
                    <Link
                      href={buildCalcHref(`/${PLATFORMS[bestMorRow.platformId].slug}`, carryParams)}
                      className="font-semibold text-[#0F3D5E] hover:underline truncate"
                    >
                      {t.kpiCalcLink}
                    </Link>
                  </div>
                </div>
              </div>
            )}

            {/* Card 3: Max Annual Savings + Contextual High-Trust PRO Tax/FX Report Anchor */}
            <div className="min-w-0 ledger-card p-3.5 flex flex-col justify-between gap-2.5">
              <div>
                <div className="flex items-center justify-between gap-1.5">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#475569]">
                    {mode === "reverse" ? revLabels.kpiSpread : t.kpiMaxSavings}
                  </span>
                  <TrendingDown className="h-3.5 w-3.5 text-[#047857] shrink-0" />
                </div>

                <p className="mt-1.5 fin-num text-[22px] sm:text-[24px] leading-tight font-bold text-[#047857]">
                  {mode === "reverse" ? spreadParts.main : `+${spreadParts.main}`}
                  <span className="text-[14px] font-medium text-[#047857]/75">
                    {spreadParts.cents}
                    {mode === "forward" ? t.yrSuffix : ""}
                  </span>
                </p>
                {showLocal && (
                  <p className="fin-num text-[11px] font-medium text-[#047857]">
                    ≈{" "}
                    {mode === "reverse"
                      ? formatLocal(maxSpread)
                      : `+${formatLocal(maxSpread, true)}${t.yrSuffix}`}
                  </p>
                )}
                <p className="mt-1 text-[11px] text-[#64748B] truncate">
                  {mode === "reverse" ? revLabels.kpiSpreadSub : t.kpiVsHighest}
                  {worstRow ? ` (${PLATFORMS[worstRow.platformId].shortName})` : ""}
                </p>
              </div>

              <div className="pt-2 border-t border-[#0B1320]/[0.06]">
                <ProReportButton
                  locale={locale}
                  contextKey="hub"
                  variant="contextual"
                  triggerPlacement="savings_card"
                  contextualLabel={proContextualLabel}
                  snapshotSummary={`$${numericPrice} × ${numericSales}/mo · ${currency}`}
                />
              </div>
            </div>
          </div>

          {/* Negative-Net Warning */}
          {negativeBestAlert && (
            <div className="flex items-start gap-2 rounded-[12px] border border-[#BE123C]/25 bg-[#FFF1F2] px-3.5 py-2 text-xs text-[#BE123C]">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
              <div>
                <p className="font-bold">{negativeBestAlert.title}</p>
                <p className="mt-0.5 text-[#475569]">{negativeBestAlert.body}</p>
              </div>
            </div>
          )}

          {/* Compact Single-Line Break-Even & Tax Note Bar */}
          {breakEvenInsight &&
            breakEvenInsight.crossoverSales !== null &&
            breakEvenInsight.lowVolumeWinner !== "tie" &&
            breakEvenInsight.highVolumeWinner !== "tie" && (
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-[12px] border border-[#0B1320]/[0.08] bg-white px-3.5 py-2 text-xs text-[#475569]">
                <div className="flex items-center gap-2 min-w-0">
                  <TrendingUp className="h-3.5 w-3.5 text-[#B45309] shrink-0" />
                  <span className="truncate sm:whitespace-normal">
                    <strong className="font-semibold text-[#0B1320]">{t.breakEvenPrefix}</strong>
                    {formatHubBreakEvenText(
                      locale,
                      numericPrice,
                      breakEvenInsight.crossoverSales,
                      formatCurrency(breakEvenInsight.crossoverMonthlyGross ?? 0),
                      PLATFORMS[breakEvenInsight.highVolumeWinner].name,
                      PLATFORMS[breakEvenInsight.lowVolumeWinner].name
                    )}
                  </span>
                </div>
                {breakEvenInsight.crossoverSales !== numericSales && (
                  <button
                    type="button"
                    onClick={() => {
                      setActivePreset("");
                      setSales(String(breakEvenInsight.crossoverSales));
                      trackEvent("breakeven_jump", {
                        plat: breakEvenInsight.highVolumeWinner,
                        val: String(breakEvenInsight.crossoverSales),
                      });
                    }}
                    className="rounded-[8px] border border-[#0B1320]/15 bg-[#F8FAFC] px-2.5 py-1 font-mono text-[11px] font-semibold text-[#0F3D5E] hover:bg-[#EEF2F6] transition-colors shrink-0"
                  >
                    {formatTestOrdersBtn(locale, breakEvenInsight.crossoverSales)}
                  </button>
                )}
              </div>
            )}

          {taxRatePct > 0 && (
            <p className="px-1 text-[11px] leading-relaxed text-[#64748B]">
              {formatHubTaxFormulaNote(locale)}
            </p>
          )}

          {/* 15-Platform Swiss Ledger Table Container */}
          <div className="ledger-card overflow-hidden">
            {/* Single-Row Compact Filter Bar + Search + Slim Export Icons */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#0B1320]/[0.08] bg-[#F8FAFC] px-3 py-2">
              <div className="flex flex-wrap items-center gap-1">
                {categoryTabs.map((tab) => {
                  const active = category === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setCategory(tab.id)}
                      className={`inline-flex items-center gap-1 rounded-[7px] px-2 py-1 text-[11px] font-semibold transition-colors ${
                        active
                          ? "bg-[#0F3D5E] text-white"
                          : "bg-white text-[#475569] border border-[#0B1320]/10 hover:text-[#0B1320]"
                      }`}
                    >
                      <span>{tab.label}</span>
                      <span
                        className={`font-mono text-[10px] ${
                          active ? "text-white/75" : "text-[#94A3B8]"
                        }`}
                      >
                        {tab.count}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-1">
                <div className="relative w-32 xl:w-36 shrink-0">
                  <Search className="pointer-events-none absolute left-2 top-1/2 h-3 w-3 -translate-y-1/2 text-[#94A3B8]" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={t.filterPlaceholder}
                    className="h-7 w-full rounded-[7px] border border-[#0B1320]/10 bg-white pl-7 pr-2 text-[11px] text-[#0B1320] placeholder:text-[#94A3B8] focus:border-[#0F3D5E] focus:outline-none"
                  />
                </div>

                {/* Desktop Slim Utility Actions: Share / Copy / CSV */}
                <div className="hidden sm:flex items-center gap-1">
                  <button
                    type="button"
                    data-track-action="copy_share"
                    onClick={handleCopyLink}
                    title={t.copyShareLink}
                    aria-label={t.copyShareLink}
                    className="inline-flex h-7 items-center gap-1 rounded-[7px] border border-[#0B1320]/10 bg-white px-2 text-[11px] font-semibold text-[#475569] hover:border-[#0F3D5E]/40 hover:text-[#0F3D5E] transition-colors"
                  >
                    {copiedMode === "link" ? (
                      <Check className="h-3 w-3 text-[#047857]" />
                    ) : (
                      <Link2 className="h-3 w-3 text-[#64748B]" />
                    )}
                  </button>
                  <button
                    type="button"
                    data-track-action="copy_summary"
                    onClick={handleCopySummary}
                    title={t.copySummary}
                    aria-label={t.copySummary}
                    className="inline-flex h-7 items-center gap-1 rounded-[7px] border border-[#0B1320]/10 bg-white px-2 text-[11px] font-semibold text-[#475569] hover:border-[#0F3D5E]/40 hover:text-[#0F3D5E] transition-colors"
                  >
                    {copiedMode === "summary" ? (
                      <Check className="h-3 w-3 text-[#047857]" />
                    ) : (
                      <Copy className="h-3 w-3 text-[#64748B]" />
                    )}
                  </button>
                  <button
                    type="button"
                    data-track-action="export_csv"
                    onClick={handleExportCsv}
                    title={t.exportCsvBtn}
                    className="inline-flex h-7 items-center gap-1 rounded-[7px] border border-[#0B1320]/10 bg-white px-2 text-[11px] font-semibold text-[#475569] hover:border-[#0F3D5E]/40 hover:text-[#0F3D5E] transition-colors"
                  >
                    {copiedMode === "csv" ? (
                      <Check className="h-3 w-3 text-[#047857]" />
                    ) : (
                      <Download className="h-3 w-3 text-[#64748B]" />
                    )}
                    <span>{copiedMode === "csv" ? "OK" : "CSV"}</span>
                  </button>
                </div>

                {/* Mobile Sort Dropdown */}
                <select
                  aria-label={t.sortAria}
                  value={sortKey}
                  onChange={(e) => toggleSort(e.target.value as SortKey)}
                  className="md:hidden h-7 rounded-[7px] border border-[#0B1320]/10 bg-white px-2 text-xs font-semibold text-[#0B1320]"
                >
                  {mode === "reverse" ? (
                    <option value="requiredPrice">{revLabels.sortOptRequired}</option>
                  ) : (
                    <option value="annualNet">{t.sortOptAnnualNet}</option>
                  )}
                  <option value="effectiveRatePct">{t.sortOptEffRate}</option>
                  <option value="totalFeePerSale">{t.sortOptFeeSale}</option>
                </select>
              </div>
            </div>

            {/* Subtle Non-MoR Filter Strip (only 1 quiet line inside table header if applicable) */}
            {bestRow && !PLATFORMS[bestRow.platformId].isMoR && bestMorRow && category === "all" && (
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#0B1320]/[0.06] bg-[#FFFBEB]/65 px-3.5 py-1.5 text-[11px] text-[#475569]">
                <span className="truncate sm:whitespace-normal">
                  {formatHubNonMorWarning(
                    locale,
                    PLATFORMS[bestRow.platformId].name,
                    PLATFORMS[bestMorRow.platformId].name
                  )}
                </span>
                <button
                  type="button"
                  onClick={() => setCategory("Merchant of Record")}
                  className="font-semibold text-[#0F3D5E] hover:underline shrink-0"
                >
                  {formatFilterMorBtn(locale)}
                </button>
              </div>
            )}

            {/* MOBILE COMPACT LEDGER CARDS (< md) */}
            <div className="divide-y divide-[#0B1320]/[0.06] md:hidden">
              {ranked.length === 0 ? (
                <div className="py-8 text-center text-sm text-[#64748B]">
                  {t.noMatchingPlatforms}
                </div>
              ) : (
                ranked.map((row, idx) => {
                  const meta = PLATFORMS[row.platformId];
                  const unsupported = !row.paymentMethodSupported;
                  const gap =
                    mode === "reverse"
                      ? row.requiredPrice - bestRequiredPrice
                      : bestAnnual - row.annualNet;
                  const isBest = !unsupported && Math.abs(gap) < (mode === "reverse" ? 0.01 : 1);
                  const tierBadge = localizeTierLabel(row.appliedTierLabel, locale);
                  const detailHref = buildCalcHref(`/${meta.slug}`, carryParams);
                  const officialHref = platformRates[row.platformId]?.officialUrl || meta.officialUrl;

                  return (
                    <div
                      key={row.platformId}
                      className={`p-3 space-y-2 ${
                        unsupported
                          ? "bg-[#F8FAFC] opacity-60"
                          : isBest
                            ? "bg-[#ECFDF5]/40"
                            : "bg-white"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 min-w-0">
                          <span
                            className={`inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full fin-num text-[11px] font-bold ${
                              isBest
                                ? "bg-[#047857] text-white"
                                : "bg-[#EEF2F6] text-[#475569]"
                            }`}
                          >
                            {idx + 1}
                          </span>
                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5">
                              <Link
                                href={detailHref}
                                className="font-bold text-sm text-[#0B1320] hover:text-[#0F3D5E] truncate"
                              >
                                {meta.name}
                              </Link>
                              {meta.isMoR && (
                                <span className="rounded bg-[#ECFDF5] px-1.5 py-0.5 text-[9px] font-bold text-[#047857] shrink-0">
                                  MoR
                                </span>
                              )}
                              {tierBadge && (
                                <span className="rounded bg-[#EEF2F6] px-1.5 py-0.5 text-[9px] font-semibold text-[#475569] shrink-0">
                                  {tierBadge}
                                </span>
                              )}
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-1.5 shrink-0">
                          {unsupported ? (
                            <span className="rounded bg-[#FFFBEB] px-1.5 py-0.5 text-[10px] font-semibold text-[#B45309]">
                              {t.unsupportedShort}
                            </span>
                          ) : isBest ? (
                            <span className="rounded bg-[#ECFDF5] px-1.5 py-0.5 text-[10px] font-bold text-[#047857]">
                              {t.bestBadge}
                            </span>
                          ) : (
                            <span className="fin-num text-[11px] font-semibold text-[#BE123C]">
                              {mode === "reverse"
                                ? `+${formatCurrency(gap)}`
                                : `−${formatCurrency(gap)}${t.yrSuffix}`}
                            </span>
                          )}
                          <a
                            href={officialHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            data-partner={row.platformId}
                            data-track-placement="table_row"
                            title={formatOpenPlatformOfficialTitle(locale, meta.name)}
                            aria-label={formatOpenPlatformOfficialTitle(locale, meta.name)}
                            className="inline-flex h-6 w-6 items-center justify-center rounded-[6px] text-[#64748B] hover:bg-[#EEF2F6] hover:text-[#0F3D5E]"
                          >
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-2 rounded-[10px] bg-[#F8FAFC] px-2.5 py-1.5 text-xs">
                        <div>
                          <span className="block text-[10px] text-[#64748B]">{t.colEffRate}</span>
                          <span className="fin-num font-bold text-[#0B1320]">
                            {formatPercent(row.effectiveRatePct)}
                          </span>
                        </div>
                        <div>
                          <span className="block text-[10px] text-[#64748B]">{t.colMonthlyNet}</span>
                          <span
                            className={`fin-num font-bold ${
                              row.monthlyNet <= 0 ? "text-[#BE123C]" : "text-[#047857]"
                            }`}
                          >
                            {formatCurrency(row.monthlyNet)}
                          </span>
                        </div>
                        <div className="text-right">
                          <span className="block text-[10px] text-[#64748B]">
                            {mode === "reverse" ? revLabels.colRequiredPrice : t.colAnnualNet}
                          </span>
                          <span
                            className={`fin-num font-bold ${
                              mode === "forward" && row.annualNet <= 0
                                ? "text-[#BE123C]"
                                : "text-[#0B1320]"
                            }`}
                          >
                            {mode === "reverse"
                              ? formatCurrency(row.requiredPrice)
                              : formatCurrency(row.annualNet)}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* DESKTOP & TABLET LEDGER TABLE (>= md) */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-left text-sm" data-hub-table="1">
                <thead>
                  <tr className="border-b border-[#0B1320]/[0.08] bg-[#EEF2F6]/55 text-[11px] uppercase tracking-wider text-[#64748B]">
                    <th className="py-2.5 pl-4 pr-2 font-semibold">{t.colPlatform}</th>
                    <th className="py-2.5 px-2 font-semibold">{t.colTaxMor}</th>
                    <th className="py-2.5 px-2 text-right font-semibold">
                      <button
                        type="button"
                        onClick={() => toggleSort("effectiveRatePct")}
                        className="inline-flex items-center gap-1 hover:text-[#0B1320] transition-colors"
                      >
                        {t.colEffRate}
                        {renderSortIcon("effectiveRatePct")}
                      </button>
                    </th>
                    <th className="py-2.5 px-2 text-right font-semibold">
                      <button
                        type="button"
                        onClick={() => toggleSort("totalFeePerSale")}
                        className="inline-flex items-center gap-1 hover:text-[#0B1320] transition-colors"
                      >
                        {t.colFeeSale}
                        {renderSortIcon("totalFeePerSale")}
                      </button>
                    </th>
                    <th className="py-2.5 px-2 text-right font-semibold">
                      <button
                        type="button"
                        onClick={() => toggleSort("monthlyNet")}
                        className="inline-flex items-center gap-1 hover:text-[#0B1320] transition-colors"
                      >
                        {t.colMonthlyNet}
                        {renderSortIcon("monthlyNet")}
                      </button>
                    </th>
                    <th className="py-2.5 px-2 text-right font-semibold">
                      {mode === "reverse" ? (
                        <button
                          type="button"
                          onClick={() => toggleSort("requiredPrice")}
                          className="inline-flex items-center gap-1 text-[#0F3D5E] hover:text-[#0B1320] transition-colors"
                        >
                          {revLabels.colRequiredPrice}
                          {renderSortIcon("requiredPrice")}
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => toggleSort("annualNet")}
                          className="inline-flex items-center gap-1 hover:text-[#0B1320] transition-colors"
                        >
                          {t.colAnnualNet}
                          {renderSortIcon("annualNet")}
                        </button>
                      )}
                    </th>
                    <th className="py-2.5 pl-2 pr-3 text-right font-semibold">
                      {mode === "reverse" ? revLabels.colPriceGap : t.colVsBest}
                    </th>
                    <th className="py-2.5 pr-3 w-8" aria-label={t.officialShort} />
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#0B1320]/[0.06]">
                  {ranked.length === 0 ? (
                    <tr>
                      <td colSpan={8} className="py-10 text-center text-sm text-[#64748B]">
                        {t.noMatchingPlatforms}
                      </td>
                    </tr>
                  ) : (
                    ranked.map((row, idx) => {
                      const meta = PLATFORMS[row.platformId];
                      const localizedCategory =
                        localizedCategories?.[row.platformId] ?? meta.category;
                      const unsupported = !row.paymentMethodSupported;
                      const gap =
                        mode === "reverse"
                          ? row.requiredPrice - bestRequiredPrice
                          : bestAnnual - row.annualNet;
                      const isBest = !unsupported && Math.abs(gap) < (mode === "reverse" ? 0.01 : 1);
                      const tierBadge = localizeTierLabel(row.appliedTierLabel, locale);
                      const noPaypalWarning = paymentMethod === "paypal" && !row.supportsPayPal;
                      const mixedCardOnly = paymentMethod === "mixed" && !row.supportsPayPal;
                      const noAchWarning = paymentMethod === "ach" && !row.supportsAch;
                      const achSupported = paymentMethod === "ach" && row.supportsAch;
                      const detailHref = buildCalcHref(`/${meta.slug}`, carryParams);

                      return (
                        <tr
                          key={row.platformId}
                          data-hub-row={row.platformId}
                          className={
                            unsupported
                              ? "bg-[#F8FAFC] opacity-55 hover:opacity-80 transition-opacity"
                              : isBest
                                ? "bg-[#ECFDF5]/35 hover:bg-[#ECFDF5]/60 transition-colors"
                                : "hover:bg-[#F8FAFC] transition-colors"
                          }
                        >
                          <td className="py-2.5 pl-4 pr-2">
                            <div className="flex items-center gap-2.5">
                              <span
                                className={`inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full fin-num text-[11px] font-bold ${
                                  isBest
                                    ? "bg-[#047857] text-white"
                                    : "bg-[#EEF2F6] text-[#475569]"
                                }`}
                              >
                                {idx + 1}
                              </span>
                              <div className="min-w-0">
                                <div className="flex items-center gap-1.5">
                                  <Link
                                    href={detailHref}
                                    onClick={() =>
                                      trackTelemetry("nav_route_click", {
                                        option_key: "platform_switch",
                                        option_value: meta.slug,
                                        target_path: detailHref,
                                        placement: "table_row",
                                      })
                                    }
                                    className="font-semibold text-[13.5px] text-[#0B1320] hover:text-[#0F3D5E] hover:underline truncate transition-colors"
                                    title={formatOpenPlatformCalcTitle(locale, meta.name)}
                                  >
                                    {meta.name}
                                  </Link>
                                  {row.platformId === "lemon-squeezy" && (
                                    <span className="rounded bg-[#FFFBEB] px-1.5 py-0.5 text-[10px] font-semibold text-[#B45309] whitespace-nowrap">
                                      {formatSunsetShortBadge(locale)}
                                    </span>
                                  )}
                                  {tierBadge && (
                                    <span className="rounded bg-[#EEF2F6] px-1.5 py-0.5 text-[10px] font-semibold text-[#475569] whitespace-nowrap">
                                      {tierBadge}
                                    </span>
                                  )}
                                </div>
                                <div className="flex flex-wrap items-center gap-1">
                                  <span className="text-[11px] text-[#64748B] truncate">
                                    {localizedCategory}
                                  </span>
                                  {noPaypalWarning && (
                                    <span className="rounded bg-[#FFFBEB] px-1 py-0.5 text-[9px] font-semibold text-[#B45309]">
                                      {t.cardOnlyBadge}
                                    </span>
                                  )}
                                  {mixedCardOnly && (
                                    <span className="rounded bg-[#EEF2F6] px-1 py-0.5 text-[9px] font-semibold text-[#64748B]">
                                      {t.cardOnlyMixedBadge}
                                    </span>
                                  )}
                                  {noAchWarning && (
                                    <span className="rounded bg-[#FFFBEB] px-1 py-0.5 text-[9px] font-semibold text-[#B45309]">
                                      {t.achUnsupportedBadge}
                                    </span>
                                  )}
                                  {achSupported && (
                                    <span className="rounded bg-[#EFF6FF] px-1 py-0.5 text-[9px] font-semibold text-[#1D4ED8]">
                                      {t.achSupportedBadge}
                                    </span>
                                  )}
                                </div>
                              </div>
                            </div>
                          </td>

                          <td className="py-2.5 px-2">
                            {meta.isMoR ? (
                              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#047857] whitespace-nowrap">
                                <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
                                {t.fullMor}
                              </span>
                            ) : (
                              <span
                                className={`text-[11px] whitespace-nowrap ${
                                  taxRatePct > 0
                                    ? "font-semibold text-[#B45309]"
                                    : "text-[#64748B]"
                                }`}
                              >
                                {t.selfManaged}
                              </span>
                            )}
                          </td>

                          <td className="py-2.5 px-2 text-right fin-num text-[13px] font-semibold text-[#0B1320] whitespace-nowrap">
                            {formatPercent(row.effectiveRatePct)}
                          </td>

                          <td className="py-2.5 px-2 text-right fin-num text-[13px] whitespace-nowrap">
                            <span className="text-[#BE123C]">
                              −{formatCurrency(row.totalFeePerSale)}
                            </span>
                            {showLocal && (
                              <span className="block text-[10px] text-[#64748B]">
                                ≈ −{formatLocal(row.totalFeePerSale)}
                              </span>
                            )}
                          </td>

                          <td className="py-2.5 px-2 text-right fin-num text-[13px] whitespace-nowrap">
                            <span
                              className={`font-semibold ${
                                row.monthlyNet <= 0 ? "text-[#BE123C]" : "text-[#047857]"
                              }`}
                            >
                              {formatCurrency(row.monthlyNet)}
                            </span>
                            {showLocal && (
                              <span className="block text-[10px] text-[#64748B]">
                                ≈ {formatLocal(row.monthlyNet, true)}
                              </span>
                            )}
                          </td>

                          <td className="py-2.5 px-2 text-right fin-num text-[13px] whitespace-nowrap">
                            {mode === "reverse" ? (
                              <>
                                <span className="font-bold text-[#0B1320]">
                                  {formatCurrency(row.requiredPrice)}
                                </span>
                                {showLocal && (
                                  <span className="block text-[10px] text-[#64748B]">
                                    ≈ {formatLocal(row.requiredPrice)}
                                  </span>
                                )}
                              </>
                            ) : (
                              <>
                                <span
                                  className={`font-bold ${
                                    row.annualNet <= 0 ? "text-[#BE123C]" : "text-[#0B1320]"
                                  }`}
                                >
                                  {formatCurrency(row.annualNet)}
                                </span>
                                {showLocal && (
                                  <span className="block text-[10px] text-[#64748B]">
                                    ≈ {formatLocal(row.annualNet, true)}
                                  </span>
                                )}
                              </>
                            )}
                          </td>

                          <td className="py-2.5 pl-2 pr-3 text-right fin-num text-xs whitespace-nowrap">
                            {unsupported ? (
                              <span className="text-[11px] font-medium text-[#94A3B8]">
                                {t.naShort}
                              </span>
                            ) : isBest ? (
                              <span className="inline-flex items-center rounded-md bg-[#ECFDF5] px-2 py-0.5 text-[11px] font-bold text-[#047857]">
                                {t.bestBadge}
                              </span>
                            ) : (
                              <div>
                                <span className="text-[#BE123C] font-medium">
                                  {mode === "reverse"
                                    ? `+${formatCurrency(gap)}`
                                    : `−${formatCurrency(gap)}${t.yrSuffix}`}
                                </span>
                                {showLocal && (
                                  <span className="block text-[10px] text-[#BE123C]/75">
                                    ≈{" "}
                                    {mode === "reverse"
                                      ? `+${formatLocal(gap)}`
                                      : `−${formatLocal(gap, true)}`}
                                  </span>
                                )}
                              </div>
                            )}
                          </td>

                          {/* Subtle quiet external link icon (no noisy green button per row!) */}
                          <td className="py-2.5 pr-3 text-right">
                            <a
                              href={platformRates[row.platformId]?.officialUrl || meta.officialUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              data-partner={row.platformId}
                              data-track-placement="table_row"
                              title={formatOpenPlatformOfficialTitle(locale, meta.name)}
                              aria-label={formatOpenPlatformOfficialTitle(locale, meta.name)}
                              className="inline-flex h-6 w-6 items-center justify-center rounded-[6px] text-[#64748B] hover:bg-[#EEF2F6] hover:text-[#0F3D5E] transition-colors"
                            >
                              <ArrowUpRight className="h-3.5 w-3.5" />
                            </a>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
