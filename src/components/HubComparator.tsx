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
  SlidersHorizontal,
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
  formatSwitchAndSaveCta,
  formatTableTopStartCta,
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
import { trackEvent } from "@/lib/analytics";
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

const QUICK_PRICES = [9, 19, 29, 49, 99, 199];
const QUICK_VOLUMES = [20, 50, 100, 300];
const HUB_DRAFT_KEY = "cfc_draft:hub";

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

  // Collapsible advanced toggles & compact FX editor
  const [advancedOpen, setAdvancedOpen] = useState<boolean>(false);
  const [editingFx, setEditingFx] = useState<boolean>(false);
  const [draftFx, setDraftFx] = useState<string>("");

  const showLocal = currency !== "USD";
  const isLocalInput = showLocal && priceInputCur === "LOCAL";
  const priceDecimals = currencyMeta.decimals;
  const priceInputFocusedRef = useRef(false);
  const prevLocalSyncRef = useRef({ currency, activeRate, isLocalInput: false });
  const draftHydratedRef = useRef(false);

  // Hydrate draft (after language switch) or URL query string on mount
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
            if (d.paymentMethod === "card" || d.paymentMethod === "paypal" || d.paymentMethod === "mixed" || d.paymentMethod === "ach") {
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
              try { window.sessionStorage.removeItem(PRESERVE_DRAFT_KEY); } catch {}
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

  // Keep localPriceDraft in sync when currency or FX rate changes while input is unfocused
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

  // Persist workbench draft to sessionStorage for smooth language switching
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
    trackEvent("preset_select", { val: key });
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

  // Break-even crossover insight (Forward mode only)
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

  const activeToggleTags = useMemo(() => {
    const tags: string[] = [];
    if (isInternational) tags.push(t.tagIntl);
    if (isSubscription) tags.push(t.tagSub);
    if (isNonUsdPayout) tags.push(t.tagFx);
    if (autoOptimizeTier) tags.push(t.tagAutoTier);
    return tags;
  }, [isInternational, isSubscription, isNonUsdPayout, autoOptimizeTier, t]);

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
      setCopiedMode("link");
      trackEvent("share_copy", { val: "link" });
      window.setTimeout(() => setCopiedMode("none"), 2200);
    } catch {
      // Fallback ignored
    }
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
      setCopiedMode("summary");
      trackEvent("share_copy", { val: "summary" });
      window.setTimeout(() => setCopiedMode("none"), 2200);
    } catch {
      // Fallback ignored
    }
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
      trackEvent("csv_export", { val: currency });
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
      return <ArrowUpDown className="h-3 w-3 text-slate-300" />;
    }
    return sortDir === "asc" ? (
      <ArrowUp className="h-3 w-3 text-emerald-600" />
    ) : (
      <ArrowDown className="h-3 w-3 text-emerald-600" />
    );
  };

  return (
    <section id="compare-all" className="scroll-mt-20 space-y-5">
      {/* Section Header + Share / Export Actions */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div className="hidden sm:block">
          <h2 className="text-xl font-extrabold tracking-tight text-slate-950 sm:text-2xl">
            {t.hubTitle}
          </h2>
          <p className="mt-0.5 text-sm text-slate-600">{t.hubSub}</p>
        </div>
        <div className="hidden sm:flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleCopyLink}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-sm hover:border-emerald-400 hover:text-emerald-700 transition-colors"
          >
            {copiedMode === "link" ? (
              <Check className="h-3.5 w-3.5 text-emerald-600" />
            ) : (
              <Link2 className="h-3.5 w-3.5 text-slate-400" />
            )}
            {copiedMode === "link" ? t.copiedLink : t.copyShareLink}
          </button>
          <button
            type="button"
            onClick={handleCopySummary}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-sm hover:border-emerald-400 hover:text-emerald-700 transition-colors"
          >
            {copiedMode === "summary" ? (
              <Check className="h-3.5 w-3.5 text-emerald-600" />
            ) : (
              <Copy className="h-3.5 w-3.5 text-slate-400" />
            )}
            {copiedMode === "summary" ? t.copiedSummary : t.copySummary}
          </button>
          <button
            type="button"
            onClick={handleExportCsv}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-sm hover:border-emerald-400 hover:text-emerald-700 transition-colors"
          >
            {copiedMode === "csv" ? (
              <Check className="h-3.5 w-3.5 text-emerald-600" />
            ) : (
              <Download className="h-3.5 w-3.5 text-slate-400" />
            )}
            {copiedMode === "csv" ? t.csvExportedBtn : t.exportCsvBtn}
          </button>
          <ProReportButton
            locale={locale}
            contextKey="hub"
            snapshotSummary={`$${numericPrice} × ${numericSales}/mo · ${currency}`}
          />
        </div>
      </div>

      {/* Mobile Quick-Jump Winner Summary Bar (< xl) */}
      {bestRow && (
        <a
          href="#hub-results"
          className="xl:hidden flex items-center justify-between gap-2 rounded-xl border border-emerald-200 bg-emerald-50/90 px-3.5 py-2.5 text-xs font-bold text-emerald-950 shadow-xs hover:bg-emerald-100/80 transition-colors"
        >
          <span className="inline-flex items-center gap-2 min-w-0">
            <Award className="h-4 w-4 text-emerald-600 shrink-0" />
            <span className="truncate">
              {formatHubMobileResultsJump(
                locale,
                PLATFORMS[bestRow.platformId].shortName,
                mode === "reverse"
                  ? formatCurrency(bestRow.requiredPrice)
                  : `${formatCurrency(bestRow.annualNet)}${t.yrSuffix}`,
                mode === "reverse"
              )}
            </span>
          </span>
        </a>
      )}

      {/* Main Split Workbench */}
      <div className="grid gap-5 xl:grid-cols-12 items-start">
        {/* LEFT RAIL: Compact One-Screen Sticky Controls */}
        <aside
          id="hub-inputs"
          className="min-w-0 scroll-mt-20 xl:col-span-4 xl:sticky xl:top-20 xl:max-h-[calc(100vh-5.5rem)] xl:overflow-y-auto rounded-2xl border border-slate-200/90 bg-white p-4 sm:p-5 shadow-sm space-y-3.5"
        >
          {/* Mode Switch: Forward Net Payout vs Reverse Target Price */}
          <div className="grid grid-cols-2 rounded-xl bg-slate-100 p-1 text-xs font-semibold">
            <button
              type="button"
              onClick={() => switchMode("forward")}
              className={`min-w-0 rounded-lg py-1.5 px-2 transition-all truncate ${
                mode === "forward"
                  ? "bg-white text-slate-950 shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              {t.modeNetPayout}
            </button>
            <button
              type="button"
              onClick={() => switchMode("reverse")}
              className={`min-w-0 rounded-lg py-1.5 px-2 transition-all truncate ${
                mode === "reverse"
                  ? "bg-white text-slate-950 shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              {t.modeReverse}
            </button>
          </div>

          {/* Scenario Presets + Reset */}
          <div>
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-slate-500">
                <SlidersHorizontal className="h-3.5 w-3.5 text-emerald-600" />
                {t.scenariosLabel}
              </div>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-400 hover:text-slate-700 transition-colors"
              >
                <RotateCcw className="h-3 w-3" />
                {t.resetLabel}
              </button>
            </div>
            <div className="mt-1.5 grid grid-cols-2 gap-1.5">
              {[
                { key: "saas", label: t.presetSaas, p: 29, s: 100, intl: true, sub: true },
                { key: "digital", label: t.presetDigital, p: 19, s: 50, intl: false, sub: false },
                { key: "course", label: t.presetCourse, p: 199, s: 20, intl: false, sub: false },
                { key: "tips", label: t.presetTips, p: 5, s: 200, intl: false, sub: false },
              ].map((preset) => (
                <button
                  key={preset.key}
                  type="button"
                  onClick={() =>
                    applyPreset(preset.key, preset.p, preset.s, preset.intl, preset.sub)
                  }
                  className={`min-w-0 rounded-xl border px-2.5 py-1.5 text-left text-xs font-semibold leading-snug break-words transition-all ${
                    activePreset === preset.key
                      ? "border-emerald-600 bg-emerald-50 text-emerald-900 shadow-sm"
                      : "border-slate-200 bg-slate-50/70 text-slate-700 hover:border-slate-300 hover:bg-slate-100"
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          {/* Side-by-Side Price & Monthly Orders + Compact Quick Chips */}
          <div className="grid grid-cols-2 gap-2.5">
            <div className="min-w-0">
              <div className="flex items-center justify-between gap-1">
                <label
                  htmlFor="hub-price"
                  className="block truncate text-[11px] font-semibold uppercase tracking-wide text-slate-600"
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
                    className="shrink-0 rounded border border-slate-200 bg-slate-50 px-1 py-0.5 font-mono text-[9px] font-bold text-emerald-700 hover:border-emerald-400 hover:bg-emerald-50"
                  >
                    {isLocalInput ? `${currency}→$` : `$⇄${currency}`}
                  </button>
                )}
              </div>
              <div className="relative mt-1">
                <span
                  className={`pointer-events-none absolute inset-y-0 left-0 flex items-center pl-2.5 text-slate-400 font-semibold ${
                    isLocalInput && currencyMeta.symbol.length > 2 ? "text-[11px]" : "text-sm"
                  }`}
                >
                  {isLocalInput ? currencyMeta.symbol : "$"}
                </span>
                <input
                  id="hub-price"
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
                  className={`w-full rounded-xl border py-2 pr-2.5 font-mono text-sm font-bold text-slate-950 focus:outline-none ${
                    isLocalInput && currencyMeta.symbol.length > 1 ? "pl-9" : "pl-7"
                  } ${validationBorderClass(priceField.isInvalid)}`}
                />
              </div>
              {isLocalInput && (
                <p className="mt-1 font-mono text-[10px] text-slate-500 truncate">
                  {formatLocalInputUsdEquiv(locale, formatCurrency(numericPrice))}
                </p>
              )}
              <div className="mt-1.5 flex flex-wrap gap-1">
                {isLocalInput
                  ? buildLocalQuickPrices(QUICK_PRICES, currencyMeta.symbol, activeRate, priceDecimals).map(
                      (lqp) => (
                        <button
                          key={lqp.localVal}
                          type="button"
                          onClick={() => {
                            setActivePreset("");
                            setLocalPriceDraft(lqp.draftStr);
                            setPrice(lqp.usdStr);
                          }}
                          className={`rounded border px-1.5 py-0.5 font-mono text-[11px] font-medium transition-colors ${
                            Number(localPriceDraft) === lqp.localVal
                              ? "border-emerald-600 bg-emerald-50 text-emerald-800"
                              : "border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-300"
                          }`}
                        >
                          {lqp.label}
                        </button>
                      )
                    )
                  : QUICK_PRICES.map((qp) => (
                      <button
                        key={qp}
                        type="button"
                        onClick={() => {
                          setActivePreset("");
                          setPrice(String(qp));
                        }}
                        className={`rounded border px-1.5 py-0.5 font-mono text-[11px] font-medium transition-colors ${
                          Number(price) === qp
                            ? "border-emerald-600 bg-emerald-50 text-emerald-800"
                            : "border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-300"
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
                className="block text-[11px] font-semibold uppercase tracking-wide text-slate-600"
              >
                {t.monthlySales}
              </label>
              <input
                id="hub-sales"
                type="number"
                min={1}
                step={1}
                value={sales}
                aria-invalid={salesField.isInvalid || undefined}
                onChange={(e) => {
                  setActivePreset("");
                  salesField.handleChange(e.target.value);
                }}
                onBlur={salesField.commit}
                onKeyDown={(e) => {
                  if (e.key === "Enter") salesField.commit();
                }}
                className={`mt-1 w-full rounded-xl border py-2 px-3 font-mono text-sm font-bold text-slate-950 focus:outline-none ${validationBorderClass(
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
                    }}
                    className={`rounded border px-1.5 py-0.5 font-mono text-[11px] font-medium transition-colors ${
                      Number(sales) === qv
                        ? "border-emerald-600 bg-emerald-50 text-emerald-800"
                        : "border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-300"
                    }`}
                  >
                    {qv}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <InputValidationNotice fields={[priceField, salesField]} />

          {/* Payment Method 4-Mode Control */}
          <div>
            <span className="block text-[11px] font-semibold uppercase tracking-wide text-slate-600">
              {t.buyerPayment}
            </span>
            <div className="mt-1 grid grid-cols-2 gap-1 rounded-xl bg-slate-100 p-1 text-xs font-semibold">
              {(
                [
                  { id: "card", label: t.card },
                  { id: "mixed", label: t.mixed },
                  { id: "paypal", label: t.paypal },
                  { id: "ach", label: t.ach },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setPaymentMethod(opt.id)}
                  className={`min-w-0 rounded-lg py-1.5 px-2 transition-all truncate ${
                    paymentMethod === opt.id
                      ? "bg-white text-slate-950 shadow-sm"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
            {paymentMethod === "mixed" && (
              <div className="mt-2 rounded-xl border border-emerald-200/80 bg-emerald-50/50 p-2.5 space-y-1.5">
                <div className="flex items-center justify-between text-[11px] font-semibold text-emerald-950">
                  <span>{formatMixedSplitText(paypalSharePct, locale)}</span>
                  <span className="font-mono text-emerald-700">PayPal {paypalSharePct}%</span>
                </div>
                <input
                  aria-label={t.paypalShareAria}
                  type="range"
                  min={5}
                  max={95}
                  step={5}
                  value={paypalSharePct}
                  onChange={(e) => setPaypalSharePct(Number(e.target.value))}
                  className="w-full accent-emerald-600 cursor-pointer"
                />
                <div className="flex items-center justify-between gap-1">
                  <span className="text-[10px] text-slate-500">{t.quickSplitLabel}</span>
                  <div className="flex gap-1">
                    {[20, 30, 50].map((pct) => (
                      <button
                        key={pct}
                        type="button"
                        onClick={() => setPaypalSharePct(pct)}
                        className={`rounded border px-1.5 py-0.5 font-mono text-[10px] font-semibold transition-colors ${
                          paypalSharePct === pct
                            ? "border-emerald-600 bg-emerald-600 text-white"
                            : "border-slate-200 bg-white text-slate-600 hover:border-emerald-400"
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
              <div className="mt-2 space-y-1">
                <label className="flex items-center justify-between gap-2 rounded-xl border border-amber-200 bg-amber-50/70 px-3 py-1.5 text-xs font-medium text-amber-950 cursor-pointer">
                  <span>{t.onlyPaypalSupported}</span>
                  <input
                    type="checkbox"
                    checked={onlyPaypalSupported}
                    onChange={(e) => setOnlyPaypalSupported(e.target.checked)}
                    className="h-4 w-4 rounded border-amber-400 text-amber-600 focus:ring-amber-600"
                  />
                </label>
              </div>
            )}
            {paymentMethod === "ach" && (
              <div className="mt-2 space-y-1.5">
                <label className="flex items-center justify-between gap-2 rounded-xl border border-sky-200 bg-sky-50/70 px-3 py-1.5 text-xs font-medium text-sky-950 cursor-pointer">
                  <span>{t.onlyAchSupported}</span>
                  <input
                    type="checkbox"
                    checked={onlyAchSupported}
                    onChange={(e) => setOnlyAchSupported(e.target.checked)}
                    className="h-4 w-4 rounded border-sky-400 text-sky-600 focus:ring-sky-600"
                  />
                </label>
                {isInternational && (
                  <div className="rounded-xl border border-amber-300 bg-amber-50/85 px-2.5 py-2 text-[11px] text-amber-950 space-y-1.5">
                    <p className="flex items-start gap-1.5 leading-snug">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0 mt-0.5 text-amber-600" />
                      <span>{formatAchIntlConflictNotice(locale)}</span>
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setActivePreset("");
                        setIsInternational(false);
                      }}
                      className="rounded-md border border-amber-300 bg-white px-2 py-0.5 text-[11px] font-bold text-amber-900 hover:bg-amber-100 transition-colors"
                    >
                      {formatTurnOffIntlBtn(locale)}
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Collapsible Surcharge & Fairness Toggles */}
          <div className="rounded-xl border border-slate-200/90 bg-slate-50/70 p-2.5">
            <button
              type="button"
              onClick={() => setAdvancedOpen((v) => !v)}
              className="flex w-full items-center justify-between gap-2 text-left text-xs font-bold text-slate-800 hover:text-emerald-800 transition-colors"
            >
              <div className="flex min-w-0 flex-wrap items-center gap-1.5">
                <span>{t.scenarioTierRules}</span>
                {activeToggleTags.length > 0 && (
                  <span className="rounded bg-emerald-100/90 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-800 truncate">
                    {activeToggleTags.join(" · ")}
                  </span>
                )}
              </div>
              {advancedOpen ? (
                <ChevronUp className="h-3.5 w-3.5 text-slate-400 shrink-0" />
              ) : (
                <ChevronDown className="h-3.5 w-3.5 text-slate-400 shrink-0" />
              )}
            </button>

            {!advancedOpen && (
              <div className="mt-2 grid grid-cols-2 gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setActivePreset("");
                    setIsInternational((v) => !v);
                  }}
                  className={`min-w-0 rounded-lg border px-2 py-1 text-[11px] font-semibold transition-all text-left truncate ${
                    isInternational
                      ? "border-emerald-500 bg-emerald-50 text-emerald-900"
                      : "border-slate-200 bg-white text-slate-600 hover:border-slate-300"
                  }`}
                >
                  {isInternational ? "✓ " : ""}
                  {t.pillIntlCards}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActivePreset("");
                    setIsSubscription((v) => !v);
                  }}
                  className={`min-w-0 rounded-lg border px-2 py-1 text-[11px] font-semibold transition-all text-left truncate ${
                    isSubscription
                      ? "border-emerald-500 bg-emerald-50 text-emerald-900"
                      : "border-slate-200 bg-white text-slate-600 hover:border-slate-300"
                  }`}
                >
                  {isSubscription ? "✓ " : ""}
                  {t.pillRecurringSub}
                </button>
              </div>
            )}

            {advancedOpen && (
              <div className="mt-2.5 space-y-2 border-t border-slate-200/70 pt-2.5 text-xs text-slate-700">
                <label className="flex items-center justify-between gap-2 cursor-pointer">
                  <span>{t.intlBuyers}</span>
                  <input
                    type="checkbox"
                    checked={isInternational}
                    onChange={(e) => {
                      setActivePreset("");
                      setIsInternational(e.target.checked);
                    }}
                    className="h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-600"
                  />
                </label>
                <label className="flex items-center justify-between gap-2 cursor-pointer">
                  <span>{t.recurringSub}</span>
                  <input
                    type="checkbox"
                    checked={isSubscription}
                    onChange={(e) => {
                      setActivePreset("");
                      setIsSubscription(e.target.checked);
                    }}
                    className="h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-600"
                  />
                </label>
                <label className="flex items-center justify-between gap-2 cursor-pointer">
                  <span>{t.nonUsdFx}</span>
                  <input
                    type="checkbox"
                    checked={isNonUsdPayout}
                    onChange={(e) => setIsNonUsdPayout(e.target.checked)}
                    className="h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-600"
                  />
                </label>
                <label
                  title={t.autoOptimizeHint}
                  className="flex items-center justify-between gap-2 rounded-lg border border-emerald-200/80 bg-emerald-50/70 px-2.5 py-1.5 text-xs font-semibold text-emerald-950 cursor-pointer"
                >
                  <span className="inline-flex items-center gap-1.5">
                    <Sparkles className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                    {t.autoOptimizeTier}
                  </span>
                  <input
                    type="checkbox"
                    checked={autoOptimizeTier}
                    onChange={(e) => setAutoOptimizeTier(e.target.checked)}
                    className="h-4 w-4 rounded border-emerald-300 text-emerald-600 focus:ring-emerald-600"
                  />
                </label>
              </div>
            )}
          </div>

          {/* Compact Collapsible Live Tax & Fee Rate Sync Module */}
          <TaxAndRatesBox variant="sidebar" locale={locale} localizedHeadlines={localizedHeadlines} />

          {/* Compact Inline FX Strip when a non-USD display currency is selected */}
          {showLocal && (
            <div className="rounded-xl border border-slate-200 bg-slate-50/90 px-3 py-2 text-[11px] space-y-1.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1 font-semibold text-slate-700">
                  <ArrowRightLeft className="h-3 w-3 text-emerald-600" />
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
                        className="w-16 rounded border border-emerald-400 bg-white px-1.5 py-0.5 font-mono text-[11px] font-bold text-slate-900 focus:outline-none"
                        autoFocus
                      />
                      <button
                        type="button"
                        onClick={handleSaveFx}
                        className="rounded bg-emerald-600 p-0.5 text-white"
                      >
                        <Check className="h-2.5 w-2.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditingFx(false)}
                        className="rounded bg-slate-200 p-0.5 text-slate-600"
                      >
                        <X className="h-2.5 w-2.5" />
                      </button>
                    </span>
                  ) : (
                    <span className="font-mono font-bold text-slate-900">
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
                      className="inline-flex items-center gap-0.5 font-semibold text-slate-600 hover:text-emerald-700"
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
                        className="font-semibold text-emerald-700 hover:underline"
                      >
                        {t.fxResetLiveBtn}
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => void refreshFxRates()}
                      disabled={fxStatus === "loading"}
                      title={t.fxRefreshTitle}
                      className="rounded border border-slate-200 bg-white p-1 text-emerald-700 hover:bg-emerald-50"
                    >
                      <RefreshCw
                        className={`h-2.5 w-2.5 ${fxStatus === "loading" ? "animate-spin" : ""}`}
                      />
                    </button>
                  </div>
                )}
              </div>
              {!isNonUsdPayout && (
                <div className="flex items-center justify-between gap-2 text-[10px] text-amber-800">
                  <span>{t.fxSpreadOffMsg}</span>
                  <button
                    type="button"
                    onClick={() => setIsNonUsdPayout(true)}
                    className="font-bold text-emerald-700 hover:underline shrink-0"
                  >
                    {t.fxEnableBtn}
                  </button>
                </div>
              )}
              {isNonUsdPayout && (
                <div className="flex items-center justify-between gap-2 text-[10px] text-slate-600">
                  <span>{t.fxWiseTipMsg}</span>
                  <a
                    href="https://wise.com/us/business/"
                    target="_blank"
                    rel="noopener noreferrer"
                    data-partner="wise"
                    className="inline-flex items-center gap-0.5 font-bold text-emerald-700 hover:underline shrink-0"
                  >
                    {t.fxWiseLinkText}
                  </a>
                </div>
              )}
            </div>
          )}

          {/* Gross / Target Summary Strip */}
          <div className="rounded-xl bg-slate-900 px-3.5 py-2.5 text-white space-y-1.5 text-xs">
            <div className="flex items-center justify-between gap-2">
              <div>
                <span className="text-[10px] text-slate-400 block">
                  {mode === "reverse" ? revLabels.monthlyTarget : t.monthlyGross}
                </span>
                <span className="font-mono text-sm font-bold tabular-nums">
                  {formatCurrency(monthlyGross)}
                </span>
                {showLocal && (
                  <span className="block font-mono text-[10px] text-slate-300 tabular-nums">
                    ≈ {formatLocal(monthlyGross, true)}
                  </span>
                )}
              </div>
              <div className="text-right">
                <span className="text-[10px] text-slate-400 block">
                  {mode === "reverse" ? revLabels.annualTarget : t.annualGross}
                </span>
                <span className="font-mono text-sm font-bold text-emerald-400 tabular-nums">
                  {formatCurrency(monthlyGross * 12)}
                </span>
                {showLocal && (
                  <span className="block font-mono text-[10px] text-emerald-300/80 tabular-nums">
                    ≈ {formatLocal(monthlyGross * 12, true)}
                  </span>
                )}
              </div>
            </div>
            {taxRatePct > 0 && bestRow && mode === "forward" && (
              <div className="border-t border-slate-700/80 pt-1.5 font-mono text-[11px] text-amber-300 tabular-nums">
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

        {/* RIGHT STAGE: Live KPI Strip + Break-Even Tip + Category Filter + Responsive Cards/Table */}
        <div id="hub-results" className="min-w-0 scroll-mt-20 xl:col-span-8 space-y-4">
          {/* Mobile Back-to-Inputs Link */}
          <div className="xl:hidden flex justify-end">
            <a
              href="#hub-inputs"
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-600 hover:border-emerald-400 hover:text-emerald-700"
            >
              {formatHubMobileEditInputs(locale)}
            </a>
          </div>

          {/* 3-Card Live KPI Strip */}
          <div className="grid gap-3 sm:grid-cols-3">
            {bestRow && (
              <div className="min-w-0 rounded-2xl border border-emerald-200 bg-gradient-to-br from-emerald-50 to-white p-4 shadow-sm flex flex-col justify-between gap-3">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold uppercase tracking-wide text-emerald-800">
                      {mode === "reverse" ? revLabels.kpiBest : t.kpiCheapest}
                    </span>
                    <Award className="h-4 w-4 text-emerald-600 shrink-0" />
                  </div>
                  <div className="mt-1.5 flex items-center justify-between gap-2">
                    <Link
                      href={buildCalcHref(`/${PLATFORMS[bestRow.platformId].slug}`, carryParams)}
                      className="text-lg font-extrabold text-slate-950 hover:text-emerald-700 truncate transition-colors"
                    >
                      {PLATFORMS[bestRow.platformId].name}
                    </Link>
                  </div>
                  <p
                    className={`mt-0.5 font-mono text-xs font-semibold tabular-nums ${
                      mode === "forward" && bestRow.annualNet <= 0
                        ? "text-rose-700"
                        : "text-emerald-700"
                    }`}
                  >
                    {mode === "reverse"
                      ? `${formatCurrency(bestRow.requiredPrice)} · ${formatPercent(bestRow.effectiveRatePct)}`
                      : `${formatPercent(bestRow.effectiveRatePct)} ${t.kpiRateLabel} · ${formatCurrency(bestRow.annualNet)}${t.yrSuffix}`}
                  </p>
                  {showLocal && (
                    <p className="font-mono text-[11px] font-semibold text-emerald-800/80 tabular-nums">
                      ≈{" "}
                      {mode === "reverse"
                        ? formatLocal(bestRow.requiredPrice)
                        : `${formatLocal(bestRow.annualNet, true)}${t.yrSuffix}`}
                    </p>
                  )}
                </div>
                <div className="pt-2.5 border-t border-emerald-100 space-y-2">
                  <a
                    href={
                      platformRates[bestRow.platformId]?.officialUrl ||
                      PLATFORMS[bestRow.platformId].officialUrl
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                    data-partner={bestRow.platformId}
                    className="inline-flex w-full items-center justify-center gap-1 rounded-xl bg-emerald-600 px-3 py-2 text-xs font-bold text-white shadow-sm hover:bg-emerald-700 transition-colors"
                  >
                    <span className="truncate">
                      {formatStartWithCta(locale, PLATFORMS[bestRow.platformId].shortName)}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                  </a>
                  <div className="flex items-center justify-between gap-2 text-[11px]">
                    <Link
                      href={buildCalcHref(`/${PLATFORMS[bestRow.platformId].slug}`, carryParams)}
                      className="font-semibold text-emerald-800 hover:underline shrink-0"
                    >
                      {t.kpiCalcLink}
                    </Link>
                  </div>
                  <p className="text-[10px] leading-snug text-slate-500">
                    {formatPartnerDisclosure(locale)}
                  </p>
                </div>
              </div>
            )}

            {bestMorRow && (
              <div className="min-w-0 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm flex flex-col justify-between gap-3">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                      {mode === "reverse" ? revLabels.kpiBestMor : t.kpiBestMor}
                    </span>
                    <ShieldCheck className="h-4 w-4 text-emerald-600 shrink-0" />
                  </div>
                  <div className="mt-1.5 flex items-center justify-between gap-2">
                    <Link
                      href={buildCalcHref(`/${PLATFORMS[bestMorRow.platformId].slug}`, carryParams)}
                      className="text-lg font-extrabold text-slate-950 hover:text-emerald-700 truncate transition-colors"
                    >
                      {PLATFORMS[bestMorRow.platformId].name}
                    </Link>
                  </div>
                  <p
                    className={`mt-0.5 font-mono text-xs font-semibold tabular-nums ${
                      mode === "forward" && bestMorRow.annualNet <= 0
                        ? "text-rose-700"
                        : "text-slate-700"
                    }`}
                  >
                    {mode === "reverse"
                      ? `${formatCurrency(bestMorRow.requiredPrice)} · ${formatPercent(bestMorRow.effectiveRatePct)}`
                      : `${formatPercent(bestMorRow.effectiveRatePct)} ${t.kpiRateLabel} · ${formatCurrency(bestMorRow.annualNet)}${t.yrSuffix}`}
                  </p>
                  {showLocal && (
                    <p className="font-mono text-[11px] font-semibold text-slate-500 tabular-nums">
                      ≈{" "}
                      {mode === "reverse"
                        ? formatLocal(bestMorRow.requiredPrice)
                        : `${formatLocal(bestMorRow.annualNet, true)}${t.yrSuffix}`}
                    </p>
                  )}
                </div>
                <div className="pt-2.5 border-t border-slate-100 space-y-2">
                  <a
                    href={
                      platformRates[bestMorRow.platformId]?.officialUrl ||
                      PLATFORMS[bestMorRow.platformId].officialUrl
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                    data-partner={bestMorRow.platformId}
                    className="inline-flex w-full items-center justify-center gap-1 rounded-xl border border-emerald-300 bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-900 hover:bg-emerald-600 hover:text-white hover:border-emerald-600 transition-colors"
                  >
                    <span className="truncate">
                      {formatStartWithCta(locale, PLATFORMS[bestMorRow.platformId].shortName)}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                  </a>
                  <div className="flex items-center justify-between gap-2 text-[11px]">
                    <Link
                      href={buildCalcHref(`/${PLATFORMS[bestMorRow.platformId].slug}`, carryParams)}
                      className="font-semibold text-emerald-700 hover:underline shrink-0"
                    >
                      {t.kpiCalcLink}
                    </Link>
                  </div>
                  <p className="text-[10px] leading-snug text-slate-500">
                    {formatPartnerDisclosure(locale)}
                  </p>
                </div>
              </div>
            )}

            <div className="min-w-0 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm flex flex-col justify-between gap-3">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                    {mode === "reverse" ? revLabels.kpiSpread : t.kpiMaxSavings}
                  </span>
                  <TrendingDown className="h-4 w-4 text-amber-600 shrink-0" />
                </div>
                <p className="mt-1.5 font-mono text-lg font-extrabold text-slate-950 tabular-nums">
                  {mode === "reverse"
                    ? formatCurrency(maxSpread)
                    : `+${formatCurrency(maxSpread)}`}
                  {mode === "forward" && (
                    <span className="text-xs font-semibold text-slate-500">{t.yrSuffix}</span>
                  )}
                </p>
                {showLocal && (
                  <p className="font-mono text-[11px] font-semibold text-amber-700 tabular-nums">
                    ≈{" "}
                    {mode === "reverse"
                      ? formatLocal(maxSpread)
                      : `+${formatLocal(maxSpread, true)}${t.yrSuffix}`}
                  </p>
                )}
                <p className="mt-1 text-[11px] text-slate-500 truncate">
                  {mode === "reverse" ? revLabels.kpiSpreadSub : t.kpiVsHighest}
                  {worstRow ? ` (${PLATFORMS[worstRow.platformId].shortName})` : ""}
                </p>
              </div>
              {bestRow && (
                <div className="pt-2.5 border-t border-slate-100 space-y-1.5">
                  <a
                    href={
                      platformRates[bestRow.platformId]?.officialUrl ||
                      PLATFORMS[bestRow.platformId].officialUrl
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                    data-partner={bestRow.platformId}
                    className="inline-flex w-full items-center justify-center gap-1 rounded-xl bg-slate-900 px-2.5 py-2 text-[11px] font-bold text-white shadow-sm hover:bg-emerald-700 transition-colors"
                  >
                    <span className="truncate">
                      {formatSwitchAndSaveCta(
                        locale,
                        PLATFORMS[bestRow.platformId].shortName,
                        mode === "reverse"
                          ? formatCurrency(maxSpread)
                          : `$${Math.round(maxSpread).toLocaleString("en-US")}`,
                        mode === "reverse"
                      )}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                  </a>
                  <p className="text-[10px] leading-snug text-slate-500">
                    {formatPartnerDisclosure(locale)}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Negative-Net Warning Banner (Forward Mode when best row <= $0) */}
          {negativeBestAlert && (
            <div className="flex items-start gap-2.5 rounded-xl border border-rose-300 bg-rose-50/90 px-3.5 py-2.5 text-xs text-rose-950">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
              <div>
                <p className="font-bold">{negativeBestAlert.title}</p>
                <p className="mt-0.5 leading-relaxed text-rose-900">{negativeBestAlert.body}</p>
              </div>
            </div>
          )}

          {/* Dynamic Break-Even Crossover Tip Bar */}
          {breakEvenInsight &&
            breakEvenInsight.crossoverSales !== null &&
            breakEvenInsight.lowVolumeWinner !== "tie" &&
            breakEvenInsight.highVolumeWinner !== "tie" && (
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-emerald-200/80 bg-emerald-50/55 px-3.5 py-2.5 text-xs text-slate-800">
                <div className="flex items-start sm:items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5 sm:mt-0" />
                  <span>
                    <strong className="font-bold text-emerald-950">
                      {t.breakEvenPrefix}
                    </strong>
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
                    className="rounded-lg border border-emerald-300 bg-white px-2.5 py-1 font-mono text-[11px] font-bold text-emerald-800 hover:bg-emerald-100 transition-colors shrink-0"
                  >
                    {formatTestOrdersBtn(locale, breakEvenInsight.crossoverSales)}
                  </button>
                )}
              </div>
            )}

          {/* Contextual Notes: Self-managed #1 caveat & Tax calculation basis */}
          {bestRow && !PLATFORMS[bestRow.platformId].isMoR && bestMorRow && category === "all" && (
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-amber-200/90 bg-amber-50/70 px-3.5 py-2 text-xs text-amber-950">
              <div className="flex items-start sm:items-center gap-2">
                <AlertCircle className="h-4 w-4 text-amber-600 shrink-0 mt-0.5 sm:mt-0" />
                <span>
                  {formatHubNonMorWarning(
                    locale,
                    PLATFORMS[bestRow.platformId].name,
                    PLATFORMS[bestMorRow.platformId].name
                  )}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setCategory("Merchant of Record")}
                className="rounded-lg border border-amber-300 bg-white px-2.5 py-1 text-[11px] font-bold text-amber-900 hover:bg-amber-100 transition-colors shrink-0"
              >
                {formatFilterMorBtn(locale)}
              </button>
            </div>
          )}

          {taxRatePct > 0 && (
            <p className="px-1 text-[11px] leading-relaxed text-slate-500">
              {formatHubTaxFormulaNote(locale)}
            </p>
          )}

          {/* Table / Mobile Cards Container */}
          <div className="rounded-2xl border border-slate-200/90 bg-white shadow-sm overflow-hidden">
            {/* Category Pill Bar + Quick Search + Mobile Sort */}
            <div className="flex flex-col gap-2.5 border-b border-slate-100 bg-slate-50/70 px-4 py-3 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex flex-wrap items-center gap-1.5">
                {categoryTabs.map((tab) => {
                  const active = category === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setCategory(tab.id)}
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-all ${
                        active
                          ? "bg-slate-900 text-white shadow-sm"
                          : "bg-white text-slate-600 border border-slate-200 hover:border-slate-300 hover:text-slate-950"
                      }`}
                    >
                      <span>{tab.label}</span>
                      <span
                        className={`rounded-full px-1.5 py-0.5 font-mono text-[10px] ${
                          active ? "bg-white/20 text-white" : "bg-slate-100 text-slate-500"
                        }`}
                      >
                        {tab.count}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-2">
                <div className="relative flex-1 lg:w-48 shrink-0">
                  <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={t.filterPlaceholder}
                    className="w-full rounded-full border border-slate-200 bg-white py-1 pl-8 pr-3 text-xs text-slate-800 placeholder:text-slate-400 focus:border-emerald-500 focus:outline-none"
                  />
                </div>

                {/* Mobile Sort Dropdown */}
                <select
                  aria-label={t.sortAria}
                  value={sortKey}
                  onChange={(e) => toggleSort(e.target.value as SortKey)}
                  className="md:hidden rounded-full border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 focus:border-emerald-500 focus:outline-none shrink-0"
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

            {/* MOBILE COMPACT CARDS (< md): Zero Horizontal Scrolling */}
            <div className="divide-y divide-slate-100 md:hidden">
              {ranked.length === 0 ? (
                <div className="py-10 text-center text-sm text-slate-500">
                  {t.noMatchingPlatforms}
                </div>
              ) : (
                ranked.map((row, idx) => {
                  const meta = PLATFORMS[row.platformId];
                  const localizedCategory = localizedCategories?.[row.platformId] ?? meta.category;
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
                      className={`p-3.5 space-y-2.5 ${
                        unsupported
                          ? "bg-slate-50/70 opacity-65"
                          : isBest
                            ? "bg-emerald-50/50"
                            : "bg-white"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-start gap-2 min-w-0">
                          <span
                            className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full font-mono text-[11px] font-bold ${
                              isBest ? "bg-emerald-600 text-white" : "bg-slate-100 text-slate-600"
                            }`}
                          >
                            {idx + 1}
                          </span>
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-1.5">
                              <Link
                                href={detailHref}
                                className="font-bold text-sm text-slate-950 hover:text-emerald-700 hover:underline truncate"
                              >
                                {meta.name}
                              </Link>
                              {meta.isMoR ? (
                                <span className="rounded-full bg-emerald-100 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-800">
                                  MoR
                                </span>
                              ) : (
                                <span
                                  className={`rounded px-1.5 py-0.5 text-[10px] font-medium ${
                                    taxRatePct > 0
                                      ? "bg-amber-100 text-amber-900 font-semibold"
                                      : "bg-slate-100 text-slate-500"
                                  }`}
                                >
                                  {t.selfTaxShort}
                                </span>
                              )}
                              {row.platformId === "lemon-squeezy" && (
                                <span className="rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-semibold text-amber-900">
                                  {formatSunsetShortBadge(locale)}
                                </span>
                              )}
                              {tierBadge && (
                                <span className="rounded bg-emerald-100/80 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-800">
                                  {tierBadge}
                                </span>
                              )}
                            </div>
                            <p className="text-[11px] text-slate-500 truncate">
                              {localizedCategory}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-1.5 shrink-0">
                          {unsupported ? (
                            <span className="rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-semibold text-amber-800">
                              {t.unsupportedShort}
                            </span>
                          ) : isBest ? (
                            <span className="rounded-full bg-emerald-600 px-2 py-0.5 text-[10px] font-bold text-white">
                              {t.bestBadge}
                            </span>
                          ) : (
                            <span className="font-mono text-[11px] font-semibold text-rose-600 tabular-nums">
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
                            title={formatOpenPlatformOfficialTitle(locale, meta.name)}
                            className={
                              idx < 3 && !unsupported
                                ? "inline-flex items-center gap-0.5 rounded-lg bg-emerald-600 px-2 py-1 text-[10px] font-bold text-white shadow-xs hover:bg-emerald-700 transition-colors whitespace-nowrap shrink-0"
                                : "inline-flex items-center gap-0.5 rounded-md border border-slate-200 bg-white px-1.5 py-0.5 text-[10px] font-semibold text-slate-600 hover:border-emerald-400 hover:text-emerald-800 transition-colors whitespace-nowrap shrink-0"
                            }
                          >
                            {idx < 3 && !unsupported ? formatTableTopStartCta(locale) : t.officialShort}
                            <ArrowUpRight className="h-2.5 w-2.5 shrink-0" />
                          </a>
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-2 rounded-xl bg-slate-50/90 border border-slate-100 px-2.5 py-2 text-xs">
                        <div>
                          <span className="block text-[10px] text-slate-500">{t.colEffRate}</span>
                          <span className="font-mono font-bold text-slate-900 tabular-nums">
                            {formatPercent(row.effectiveRatePct)}
                          </span>
                          <span className="block font-mono text-[10px] text-rose-600 tabular-nums">
                            −{formatCurrency(row.totalFeePerSale)}
                            {t.perOrderUnit}
                          </span>
                        </div>
                        <div>
                          <span className="block text-[10px] text-slate-500">{t.colMonthlyNet}</span>
                          <span
                            className={`font-mono font-bold tabular-nums ${
                              row.monthlyNet <= 0 ? "text-rose-700" : "text-emerald-700"
                            }`}
                          >
                            {formatCurrency(row.monthlyNet)}
                          </span>
                          {showLocal && (
                            <span
                              className={`block font-mono text-[10px] tabular-nums truncate ${
                                row.monthlyNet <= 0 ? "text-rose-600" : "text-emerald-700/75"
                              }`}
                            >
                              ≈{formatLocal(row.monthlyNet, true)}
                            </span>
                          )}
                        </div>
                        <div className="text-right">
                          <span className="block text-[10px] text-slate-500">
                            {mode === "reverse" ? revLabels.colRequiredPrice : t.colAnnualNet}
                          </span>
                          <span
                            className={`font-mono font-extrabold tabular-nums ${
                              mode === "forward" && row.annualNet <= 0
                                ? "text-rose-700"
                                : "text-slate-950"
                            }`}
                          >
                            {mode === "reverse"
                              ? formatCurrency(row.requiredPrice)
                              : formatCurrency(row.annualNet)}
                          </span>
                          {showLocal && (
                            <span className="block font-mono text-[10px] text-slate-500 tabular-nums truncate">
                              ≈
                              {mode === "reverse"
                                ? formatLocal(row.requiredPrice)
                                : formatLocal(row.annualNet, true)}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* DESKTOP & TABLET TABLE (>= md) */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-[11px] uppercase tracking-wider text-slate-500 bg-white">
                    <th className="py-3 pl-4 pr-2 font-semibold">{t.colPlatform}</th>
                    <th className="py-3 px-2 font-semibold">{t.colTaxMor}</th>
                    <th className="py-3 px-2 text-right font-semibold">
                      <button
                        type="button"
                        onClick={() => toggleSort("effectiveRatePct")}
                        className="inline-flex items-center gap-1 hover:text-slate-900 transition-colors"
                      >
                        {t.colEffRate}
                        {renderSortIcon("effectiveRatePct")}
                      </button>
                    </th>
                    <th className="py-3 px-2 text-right font-semibold">
                      <button
                        type="button"
                        onClick={() => toggleSort("totalFeePerSale")}
                        className="inline-flex items-center gap-1 hover:text-slate-900 transition-colors"
                      >
                        {t.colFeeSale}
                        {renderSortIcon("totalFeePerSale")}
                      </button>
                    </th>
                    <th className="py-3 px-2 text-right font-semibold">
                      <button
                        type="button"
                        onClick={() => toggleSort("monthlyNet")}
                        className="inline-flex items-center gap-1 hover:text-slate-900 transition-colors"
                      >
                        {t.colMonthlyNet}
                        {renderSortIcon("monthlyNet")}
                      </button>
                    </th>
                    <th className="py-3 px-2 text-right font-semibold">
                      {mode === "reverse" ? (
                        <button
                          type="button"
                          onClick={() => toggleSort("requiredPrice")}
                          className="inline-flex items-center gap-1 text-emerald-800 hover:text-slate-900 transition-colors"
                        >
                          {revLabels.colRequiredPrice}
                          {renderSortIcon("requiredPrice")}
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => toggleSort("annualNet")}
                          className="inline-flex items-center gap-1 hover:text-slate-900 transition-colors"
                        >
                          {t.colAnnualNet}
                          {renderSortIcon("annualNet")}
                        </button>
                      )}
                    </th>
                    <th className="py-3 pl-2 pr-4 text-right font-semibold">
                      {mode === "reverse" ? revLabels.colPriceGap : t.colVsBest}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {ranked.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="py-10 text-center text-sm text-slate-500">
                        {t.noMatchingPlatforms}
                      </td>
                    </tr>
                  ) : (
                    ranked.map((row, idx) => {
                      const meta = PLATFORMS[row.platformId];
                      const localizedCategory = localizedCategories?.[row.platformId] ?? meta.category;
                      const unsupported = !row.paymentMethodSupported;
                      const gap =
                        mode === "reverse"
                          ? row.requiredPrice - bestRequiredPrice
                          : bestAnnual - row.annualNet;
                      const isBest = !unsupported && Math.abs(gap) < (mode === "reverse" ? 0.01 : 1);
                      const barWidth = Math.min(100, Math.max(6, (row.effectiveRatePct / 22) * 100));
                      const barColor =
                        row.effectiveRatePct <= 5.5
                          ? "bg-emerald-500"
                          : row.effectiveRatePct <= 9.5
                            ? "bg-amber-500"
                            : "bg-rose-500";
                      const tierBadge = localizeTierLabel(row.appliedTierLabel, locale);
                      const noPaypalWarning = paymentMethod === "paypal" && !row.supportsPayPal;
                      const mixedCardOnly = paymentMethod === "mixed" && !row.supportsPayPal;
                      const noAchWarning = paymentMethod === "ach" && !row.supportsAch;
                      const achSupported = paymentMethod === "ach" && row.supportsAch;
                      const detailHref = buildCalcHref(`/${meta.slug}`, carryParams);

                      return (
                        <tr
                          key={row.platformId}
                          className={
                            unsupported
                              ? "bg-slate-50/60 opacity-60 hover:opacity-85 transition-opacity"
                              : isBest
                                ? "bg-emerald-50/45 hover:bg-emerald-50/75 transition-colors"
                                : "hover:bg-slate-50/90 transition-colors"
                          }
                        >
                          <td className="py-3 pl-4 pr-2">
                            <div className="flex items-start gap-2.5">
                              <span
                                className={`mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full font-mono text-[11px] font-bold ${
                                  isBest
                                    ? "bg-emerald-600 text-white"
                                    : "bg-slate-100 text-slate-600"
                                }`}
                              >
                                {idx + 1}
                              </span>
                              <div className="min-w-0">
                                <div className="flex flex-wrap items-center gap-1.5">
                                  <Link
                                    href={detailHref}
                                    className="font-semibold text-slate-950 hover:text-emerald-700 hover:underline truncate transition-colors"
                                    title={formatOpenPlatformCalcTitle(locale, meta.name)}
                                  >
                                    {meta.name}
                                  </Link>
                                  <a
                                    href={platformRates[row.platformId]?.officialUrl || meta.officialUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    data-partner={row.platformId}
                                    title={formatOpenPlatformOfficialTitle(locale, meta.name)}
                                    className={
                                      idx < 3 && !unsupported
                                        ? "inline-flex items-center gap-0.5 rounded-md bg-emerald-600 px-2 py-0.5 text-[10px] font-bold text-white shadow-xs hover:bg-emerald-700 transition-colors whitespace-nowrap shrink-0"
                                        : "inline-flex items-center gap-0.5 rounded-md border border-slate-200 bg-white px-1.5 py-0.5 text-[10px] font-semibold text-slate-600 hover:border-emerald-400 hover:text-emerald-800 transition-colors whitespace-nowrap shrink-0"
                                    }
                                  >
                                    {idx < 3 && !unsupported
                                      ? formatTableTopStartCta(locale)
                                      : t.officialFeeShort}
                                    <ArrowUpRight className="h-2.5 w-2.5 shrink-0" />
                                  </a>
                                </div>
                                <div className="mt-0.5 flex flex-wrap items-center gap-1">
                                  <span className="text-[11px] text-slate-500 truncate">
                                    {localizedCategory}
                                  </span>
                                  {row.platformId === "lemon-squeezy" && (
                                    <span className="rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-semibold text-amber-900 whitespace-nowrap">
                                      {formatSunsetShortBadge(locale)}
                                    </span>
                                  )}
                                  {tierBadge && (
                                    <span className="rounded bg-emerald-100/80 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-800 whitespace-nowrap">
                                      {tierBadge}
                                    </span>
                                  )}
                                  {noPaypalWarning && (
                                    <span className="rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-semibold text-amber-800 whitespace-nowrap">
                                      {t.cardOnlyBadge}
                                    </span>
                                  )}
                                  {mixedCardOnly && (
                                    <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold text-slate-600 whitespace-nowrap">
                                      {t.cardOnlyMixedBadge}
                                    </span>
                                  )}
                                  {noAchWarning && (
                                    <span className="rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-semibold text-amber-800 whitespace-nowrap">
                                      {t.achUnsupportedBadge}
                                    </span>
                                  )}
                                  {achSupported && (
                                    <span className="rounded bg-sky-100 px-1.5 py-0.5 text-[10px] font-semibold text-sky-800 whitespace-nowrap">
                                      {t.achSupportedBadge}
                                    </span>
                                  )}
                                </div>
                              </div>
                            </div>
                          </td>

                          <td className="py-3 px-2">
                            {meta.isMoR ? (
                              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100/90 px-2 py-0.5 text-[11px] font-semibold text-emerald-800 whitespace-nowrap">
                                <ShieldCheck className="h-3 w-3" /> {t.fullMor}
                              </span>
                            ) : (
                              <span
                                className={`inline-flex items-center rounded-full px-2 py-0.5 text-[11px] whitespace-nowrap ${
                                  taxRatePct > 0
                                    ? "bg-amber-100/90 font-semibold text-amber-900"
                                    : "text-slate-500"
                                }`}
                              >
                                {t.selfManaged}
                              </span>
                            )}
                          </td>

                          <td className="py-3 px-2 text-right">
                            <div className="inline-flex flex-col items-end gap-1">
                              <span className="font-mono text-xs font-bold text-slate-900 tabular-nums">
                                {formatPercent(row.effectiveRatePct)}
                              </span>
                              <div className="h-1.5 w-16 overflow-hidden rounded-full bg-slate-100">
                                <div
                                  style={{ width: `${barWidth}%` }}
                                  className={`h-full rounded-full ${barColor}`}
                                />
                              </div>
                            </div>
                          </td>

                          <td className="py-3 px-2 text-right font-mono text-xs tabular-nums">
                            <span className="text-rose-700">
                              −{formatCurrency(row.totalFeePerSale)}
                            </span>
                            {showLocal && (
                              <span className="block text-[10px] text-slate-400">
                                ≈ −{formatLocal(row.totalFeePerSale)}
                              </span>
                            )}
                          </td>

                          <td className="py-3 px-2 text-right font-mono text-xs tabular-nums">
                            <span
                              className={`font-semibold ${
                                row.monthlyNet <= 0 ? "text-rose-700" : "text-emerald-700"
                              }`}
                            >
                              {formatCurrency(row.monthlyNet)}
                            </span>
                            {showLocal && (
                              <span
                                className={`block text-[10px] font-medium ${
                                  row.monthlyNet <= 0 ? "text-rose-600" : "text-emerald-700/75"
                                }`}
                              >
                                ≈ {formatLocal(row.monthlyNet, true)}
                              </span>
                            )}
                          </td>

                          <td className="py-3 px-2 text-right font-mono text-xs tabular-nums">
                            {mode === "reverse" ? (
                              <>
                                <span className="font-bold text-slate-950">
                                  {formatCurrency(row.requiredPrice)}
                                </span>
                                {showLocal && (
                                  <span className="block text-[10px] font-medium text-slate-500">
                                    ≈ {formatLocal(row.requiredPrice)}
                                  </span>
                                )}
                              </>
                            ) : (
                              <>
                                <span
                                  className={`font-bold ${
                                    row.annualNet <= 0 ? "text-rose-700" : "text-slate-950"
                                  }`}
                                >
                                  {formatCurrency(row.annualNet)}
                                </span>
                                {showLocal && (
                                  <span className="block text-[10px] font-medium text-slate-500">
                                    ≈ {formatLocal(row.annualNet, true)}
                                  </span>
                                )}
                              </>
                            )}
                          </td>

                          <td className="py-3 pl-2 pr-4 text-right font-mono text-xs tabular-nums whitespace-nowrap">
                            {unsupported ? (
                              <span className="text-[11px] font-medium text-slate-400">
                                {t.naShort}
                              </span>
                            ) : isBest ? (
                              <span className="inline-flex items-center rounded-full bg-emerald-600 px-2 py-0.5 text-[11px] font-bold text-white">
                                {t.bestBadge}
                              </span>
                            ) : (
                              <div>
                                <span className="text-rose-600 font-medium">
                                  {mode === "reverse"
                                    ? `+${formatCurrency(gap)}`
                                    : `−${formatCurrency(gap)}${t.yrSuffix}`}
                                </span>
                                {showLocal && (
                                  <span className="block text-[10px] text-rose-500/80">
                                    ≈{" "}
                                    {mode === "reverse"
                                      ? `+${formatLocal(gap)}`
                                      : `−${formatLocal(gap, true)}`}
                                  </span>
                                )}
                              </div>
                            )}
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Mobile Share / Export / Pro Report Action Bar (placed below results so inputs stay above the fold) */}
          <div className="flex sm:hidden flex-wrap items-center gap-2 pt-1">
            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-sm hover:border-emerald-400 hover:text-emerald-700 transition-colors"
            >
              {copiedMode === "link" ? (
                <Check className="h-3.5 w-3.5 text-emerald-600" />
              ) : (
                <Link2 className="h-3.5 w-3.5 text-slate-400" />
              )}
              {copiedMode === "link" ? t.copiedLink : t.copyShareLink}
            </button>
            <button
              type="button"
              onClick={handleCopySummary}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-sm hover:border-emerald-400 hover:text-emerald-700 transition-colors"
            >
              {copiedMode === "summary" ? (
                <Check className="h-3.5 w-3.5 text-emerald-600" />
              ) : (
                <Copy className="h-3.5 w-3.5 text-slate-400" />
              )}
              {copiedMode === "summary" ? t.copiedSummary : t.copySummary}
            </button>
            <button
              type="button"
              onClick={handleExportCsv}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-sm hover:border-emerald-400 hover:text-emerald-700 transition-colors"
            >
              {copiedMode === "csv" ? (
                <Check className="h-3.5 w-3.5 text-emerald-600" />
              ) : (
                <Download className="h-3.5 w-3.5 text-slate-400" />
              )}
              {copiedMode === "csv" ? t.csvExportedBtn : t.exportCsvBtn}
            </button>
            <ProReportButton
              locale={locale}
              contextKey="hub"
              snapshotSummary={`$${numericPrice} × ${numericSales}/mo · ${currency}`}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
