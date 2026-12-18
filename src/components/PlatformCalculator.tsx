"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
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
import {
  bucketPrice,
  bucketVolume,
  trackDebouncedOption,
  trackEvent,
  trackTelemetry,
} from "@/lib/analytics";
import { parsePriceInput, parseSalesInput } from "@/lib/inputValidation";
import { useValidatedNumericField, validationBorderClass } from "@/lib/useValidatedField";
import { InputValidationNotice } from "@/components/InputValidationNotice";

interface Props {
  platformId: PlatformId;
  locale?: Locale;
  localizedHeadlines?: Partial<Record<PlatformId, string>>;
}

const MOBILE_SHORT_LABELS: Record<
  Locale,
  { price: string; targetNet: string; volume: string }
> = {
  en: { price: "Price (USD)", targetNet: "Target Net", volume: "Monthly Orders" },
  zh: { price: "单价 (USD)", targetNet: "目标净到手", volume: "月订单数" },
  es: { price: "Precio (USD)", targetNet: "Neto Obj.", volume: "Pedidos/Mes" },
  ja: { price: "価格 (USD)", targetNet: "目標手取り", volume: "月間件数" },
  de: { price: "Preis (USD)", targetNet: "Ziel-Netto", volume: "Orders/Mo." },
  fr: { price: "Prix (USD)", targetNet: "Net Cible", volume: "Ventes/Mois" },
  pt: { price: "Preço (USD)", targetNet: "Líq. Alvo", volume: "Pedidos/Mês" },
};

function splitCurrencyParts(formatted: string): { main: string; cents: string } {
  const dotIdx = formatted.lastIndexOf(".");
  if (dotIdx > 0 && dotIdx >= formatted.length - 4) {
    return { main: formatted.slice(0, dotIdx), cents: formatted.slice(dotIdx) };
  }
  return { main: formatted, cents: "" };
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
              try {
                window.sessionStorage.removeItem(PRESERVE_DRAFT_KEY);
              } catch {}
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
      if (
        platformId === "whop" &&
        (parsed.wf !== undefined ||
          parsed.wb !== undefined ||
          parsed.wt !== undefined ||
          parsed.wg !== undefined)
      ) {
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
    } catch {
      // Ignore clipboard failure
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
    } catch {
      // Ignore clipboard failure
    }
    setCopiedMode("summary");
    trackTelemetry("result_copied", {
      format: "text_summary",
      calc_mode: mode === "reverse" ? "reverse_price" : "net_payout",
      currency,
    });
    window.setTimeout(() => setCopiedMode("none"), 2200);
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
      trackDebouncedOption("plat_price", {
        option_key: "price_changed",
        price_bucket: bucketPrice(usdVal),
        input_source: "typed",
      });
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

  const netParts = splitCurrencyParts(formatCurrency(result.netPerSale));
  const feeParts = splitCurrencyParts(formatCurrency(result.totalFeePerSale));
  const monthlyParts = splitCurrencyParts(formatCurrency(result.monthlyNet));

  return (
    <div className="space-y-4">
      {/* Mobile Compact Live Result Summary Bar (< lg) — ensures both Result + Inputs fit on 390×844 screen 1 */}
      <div className="lg:hidden grid grid-cols-2 gap-2">
        <div
          className={`rounded-[12px] border px-3 py-2 ${
            isNegativeNet
              ? "border-[#BE123C]/20 bg-[#FFF1F2]"
              : "border-[#047857]/20 bg-[#ECFDF5]"
          }`}
        >
          <span className="block text-[10px] font-semibold uppercase tracking-wide text-[#047857]">
            {mode === "reverse" ? t.colChargeToNet : t.youKeepSale}
          </span>
          <span
            className={`fin-num text-lg font-bold ${
              isNegativeNet ? "text-[#BE123C]" : "text-[#0B1320]"
            }`}
          >
            {formatCurrency(mode === "reverse" && requiredPrice !== null ? requiredPrice : result.netPerSale)}
          </span>
        </div>
        <div className="rounded-[12px] border border-[#0B1320]/[0.08] border-t-2 border-t-[#0F3D5E] bg-white px-3 py-2">
          <span className="block text-[10px] font-semibold uppercase tracking-wide text-[#475569]">
            {t.monthlyNetLabel} ({numericSales})
          </span>
          <span
            className={`fin-num text-lg font-bold ${
              result.monthlyNet <= 0 ? "text-[#BE123C]" : "text-[#0B1320]"
            }`}
          >
            {formatCurrency(result.monthlyNet)}
          </span>
        </div>
      </div>

      {/* 38% / 62% Golden Split Workbench */}
      <div className="grid gap-5 lg:grid-cols-[360px_minmax(0,1fr)] xl:grid-cols-[380px_minmax(0,1fr)] items-start">
        {/* LEFT COLUMN: Controls + Collapsed Tax Drawer */}
        <section className="lg:sticky lg:top-[72px] ledger-card p-4 sm:p-5 space-y-3.5">
          {/* Mode Switch */}
          <div className="grid grid-cols-2 rounded-[10px] bg-[#EEF2F6] p-1 text-xs font-semibold">
            <button
              type="button"
              data-track-option="calc_mode"
              onClick={() => {
                setMode("forward");
                trackTelemetry("tool_option_changed", {
                  option_key: "calc_mode",
                  option_value: "net_payout",
                });
              }}
              className={`rounded-[8px] py-1.5 px-2.5 transition-colors ${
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
              onClick={() => {
                setMode("reverse");
                trackEvent("pricing_mode", { plat: platformId, val: "reverse" });
                trackTelemetry("tool_option_changed", {
                  option_key: "calc_mode",
                  option_value: "reverse_price",
                });
              }}
              className={`rounded-[8px] py-1.5 px-2.5 transition-colors ${
                mode === "reverse"
                  ? "bg-white text-[#0B1320] shadow-xs"
                  : "text-[#475569] hover:text-[#0B1320]"
              }`}
            >
              {t.modeReverse}
            </button>
          </div>

          {/* Side-by-side Price & Volume on mobile, clean grid on desktop */}
          <div className="grid grid-cols-2 lg:grid-cols-1 gap-3">
            {/* Price / Target Net */}
            <div className="min-w-0">
              <div className="flex items-center justify-between gap-1">
                <label
                  htmlFor="calc-price"
                  className="block truncate text-[11px] font-semibold uppercase tracking-wide text-[#475569]"
                >
                  <span className="lg:hidden">
                    {mode === "forward"
                      ? (MOBILE_SHORT_LABELS[locale] ?? MOBILE_SHORT_LABELS.en).price
                      : (MOBILE_SHORT_LABELS[locale] ?? MOBILE_SHORT_LABELS.en).targetNet}
                  </span>
                  <span className="hidden lg:inline">
                    {mode === "forward" ? t.labelForwardPrice : t.labelReversePrice}
                  </span>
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
                    className="rounded border border-[#0B1320]/10 bg-[#EEF2F6] px-1.5 py-0.5 font-mono text-[10px] font-bold text-[#0F3D5E]"
                  >
                    {isLocalInput ? `${currency}→$` : `$⇄${currency}`}
                  </button>
                )}
              </div>
              <div className="relative mt-1">
                <span
                  className={`pointer-events-none absolute inset-y-0 left-0 flex items-center pl-2.5 text-[#64748B] font-semibold ${
                    isLocalInput && currencyMeta.symbol.length > 2 ? "text-xs" : "text-sm"
                  }`}
                >
                  {isLocalInput ? currencyMeta.symbol : "$"}
                </span>
                <input
                  id="calc-price"
                  data-track-option="price"
                  type="number"
                  min={isLocalInput ? undefined : 0.5}
                  step={isLocalInput && priceDecimals === 0 ? "1" : "0.01"}
                  value={isLocalInput ? localPriceDraft : priceInput}
                  aria-invalid={priceField.isInvalid || undefined}
                  onChange={(e) => {
                    if (isLocalInput) {
                      handleLocalPriceChange(e.target.value);
                    } else {
                      priceField.handleChange(e.target.value);
                      const num = Number(e.target.value);
                      if (Number.isFinite(num) && num > 0) {
                        trackDebouncedOption("plat_price", {
                          option_key: "price_changed",
                          price_bucket: bucketPrice(num),
                          input_source: "typed",
                        });
                      }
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
                  className={`w-full rounded-[10px] border py-2 pr-3 fin-num text-[15px] font-bold text-[#0B1320] focus:outline-none focus:ring-2 focus:ring-[#0F3D5E]/15 ${
                    isLocalInput && currencyMeta.symbol.length > 1 ? "pl-9" : "pl-7"
                  } ${validationBorderClass(priceField.isInvalid)}`}
                />
              </div>
              {isLocalInput && (
                <p className="mt-1 font-mono text-[10px] text-[#64748B]">
                  {formatLocalInputUsdEquiv(locale, formatCurrency(numericPrice))}
                </p>
              )}
              <InputValidationNotice fields={[priceField]} className="mt-1" />
              <div className="mt-1.5 flex flex-wrap gap-1">
                {isLocalInput
                  ? buildLocalQuickPrices(
                      meta.quickPrices.slice(0, 5),
                      currencyMeta.symbol,
                      activeRate,
                      priceDecimals
                    ).map((lqp) => (
                      <button
                        key={lqp.localVal}
                        type="button"
                        onClick={() => {
                          setLocalPriceDraft(lqp.draftStr);
                          setPriceInput(lqp.usdStr);
                          trackDebouncedOption("plat_price", {
                            option_key: "price_changed",
                            price_bucket: bucketPrice(Number(lqp.usdStr)),
                            input_source: "preset",
                          });
                        }}
                        className={`rounded-[6px] border px-2 py-0.5 fin-num text-[11px] font-semibold transition-colors ${
                          Number(localPriceDraft) === lqp.localVal
                            ? "border-[#0F3D5E] bg-[#0F3D5E] text-white"
                            : "border-[#0B1320]/10 bg-[#F8FAFC] text-[#475569] hover:border-[#0F3D5E]/40"
                        }`}
                      >
                        {lqp.label}
                      </button>
                    ))
                  : meta.quickPrices.slice(0, 5).map((qp) => (
                      <button
                        key={qp}
                        type="button"
                        onClick={() => {
                          setPriceInput(String(qp));
                          trackDebouncedOption("plat_price", {
                            option_key: "price_changed",
                            price_bucket: bucketPrice(qp),
                            input_source: "preset",
                          });
                        }}
                        className={`rounded-[6px] border px-2 py-0.5 fin-num text-[11px] font-semibold transition-colors ${
                          Number(priceInput) === qp
                            ? "border-[#0F3D5E] bg-[#0F3D5E] text-white"
                            : "border-[#0B1320]/10 bg-[#F8FAFC] text-[#475569] hover:border-[#0F3D5E]/40"
                        }`}
                      >
                        ${qp}
                      </button>
                    ))}
              </div>
            </div>

            {/* Monthly Volume */}
            <div className="min-w-0">
              <label
                htmlFor="calc-sales"
                className="block truncate text-[11px] font-semibold uppercase tracking-wide text-[#475569]"
              >
                <span className="lg:hidden">
                  {(MOBILE_SHORT_LABELS[locale] ?? MOBILE_SHORT_LABELS.en).volume}
                </span>
                <span className="hidden lg:inline">{t.labelMonthlyVolume}</span>
              </label>
              <input
                id="calc-sales"
                data-track-option="volume"
                type="number"
                min={1}
                step={1}
                value={salesInput}
                aria-invalid={salesField.isInvalid || undefined}
                onChange={(e) => {
                  salesField.handleChange(e.target.value);
                  const num = Number(e.target.value);
                  if (Number.isFinite(num) && num >= 1) {
                    trackDebouncedOption("plat_volume", {
                      option_key: "volume_changed",
                      volume_bucket: bucketVolume(num),
                      input_source: "typed",
                    });
                  }
                }}
                onBlur={salesField.commit}
                onKeyDown={(e) => {
                  if (e.key === "Enter") salesField.commit();
                }}
                className={`mt-1 w-full rounded-[10px] border py-2 px-3 fin-num text-[15px] font-bold text-[#0B1320] focus:outline-none focus:ring-2 focus:ring-[#0F3D5E]/15 ${validationBorderClass(
                  salesField.isInvalid
                )}`}
              />
              <InputValidationNotice fields={[salesField]} className="mt-1" />
            </div>
          </div>

          {/* Platform-Specific Controls */}
          {platformId === "creem" && (
            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wide text-[#475569]">
                {t.labelCreemPayout}
              </label>
              <select
                value={creemPayout}
                onChange={(e) => setCreemPayout(e.target.value as "none" | "bank" | "usdc")}
                className="mt-1 w-full rounded-[10px] border border-[#0B1320]/15 bg-white py-2 px-2.5 text-xs font-semibold text-[#0B1320]"
              >
                <option value="none">{t.creemOptNone}</option>
                <option value="bank">{t.creemOptBank}</option>
                <option value="usdc">{t.creemOptUsdc}</option>
              </select>
            </div>
          )}

          {platformId === "paypal" && (
            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wide text-[#475569]">
                {t.labelPaypalMode}
              </label>
              <select
                value={paypalMode}
                onChange={(e) =>
                  setPaypalMode(e.target.value as "checkout" | "card" | "advanced")
                }
                className="mt-1 w-full rounded-[10px] border border-[#0B1320]/15 bg-white py-2 px-2.5 text-xs font-semibold text-[#0B1320]"
              >
                <option value="checkout">{t.paypalOptCheckout}</option>
                <option value="card">{t.paypalOptCard}</option>
                <option value="advanced">{t.paypalOptAdvanced}</option>
              </select>
            </div>
          )}

          {platformId === "stan-store" && (
            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wide text-[#475569]">
                {t.labelStanTier}
              </label>
              <select
                value={stanTier}
                onChange={(e) => setStanTier(e.target.value as "creator" | "pro" | "max")}
                className="mt-1 w-full rounded-[10px] border border-[#0B1320]/15 bg-white py-2 px-2.5 text-xs font-semibold text-[#0B1320]"
              >
                <option value="creator">{t.stanOptCreator}</option>
                <option value="pro">{t.stanOptPro}</option>
                <option value="max">{t.stanOptMax}</option>
              </select>
            </div>
          )}

          {platformId === "gumroad" && (
            <div>
              <span className="block text-[11px] font-semibold uppercase tracking-wide text-[#475569]">
                {t.labelSalesChannel}
              </span>
              <div className="mt-1 grid grid-cols-2 gap-1.5">
                {[
                  { id: "direct", label: t.gumroadOptDirect },
                  { id: "discover", label: t.gumroadOptDiscover },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setGumroadChannel(opt.id as "direct" | "discover")}
                    className={`rounded-[10px] border px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                      gumroadChannel === opt.id
                        ? "border-[#0F3D5E] bg-[#EFF6FF] text-[#0F3D5E]"
                        : "border-[#0B1320]/10 bg-white text-[#475569]"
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
              <label className="block text-[11px] font-semibold uppercase tracking-wide text-[#475569]">
                {t.labelPolarTier}
              </label>
              <select
                value={polarTier}
                onChange={(e) =>
                  setPolarTier(e.target.value as "starter" | "pro" | "growth" | "scale")
                }
                className="mt-1 w-full rounded-[10px] border border-[#0B1320]/15 bg-white py-2 px-2.5 text-xs font-semibold text-[#0B1320]"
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
              <label className="block text-[11px] font-semibold uppercase tracking-wide text-[#475569]">
                {t.labelPayhipTier}
              </label>
              <select
                value={payhipTier}
                onChange={(e) => setPayhipTier(e.target.value as "free" | "plus" | "pro")}
                className="mt-1 w-full rounded-[10px] border border-[#0B1320]/15 bg-white py-2 px-2.5 text-xs font-semibold text-[#0B1320]"
              >
                <option value="free">{t.payhipOptFree}</option>
                <option value="plus">{t.payhipOptPlus}</option>
                <option value="pro">{t.payhipOptPro}</option>
              </select>
            </div>
          )}

          {platformId === "patreon" && (
            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wide text-[#475569]">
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
                className="mt-1 w-full rounded-[10px] border border-[#0B1320]/15 bg-white py-2 px-2.5 text-xs font-semibold text-[#0B1320]"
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
              <label className="block text-[11px] font-semibold uppercase tracking-wide text-[#475569]">
                {t.labelKofiMode}
              </label>
              <select
                value={kofiMode}
                onChange={(e) =>
                  setKofiMode(
                    e.target.value as "standard" | "free-tip" | "free-shop" | "gold"
                  )
                }
                className="mt-1 w-full rounded-[10px] border border-[#0B1320]/15 bg-white py-2 px-2.5 text-xs font-semibold text-[#0B1320]"
              >
                <option value="standard">{t.kofiOptStandard}</option>
                <option value="free-tip">{t.kofiOptFreeTip}</option>
                <option value="free-shop">{t.kofiOptFreeShop}</option>
                <option value="gold">{t.kofiOptGold}</option>
              </select>
            </div>
          )}

          {/* Buyer Checkout Method (2x2 clean grid) */}
          {(showPayPal || showAch || showIos) && !isGumroadDiscover && (
            <div>
              <span className="block text-[11px] font-semibold uppercase tracking-wide text-[#475569]">
                {t.labelCheckoutMethod}
              </span>
              <div className="mt-1 grid grid-cols-2 gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setPaymentMethod("card");
                    trackTelemetry("tool_option_changed", {
                      option_key: "checkout_method",
                      option_value: "card",
                    });
                  }}
                  className={`rounded-[10px] border px-2.5 py-1.5 text-xs font-semibold transition-colors truncate ${
                    paymentMethod === "card"
                      ? "border-[#1D4ED8]/40 bg-[#EFF6FF] text-[#1D4ED8]"
                      : "border-[#0B1320]/10 bg-white text-[#475569] hover:border-[#0B1320]/20"
                  }`}
                >
                  {t.card}
                </button>
                {showPayPal && (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setPaymentMethod("mixed");
                        trackTelemetry("tool_option_changed", {
                          option_key: "checkout_method",
                          option_value: "mixed",
                        });
                      }}
                      className={`rounded-[10px] border px-2.5 py-1.5 text-xs font-semibold transition-colors truncate ${
                        paymentMethod === "mixed"
                          ? "border-[#1D4ED8]/40 bg-[#EFF6FF] text-[#1D4ED8]"
                          : "border-[#0B1320]/10 bg-white text-[#475569] hover:border-[#0B1320]/20"
                      }`}
                    >
                      {t.mixed}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setPaymentMethod("paypal");
                        trackTelemetry("tool_option_changed", {
                          option_key: "checkout_method",
                          option_value: "paypal",
                        });
                      }}
                      className={`rounded-[10px] border px-2.5 py-1.5 text-xs font-semibold transition-colors truncate ${
                        paymentMethod === "paypal"
                          ? "border-[#1D4ED8]/40 bg-[#EFF6FF] text-[#1D4ED8]"
                          : "border-[#0B1320]/10 bg-white text-[#475569] hover:border-[#0B1320]/20"
                      }`}
                    >
                      {t.paypal}
                    </button>
                  </>
                )}
                {showAch && (
                  <button
                    type="button"
                    onClick={() => {
                      setPaymentMethod("ach");
                      trackTelemetry("tool_option_changed", {
                        option_key: "checkout_method",
                        option_value: "ach",
                      });
                    }}
                    className={`rounded-[10px] border px-2.5 py-1.5 text-xs font-semibold transition-colors truncate ${
                      paymentMethod === "ach"
                        ? "border-[#1D4ED8]/40 bg-[#EFF6FF] text-[#1D4ED8]"
                        : "border-[#0B1320]/10 bg-white text-[#475569] hover:border-[#0B1320]/20"
                    }`}
                  >
                    {t.ach}
                  </button>
                )}
                {showIos && (
                  <button
                    type="button"
                    onClick={() => {
                      setPaymentMethod("ios");
                      trackTelemetry("tool_option_changed", {
                        option_key: "checkout_method",
                        option_value: "ios",
                      });
                    }}
                    className={`rounded-[10px] border px-2.5 py-1.5 text-xs font-semibold transition-colors truncate ${
                      paymentMethod === "ios"
                        ? "border-[#B45309]/40 bg-[#FFFBEB] text-[#B45309]"
                        : "border-[#0B1320]/10 bg-white text-[#475569] hover:border-[#0B1320]/20"
                    }`}
                  >
                    {t.appleIos}
                  </button>
                )}
              </div>

              {showPayPal && paymentMethod === "mixed" && (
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
                </div>
              )}

              {showIos && paymentMethod === "ios" && (
                <div className="mt-2 flex gap-1.5 text-xs">
                  <button
                    type="button"
                    onClick={() => setIosRate(0.15)}
                    className={`rounded-[8px] border px-2.5 py-1 font-semibold ${
                      iosRate === 0.15
                        ? "border-[#B45309] bg-[#FFFBEB] text-[#B45309]"
                        : "border-[#0B1320]/10 text-[#475569]"
                    }`}
                  >
                    {t.iosOpt15}
                  </button>
                  <button
                    type="button"
                    onClick={() => setIosRate(0.3)}
                    className={`rounded-[8px] border px-2.5 py-1 font-semibold ${
                      iosRate === 0.3
                        ? "border-[#B45309] bg-[#FFFBEB] text-[#B45309]"
                        : "border-[#0B1320]/10 text-[#475569]"
                    }`}
                  >
                    {t.iosOpt30}
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Common Toggles */}
          {!isGumroadDiscover && (
            <div className="space-y-2 border-t border-[#0B1320]/[0.08] pt-3 text-xs text-[#475569]">
              {platformId === "buymeacoffee" && (
                <label className="flex items-center justify-between gap-2 font-semibold text-[#0B1320] cursor-pointer">
                  <span>{t.labelBmacSupporter}</span>
                  <input
                    type="checkbox"
                    checked={bmacSupporterCoversFee}
                    onChange={(e) => setBmacSupporterCoversFee(e.target.checked)}
                    className="h-3.5 w-3.5 rounded accent-[#0F3D5E]"
                  />
                </label>
              )}

              {platformId !== "paddle" &&
                platformId !== "creem" &&
                paymentMethod !== "ios" &&
                paymentMethod !== "ach" &&
                !(platformId === "buymeacoffee" && bmacSupporterCoversFee) && (
                  <label className="flex items-center justify-between gap-2 cursor-pointer">
                    <span>
                      {platformId === "buymeacoffee" ? t.labelIntlBmac : t.labelIntlCard}
                    </span>
                    <input
                      type="checkbox"
                      checked={isInternational}
                      onChange={(e) => {
                        setIsInternational(e.target.checked);
                        trackTelemetry("tool_option_changed", {
                          option_key: "intl_card",
                          option_value: String(e.target.checked),
                        });
                      }}
                      className="h-3.5 w-3.5 rounded accent-[#0F3D5E]"
                    />
                  </label>
                )}

              {(platformId === "lemon-squeezy" ||
                platformId === "dodo" ||
                (platformId === "buymeacoffee" && !bmacSupporterCoversFee)) && (
                <label className="flex items-center justify-between gap-2 cursor-pointer">
                  <span>{t.labelRecurringSub}</span>
                  <input
                    type="checkbox"
                    checked={isSubscription}
                    onChange={(e) => {
                      setIsSubscription(e.target.checked);
                      trackTelemetry("tool_option_changed", {
                        option_key: "recurring",
                        option_value: String(e.target.checked),
                      });
                    }}
                    className="h-3.5 w-3.5 rounded accent-[#0F3D5E]"
                  />
                </label>
              )}

              {supportsFxToggle && (
                <label className="flex items-center justify-between gap-2 cursor-pointer">
                  <span>
                    {t.labelNonUsdPayout} {fxSurchargeTag}
                  </span>
                  <input
                    type="checkbox"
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
              )}

              {platformId === "stripe" && (
                <div className="space-y-1.5 rounded-[10px] bg-[#F8FAFC] p-2.5 border border-[#0B1320]/[0.06]">
                  <p className="font-semibold text-[#0B1320]">{t.labelStripeAddons}</p>
                  <label className="flex items-center justify-between gap-2 cursor-pointer">
                    <span>{t.stripeAddonBilling}</span>
                    <input
                      type="checkbox"
                      checked={stripeAddons.billing}
                      onChange={(e) =>
                        setStripeAddons((prev) => ({ ...prev, billing: e.target.checked }))
                      }
                      className="h-3.5 w-3.5 rounded accent-[#0F3D5E]"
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
                      className="h-3.5 w-3.5 rounded accent-[#0F3D5E]"
                    />
                  </label>
                </div>
              )}

              {platformId === "whop" && (
                <div className="space-y-1.5 rounded-[10px] bg-[#F8FAFC] p-2.5 border border-[#0B1320]/[0.06]">
                  <p className="font-semibold text-[#0B1320]">{t.labelWhopAddons}</p>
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
                        className="h-3.5 w-3.5 rounded accent-[#0F3D5E]"
                      />
                    </label>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Default-Collapsed Single-Line Tax & Rates Accordion inside Left Rail */}
          <TaxAndRatesBox
            variant="sidebar"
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
        </section>

        {/* RIGHT COLUMN: Live Financial Statement + Revenue Split + Breakdown + Alternatives */}
        <section className="flex flex-col gap-4 min-w-0">
          <div className="ledger-card p-4 sm:p-5 space-y-4">
            {/* Slim Top Utility Strip */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#0B1320]/[0.08] pb-3">
              <div className="text-xs font-semibold text-[#475569] fin-num">
                <span className="text-[#0B1320]">{meta.shortName}</span> · {numericSales}{" "}
                {t.salesUnit} · {formatCurrency(result.monthlyGross)}
                {t.moSuffix}
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  data-track-action="copy_share"
                  onClick={handleCopyLink}
                  className="inline-flex h-7 items-center gap-1 rounded-[8px] border border-[#0B1320]/10 bg-[#F8FAFC] px-2.5 text-[11px] font-semibold text-[#475569] hover:border-[#0F3D5E]/40 hover:text-[#0F3D5E] transition-colors"
                >
                  {copiedMode === "link" ? (
                    <Check className="h-3 w-3 text-[#047857]" />
                  ) : (
                    <Link2 className="h-3 w-3 text-[#64748B]" />
                  )}
                  {copiedMode === "link" ? t.copiedLink : t.copyShareLink}
                </button>
                <button
                  type="button"
                  data-track-action="copy_summary"
                  onClick={handleCopySummary}
                  className="inline-flex h-7 items-center gap-1 rounded-[8px] border border-[#0B1320]/10 bg-[#F8FAFC] px-2.5 text-[11px] font-semibold text-[#475569] hover:border-[#0F3D5E]/40 hover:text-[#0F3D5E] transition-colors"
                >
                  {copiedMode === "summary" ? (
                    <Check className="h-3 w-3 text-[#047857]" />
                  ) : (
                    <Copy className="h-3 w-3 text-[#64748B]" />
                  )}
                  {copiedMode === "summary" ? t.copiedSummary : t.copySummary}
                </button>
              </div>
            </div>

            {mode === "reverse" && requiredPrice !== null && (
              <div className="rounded-[12px] border border-[#047857]/25 bg-[#ECFDF5] p-3.5">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#047857]">
                  {t.reverseHeading} {formatCurrency(numericPrice)}
                </p>
                <p className="mt-0.5 fin-num text-2xl font-bold text-[#0B1320]">
                  {formatCurrency(requiredPrice)}
                  {showLocal && (
                    <span className="ml-2 text-sm font-semibold text-[#047857]">
                      (≈ {formatLocal(requiredPrice)})
                    </span>
                  )}
                </p>
                <p className="mt-1 text-xs text-[#475569]">
                  {t.reverseNotePrefix} {formatCurrency(requiredPrice)} {t.reverseNoteMid}{" "}
                  {formatCurrency(result.totalFeePerSale)} {t.reverseNoteEnd}{" "}
                  <strong className="fin-num text-[#0B1320]">
                    {formatCurrency(result.netPerSale)}
                  </strong>{" "}
                  {t.perSaleSuffix}
                  {result.monthlyFixedFee > 0 && (
                    <span className="ml-1 font-medium text-[#0F3D5E]">
                      ({t.fixedPlanAmortNote} {numericSales} {t.salesUnit})
                    </span>
                  )}
                </p>
              </div>
            )}

            {negativeNetAlert && (
              <div className="flex items-start gap-2 rounded-[12px] border border-[#BE123C]/25 bg-[#FFF1F2] px-3 py-2 text-xs text-[#BE123C]">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                <div>
                  <p className="font-bold">{negativeNetAlert.title}</p>
                  <p className="mt-0.5 text-[#475569]">{negativeNetAlert.body}</p>
                </div>
              </div>
            )}

            {taxRatePct > 0 && (
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-[10px] border border-[#B45309]/20 bg-[#FFFBEB] px-3 py-2 text-xs text-[#B45309]">
                <span>
                  {formatTaxBannerText(
                    locale,
                    taxRatePct,
                    taxPricingMode,
                    formatCurrency(result.buyerPaysPerSale),
                    formatCurrency(result.taxPerSale)
                  )}
                </span>
                <span className="rounded bg-white px-2 py-0.5 font-semibold text-[10px] text-[#B45309] border border-[#B45309]/25">
                  {meta.isMoR ? t.morAutoRemitsShort : t.sellerSelfFilesShort}
                </span>
              </div>
            )}

            {/* 3-Column Financial KPI Strip */}
            <div className="grid gap-3 sm:grid-cols-3">
              {/* NET / SALE */}
              <div
                className={`rounded-[12px] p-3.5 border ${
                  isNegativeNet
                    ? "bg-[#FFF1F2] border-[#BE123C]/15"
                    : "bg-[#ECFDF5]/85 border-[#047857]/15"
                }`}
              >
                <p
                  className={`text-[10px] font-bold uppercase tracking-wider ${
                    isNegativeNet ? "text-[#BE123C]" : "text-[#047857]"
                  }`}
                >
                  {t.youKeepSale}
                </p>
                <p
                  className={`mt-1 fin-num text-[26px] leading-none font-bold ${
                    isNegativeNet ? "text-[#BE123C]" : "text-[#0B1320]"
                  }`}
                >
                  {netParts.main}
                  <span className="text-base font-medium text-[#64748B]">{netParts.cents}</span>
                </p>
                {showLocal && (
                  <p className="mt-0.5 fin-num text-[11px] font-semibold text-[#047857]">
                    ≈ {formatLocal(result.netPerSale)}
                  </p>
                )}
                <p className="mt-1.5 fin-num text-[11px] font-medium text-[#047857]">
                  {formatPercent(keepPct)} {t.ofWord} {formatCurrency(result.grossPerSale)}
                </p>
              </div>

              {/* TOTAL FEE / SALE */}
              <div className="rounded-[12px] bg-[#FFF1F2]/85 p-3.5 border border-[#BE123C]/15">
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#BE123C]">
                  {t.totalFeesSale}
                </p>
                <p className="mt-1 fin-num text-[26px] leading-none font-bold text-[#BE123C]">
                  −{feeParts.main}
                  <span className="text-base font-medium text-[#BE123C]/70">{feeParts.cents}</span>
                </p>
                {showLocal && (
                  <p className="mt-0.5 fin-num text-[11px] font-medium text-[#BE123C]/80">
                    ≈ −{formatLocal(result.totalFeePerSale)}
                  </p>
                )}
                <p className="mt-1.5 fin-num text-[11px] font-medium text-[#BE123C]">
                  {t.effectiveRate}: {formatPercent(result.effectiveRatePct)}
                </p>
              </div>

              {/* MONTHLY NET */}
              <div className="rounded-[12px] bg-white p-3.5 border border-[#0B1320]/[0.08] border-t-[3px] border-t-[#0F3D5E]">
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#475569] truncate">
                  {t.monthlyNetLabel} ({numericSales} {t.salesUnit})
                </p>
                <p
                  className={`mt-1 fin-num text-[26px] leading-none font-bold ${
                    result.monthlyNet <= 0 ? "text-[#BE123C]" : "text-[#0B1320]"
                  }`}
                >
                  {monthlyParts.main}
                  <span className="text-base font-medium text-[#64748B]">
                    {monthlyParts.cents}
                  </span>
                </p>
                {showLocal && (
                  <p className="mt-0.5 fin-num text-[11px] font-semibold text-[#0F3D5E]">
                    ≈ {formatLocal(result.monthlyNet, true)}
                  </p>
                )}
                <p className="mt-1.5 fin-num text-[11px] font-medium text-[#64748B]">
                  {formatCurrency(result.annualNet)} {t.yrNetSuffix}
                </p>
              </div>
            </div>

            {/* Slim 8px Revenue Split Proportion Bar */}
            <div>
              <div className="flex items-center justify-between text-[11px] font-semibold text-[#475569] mb-1.5">
                <span>{t.revenueSplit}</span>
                <span className="fin-num">
                  {t.keepWord} {formatPercent(keepPct)} · {t.feesWord}{" "}
                  {formatPercent(result.effectiveRatePct)}
                </span>
              </div>
              <div className="flex h-2 w-full overflow-hidden rounded-full bg-[#EEF2F6]">
                <div
                  style={{ width: `${keepBarPct}%` }}
                  className="bg-[#047857] transition-all duration-300"
                />
                <div
                  style={{ width: `${platformPct}%` }}
                  className="bg-[#B45309] transition-all duration-300"
                />
                <div
                  style={{ width: `${otherFeePct}%` }}
                  className="bg-[#BE123C] transition-all duration-300"
                />
              </div>
              <div className="mt-1.5 flex flex-wrap gap-4 text-[11px] text-[#64748B]">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-[#047857]" /> {t.legendKeep}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-[#B45309]" /> {t.legendPlatform}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-[#BE123C]" /> {t.legendOther}
                </span>
              </div>
            </div>

            {result.recommendedUpgrade && (
              <div className="flex items-start gap-2 rounded-[10px] border border-[#B45309]/25 bg-[#FFFBEB] p-3 text-xs text-[#0B1320]">
                <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B45309]" />
                <div>
                  <p className="font-bold text-[#B45309]">{t.planTipTitle}</p>
                  <p className="mt-0.5 text-[#475569]">{result.recommendedUpgrade}</p>
                </div>
              </div>
            )}

            {/* Itemized Fee Breakdown Ledger Table */}
            <div className="overflow-x-auto rounded-[12px] border border-[#0B1320]/[0.08]">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-[#0B1320]/[0.08] bg-[#EEF2F6]/55 text-[11px] uppercase tracking-wider text-[#64748B]">
                    <th className="py-2 pl-3.5 pr-3 font-semibold">{t.colFeeComp}</th>
                    <th className="py-2 px-3 text-right font-semibold">{t.colPerSale}</th>
                    <th className="py-2 pl-3 pr-3.5 text-right font-semibold">{t.colMonthly}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#0B1320]/[0.06]">
                  {result.breakdown.map((line) => (
                    <tr
                      key={line.label}
                      className={line.kind === "tax" ? "bg-[#FFFBEB]/60" : undefined}
                    >
                      <td className="py-2 pl-3.5 pr-3 text-xs sm:text-sm text-[#475569]">
                        <span className="inline-flex items-center gap-1.5">
                          {line.kind === "tax" && (
                            <span className="rounded bg-[#FFFBEB] border border-[#B45309]/25 px-1.5 py-0.5 text-[9px] font-bold text-[#B45309]">
                              {t.taxTagBadge}
                            </span>
                          )}
                          <span>{line.label}</span>
                        </span>
                      </td>
                      <td
                        className={`py-2 px-3 text-right fin-num text-xs sm:text-sm ${
                          line.kind === "tax" ? "text-[#B45309] font-semibold" : "text-[#BE123C]"
                        }`}
                      >
                        −{formatCurrency(line.perSale)}
                      </td>
                      <td
                        className={`py-2 pl-3 pr-3.5 text-right fin-num text-xs sm:text-sm ${
                          line.kind === "tax" ? "text-[#B45309] font-semibold" : "text-[#BE123C]"
                        }`}
                      >
                        −{formatCurrency(line.monthly)}
                      </td>
                    </tr>
                  ))}
                  <tr className="bg-[#F8FAFC] font-bold">
                    <td className="py-2.5 pl-3.5 pr-3 text-xs sm:text-sm text-[#0B1320]">
                      {t.netTakeHome}
                    </td>
                    <td
                      className={`py-2.5 px-3 text-right fin-num text-xs sm:text-sm ${
                        isNegativeNet ? "text-[#BE123C]" : "text-[#047857]"
                      }`}
                    >
                      {formatCurrency(result.netPerSale)}
                    </td>
                    <td
                      className={`py-2.5 pl-3 pr-3.5 text-right fin-num text-xs sm:text-sm ${
                        result.monthlyNet <= 0 ? "text-[#BE123C]" : "text-[#047857]"
                      }`}
                    >
                      {formatCurrency(result.monthlyNet)}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            {result.notes.length > 0 && (
              <div className="space-y-1 border-t border-[#0B1320]/[0.06] pt-2.5 text-[11px] text-[#64748B]">
                {result.notes.map((n) => (
                  <p key={n} className="flex items-start gap-1.5">
                    <Info className="mt-0.5 h-3 w-3 shrink-0 text-[#94A3B8]" />
                    <span>{n}</span>
                  </p>
                ))}
                <p className="pt-0.5">
                  <a
                    href={platformRates[platformId]?.officialUrl || meta.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-partner={platformId}
                    data-track-placement="breakdown_source"
                    className="inline-flex items-center gap-0.5 font-medium text-[#0F3D5E] hover:underline"
                  >
                    {meta.name} {t.officialPricingLabel}
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                </p>
              </div>
            )}

            {/* Contextual PRO Report Anchor */}
            <ProReportButton
              locale={locale}
              contextKey={platformId}
              variant="contextual"
              triggerPlacement="breakdown_bar"
              snapshotSummary={`$${numericPrice} × ${numericSales}/mo · ${meta.shortName}`}
            />
          </div>

          {/* Local FX Conversion Panel when Non-USD currency selected */}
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

          {/* Lower-Fee Alternatives Strip */}
          {alternatives.length > 0 && (
            <div className="ledger-card p-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  <TrendingDown className="h-4 w-4 text-[#047857]" />
                  <h2 className="text-sm font-bold text-[#0B1320]">
                    {t.cheaperAltsTitle} ({formatCurrency(result.monthlyGross)}
                    {t.moSuffix})
                  </h2>
                </div>
                <Link
                  href={lp("/#compare-all")}
                  className="text-xs font-semibold text-[#0F3D5E] hover:underline shrink-0"
                >
                  {t.all15Link}
                </Link>
              </div>

              <div className="grid gap-2.5 sm:grid-cols-3">
                {alternatives.map(({ alt, meta: altMeta, annualDiff, cross }) => {
                  const tierBadge = localizeTierLabel(alt.appliedTierLabel, locale);
                  const altHref = buildCalcHref(`/${altMeta.slug}`, carryParams);
                  const officialHref =
                    platformRates[alt.platformId]?.officialUrl || altMeta.officialUrl;
                  return (
                    <div
                      key={alt.platformId}
                      className="flex flex-col justify-between rounded-[12px] border border-[#0B1320]/[0.08] bg-[#F8FAFC] p-3 space-y-2"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-1.5">
                          <Link
                            href={altHref}
                            aria-label={formatOpenPlatformCalcAria(locale, altMeta.name)}
                            className="text-xs font-bold text-[#0B1320] hover:text-[#0F3D5E] hover:underline truncate"
                          >
                            {altMeta.shortName}
                          </Link>
                          <span className="fin-num text-[11px] font-bold text-[#047857] shrink-0">
                            +{formatCurrency(annualDiff)}
                            {t.yrSuffix}
                          </span>
                        </div>
                        <p className="mt-0.5 fin-num text-[11px] text-[#64748B]">
                          {formatPercent(alt.effectiveRatePct)}
                          {tierBadge ? ` · ${tierBadge}` : ""}
                        </p>
                        {cross.hasCrossover &&
                          cross.crossoverSales &&
                          cross.crossoverMonthlyGross && (
                            <p className="mt-1 inline-flex items-start gap-1 text-[10px] leading-snug text-[#475569]">
                              <TrendingUp className="mt-0.5 h-3 w-3 shrink-0 text-[#B45309]" />
                              <span>
                                {formatAltBreakEvenText(
                                  locale,
                                  cross.crossoverSales,
                                  formatCurrency(cross.crossoverMonthlyGross)
                                )}
                              </span>
                            </p>
                          )}
                      </div>
                      <div className="flex items-center justify-between gap-1.5 pt-2 border-t border-[#0B1320]/[0.06] text-[11px] font-semibold">
                        <Link
                          href={altHref}
                          className="inline-flex items-center gap-0.5 text-[#0F3D5E] hover:underline"
                        >
                          {t.kpiCalcLink}
                          <ArrowRight className="h-3 w-3" />
                        </Link>
                        <a
                          href={officialHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          data-partner={alt.platformId}
                          data-track-placement="alternatives"
                          className="inline-flex items-center gap-0.5 text-[#64748B] hover:text-[#0F3D5E]"
                        >
                          {formatTryAltCta(locale, altMeta.shortName)}
                          <ArrowUpRight className="h-3 w-3" />
                        </a>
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
