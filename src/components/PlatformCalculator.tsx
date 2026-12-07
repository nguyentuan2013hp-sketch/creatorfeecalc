"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Info,
  Link2,
  Sparkles,
  TrendingDown,
  TrendingUp,
} from "lucide-react";
import {
  ALL_PLATFORM_IDS,
  calculateBreakEvenCrossover,
  calculatePlatformFee,
  calculateReversePrice,
  comparePlatforms,
  DEFAULT_INPUT,
  formatCurrency,
  formatPercent,
  type CalculatorInput,
  type PaymentMethod,
  type PlatformId,
} from "@/lib/fees";
import { PLATFORMS_CORE as PLATFORMS } from "@/data/platformsCore";
import { localizeFeeResult, localizeTierLabel } from "@/data/locales/feesI18n";
import {
  formatAltBreakEvenText,
  formatMixedSplitText,
  formatTaxBannerText,
} from "@/data/locales/uiHelpers";
import {
  formatLocalInputUsdEquiv,
  formatNegativeNetNotice,
  formatOpenPlatformCalcAria,
  formatOpenPlatformOfficialPageBtn,
  formatPlatformShareSummary,
  formatTryAltCta,
} from "@/data/locales/formatters";
import { ProReportButton } from "@/components/ProReportButton";
import { localizePath, type Locale } from "@/lib/locales";
import { PRESERVE_DRAFT_KEY, useLanguage } from "@/lib/i18n";
import { buildLocalQuickPrices, formatRateDisplay, useCurrency } from "@/lib/currency";
import { buildCalcHref, parseCalcSearchParams } from "@/lib/queryParams";
import { useRates } from "@/lib/rates";
import { TaxAndRatesBox } from "@/components/TaxAndRatesBox";
import { CurrencyConverterBox } from "@/components/CurrencyConverterBox";
import { trackEvent } from "@/lib/analytics";
import { parsePriceInput, parseSalesInput } from "@/lib/inputValidation";
import { useValidatedNumericField, validationBorderClass } from "@/lib/useValidatedField";
import { InputValidationNotice } from "@/components/InputValidationNotice";

interface Props {
  platformId: PlatformId;
  locale?: Locale;
  localizedHeadlines?: Partial<Record<PlatformId, string>>;
}

export function PlatformCalculator({
  platformId,
  locale: explicitLocale,
  localizedHeadlines,
}: Props) {
  const { locale: ctxLocale, t } = useLanguage();
  const locale = explicitLocale ?? ctxLocale;
  const lp = (path: string) => localizePath(path, locale);
  const { currency, currencyMeta, activeRate, formatLocal } = useCurrency();
  const { taxRatePct, taxPricingMode, platformRates, rateOverrides } = useRates();
  const showLocal = currency !== "USD";

  const meta = PLATFORMS[platformId];
  const [mode, setMode] = useState<"forward" | "reverse">("forward");
  const priceField = useValidatedNumericField(
    "price",
    String(meta.quickPrices[2] ?? 29),
    locale
  );
  const salesField = useValidatedNumericField("sales", "50", locale);
  const priceInput = priceField.raw;
  const salesInput = salesField.raw;
  const { setProgrammatic: setPriceInput } = priceField;
  const { setProgrammatic: setSalesInput } = salesField;

  const [priceInputCur, setPriceInputCur] = useState<"USD" | "LOCAL">("USD");
  const [localPriceDraft, setLocalPriceDraft] = useState<string>("");
  const isLocalInput = showLocal && priceInputCur === "LOCAL";
  const priceDecimals = currencyMeta.decimals;
  const priceInputFocusedRef = useRef(false);
  const prevLocalSyncRef = useRef({ currency, activeRate, isLocalInput: false });
  const draftHydratedRef = useRef(false);
  const draftKey = `cfc_draft:plat:${platformId}`;

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("card");
  const [paypalSharePct, setPaypalSharePct] = useState<number>(25);
  const [isInternational, setIsInternational] = useState<boolean>(false);
  const [isSubscription, setIsSubscription] = useState<boolean>(
    platformId === "substack" || platformId === "patreon"
  );
  const [isNonUsdPayout, setIsNonUsdPayout] = useState<boolean>(false);
  const [copiedMode, setCopiedMode] = useState<"none" | "link" | "summary">("none");

  // Platform-specific controls
  const [gumroadChannel, setGumroadChannel] = useState<"direct" | "discover">("direct");
  const [polarTier, setPolarTier] = useState<"starter" | "pro" | "growth" | "scale">("starter");
  const [payhipTier, setPayhipTier] = useState<"free" | "plus" | "pro">("free");
  const [stanTier, setStanTier] = useState<"creator" | "pro" | "max">("creator");
  const [patreonTier, setPatreonTier] = useState<
    "standard" | "legacy-founders" | "legacy-pro" | "legacy-pro-merch"
  >("standard");
  const [kofiMode, setKofiMode] = useState<"standard" | "free-tip" | "free-shop" | "gold">(
    "standard"
  );
  const [paypalMode, setPaypalMode] = useState<"checkout" | "card" | "advanced">("checkout");
  const [creemPayout, setCreemPayout] = useState<"none" | "bank" | "usdc">("bank");
  const [bmacSupporterCoversFee, setBmacSupporterCoversFee] = useState<boolean>(false);
  const [iosRate, setIosRate] = useState<0.15 | 0.3>(0.15);
  const [whopAddons, setWhopAddons] = useState({
    fraudAnd3ds: true,
    billing: false,
    taxRemittance: false,
    gatedApp: false,
  });
  const [stripeAddons, setStripeAddons] = useState({
    billing: false,
    taxBasic: false,
  });

  const showPayPal =
    platformId === "gumroad" ||
    platformId === "lemon-squeezy" ||
    platformId === "dodo" ||
    platformId === "payhip" ||
    platformId === "stan-store" ||
    platformId === "kofi" ||
    platformId === "patreon" ||
    platformId === "paddle";
  const showAch =
    platformId === "stripe" || platformId === "whop" || platformId === "paddle";
  const showIos = platformId === "substack" || platformId === "patreon";

  // Hydrate draft (after language switch) or URL query string on mount
  useEffect(() => {
    try {
      const preserveTs = window.sessionStorage.getItem(PRESERVE_DRAFT_KEY);
      const isPreserveFresh =
        preserveTs !== null && Date.now() - Number(preserveTs) < 15_000;
      if (isPreserveFresh) {
        const rawDraft = window.sessionStorage.getItem(draftKey);
        if (rawDraft) {
          const d = JSON.parse(rawDraft);
          if (d && typeof d === "object") {
            if (d.mode === "forward" || d.mode === "reverse") setMode(d.mode);
            if (typeof d.priceInput === "string") setPriceInput(d.priceInput);
            if (typeof d.salesInput === "string") setSalesInput(d.salesInput);
            if (d.priceInputCur === "USD" || d.priceInputCur === "LOCAL") {
              setPriceInputCur(d.priceInputCur);
            }
            if (typeof d.localPriceDraft === "string") setLocalPriceDraft(d.localPriceDraft);
            if (
              d.paymentMethod === "card" ||
              (d.paymentMethod === "paypal" && showPayPal) ||
              (d.paymentMethod === "mixed" && showPayPal) ||
              (d.paymentMethod === "ach" && showAch) ||
              (d.paymentMethod === "ios" && showIos)
            ) {
              setPaymentMethod(d.paymentMethod);
            }
            if (typeof d.paypalSharePct === "number") setPaypalSharePct(d.paypalSharePct);
            if (typeof d.isInternational === "boolean") setIsInternational(d.isInternational);
            if (typeof d.isSubscription === "boolean") setIsSubscription(d.isSubscription);
            if (typeof d.isNonUsdPayout === "boolean") setIsNonUsdPayout(d.isNonUsdPayout);
            if (d.gumroadChannel === "direct" || d.gumroadChannel === "discover") {
              setGumroadChannel(d.gumroadChannel);
            }
            if (d.polarTier) setPolarTier(d.polarTier);
            if (d.payhipTier) setPayhipTier(d.payhipTier);
            if (d.stanTier) setStanTier(d.stanTier);
            if (d.patreonTier) setPatreonTier(d.patreonTier);
            if (d.kofiMode) setKofiMode(d.kofiMode);
            if (d.paypalMode) setPaypalMode(d.paypalMode);
            if (d.creemPayout) setCreemPayout(d.creemPayout);
            if (typeof d.bmacSupporterCoversFee === "boolean") {
              setBmacSupporterCoversFee(d.bmacSupporterCoversFee);
            }
            if (d.iosRate === 0.15 || d.iosRate === 0.3) setIosRate(d.iosRate);
            if (d.whopAddons && typeof d.whopAddons === "object") {
              setWhopAddons((prev) => ({ ...prev, ...d.whopAddons }));
            }
            if (d.stripeAddons && typeof d.stripeAddons === "object") {
              setStripeAddons((prev) => ({ ...prev, ...d.stripeAddons }));
            }
            window.setTimeout(() => {
              try { window.sessionStorage.removeItem(PRESERVE_DRAFT_KEY); } catch {}
            }, 400);
            return;
          }
        }
      }

      const parsed = parseCalcSearchParams(window.location.search);
      if (parsed.price !== undefined) {
        setPriceInput(parsePriceInput(String(parsed.price)).normalized);
      }
      if (parsed.sales !== undefined) {
        setSalesInput(parseSalesInput(String(parsed.sales)).normalized);
      }
      if (parsed.mode) setMode(parsed.mode);
      if (parsed.curIn === "local") setPriceInputCur("LOCAL");
      if (parsed.pay) {
        if (parsed.pay === "card") setPaymentMethod("card");
        else if (parsed.pay === "paypal" && showPayPal) setPaymentMethod("paypal");
        else if (parsed.pay === "mixed" && showPayPal) setPaymentMethod("mixed");
        else if (parsed.pay === "ach" && showAch) setPaymentMethod("ach");
        else if (parsed.pay === "ios" && showIos) setPaymentMethod("ios");
      }
      if (parsed.pp !== undefined) setPaypalSharePct(parsed.pp);
      if (parsed.intl !== undefined) setIsInternational(parsed.intl);
      if (parsed.sub !== undefined) setIsSubscription(parsed.sub);
      if (parsed.fx !== undefined) setIsNonUsdPayout(parsed.fx);
      if (platformId === "gumroad" && parsed.gc) setGumroadChannel(parsed.gc);
      if (platformId === "polar" && parsed.pt) setPolarTier(parsed.pt);
      if (platformId === "payhip" && parsed.pht) setPayhipTier(parsed.pht);
      if (platformId === "stan-store" && parsed.st) setStanTier(parsed.st);
      if (platformId === "patreon" && parsed.pat) setPatreonTier(parsed.pat);
      if (platformId === "kofi" && parsed.km) setKofiMode(parsed.km);
      if (platformId === "paypal" && parsed.ppm) setPaypalMode(parsed.ppm);
      if (platformId === "creem" && parsed.cp) setCreemPayout(parsed.cp);
      if (platformId === "buymeacoffee" && parsed.bmac !== undefined) {
        setBmacSupporterCoversFee(parsed.bmac);
      }
      if ((platformId === "substack" || platformId === "patreon") && parsed.ios) {
        setIosRate(parsed.ios);
      }
      if (platformId === "whop" && (parsed.wf !== undefined || parsed.wb !== undefined || parsed.wt !== undefined || parsed.wg !== undefined)) {
        setWhopAddons((prev) => ({
          fraudAnd3ds: parsed.wf ?? prev.fraudAnd3ds,
          billing: parsed.wb ?? prev.billing,
          taxRemittance: parsed.wt ?? prev.taxRemittance,
          gatedApp: parsed.wg ?? prev.gatedApp,
        }));
      }
      if (platformId === "stripe" && (parsed.sb !== undefined || parsed.stax !== undefined)) {
        setStripeAddons((prev) => ({
          billing: parsed.sb ?? prev.billing,
          taxBasic: parsed.stax ?? prev.taxBasic,
        }));
      }
    } catch {
      // Ignore query/storage parsing issues
    } finally {
      draftHydratedRef.current = true;
    }
  }, [draftKey, platformId, showPayPal, showAch, showIos, setPriceInput, setSalesInput]);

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

  // Persist draft to sessionStorage for smooth language switching
  useEffect(() => {
    if (!draftHydratedRef.current) return;
    try {
      window.sessionStorage.setItem(
        draftKey,
        JSON.stringify({
          mode,
          priceInput,
          salesInput,
          priceInputCur,
          localPriceDraft,
          paymentMethod,
          paypalSharePct,
          isInternational,
          isSubscription,
          isNonUsdPayout,
          gumroadChannel,
          polarTier,
          payhipTier,
          stanTier,
          patreonTier,
          kofiMode,
          paypalMode,
          creemPayout,
          bmacSupporterCoversFee,
          iosRate,
          whopAddons,
          stripeAddons,
        })
      );
    } catch {
      // Ignore storage errors
    }
  }, [
    draftKey,
    mode,
    priceInput,
    salesInput,
    priceInputCur,
    localPriceDraft,
    paymentMethod,
    paypalSharePct,
    isInternational,
    isSubscription,
    isNonUsdPayout,
    gumroadChannel,
    polarTier,
    payhipTier,
    stanTier,
    patreonTier,
    kofiMode,
    paypalMode,
    creemPayout,
    bmacSupporterCoversFee,
    iosRate,
    whopAddons,
    stripeAddons,
  ]);

  const numericPrice = priceField.numericValue;
  const numericSales = salesField.numericValue;
  const isGumroadDiscover = platformId === "gumroad" && gumroadChannel === "discover";
  const effectiveNonUsdPayout = isGumroadDiscover ? false : isNonUsdPayout;

  const sharedInput: Partial<CalculatorInput> = useMemo(
    () => ({
      ...DEFAULT_INPUT,
      price: numericPrice,
      monthlySales: numericSales,
      paymentMethod,
      paypalSharePct,
      isInternational,
      isSubscription,
      isNonUsdPayout: effectiveNonUsdPayout,
      taxRatePct,
      taxPricingMode,
      rateOverrides,
      gumroadChannel,
      polarTier,
      payhipTier,
      stanTier,
      patreonTier,
      kofiMode,
      paypalMode,
      creemPayout,
      bmacSupporterCoversFee,
      iosRate,
      whopAddons,
      stripeAddons,
    }),
    [
      numericPrice,
      numericSales,
      paymentMethod,
      paypalSharePct,
      isInternational,
      isSubscription,
      effectiveNonUsdPayout,
      taxRatePct,
      taxPricingMode,
      rateOverrides,
      gumroadChannel,
      polarTier,
      payhipTier,
      stanTier,
      patreonTier,
      kofiMode,
      paypalMode,
      creemPayout,
      bmacSupporterCoversFee,
      iosRate,
      whopAddons,
      stripeAddons,
    ]
  );

  const computed = useMemo(() => {
    if (mode === "reverse") {
      const { requiredPrice, result } = calculateReversePrice(
        platformId,
        numericPrice,
        sharedInput
      );
      return { requiredPrice, result: localizeFeeResult(result, locale) };
    }
    const result = calculatePlatformFee(platformId, sharedInput);
    return { requiredPrice: null, result: localizeFeeResult(result, locale) };
  }, [mode, platformId, numericPrice, sharedInput, locale]);

  const { result, requiredPrice } = computed;

  const carryParams = useMemo(
    () => ({
      price: Number(result.grossPerSale.toFixed(2)),
      sales: numericSales,
      pay: paymentMethod === "ios" ? ("card" as PaymentMethod) : paymentMethod,
      pp: paymentMethod === "mixed" ? paypalSharePct : undefined,
      intl: isInternational,
      sub: isSubscription,
      fx: effectiveNonUsdPayout,
      tax: taxRatePct,
      taxMode: taxPricingMode,
      cur: currency,
      curIn: isLocalInput ? ("local" as const) : undefined,
      lang: locale,
    }),
    [
      result.grossPerSale,
      numericSales,
      paymentMethod,
      paypalSharePct,
      isInternational,
      isSubscription,
      effectiveNonUsdPayout,
      taxRatePct,
      taxPricingMode,
      currency,
      isLocalInput,
      locale,
    ]
  );

  const alternatives = useMemo(() => {
    const benchmarkInput: Partial<CalculatorInput> = {
      price: result.grossPerSale,
      monthlySales: numericSales,
      paymentMethod: paymentMethod === "ios" ? "card" : paymentMethod,
      paypalSharePct,
      isInternational,
      isSubscription,
      isNonUsdPayout: effectiveNonUsdPayout,
      taxRatePct,
      taxPricingMode,
      autoOptimizeTier: true,
      creemPayout: "bank",
      rateOverrides,
    };
    const ranked = comparePlatforms(
      ALL_PLATFORM_IDS.filter((id) => id !== platformId),
      benchmarkInput
    );
    return ranked
      .map((alt) => {
        const cross = calculateBreakEvenCrossover(platformId, alt.platformId, {
          ...sharedInput,
          price: result.grossPerSale,
          paymentMethod: paymentMethod === "ios" ? "card" : paymentMethod,
        });
        return {
          alt,
          meta: PLATFORMS[alt.platformId],
          annualDiff: alt.annualNet - result.annualNet,
          cross,
        };
      })
      .filter((x) => x.alt.paymentMethodSupported && x.annualDiff > 10)
      .slice(0, 3);
  }, [
    platformId,
    result.grossPerSale,
    result.annualNet,
    numericSales,
    paymentMethod,
    paypalSharePct,
    isInternational,
    isSubscription,
    effectiveNonUsdPayout,
    taxRatePct,
    taxPricingMode,
    rateOverrides,
    sharedInput,
  ]);

  const buildPlatformShareUrl = () => {
    const href = buildCalcHref(`/${meta.slug}`, {
      price: numericPrice,
      sales: numericSales,
      pay: paymentMethod,
      pp: paymentMethod === "mixed" ? paypalSharePct : undefined,
      intl: isInternational,
      sub: isSubscription,
      fx: effectiveNonUsdPayout,
      tax: taxRatePct,
      taxMode: taxPricingMode,
      cur: currency,
      curIn: isLocalInput ? "local" : undefined,
      lang: locale,
      mode,
      explicitShare: true,
      ...(platformId === "gumroad" ? { gc: gumroadChannel } : {}),
      ...(platformId === "polar" ? { pt: polarTier } : {}),
      ...(platformId === "payhip" ? { pht: payhipTier } : {}),
      ...(platformId === "stan-store" ? { st: stanTier } : {}),
      ...(platformId === "patreon" ? { pat: patreonTier } : {}),
      ...(platformId === "kofi" ? { km: kofiMode } : {}),
      ...(platformId === "paypal" ? { ppm: paypalMode } : {}),
      ...(platformId === "creem" ? { cp: creemPayout } : {}),
      ...(platformId === "buymeacoffee" ? { bmac: bmacSupporterCoversFee } : {}),
      ...((platformId === "substack" || platformId === "patreon") && paymentMethod === "ios"
        ? { ios: iosRate }
        : {}),
      ...(platformId === "whop"
        ? {
            wf: whopAddons.fraudAnd3ds,
            wb: whopAddons.billing,
            wt: whopAddons.taxRemittance,
            wg: whopAddons.gatedApp,
          }
        : {}),
      ...(platformId === "stripe"
        ? { sb: stripeAddons.billing, stax: stripeAddons.taxBasic }
        : {}),
    });
    return `${window.location.origin}${href}`;
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(buildPlatformShareUrl());
      setCopiedMode("link");
      trackEvent("share_copy", { plat: platformId, val: "link" });
      window.setTimeout(() => setCopiedMode("none"), 2200);
    } catch {
      // Ignore clipboard failure
    }
  };

  const handleCopySummary = async () => {
    try {
      const fxNote = showLocal
        ? ` (≈ ${formatLocal(result.monthlyNet, true)}${t.moSuffix} · 1 USD = ${formatRateDisplay(activeRate, currency)} ${currency})`
        : "";
      const localizedPageUrl = buildPlatformShareUrl();
      const text = formatPlatformShareSummary({
        locale,
        platformName: meta.name,
        grossPerSale: result.grossPerSale,
        monthlySales: numericSales,
        taxRatePct,
        taxPricingMode,
        effRateStr: formatPercent(result.effectiveRatePct),
        netPerSaleStr: formatCurrency(result.netPerSale),
        monthlyNetStr: formatCurrency(result.monthlyNet),
        fxNote,
        pageUrl: localizedPageUrl,
      });
      await navigator.clipboard.writeText(text);
      setCopiedMode("summary");
      window.setTimeout(() => setCopiedMode("none"), 2200);
    } catch {
      // Ignore clipboard failure
    }
  };

  const handleLocalPriceChange = (rawLocal: string) => {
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

  const isNegativeNet = result.netPerSale <= 0;
  const negativeNetAlert =
    mode === "forward" && isNegativeNet
      ? formatNegativeNetNotice(
          locale,
          formatCurrency(result.grossPerSale),
          formatCurrency(result.totalFeePerSale + result.taxPerSale)
        )
      : null;

  const keepPct = result.grossPerSale > 0 ? (result.netPerSale / result.grossPerSale) * 100 : 0;
  const keepBarPct = Math.max(0, Math.min(100, keepPct));
  const platformPct =
    result.grossPerSale > 0
      ? Math.max(
          0,
          Math.min(100 - keepBarPct, (result.platformFeePerSale / result.grossPerSale) * 100)
        )
      : 0;
  const otherFeePct = Math.max(0, 100 - keepBarPct - platformPct);

  const supportsFxToggle = !isGumroadDiscover && paymentMethod !== "ios";
  const fxSurchargeTag =
    platformId === "paddle"
      ? "(~2%)"
      : platformId === "paypal"
        ? "(~3.5%)"
        : platformId === "dodo" || platformId === "lemon-squeezy"
          ? "(~1.5%)"
          : (platformId === "gumroad" ||
                platformId === "stan-store" ||
                platformId === "patreon" ||
                platformId === "payhip" ||
                platformId === "kofi") &&
              paymentMethod === "paypal"
            ? "(~3%)"
            : (platformId === "gumroad" ||
                  platformId === "stan-store" ||
                  platformId === "patreon" ||
                  platformId === "payhip" ||
                  platformId === "kofi") &&
                paymentMethod === "mixed"
              ? "(+1%~3%)"
              : "(+1%)";

  return (
    <div className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-12 items-start">
        {/* Left: Sticky Controls */}
        <section className="lg:col-span-5 lg:sticky lg:top-20 rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6 shadow-sm">
          {/* Mode Switch */}
          <div className="grid grid-cols-2 rounded-xl bg-slate-100 p-1 text-xs font-semibold sm:text-sm">
            <button
              type="button"
              onClick={() => setMode("forward")}
              className={`rounded-lg py-2 px-3 transition-all ${
                mode === "forward"
                  ? "bg-white text-slate-950 shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              {t.modeNetPayout}
            </button>
            <button
              type="button"
              onClick={() => {
                setMode("reverse");
                trackEvent("pricing_mode", { plat: platformId, val: "reverse" });
              }}
              className={`rounded-lg py-2 px-3 transition-all ${
                mode === "reverse"
                  ? "bg-white text-slate-950 shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              {t.modeReverse}
            </button>
          </div>

          <div className="mt-5 space-y-4">
            {/* Price / Target Net */}
            <div>
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="calc-price"
                  className="block text-xs font-semibold uppercase tracking-wide text-slate-600"
                >
                  {mode === "forward" ? t.labelForwardPrice : t.labelReversePrice}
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
                    className="rounded-md border border-slate-200 bg-slate-50 px-1.5 py-0.5 font-mono text-[10px] font-bold text-emerald-700 hover:border-emerald-400 hover:bg-emerald-50 transition-colors"
                  >
                    {isLocalInput ? `${currency} → USD` : `USD ⇄ ${currency}`}
                  </button>
                )}
              </div>
              <div className="relative mt-1.5">
                <span
                  className={`pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400 font-semibold ${
                    isLocalInput && currencyMeta.symbol.length > 2 ? "text-xs" : "text-sm"
                  }`}
                >
                  {isLocalInput ? currencyMeta.symbol : "$"}
                </span>
                <input
                  id="calc-price"
                  type="number"
                  min={isLocalInput ? undefined : 0.5}
                  step={isLocalInput && priceDecimals === 0 ? "1" : "0.01"}
                  value={isLocalInput ? localPriceDraft : priceInput}
                  aria-invalid={priceField.isInvalid || undefined}
                  onChange={(e) =>
                    isLocalInput
                      ? handleLocalPriceChange(e.target.value)
                      : priceField.handleChange(e.target.value)
                  }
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
                  className={`w-full rounded-xl border py-2.5 pr-4 font-mono text-base font-bold text-slate-950 focus:outline-none ${
                    isLocalInput && currencyMeta.symbol.length > 1 ? "pl-10" : "pl-8"
                  } ${validationBorderClass(priceField.isInvalid)}`}
                />
              </div>
              {isLocalInput && (
                <p className="mt-1 font-mono text-[11px] text-slate-500">
                  {formatLocalInputUsdEquiv(locale, formatCurrency(numericPrice))}
                </p>
              )}
              <InputValidationNotice fields={[priceField]} className="mt-1.5" />
              <div className="mt-2 flex flex-wrap gap-1.5">
                {isLocalInput
                  ? buildLocalQuickPrices(meta.quickPrices, currencyMeta.symbol, activeRate, priceDecimals).map(
                      (lqp) => (
                        <button
                          key={lqp.localVal}
                          type="button"
                          onClick={() => {
                            setLocalPriceDraft(lqp.draftStr);
                            setPriceInput(lqp.usdStr);
                          }}
                          className={`rounded-md border px-2.5 py-1 text-xs font-mono font-medium transition-colors ${
                            Number(localPriceDraft) === lqp.localVal
                              ? "border-emerald-600 bg-emerald-50 text-emerald-800"
                              : "border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-300"
                          }`}
                        >
                          {lqp.label}
                        </button>
                      )
                    )
                  : meta.quickPrices.map((qp) => (
                      <button
                        key={qp}
                        type="button"
                        onClick={() => setPriceInput(String(qp))}
                        className={`rounded-md border px-2.5 py-1 text-xs font-mono font-medium transition-colors ${
                          Number(priceInput) === qp
                            ? "border-emerald-600 bg-emerald-50 text-emerald-800"
                            : "border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-300"
                        }`}
                      >
                        ${qp}
                      </button>
                    ))}
              </div>
            </div>

            {/* Monthly Volume */}
            <div>
              <label
                htmlFor="calc-sales"
                className="block text-xs font-semibold uppercase tracking-wide text-slate-600"
              >
                {t.labelMonthlyVolume}
              </label>
              <input
                id="calc-sales"
                type="number"
                min={1}
                step={1}
                value={salesInput}
                aria-invalid={salesField.isInvalid || undefined}
                onChange={(e) => salesField.handleChange(e.target.value)}
                onBlur={salesField.commit}
                onKeyDown={(e) => {
                  if (e.key === "Enter") salesField.commit();
                }}
                className={`mt-1.5 w-full rounded-xl border py-2.5 px-3.5 font-mono text-base font-bold text-slate-950 focus:outline-none ${validationBorderClass(
                  salesField.isInvalid
                )}`}
              />
              <InputValidationNotice fields={[salesField]} className="mt-1.5" />
            </div>

            {/* Platform-Specific Controls */}
            {platformId === "creem" && (
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600">
                  {t.labelCreemPayout}
                </label>
                <select
                  value={creemPayout}
                  onChange={(e) =>
                    setCreemPayout(e.target.value as "none" | "bank" | "usdc")
                  }
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white py-2.5 px-3 text-sm font-medium text-slate-900 focus:border-emerald-600 focus:outline-none"
                >
                  <option value="none">{t.creemOptNone}</option>
                  <option value="bank">{t.creemOptBank}</option>
                  <option value="usdc">{t.creemOptUsdc}</option>
                </select>
              </div>
            )}

            {platformId === "paypal" && (
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600">
                  {t.labelPaypalMode}
                </label>
                <select
                  value={paypalMode}
                  onChange={(e) =>
                    setPaypalMode(e.target.value as "checkout" | "card" | "advanced")
                  }
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white py-2.5 px-3 text-sm font-medium text-slate-900 focus:border-emerald-600 focus:outline-none"
                >
                  <option value="checkout">{t.paypalOptCheckout}</option>
                  <option value="card">{t.paypalOptCard}</option>
                  <option value="advanced">{t.paypalOptAdvanced}</option>
                </select>
              </div>
            )}

            {platformId === "stan-store" && (
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600">
                  {t.labelStanTier}
                </label>
                <select
                  value={stanTier}
                  onChange={(e) => setStanTier(e.target.value as "creator" | "pro" | "max")}
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white py-2.5 px-3 text-sm font-medium text-slate-900 focus:border-emerald-600 focus:outline-none"
                >
                  <option value="creator">{t.stanOptCreator}</option>
                  <option value="pro">{t.stanOptPro}</option>
                  <option value="max">{t.stanOptMax}</option>
                </select>
              </div>
            )}

            {platformId === "gumroad" && (
              <div>
                <span className="block text-xs font-semibold uppercase tracking-wide text-slate-600">
                  {t.labelSalesChannel}
                </span>
                <div className="mt-1.5 grid grid-cols-2 gap-2">
                  {[
                    { id: "direct", label: t.gumroadOptDirect },
                    { id: "discover", label: t.gumroadOptDiscover },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setGumroadChannel(opt.id as "direct" | "discover")}
                      className={`rounded-xl border px-3 py-2 text-xs font-semibold transition-colors ${
                        gumroadChannel === opt.id
                          ? "border-emerald-600 bg-emerald-50 text-emerald-900"
                          : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {platformId === "polar" && (
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600">
                  {t.labelPolarTier}
                </label>
                <select
                  value={polarTier}
                  onChange={(e) =>
                    setPolarTier(e.target.value as "starter" | "pro" | "growth" | "scale")
                  }
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white py-2.5 px-3 text-sm font-medium text-slate-900 focus:border-emerald-600 focus:outline-none"
                >
                  <option value="starter">{t.polarOptStarter}</option>
                  <option value="pro">{t.polarOptPro}</option>
                  <option value="growth">{t.polarOptGrowth}</option>
                  <option value="scale">{t.polarOptScale}</option>
                </select>
              </div>
            )}

            {platformId === "payhip" && (
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600">
                  {t.labelPayhipTier}
                </label>
                <select
                  value={payhipTier}
                  onChange={(e) => setPayhipTier(e.target.value as "free" | "plus" | "pro")}
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white py-2.5 px-3 text-sm font-medium text-slate-900 focus:border-emerald-600 focus:outline-none"
                >
                  <option value="free">{t.payhipOptFree}</option>
                  <option value="plus">{t.payhipOptPlus}</option>
                  <option value="pro">{t.payhipOptPro}</option>
                </select>
              </div>
            )}

            {platformId === "patreon" && (
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600">
                  {t.labelPatreonTier}
                </label>
                <select
                  value={patreonTier}
                  onChange={(e) =>
                    setPatreonTier(
                      e.target.value as
                        | "standard"
                        | "legacy-founders"
                        | "legacy-pro"
                        | "legacy-pro-merch"
                    )
                  }
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white py-2.5 px-3 text-sm font-medium text-slate-900 focus:border-emerald-600 focus:outline-none"
                >
                  <option value="standard">{t.patreonOptStandard}</option>
                  <option value="legacy-pro">{t.patreonOptLegacyPro}</option>
                  <option value="legacy-founders">{t.patreonOptLegacyFounders}</option>
                  <option value="legacy-pro-merch">{t.patreonOptLegacyMerch}</option>
                </select>
              </div>
            )}

            {platformId === "kofi" && (
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600">
                  {t.labelKofiMode}
                </label>
                <select
                  value={kofiMode}
                  onChange={(e) =>
                    setKofiMode(
                      e.target.value as "standard" | "free-tip" | "free-shop" | "gold"
                    )
                  }
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white py-2.5 px-3 text-sm font-medium text-slate-900 focus:border-emerald-600 focus:outline-none"
                >
                  <option value="standard">{t.kofiOptStandard}</option>
                  <option value="free-tip">{t.kofiOptFreeTip}</option>
                  <option value="free-shop">{t.kofiOptFreeShop}</option>
                  <option value="gold">{t.kofiOptGold}</option>
                </select>
              </div>
            )}

            {/* Payment Method Selector */}
            {(showPayPal || showAch || showIos) &&
              !(platformId === "gumroad" && gumroadChannel === "discover") && (
                <div>
                  <span className="block text-xs font-semibold uppercase tracking-wide text-slate-600">
                    {t.labelCheckoutMethod}
                  </span>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    <button
                      type="button"
                      onClick={() => setPaymentMethod("card")}
                      className={`rounded-xl border px-3 py-2 text-xs font-semibold transition-colors ${
                        paymentMethod === "card"
                          ? "border-emerald-600 bg-emerald-50 text-emerald-900"
                          : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
                      }`}
                    >
                      {t.card}
                    </button>
                    {showPayPal && (
                      <>
                        <button
                          type="button"
                          onClick={() => setPaymentMethod("mixed")}
                          className={`rounded-xl border px-3 py-2 text-xs font-semibold transition-colors ${
                            paymentMethod === "mixed"
                              ? "border-emerald-600 bg-emerald-50 text-emerald-900"
                              : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
                          }`}
                        >
                          {t.mixed}
                        </button>
                        <button
                          type="button"
                          onClick={() => setPaymentMethod("paypal")}
                          className={`rounded-xl border px-3 py-2 text-xs font-semibold transition-colors ${
                            paymentMethod === "paypal"
                              ? "border-emerald-600 bg-emerald-50 text-emerald-900"
                              : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
                          }`}
                        >
                          {t.paypal}
                        </button>
                      </>
                    )}
                    {showAch && (
                      <button
                        type="button"
                        onClick={() => setPaymentMethod("ach")}
                        className={`rounded-xl border px-3 py-2 text-xs font-semibold transition-colors ${
                          paymentMethod === "ach"
                            ? "border-sky-600 bg-sky-50 text-sky-900"
                            : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
                        }`}
                      >
                        {t.ach}
                      </button>
                    )}
                    {showIos && (
                      <button
                        type="button"
                        onClick={() => setPaymentMethod("ios")}
                        className={`rounded-xl border px-3 py-2 text-xs font-semibold transition-colors ${
                          paymentMethod === "ios"
                            ? "border-amber-600 bg-amber-50 text-amber-950"
                            : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
                        }`}
                      >
                        {t.appleIos}
                      </button>
                    )}
                  </div>
                  {showPayPal && paymentMethod === "mixed" && (
                    <div className="mt-2 rounded-xl border border-emerald-200/80 bg-emerald-50/50 p-3 space-y-2">
                      <div className="flex items-center justify-between text-xs font-semibold text-emerald-950">
                        <span>{formatMixedSplitText(paypalSharePct, locale)}</span>
                        <span className="font-mono text-emerald-700">
                          PayPal {paypalSharePct}%
                        </span>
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
                      <div className="flex items-center justify-end gap-1.5">
                        {[20, 30, 50].map((pct) => (
                          <button
                            key={pct}
                            type="button"
                            onClick={() => setPaypalSharePct(pct)}
                            className={`rounded border px-2 py-0.5 font-mono text-[11px] font-semibold ${
                              paypalSharePct === pct
                                ? "border-emerald-600 bg-emerald-600 text-white"
                                : "border-slate-200 bg-white text-slate-600 hover:border-emerald-400"
                            }`}
                          >
                            {pct}% PayPal
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                  {showIos && paymentMethod === "ios" && (
                    <div className="mt-2 flex gap-2 text-xs">
                      <button
                        type="button"
                        onClick={() => setIosRate(0.15)}
                        className={`rounded-lg border px-2.5 py-1 font-medium ${
                          iosRate === 0.15
                            ? "border-amber-500 bg-amber-50 text-amber-900"
                            : "border-slate-200 text-slate-600"
                        }`}
                      >
                        {t.iosOpt15}
                      </button>
                      <button
                        type="button"
                        onClick={() => setIosRate(0.3)}
                        className={`rounded-lg border px-2.5 py-1 font-medium ${
                          iosRate === 0.3
                            ? "border-amber-500 bg-amber-50 text-amber-900"
                            : "border-slate-200 text-slate-600"
                        }`}
                      >
                        {t.iosOpt30}
                      </button>
                    </div>
                  )}
                </div>
              )}

            {/* Common Toggles */}
            {!(platformId === "gumroad" && gumroadChannel === "discover") && (
              <div className="space-y-2.5 border-t border-slate-100 pt-4">
                {platformId === "buymeacoffee" && (
                  <label className="flex items-center justify-between gap-3 text-sm font-medium text-emerald-900 bg-emerald-50/70 rounded-xl px-3 py-2 border border-emerald-200 cursor-pointer">
                    <span>{t.labelBmacSupporter}</span>
                    <input
                      type="checkbox"
                      checked={bmacSupporterCoversFee}
                      onChange={(e) => setBmacSupporterCoversFee(e.target.checked)}
                      className="h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-600"
                    />
                  </label>
                )}

                {platformId !== "paddle" &&
                  platformId !== "creem" &&
                  paymentMethod !== "ios" &&
                  paymentMethod !== "ach" &&
                  !(platformId === "buymeacoffee" && bmacSupporterCoversFee) && (
                    <label className="flex items-center justify-between gap-3 text-sm text-slate-700 cursor-pointer">
                      <span>
                        {platformId === "buymeacoffee" ? t.labelIntlBmac : t.labelIntlCard}
                      </span>
                      <input
                        type="checkbox"
                        checked={isInternational}
                        onChange={(e) => setIsInternational(e.target.checked)}
                        className="h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-600"
                      />
                    </label>
                  )}

                {(platformId === "lemon-squeezy" ||
                  platformId === "dodo" ||
                  (platformId === "buymeacoffee" && !bmacSupporterCoversFee)) && (
                  <label className="flex items-center justify-between gap-3 text-sm text-slate-700 cursor-pointer">
                    <span>{t.labelRecurringSub}</span>
                    <input
                      type="checkbox"
                      checked={isSubscription}
                      onChange={(e) => setIsSubscription(e.target.checked)}
                      className="h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-600"
                    />
                  </label>
                )}

                {supportsFxToggle && (
                  <label className="flex items-center justify-between gap-3 text-sm text-slate-700 cursor-pointer">
                    <span>
                      {t.labelNonUsdPayout} {fxSurchargeTag}
                    </span>
                    <input
                      type="checkbox"
                      checked={isNonUsdPayout}
                      onChange={(e) => setIsNonUsdPayout(e.target.checked)}
                      className="h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-600"
                    />
                  </label>
                )}

                {platformId === "stripe" && (
                  <div className="space-y-2 rounded-xl bg-slate-50 p-3 text-xs text-slate-700">
                    <p className="font-semibold text-slate-900">{t.labelStripeAddons}</p>
                    <label className="flex items-center justify-between gap-2 cursor-pointer">
                      <span>{t.stripeAddonBilling}</span>
                      <input
                        type="checkbox"
                        checked={stripeAddons.billing}
                        onChange={(e) =>
                          setStripeAddons((prev) => ({ ...prev, billing: e.target.checked }))
                        }
                        className="h-4 w-4 rounded border-slate-300 text-emerald-600"
                      />
                    </label>
                    <label className="flex items-center justify-between gap-2 cursor-pointer">
                      <span>{t.stripeAddonTax}</span>
                      <input
                        type="checkbox"
                        checked={stripeAddons.taxBasic}
                        onChange={(e) =>
                          setStripeAddons((prev) => ({ ...prev, taxBasic: e.target.checked }))
                        }
                        className="h-4 w-4 rounded border-slate-300 text-emerald-600"
                      />
                    </label>
                  </div>
                )}

                {platformId === "whop" && (
                  <div className="space-y-2 rounded-xl bg-slate-50 p-3 text-xs text-slate-700">
                    <p className="font-semibold text-slate-900">{t.labelWhopAddons}</p>
                    {[
                      { key: "fraudAnd3ds", label: t.whopAddonFraud },
                      { key: "billing", label: t.whopAddonBilling },
                      { key: "taxRemittance", label: t.whopAddonTax },
                      { key: "gatedApp", label: t.whopAddonApp },
                    ].map((item) => (
                      <label
                        key={item.key}
                        className="flex items-center justify-between gap-2 cursor-pointer"
                      >
                        <span>{item.label}</span>
                        <input
                          type="checkbox"
                          checked={whopAddons[item.key as keyof typeof whopAddons]}
                          onChange={(e) =>
                            setWhopAddons((prev) => ({
                              ...prev,
                              [item.key]: e.target.checked,
                            }))
                          }
                          className="h-4 w-4 rounded border-slate-300 text-emerald-600"
                        />
                      </label>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </section>

        {/* Right: Results + Live FX Conversion */}
        <section className="lg:col-span-7 flex flex-col gap-5">
          {/* Primary Metric Card */}
          <div className="rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6 shadow-sm">
            {/* Compact Toolbar: Official link + Share / Copy / Pro Report */}
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
              <a
                href={platformRates[platformId]?.officialUrl || meta.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-partner={platformId}
                className="inline-flex items-center gap-1 rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-800 hover:bg-emerald-100 transition-colors"
              >
                {formatOpenPlatformOfficialPageBtn(locale, meta.name)}
                <ExternalLink className="h-3 w-3" />
              </a>
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:border-emerald-400 hover:text-emerald-700 transition-colors"
                >
                  {copiedMode === "link" ? (
                    <Check className="h-3 w-3 text-emerald-600" />
                  ) : (
                    <Link2 className="h-3 w-3 text-slate-400" />
                  )}
                  {copiedMode === "link" ? t.copiedLink : t.copyShareLink}
                </button>
                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:border-emerald-400 hover:text-emerald-700 transition-colors"
                >
                  {copiedMode === "summary" ? (
                    <Check className="h-3 w-3 text-emerald-600" />
                  ) : (
                    <Copy className="h-3 w-3 text-slate-400" />
                  )}
                  {copiedMode === "summary" ? t.copiedSummary : t.copySummary}
                </button>
                <ProReportButton
                  locale={locale}
                  contextKey={platformId}
                  snapshotSummary={`$${numericPrice} × ${numericSales}/mo · ${meta.shortName}`}
                  compact
                />
              </div>
            </div>

            {mode === "reverse" && requiredPrice !== null && (
              <div className="mb-4 rounded-xl border border-emerald-200 bg-emerald-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-emerald-800">
                  {t.reverseHeading} {formatCurrency(numericPrice)}
                </p>
                <p className="mt-1 font-mono text-3xl font-bold text-emerald-950 tabular-nums">
                  {formatCurrency(requiredPrice)}
                  {showLocal && (
                    <span className="ml-2 text-base font-semibold text-emerald-700">
                      (≈ {formatLocal(requiredPrice)})
                    </span>
                  )}
                </p>
                <p className="mt-1 text-xs text-emerald-800">
                  {t.reverseNotePrefix} {formatCurrency(requiredPrice)} {t.reverseNoteMid}{" "}
                  {formatCurrency(result.totalFeePerSale)} {t.reverseNoteEnd}{" "}
                  <strong className="font-mono">{formatCurrency(result.netPerSale)}</strong>{" "}
                  {t.perSaleSuffix}
                  {result.monthlyFixedFee > 0 && (
                    <span className="ml-1 font-medium text-emerald-900">
                      ({t.fixedPlanAmortNote} {numericSales} {t.salesUnit})
                    </span>
                  )}
                </p>
              </div>
            )}

            {negativeNetAlert && (
              <div className="mb-4 flex items-start gap-2.5 rounded-xl border border-rose-300 bg-rose-50/90 px-3.5 py-2.5 text-xs text-rose-950">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
                <div>
                  <p className="font-bold">{negativeNetAlert.title}</p>
                  <p className="mt-0.5 leading-relaxed text-rose-900">{negativeNetAlert.body}</p>
                </div>
              </div>
            )}

            {taxRatePct > 0 && (
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-amber-200/90 bg-amber-50/70 px-3.5 py-2 text-xs text-amber-950">
                <span>
                  {formatTaxBannerText(
                    locale,
                    taxRatePct,
                    taxPricingMode,
                    formatCurrency(result.buyerPaysPerSale),
                    formatCurrency(result.taxPerSale)
                  )}
                </span>
                <span className="rounded-full bg-white/90 px-2 py-0.5 font-semibold text-[11px] text-amber-900 border border-amber-200">
                  {meta.isMoR ? t.morAutoRemitsShort : t.sellerSelfFilesShort}
                </span>
              </div>
            )}

            <div className="grid gap-3.5 sm:grid-cols-3">
              <div
                className={`rounded-xl p-4 border ${
                  isNegativeNet
                    ? "bg-rose-50/80 border-rose-200"
                    : "bg-emerald-50/70 border-emerald-100"
                }`}
              >
                <p
                  className={`text-[11px] font-semibold uppercase tracking-wide ${
                    isNegativeNet ? "text-rose-800" : "text-emerald-800"
                  }`}
                >
                  {t.youKeepSale}
                </p>
                <p
                  className={`mt-1 font-mono text-2xl font-extrabold tabular-nums ${
                    isNegativeNet ? "text-rose-700" : "text-emerald-950"
                  }`}
                >
                  {formatCurrency(result.netPerSale)}
                </p>
                {showLocal && (
                  <p
                    className={`font-mono text-xs font-bold tabular-nums ${
                      isNegativeNet ? "text-rose-600" : "text-emerald-700"
                    }`}
                  >
                    ≈ {formatLocal(result.netPerSale)}
                  </p>
                )}
                <p
                  className={`mt-1 text-xs tabular-nums ${
                    isNegativeNet ? "text-rose-700" : "text-emerald-700"
                  }`}
                >
                  {formatPercent(keepPct)} {t.ofWord} {formatCurrency(result.grossPerSale)}
                </p>
              </div>

              <div className="rounded-xl bg-rose-50/70 p-4 border border-rose-100">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-rose-800">
                  {t.totalFeesSale}
                </p>
                <p className="mt-1 font-mono text-2xl font-extrabold text-rose-950 tabular-nums">
                  {formatCurrency(result.totalFeePerSale)}
                </p>
                {showLocal && (
                  <p className="font-mono text-xs font-semibold text-rose-700 tabular-nums">
                    ≈ {formatLocal(result.totalFeePerSale)}
                  </p>
                )}
                <p className="mt-1 text-xs text-rose-700 tabular-nums">
                  {t.effectiveRate}: {formatPercent(result.effectiveRatePct)}
                </p>
              </div>

              <div
                className={`rounded-xl p-4 border ${
                  result.monthlyNet <= 0
                    ? "bg-rose-50/60 border-rose-200"
                    : "bg-slate-100/80 border-slate-200"
                }`}
              >
                <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-600">
                  {t.monthlyNetLabel} ({numericSales} {t.salesUnit})
                </p>
                <p
                  className={`mt-1 font-mono text-2xl font-extrabold tabular-nums ${
                    result.monthlyNet <= 0 ? "text-rose-700" : "text-slate-950"
                  }`}
                >
                  {formatCurrency(result.monthlyNet)}
                </p>
                {showLocal && (
                  <p
                    className={`font-mono text-xs font-bold tabular-nums ${
                      result.monthlyNet <= 0 ? "text-rose-600" : "text-emerald-700"
                    }`}
                  >
                    ≈ {formatLocal(result.monthlyNet, true)}
                  </p>
                )}
                <p
                  className={`mt-1 text-xs tabular-nums ${
                    result.annualNet <= 0 ? "text-rose-700" : "text-slate-600"
                  }`}
                >
                  {formatCurrency(result.annualNet)} {t.yrNetSuffix}
                </p>
              </div>
            </div>

            {/* Visual Proportion Bar */}
            <div className="mt-5">
              <div className="flex items-center justify-between text-xs font-medium text-slate-600 mb-1.5">
                <span>{t.revenueSplit}</span>
                <span className="tabular-nums font-mono">
                  {t.keepWord} {formatPercent(keepPct)} · {t.feesWord}{" "}
                  {formatPercent(result.effectiveRatePct)}
                </span>
              </div>
              <div className="flex h-3.5 w-full overflow-hidden rounded-full bg-slate-100">
                <div
                  style={{ width: `${keepBarPct}%` }}
                  className="bg-emerald-500 transition-all duration-300"
                />
                <div
                  style={{ width: `${platformPct}%` }}
                  className="bg-amber-500 transition-all duration-300"
                />
                <div
                  style={{ width: `${otherFeePct}%` }}
                  className="bg-rose-500 transition-all duration-300"
                />
              </div>
              <div className="mt-2 flex flex-wrap gap-4 text-[11px] text-slate-500">
                <span className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" /> {t.legendKeep}
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-500" /> {t.legendPlatform}
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-500" /> {t.legendOther}
                </span>
              </div>
            </div>

            {/* Tier Upgrade Alert */}
            {result.recommendedUpgrade && (
              <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-xs text-amber-950">
                <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                <div>
                  <p className="font-semibold">{t.planTipTitle}</p>
                  <p className="mt-0.5">{result.recommendedUpgrade}</p>
                </div>
              </div>
            )}

            {/* Itemized Breakdown */}
            <div className="mt-5 overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-xs uppercase tracking-wide text-slate-500">
                    <th className="py-2 pr-3 font-semibold">{t.colFeeComp}</th>
                    <th className="py-2 px-3 text-right font-semibold">{t.colPerSale}</th>
                    <th className="py-2 pl-3 text-right font-semibold">{t.colMonthly}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {result.breakdown.map((line) => (
                    <tr
                      key={line.label}
                      className={line.kind === "tax" ? "bg-amber-50/50" : undefined}
                    >
                      <td className="py-2.5 pr-3 text-slate-700">
                        <span className="inline-flex items-center gap-1.5">
                          {line.kind === "tax" && (
                            <span className="rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-bold text-amber-900">
                              {t.taxTagBadge}
                            </span>
                          )}
                          <span>{line.label}</span>
                        </span>
                      </td>
                      <td
                        className={`py-2.5 px-3 text-right font-mono tabular-nums ${
                          line.kind === "tax" ? "text-amber-800 font-semibold" : "text-rose-700"
                        }`}
                      >
                        −{formatCurrency(line.perSale)}
                      </td>
                      <td
                        className={`py-2.5 pl-3 text-right font-mono tabular-nums ${
                          line.kind === "tax" ? "text-amber-800 font-semibold" : "text-rose-700"
                        }`}
                      >
                        −{formatCurrency(line.monthly)}
                      </td>
                    </tr>
                  ))}
                  <tr className="bg-slate-50 font-semibold">
                    <td className="py-2.5 pr-3 text-slate-900">{t.netTakeHome}</td>
                    <td
                      className={`py-2.5 px-3 text-right font-mono tabular-nums ${
                        isNegativeNet ? "text-rose-700" : "text-emerald-700"
                      }`}
                    >
                      {formatCurrency(result.netPerSale)}
                    </td>
                    <td
                      className={`py-2.5 pl-3 text-right font-mono tabular-nums ${
                        result.monthlyNet <= 0 ? "text-rose-700" : "text-emerald-700"
                      }`}
                    >
                      {formatCurrency(result.monthlyNet)}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            {result.notes.length > 0 && (
              <ul className="mt-4 space-y-1.5 border-t border-slate-100 pt-3 text-xs text-slate-600">
                {result.notes.map((n) => (
                  <li key={n} className="flex items-start gap-2">
                    <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400" />
                    <span>{n}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Live Tax & Fee Rate Sync Module with Refresh Tax Rates Button */}
          <TaxAndRatesBox
            variant="panel"
            locale={locale}
            platformId={platformId}
            localizedHeadlines={localizedHeadlines}
            preview={{
              listPrice: result.grossPerSale,
              buyerPaysPerSale: result.buyerPaysPerSale,
              taxPerSale: result.taxPerSale,
              monthlyTax: result.monthlyTax,
              isMoR: meta.isMoR,
            }}
          />

          {/* Local FX Conversion Panel when Non-USD currency is selected */}
          {showLocal && (
            <CurrencyConverterBox
              variant="panel"
              locale={locale}
              {...(isGumroadDiscover
                ? {}
                : {
                    isNonUsdPayout,
                    onEnableNonUsdFx: () => setIsNonUsdPayout(true),
                  })}
            />
          )}

          {/* Switch & Save Box */}
          {alternatives.length > 0 && (
            <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <TrendingDown className="h-4 w-4 text-emerald-600" />
                  <h2 className="text-sm font-bold text-slate-900">
                    {t.cheaperAltsTitle} ({formatCurrency(result.monthlyGross)}
                    {t.moSuffix})
                  </h2>
                </div>
                <Link
                  href={lp("/#compare-all")}
                  className="text-xs font-semibold text-emerald-700 hover:underline whitespace-nowrap"
                >
                  {t.all15Link}
                </Link>
              </div>
              <div className="mt-3 divide-y divide-slate-100">
                {alternatives.map(({ alt, meta: altMeta, annualDiff, cross }) => {
                  const altHref = buildCalcHref(`/${altMeta.slug}`, carryParams);
                  return (
                    <div
                      key={alt.platformId}
                      className="flex flex-col gap-1.5 py-2.5 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div>
                        <div className="flex flex-wrap items-center gap-1.5">
                          <Link
                            href={altHref}
                            className="text-sm font-semibold text-slate-900 hover:text-emerald-700 hover:underline"
                          >
                            {altMeta.name}
                          </Link>
                          {altMeta.isMoR ? (
                            <span className="rounded bg-emerald-50 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-700">
                              {t.morBadgeShort}
                            </span>
                          ) : (
                            <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold text-slate-600">
                              {t.selfTaxBadgeShort}
                            </span>
                          )}
                          {alt.appliedTierLabel && (
                            <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-medium text-slate-600">
                              {localizeTierLabel(alt.appliedTierLabel, locale)}
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-slate-500">
                          {t.effectiveRate}: {formatPercent(alt.effectiveRatePct)} ·{" "}
                          {t.netWordShort} {formatCurrency(alt.monthlyNet)}
                          {t.moSuffix}
                          {showLocal && ` (≈ ${formatLocal(alt.monthlyNet, true)})`}
                        </p>
                        {cross.hasCrossover && cross.crossoverSales && cross.crossoverMonthlyGross && (
                          <p className="mt-0.5 inline-flex items-center gap-1 text-[11px] font-medium text-emerald-800">
                            <TrendingUp className="h-3 w-3 text-emerald-600 shrink-0" />
                            {formatAltBreakEvenText(
                              locale,
                              cross.crossoverSales,
                              formatCurrency(cross.crossoverMonthlyGross)
                            )}
                          </p>
                        )}
                      </div>
                      <div className="flex flex-wrap items-center gap-2 shrink-0">
                        <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 px-2.5 py-1 font-mono text-xs font-bold text-emerald-800 tabular-nums">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          {t.saveYrPrefix} {formatCurrency(annualDiff)}
                          {t.yrSuffix}
                        </span>
                        <a
                          href={platformRates[alt.platformId]?.officialUrl || altMeta.officialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          data-partner={alt.platformId}
                          className="inline-flex items-center gap-1 rounded-lg border border-emerald-300 bg-emerald-50/90 px-2.5 py-1 text-xs font-bold text-emerald-800 hover:bg-emerald-600 hover:text-white hover:border-emerald-600 transition-colors whitespace-nowrap"
                        >
                          {formatTryAltCta(locale, altMeta.shortName)}
                          <ArrowUpRight className="h-3 w-3 shrink-0" />
                        </a>
                        <Link
                          href={altHref}
                          className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-emerald-700 transition-colors"
                          aria-label={formatOpenPlatformCalcAria(locale, altMeta.name)}
                        >
                          <ArrowRight className="h-4 w-4" />
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
