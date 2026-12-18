"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  AlertTriangle,
  ArrowUpRight,
  Award,
  Check,
  Link2,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import {
  calculateBreakEvenCrossover,
  calculatePlatformFee,
  calculateReversePrice,
  formatCurrency,
  formatPercent,
  type CalculatorInput,
  type PaymentMethod,
  type PlatformId,
} from "@/lib/fees";
import { PLATFORMS_CORE as PLATFORMS } from "@/data/platformsCore";
import type { ComparisonCoreMeta } from "@/data/comparisonsCore";
import { localizeFeeResult } from "@/data/locales/feesI18n";
import {
  formatCompareCrossoverText,
  formatCompareMixedSplitText,
  formatCompareNoCrossoverText,
  formatJumpOrdersBtn,
} from "@/data/locales/uiHelpers";
import {
  formatAchIntlConflictNotice,
  formatCompareReverseBadge,
  formatCompareReverseHeader,
  formatCompareReverseWinnerDiff,
  formatCompareWinnerDiff,
  formatHubReverseLabels,
  formatLocalInputUsdEquiv,
  formatNegativeNetNotice,
  formatPartnerDisclosure,
  formatSwitchAndSaveCta,
  formatTurnOffIntlBtn,
} from "@/data/locales/formatters";
import { ProReportButton } from "@/components/ProReportButton";
import { type Locale } from "@/lib/locales";
import { PRESERVE_DRAFT_KEY, useLanguage } from "@/lib/i18n";
import { useCurrency } from "@/lib/currency";
import { buildCalcHref, parseCalcSearchParams } from "@/lib/queryParams";
import { useRates } from "@/lib/rates";
import { TaxAndRatesBox } from "@/components/TaxAndRatesBox";
import { CurrencyConverterBox } from "@/components/CurrencyConverterBox";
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

interface Props {
  comparison: ComparisonCoreMeta;
  locale?: Locale;
  localizedHeadlines?: Partial<Record<PlatformId, string>>;
}

function splitCurrencyParts(formatted: string): { main: string; cents: string } {
  const dotIdx = formatted.lastIndexOf(".");
  if (dotIdx > 0 && dotIdx >= formatted.length - 4) {
    return { main: formatted.slice(0, dotIdx), cents: formatted.slice(dotIdx) };
  }
  return { main: formatted, cents: "" };
}

export function CompareCalculator({
  comparison,
  locale: explicitLocale,
  localizedHeadlines,
}: Props) {
  const { locale: ctxLocale, t } = useLanguage();
  const locale = explicitLocale ?? ctxLocale;
  const { currency, currencyMeta, activeRate, formatLocal } = useCurrency();
  const { taxRatePct, taxPricingMode, platformRates, rateOverrides } = useRates();
  const showLocal = currency !== "USD";
  const revLabels = useMemo(() => formatHubReverseLabels(locale), [locale]);

  const leftMeta = PLATFORMS[comparison.leftId];
  const rightMeta = PLATFORMS[comparison.rightId];

  const [mode, setMode] = useState<"forward" | "reverse">("forward");
  const priceField = useValidatedNumericField("price", String(comparison.defaultPrice), locale);
  const salesField = useValidatedNumericField("sales", String(comparison.defaultSales), locale);
  const price = priceField.raw;
  const sales = salesField.raw;
  const { setProgrammatic: setPrice } = priceField;
  const { setProgrammatic: setSales } = salesField;
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("card");
  const [paypalSharePct, setPaypalSharePct] = useState<number>(25);
  const [isInternational, setIsInternational] = useState<boolean>(
    Boolean(comparison.defaultIntl)
  );
  const [isSubscription, setIsSubscription] = useState<boolean>(
    Boolean(comparison.defaultSub)
  );
  const [isNonUsdPayout, setIsNonUsdPayout] = useState<boolean>(false);
  const [copiedLink, setCopiedLink] = useState<boolean>(false);

  const [polarTier, setPolarTier] = useState<"starter" | "pro" | "growth" | "scale">("pro");
  const [payhipTier, setPayhipTier] = useState<"free" | "plus" | "pro">("plus");
  const [stanTier, setStanTier] = useState<"creator" | "pro" | "max">("creator");
  const [creemPayout, setCreemPayout] = useState<"none" | "bank" | "usdc">("bank");
  const [kofiMode, setKofiMode] = useState<"standard" | "free-tip" | "free-shop" | "gold">("gold");
  const [gumroadChannel, setGumroadChannel] = useState<"direct" | "discover">("direct");
  const [patreonTier, setPatreonTier] = useState<
    "standard" | "legacy-founders" | "legacy-pro" | "legacy-pro-merch"
  >("standard");
  const [paypalMode, setPaypalMode] = useState<"checkout" | "card" | "advanced">("checkout");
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

  const [priceInputCur, setPriceInputCur] = useState<"USD" | "LOCAL">("USD");
  const [localPriceDraft, setLocalPriceDraft] = useState<string>("");
  const isLocalInput = showLocal && priceInputCur === "LOCAL";
  const priceDecimals = currencyMeta.decimals;
  const priceInputFocusedRef = useRef(false);
  const prevLocalSyncRef = useRef({ currency, activeRate, isLocalInput: false });
  const draftHydratedRef = useRef(false);
  const draftKey = `cfc_draft:comp:${comparison.slug}`;

  const includes = (id: PlatformId) => comparison.leftId === id || comparison.rightId === id;
  const supportsIos = includes("substack") || includes("patreon");
  const supportsAnyAch = includes("stripe") || includes("whop") || includes("paddle");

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
              (d.paymentMethod === "ach" && supportsAnyAch) ||
              (d.paymentMethod === "ios" && supportsIos)
            ) {
              setPaymentMethod(d.paymentMethod);
            }
            if (typeof d.paypalSharePct === "number") setPaypalSharePct(d.paypalSharePct);
            if (typeof d.isInternational === "boolean") setIsInternational(d.isInternational);
            if (typeof d.isSubscription === "boolean") setIsSubscription(d.isSubscription);
            if (typeof d.isNonUsdPayout === "boolean") setIsNonUsdPayout(d.isNonUsdPayout);
            if (d.polarTier) setPolarTier(d.polarTier);
            if (d.payhipTier) setPayhipTier(d.payhipTier);
            if (d.stanTier) setStanTier(d.stanTier);
            if (d.creemPayout) setCreemPayout(d.creemPayout);
            if (d.kofiMode) setKofiMode(d.kofiMode);
            if (d.gumroadChannel === "direct" || d.gumroadChannel === "discover") {
              setGumroadChannel(d.gumroadChannel);
            }
            if (d.patreonTier) setPatreonTier(d.patreonTier);
            if (d.paypalMode) setPaypalMode(d.paypalMode);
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
      if (parsed.mode) setMode(parsed.mode);
      if (parsed.price !== undefined) {
        setPrice(parsePriceInput(String(parsed.price)).normalized);
      }
      if (parsed.sales !== undefined) {
        setSales(parseSalesInput(String(parsed.sales)).normalized);
      }
      if (parsed.curIn === "local") setPriceInputCur("LOCAL");
      if (parsed.pay) {
        if (parsed.pay === "card" || parsed.pay === "paypal" || parsed.pay === "mixed") {
          setPaymentMethod(parsed.pay);
        } else if (parsed.pay === "ach" && supportsAnyAch) {
          setPaymentMethod("ach");
        } else if (parsed.pay === "ios" && supportsIos) {
          setPaymentMethod("ios");
        }
      }
      if (parsed.pp !== undefined) setPaypalSharePct(parsed.pp);
      if (parsed.intl !== undefined) setIsInternational(parsed.intl);
      if (parsed.sub !== undefined) setIsSubscription(parsed.sub);
      if (parsed.fx !== undefined) setIsNonUsdPayout(parsed.fx);
      if (parsed.gc) setGumroadChannel(parsed.gc);
      if (parsed.pt) setPolarTier(parsed.pt);
      if (parsed.pht) setPayhipTier(parsed.pht);
      if (parsed.st) setStanTier(parsed.st);
      if (parsed.pat) setPatreonTier(parsed.pat);
      if (parsed.km) setKofiMode(parsed.km);
      if (parsed.ppm) setPaypalMode(parsed.ppm);
      if (parsed.cp) setCreemPayout(parsed.cp);
      if (parsed.bmac !== undefined) setBmacSupporterCoversFee(parsed.bmac);
      if (parsed.ios) setIosRate(parsed.ios);
      if (
        parsed.wf !== undefined ||
        parsed.wb !== undefined ||
        parsed.wt !== undefined ||
        parsed.wg !== undefined
      ) {
        setWhopAddons((prev) => ({
          fraudAnd3ds: parsed.wf ?? prev.fraudAnd3ds,
          billing: parsed.wb ?? prev.billing,
          taxRemittance: parsed.wt ?? prev.taxRemittance,
          gatedApp: parsed.wg ?? prev.gatedApp,
        }));
      }
      if (parsed.sb !== undefined || parsed.stax !== undefined) {
        setStripeAddons((prev) => ({
          billing: parsed.sb ?? prev.billing,
          taxBasic: parsed.stax ?? prev.taxBasic,
        }));
      }
    } catch {
      // Ignore URL/storage parse errors
    } finally {
      draftHydratedRef.current = true;
    }
  }, [draftKey, supportsIos, supportsAnyAch, setPrice, setSales]);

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
          price,
          sales,
          priceInputCur,
          localPriceDraft,
          paymentMethod,
          paypalSharePct,
          isInternational,
          isSubscription,
          isNonUsdPayout,
          polarTier,
          payhipTier,
          stanTier,
          creemPayout,
          kofiMode,
          gumroadChannel,
          patreonTier,
          paypalMode,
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
    price,
    sales,
    priceInputCur,
    localPriceDraft,
    paymentMethod,
    paypalSharePct,
    isInternational,
    isSubscription,
    isNonUsdPayout,
    polarTier,
    payhipTier,
    stanTier,
    creemPayout,
    kofiMode,
    gumroadChannel,
    patreonTier,
    paypalMode,
    bmacSupporterCoversFee,
    iosRate,
    whopAddons,
    stripeAddons,
  ]);

  const numericPrice = priceField.numericValue;
  const numericSales = salesField.numericValue;

  const shared: Partial<CalculatorInput> = useMemo(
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
      rateOverrides,
      polarTier,
      payhipTier,
      stanTier,
      creemPayout,
      kofiMode,
      gumroadChannel,
      patreonTier,
      paypalMode,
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
      isNonUsdPayout,
      taxRatePct,
      taxPricingMode,
      rateOverrides,
      polarTier,
      payhipTier,
      stanTier,
      creemPayout,
      kofiMode,
      gumroadChannel,
      patreonTier,
      paypalMode,
      bmacSupporterCoversFee,
      iosRate,
      whopAddons,
      stripeAddons,
    ]
  );

  const computed = useMemo(() => {
    if (mode === "reverse") {
      const leftRev = calculateReversePrice(comparison.leftId, numericPrice, shared);
      const rightRev = calculateReversePrice(comparison.rightId, numericPrice, shared);
      return {
        leftRes: localizeFeeResult(leftRev.result, locale),
        rightRes: localizeFeeResult(rightRev.result, locale),
        leftRequiredPrice: leftRev.requiredPrice,
        rightRequiredPrice: rightRev.requiredPrice,
      };
    }
    const leftRes = localizeFeeResult(calculatePlatformFee(comparison.leftId, shared), locale);
    const rightRes = localizeFeeResult(calculatePlatformFee(comparison.rightId, shared), locale);
    return {
      leftRes,
      rightRes,
      leftRequiredPrice: leftRes.grossPerSale,
      rightRequiredPrice: rightRes.grossPerSale,
    };
  }, [mode, comparison.leftId, comparison.rightId, numericPrice, shared, locale]);

  const { leftRes, rightRes, leftRequiredPrice, rightRequiredPrice } = computed;

  const crossover = useMemo(
    () => calculateBreakEvenCrossover(comparison.leftId, comparison.rightId, shared),
    [comparison.leftId, comparison.rightId, shared]
  );

  const platformQueryFor = (id: PlatformId) => {
    switch (id) {
      case "gumroad":
        return { gc: gumroadChannel };
      case "polar":
        return { pt: polarTier };
      case "payhip":
        return { pht: payhipTier };
      case "stan-store":
        return { st: stanTier };
      case "patreon":
        return { pat: patreonTier, ...(paymentMethod === "ios" ? { ios: iosRate } : {}) };
      case "kofi":
        return { km: kofiMode };
      case "paypal":
        return { ppm: paypalMode };
      case "creem":
        return { cp: creemPayout };
      case "buymeacoffee":
        return { bmac: bmacSupporterCoversFee };
      case "substack":
        return paymentMethod === "ios" ? { ios: iosRate } : {};
      case "whop":
        return {
          wf: whopAddons.fraudAnd3ds,
          wb: whopAddons.billing,
          wt: whopAddons.taxRemittance,
          wg: whopAddons.gatedApp,
        };
      case "stripe":
        return { sb: stripeAddons.billing, stax: stripeAddons.taxBasic };
      default:
        return {};
    }
  };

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

  const handleCopyLink = async () => {
    try {
      const href = buildCalcHref(`/compare/${comparison.slug}`, {
        ...carryParams,
        ...platformQueryFor(comparison.leftId),
        ...platformQueryFor(comparison.rightId),
        explicitShare: true,
      });
      await navigator.clipboard.writeText(`${window.location.origin}${href}`);
    } catch {
      // Ignore clipboard failure
    }
    setCopiedLink(true);
    trackTelemetry("result_copied", {
      format: "share_url",
      calc_mode: mode === "reverse" ? "reverse_price" : "net_payout",
      currency,
    });
    window.setTimeout(() => setCopiedLink(false), 2200);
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
      trackDebouncedOption("comp_price", {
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

  const diffAnnual = Math.abs(leftRes.annualNet - rightRes.annualNet);
  const diffMonthly = Math.abs(leftRes.monthlyNet - rightRes.monthlyNet);
  const revDiffPerSale = Math.abs(leftRequiredPrice - rightRequiredPrice);
  const winner =
    mode === "reverse"
      ? Math.abs(leftRequiredPrice - rightRequiredPrice) < 0.01
        ? "tie"
        : leftRequiredPrice < rightRequiredPrice
          ? "left"
          : "right"
      : Math.abs(leftRes.annualNet - rightRes.annualNet) < 1
        ? "tie"
        : leftRes.annualNet > rightRes.annualNet
          ? "left"
          : "right";
  const reqWinner = winner === "left" ? leftRequiredPrice : rightRequiredPrice;
  const reqLoser = winner === "left" ? rightRequiredPrice : leftRequiredPrice;

  const winnerMeta =
    winner === "left" ? leftMeta : winner === "right" ? rightMeta : null;
  const winnerName = winnerMeta ? winnerMeta.name : "Tie";
  const savingsBucketStr = bucketSavings(diffAnnual);

  const getHeadlineRate = (id: PlatformId) => {
    const snap = platformRates[id];
    if (locale === "zh" && snap?.headlineZh) return snap.headlineZh;
    if (locale === "en" && snap?.headlineEn) return snap.headlineEn;
    return localizedHeadlines?.[id] || snap?.headlineEn || PLATFORMS[id].headlineRate;
  };

  const renderInlineSpecificControl = (id: PlatformId) => {
    switch (id) {
      case "polar":
        return (
          <select
            key={id}
            aria-label={t.labelPolarTier}
            value={polarTier}
            onChange={(e) =>
              setPolarTier(e.target.value as "starter" | "pro" | "growth" | "scale")
            }
            className="h-7 rounded-[8px] border border-[#0B1320]/10 bg-white px-2 text-xs font-semibold text-[#0B1320]"
          >
            <option value="starter">{t.polarOptStarter}</option>
            <option value="pro">{t.polarOptPro}</option>
            <option value="growth">{t.polarOptGrowth}</option>
            <option value="scale">{t.polarOptScale}</option>
          </select>
        );
      case "payhip":
        return (
          <select
            key={id}
            aria-label={t.labelPayhipTier}
            value={payhipTier}
            onChange={(e) => setPayhipTier(e.target.value as "free" | "plus" | "pro")}
            className="h-7 rounded-[8px] border border-[#0B1320]/10 bg-white px-2 text-xs font-semibold text-[#0B1320]"
          >
            <option value="free">{t.payhipOptFree}</option>
            <option value="plus">{t.payhipOptPlus}</option>
            <option value="pro">{t.payhipOptPro}</option>
          </select>
        );
      case "stan-store":
        return (
          <select
            key={id}
            aria-label={t.labelStanTier}
            value={stanTier}
            onChange={(e) => setStanTier(e.target.value as "creator" | "pro" | "max")}
            className="h-7 rounded-[8px] border border-[#0B1320]/10 bg-white px-2 text-xs font-semibold text-[#0B1320]"
          >
            <option value="creator">{t.stanOptCreator}</option>
            <option value="pro">{t.stanOptPro}</option>
            <option value="max">{t.stanOptMax}</option>
          </select>
        );
      case "creem":
        return (
          <select
            key={id}
            aria-label={t.labelCreemPayout}
            value={creemPayout}
            onChange={(e) => setCreemPayout(e.target.value as "none" | "bank" | "usdc")}
            className="h-7 rounded-[8px] border border-[#0B1320]/10 bg-white px-2 text-xs font-semibold text-[#0B1320]"
          >
            <option value="none">{t.creemOptNone}</option>
            <option value="bank">{t.creemOptBank}</option>
            <option value="usdc">{t.creemOptUsdc}</option>
          </select>
        );
      case "kofi":
        return (
          <select
            key={id}
            aria-label={t.labelKofiMode}
            value={kofiMode}
            onChange={(e) =>
              setKofiMode(e.target.value as "standard" | "free-tip" | "free-shop" | "gold")
            }
            className="h-7 rounded-[8px] border border-[#0B1320]/10 bg-white px-2 text-xs font-semibold text-[#0B1320]"
          >
            <option value="free-tip">{t.kofiOptFreeTip}</option>
            <option value="free-shop">{t.kofiOptFreeShop}</option>
            <option value="standard">{t.kofiOptStandard}</option>
            <option value="gold">{t.kofiOptGold}</option>
          </select>
        );
      case "gumroad":
        return (
          <select
            key={id}
            aria-label={t.labelGumroadChannel}
            value={gumroadChannel}
            onChange={(e) => setGumroadChannel(e.target.value as "direct" | "discover")}
            className="h-7 rounded-[8px] border border-[#0B1320]/10 bg-white px-2 text-xs font-semibold text-[#0B1320]"
          >
            <option value="direct">{t.gumroadOptDirect}</option>
            <option value="discover">{t.gumroadOptDiscover}</option>
          </select>
        );
      case "patreon":
        return (
          <select
            key={id}
            aria-label={t.labelPatreonTier}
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
            className="h-7 rounded-[8px] border border-[#0B1320]/10 bg-white px-2 text-xs font-semibold text-[#0B1320]"
          >
            <option value="standard">{t.patreonOptStandard}</option>
            <option value="legacy-pro">{t.patreonOptLegacyPro}</option>
            <option value="legacy-founders">{t.patreonOptLegacyFounders}</option>
            <option value="legacy-pro-merch">{t.patreonOptLegacyMerch}</option>
          </select>
        );
      case "paypal":
        return (
          <select
            key={id}
            aria-label={t.labelPaypalMode}
            value={paypalMode}
            onChange={(e) =>
              setPaypalMode(e.target.value as "checkout" | "card" | "advanced")
            }
            className="h-7 rounded-[8px] border border-[#0B1320]/10 bg-white px-2 text-xs font-semibold text-[#0B1320]"
          >
            <option value="checkout">{t.paypalOptCheckout}</option>
            <option value="card">{t.paypalOptCard}</option>
            <option value="advanced">{t.paypalOptAdvanced}</option>
          </select>
        );
      default:
        return null;
    }
  };

  const specificControls = [
    renderInlineSpecificControl(comparison.leftId),
    renderInlineSpecificControl(comparison.rightId),
  ].filter(Boolean);

  return (
    <div className="space-y-3.5">
      {/* Compact Full-Width 2-Row Scenario Bar (<= 125px desktop; NO giant expanded Tax card!) */}
      <section className="ledger-card overflow-visible">
        {/* Row 1: Mode + Price + Orders + Checkout + Gross + Share */}
        <div className="p-3 sm:px-4 sm:py-3 grid gap-2.5 sm:grid-cols-12 items-end">
          {/* Mode Switch */}
          <div className="sm:col-span-3 lg:col-span-2">
            <div className="grid grid-cols-2 rounded-[10px] bg-[#EEF2F6] p-1 text-[11px] font-semibold">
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
                className={`rounded-[7px] py-1.5 px-1.5 transition-colors truncate ${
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
                  trackEvent("pricing_mode", { plat: comparison.slug, val: "reverse" });
                  trackTelemetry("tool_option_changed", {
                    option_key: "calc_mode",
                    option_value: "reverse_price",
                  });
                }}
                className={`rounded-[7px] py-1.5 px-1.5 transition-colors truncate ${
                  mode === "reverse"
                    ? "bg-white text-[#0B1320] shadow-xs"
                    : "text-[#475569] hover:text-[#0B1320]"
                }`}
              >
                {t.modeReverse}
              </button>
            </div>
          </div>

          {/* Side-by-side Price & Orders on Mobile */}
          <div className="grid grid-cols-2 gap-2.5 sm:col-span-6 lg:col-span-4">
            <div className="min-w-0">
              <div className="flex items-center justify-between gap-1">
                <label
                  htmlFor="compare-price"
                  className="block truncate text-[10px] font-semibold uppercase tracking-wide text-[#475569]"
                >
                  {mode === "forward" ? t.salePriceLabel : t.labelReversePrice}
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
                    className="shrink-0 rounded border border-[#0B1320]/10 bg-[#EEF2F6] px-1 py-0.5 font-mono text-[9px] font-bold text-[#0F3D5E]"
                  >
                    {isLocalInput ? `${currency}→$` : `$⇄${currency}`}
                  </button>
                )}
              </div>
              <div className="relative mt-1">
                <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-2.5 text-xs font-semibold text-[#64748B]">
                  {isLocalInput ? currencyMeta.symbol : "$"}
                </span>
                <input
                  id="compare-price"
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
                      priceField.handleChange(e.target.value);
                      const num = Number(e.target.value);
                      if (Number.isFinite(num) && num > 0) {
                        trackDebouncedOption("comp_price", {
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
                  className={`h-9 w-full rounded-[10px] border pr-2 fin-num text-sm font-bold text-[#0B1320] focus:outline-none focus:ring-2 focus:ring-[#0F3D5E]/15 ${
                    isLocalInput && currencyMeta.symbol.length > 1 ? "pl-8" : "pl-6"
                  } ${validationBorderClass(priceField.isInvalid)}`}
                />
              </div>
              {isLocalInput && (
                <p className="mt-0.5 font-mono text-[10px] text-[#64748B] truncate">
                  {formatLocalInputUsdEquiv(locale, formatCurrency(numericPrice))}
                </p>
              )}
            </div>

            <div className="min-w-0">
              <label
                htmlFor="compare-sales"
                className="block truncate text-[10px] font-semibold uppercase tracking-wide text-[#475569]"
              >
                {t.monthlyOrdersLabel}
              </label>
              <input
                id="compare-sales"
                data-track-option="volume"
                type="number"
                min={1}
                step={1}
                value={sales}
                aria-invalid={salesField.isInvalid || undefined}
                onChange={(e) => {
                  salesField.handleChange(e.target.value);
                  const num = Number(e.target.value);
                  if (Number.isFinite(num) && num >= 1) {
                    trackDebouncedOption("comp_volume", {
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
                className={`mt-1 h-9 w-full rounded-[10px] border px-2.5 fin-num text-sm font-bold text-[#0B1320] focus:outline-none focus:ring-2 focus:ring-[#0F3D5E]/15 ${validationBorderClass(
                  salesField.isInvalid
                )}`}
              />
            </div>
          </div>

          {/* Checkout Select */}
          <div className="sm:col-span-3 lg:col-span-2">
            <label
              htmlFor="compare-checkout"
              className="block truncate text-[10px] font-semibold uppercase tracking-wide text-[#475569]"
            >
              {t.paymentMethodLabel}
            </label>
            <select
              id="compare-checkout"
              value={paymentMethod}
              onChange={(e) => {
                const next = e.target.value as PaymentMethod;
                setPaymentMethod(next);
                trackTelemetry("tool_option_changed", {
                  option_key: "checkout_method",
                  option_value: next,
                });
              }}
              className="mt-1 h-9 w-full rounded-[10px] border border-[#0B1320]/15 bg-white px-2.5 text-xs font-semibold text-[#0B1320] focus:border-[#0F3D5E] focus:outline-none"
            >
              <option value="card">{t.card}</option>
              <option value="mixed">{t.mixed}</option>
              <option value="paypal">{t.paypal}</option>
              {supportsAnyAch && <option value="ach">{t.ach}</option>}
              {supportsIos && <option value="ios">{t.appleIos}</option>}
            </select>
          </div>

          {/* Monthly Gross + Share Action */}
          <div className="sm:col-span-12 lg:col-span-4 flex items-center justify-between lg:justify-end gap-2">
            <div className="rounded-[10px] bg-[#EEF2F6]/80 px-3 py-1.5 text-xs flex items-center gap-2 min-w-0">
              <span className="text-[#64748B] truncate">
                {mode === "reverse" ? revLabels.monthlyTarget : t.grossVolumeLabel}
              </span>
              <strong className="fin-num text-sm font-bold text-[#0B1320] whitespace-nowrap">
                {formatCurrency(
                  mode === "reverse" ? numericPrice * numericSales : leftRes.monthlyGross
                )}
                {t.moSuffix}
              </strong>
            </div>

            <button
              type="button"
              data-track-action="copy_share"
              onClick={handleCopyLink}
              className="inline-flex h-9 items-center gap-1 rounded-[10px] border border-[#0B1320]/10 bg-white px-2.5 text-xs font-semibold text-[#475569] hover:border-[#0F3D5E]/40 hover:text-[#0F3D5E] transition-colors shrink-0"
            >
              {copiedLink ? (
                <Check className="h-3.5 w-3.5 text-[#047857]" />
              ) : (
                <Link2 className="h-3.5 w-3.5 text-[#64748B]" />
              )}
              <span className="hidden sm:inline">
                {copiedLink ? t.copiedLink : t.copyShareLink}
              </span>
            </button>
          </div>
        </div>

        <InputValidationNotice fields={[priceField, salesField]} className="px-4 pb-2" />

        {paymentMethod === "ach" && isInternational && (
          <div className="mx-3 mb-2 rounded-[10px] border border-[#B45309]/25 bg-[#FFFBEB] px-3 py-2 text-xs text-[#B45309] flex flex-wrap items-center justify-between gap-2">
            <p className="flex items-center gap-1.5">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              <span>{formatAchIntlConflictNotice(locale)}</span>
            </p>
            <button
              type="button"
              onClick={() => setIsInternational(false)}
              className="rounded border border-[#B45309]/30 bg-white px-2 py-0.5 text-[11px] font-bold text-[#B45309]"
            >
              {formatTurnOffIntlBtn(locale)}
            </button>
          </div>
        )}

        {paymentMethod === "mixed" && (
          <div className="mx-3 mb-2 rounded-[10px] border border-[#0B1320]/[0.08] bg-[#F8FAFC] px-3 py-2 flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-semibold text-[#0B1320]">
              {formatCompareMixedSplitText(paypalSharePct, locale)}
            </span>
            <input
              aria-label={t.paypalShareAria}
              type="range"
              min={5}
              max={95}
              step={5}
              value={paypalSharePct}
              onChange={(e) => setPaypalSharePct(Number(e.target.value))}
              className="w-40 accent-[#0F3D5E] cursor-pointer"
            />
          </div>
        )}

        {/* Row 2: Compact Option Flags + Inline Platform Add-ons + Popover VAT/Tax Trigger */}
        <div className="border-t border-[#0B1320]/[0.08] bg-[#F8FAFC] px-3 sm:px-4 py-2 rounded-b-[16px] flex flex-wrap items-center justify-between gap-2 text-xs text-[#475569]">
          <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1.5">
            {paymentMethod !== "ios" && (
              <>
                <label className="inline-flex items-center gap-1.5 cursor-pointer">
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
                  <span>{t.intlCardsShort}</span>
                </label>
                <label className="inline-flex items-center gap-1.5 cursor-pointer">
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
                  <span>{t.recurringSub}</span>
                </label>
                <label className="inline-flex items-center gap-1.5 cursor-pointer">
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
                  <span>{t.nonUsdFxShort}</span>
                </label>
              </>
            )}

            {includes("stripe") && (
              <>
                <label className="inline-flex items-center gap-1.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={stripeAddons.billing}
                    onChange={(e) =>
                      setStripeAddons((prev) => ({ ...prev, billing: e.target.checked }))
                    }
                    className="h-3.5 w-3.5 rounded accent-[#0F3D5E]"
                  />
                  <span>{t.stripeAddonBilling}</span>
                </label>
                <label className="inline-flex items-center gap-1.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={stripeAddons.taxBasic}
                    onChange={(e) =>
                      setStripeAddons((prev) => ({ ...prev, taxBasic: e.target.checked }))
                    }
                    className="h-3.5 w-3.5 rounded accent-[#0F3D5E]"
                  />
                  <span>{t.stripeAddonTax}</span>
                </label>
              </>
            )}

            {includes("whop") &&
              [
                { key: "fraudAnd3ds", label: t.whopAddonFraud },
                { key: "billing", label: t.whopAddonBilling },
                { key: "taxRemittance", label: t.whopAddonTax },
                { key: "gatedApp", label: t.whopAddonApp },
              ].map((item) => (
                <label key={item.key} className="inline-flex items-center gap-1.5 cursor-pointer">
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
                  <span>{item.label}</span>
                </label>
              ))}

            {includes("buymeacoffee") && (
              <label className="inline-flex items-center gap-1.5 cursor-pointer font-medium text-[#0B1320]">
                <input
                  type="checkbox"
                  checked={bmacSupporterCoversFee}
                  onChange={(e) => setBmacSupporterCoversFee(e.target.checked)}
                  className="h-3.5 w-3.5 rounded accent-[#0F3D5E]"
                />
                <span>{t.labelBmacSupporter}</span>
              </label>
            )}

            {supportsIos && paymentMethod === "ios" && (
              <select
                aria-label={t.labelAppleIosRate}
                value={String(iosRate)}
                onChange={(e) => setIosRate(Number(e.target.value) as 0.15 | 0.3)}
                className="h-7 rounded-[8px] border border-[#0B1320]/10 bg-white px-2 text-xs font-semibold text-[#0B1320]"
              >
                <option value="0.15">{t.iosOpt15}</option>
                <option value="0.3">{t.iosOpt30}</option>
              </select>
            )}

            {specificControls}
          </div>

          <div className="flex items-center gap-2 shrink-0 ml-auto">
            <TaxAndRatesBox
              variant="popover"
              locale={locale}
              localizedHeadlines={localizedHeadlines}
              preview={{
                listPrice: leftRes.grossPerSale,
                buyerPaysPerSale: leftRes.buyerPaysPerSale,
                taxPerSale: leftRes.taxPerSale,
                monthlyTax: leftRes.monthlyTax,
                isMoR: leftMeta.isMoR && rightMeta.isMoR,
              }}
              compareMorNote={{
                leftName: leftMeta.name,
                leftIsMoR: leftMeta.isMoR,
                rightName: rightMeta.name,
                rightIsMoR: rightMeta.isMoR,
              }}
            />
          </div>
        </div>
      </section>

      {/* WINNER VERDICT BANNER — Immediately visible above the fold! */}
      <div
        data-compare-verdict="1"
        className={`rounded-[16px] border p-3.5 sm:p-4 space-y-2 ${
          winner === "tie"
            ? "border-[#0B1320]/10 bg-[#EEF2F6]"
            : "border-[#047857]/25 bg-[#ECFDF5]"
        }`}
      >
        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start sm:items-center gap-2.5 min-w-0">
            <Award className="h-5 w-5 text-[#047857] shrink-0 mt-0.5 sm:mt-0" />
            <div className="min-w-0">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#047857]">
                {mode === "reverse"
                  ? formatCompareReverseHeader(locale, formatCurrency(numericPrice), numericSales)
                  : `${t.liveWinnerAt} ${formatCurrency(leftRes.monthlyGross)}${t.moSuffix}`}
              </p>
              <p className="text-base sm:text-lg font-bold tracking-tight text-[#0B1320] fin-num leading-snug">
                {winner === "tie"
                  ? `${leftMeta.name} vs ${rightMeta.name} — ${t.tieLabel}`
                  : mode === "reverse"
                    ? formatCompareReverseWinnerDiff(
                        locale,
                        winnerName,
                        formatCurrency(revDiffPerSale),
                        formatCurrency(reqWinner),
                        formatCurrency(reqLoser)
                      )
                    : formatCompareWinnerDiff(
                        locale,
                        winnerName,
                        t.savesYou,
                        formatCurrency(diffAnnual),
                        formatCurrency(diffMonthly)
                      )}
              </p>
            </div>
          </div>

          {/* ONLY Solid Primary CTA on the comparison screen */}
          {winner !== "tie" && winnerMeta && (
            <div className="flex flex-col sm:items-end gap-1 shrink-0">
              <a
                href={platformRates[winnerMeta.id]?.officialUrl || winnerMeta.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-partner={winnerMeta.id}
                data-track-outbound="affiliate"
                data-track-placement="verdict_banner"
                data-savings-bucket={savingsBucketStr}
                className="inline-flex h-9 items-center justify-center gap-1.5 rounded-[10px] bg-[#0F3D5E] px-4 text-xs sm:text-sm font-semibold text-white shadow-xs hover:bg-[#0A2B43] transition-colors whitespace-nowrap"
              >
                <span>
                  {formatSwitchAndSaveCta(
                    locale,
                    winnerMeta.shortName,
                    formatCurrency(mode === "reverse" ? revDiffPerSale : diffAnnual),
                    mode === "reverse"
                  )}
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0" />
              </a>
              <p className="text-[10px] text-[#475569]">{formatPartnerDisclosure(locale)}</p>
            </div>
          )}
        </div>

        {/* Single-line Break-Even Crossover Note */}
        {mode === "forward" && (
          <div className="border-t border-[#047857]/15 pt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-[#475569]">
            <span className="inline-flex items-center gap-1.5">
              <TrendingUp className="h-3.5 w-3.5 text-[#047857] shrink-0" />
              {crossover.hasCrossover &&
              crossover.crossoverSales &&
              crossover.crossoverMonthlyGross &&
              crossover.lowVolumeWinner !== "tie" &&
              crossover.highVolumeWinner !== "tie" ? (
                <span>
                  <strong className="text-[#0B1320]">{t.breakEvenPrefix}</strong>
                  {formatCompareCrossoverText(
                    locale,
                    numericPrice,
                    crossover.crossoverSales,
                    formatCurrency(crossover.crossoverMonthlyGross),
                    PLATFORMS[crossover.lowVolumeWinner].name,
                    PLATFORMS[crossover.highVolumeWinner].name
                  )}
                </span>
              ) : (
                <span>
                  <strong className="text-[#0B1320]">{t.allVolumeCurvePrefix}</strong>
                  {crossover.lowVolumeWinner !== "tie"
                    ? formatCompareNoCrossoverText(
                        locale,
                        numericPrice,
                        PLATFORMS[crossover.lowVolumeWinner].name
                      )
                    : t.identicalCurvesMsg}
                </span>
              )}
            </span>

            {crossover.hasCrossover &&
              crossover.crossoverSales &&
              crossover.crossoverSales !== numericSales && (
                <button
                  type="button"
                  onClick={() => {
                    setSales(String(crossover.crossoverSales));
                    trackEvent("breakeven_jump", {
                      plat: comparison.slug,
                      val: String(crossover.crossoverSales),
                    });
                  }}
                  className="rounded-[8px] border border-[#047857]/30 bg-white px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#047857] hover:bg-[#ECFDF5] shrink-0"
                >
                  {formatJumpOrdersBtn(locale, crossover.crossoverSales)}
                </button>
              )}
          </div>
        )}
      </div>

      {/* 50/50 SIDE-BY-SIDE LEDGER COMPARISON CARDS (100% above the fold on 1440×900!) */}
      <div data-compare-cards="1" className="grid gap-4 md:grid-cols-2">
        {[
          { side: "left" as const, meta: leftMeta, res: leftRes, reqPrice: leftRequiredPrice },
          { side: "right" as const, meta: rightMeta, res: rightRes, reqPrice: rightRequiredPrice },
        ].map(({ side, meta, res, reqPrice }) => {
          const isWin = winner === side;
          const isNeg = mode === "forward" && res.netPerSale <= 0;
          const negNotice = isNeg
            ? formatNegativeNetNotice(
                locale,
                formatCurrency(res.grossPerSale),
                formatCurrency(res.totalFeePerSale + res.taxPerSale)
              )
            : null;
          const headline = getHeadlineRate(meta.id);
          const noPaypalWarning = paymentMethod === "paypal" && !res.supportsPayPal;
          const mixedCardOnly = paymentMethod === "mixed" && !res.supportsPayPal;
          const noAchWarning = paymentMethod === "ach" && !res.supportsAch;
          const detailHref = buildCalcHref(`/${meta.slug}`, {
            ...carryParams,
            ...platformQueryFor(meta.id),
          });
          const openCalcLabel = [t.openFullCalcPrefix, meta.name, t.openFullCalcSuffix]
            .filter(Boolean)
            .join(" ");
          const primaryVal = splitCurrencyParts(
            formatCurrency(mode === "reverse" ? reqPrice : res.netPerSale)
          );

          return (
            <div
              key={meta.id}
              data-compare-card={meta.id}
              className={`ledger-card p-4 sm:p-5 flex flex-col justify-between ${
                isWin ? "border-t-[3px] border-t-[#047857]" : ""
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <h2 className="text-base font-bold text-[#0B1320]">{meta.name}</h2>
                      {noPaypalWarning && (
                        <span className="rounded bg-[#FFFBEB] px-1.5 py-0.5 text-[10px] font-semibold text-[#B45309]">
                          {t.cardOnlyBadge}
                        </span>
                      )}
                      {mixedCardOnly && (
                        <span className="rounded bg-[#EEF2F6] px-1.5 py-0.5 text-[10px] font-semibold text-[#64748B]">
                          {t.cardOnlyMixedBadge}
                        </span>
                      )}
                      {noAchWarning && (
                        <span className="rounded bg-[#FFFBEB] px-1.5 py-0.5 text-[10px] font-semibold text-[#B45309]">
                          {t.achUnsupportedBadge}
                        </span>
                      )}
                    </div>
                    <p className="font-mono text-[11px] text-[#64748B] truncate">{headline}</p>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    {isWin ? (
                      <span className="rounded-md bg-[#ECFDF5] px-2 py-0.5 text-[11px] font-bold text-[#047857]">
                        {mode === "reverse" ? formatCompareReverseBadge(locale) : t.lowestFeesBadge}
                      </span>
                    ) : meta.isMoR ? (
                      <span className="inline-flex items-center gap-1 rounded-md bg-[#EEF2F6] px-2 py-0.5 text-[11px] font-semibold text-[#0F3D5E]">
                        <ShieldCheck className="h-3 w-3 text-[#047857]" />
                        {t.fullMor}
                      </span>
                    ) : null}
                  </div>
                </div>

                {negNotice && (
                  <div className="mt-2.5 flex items-start gap-1.5 rounded-[10px] border border-[#BE123C]/25 bg-[#FFF1F2] px-2.5 py-1.5 text-[11px] text-[#BE123C]">
                    <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                    <span>{negNotice.title}</span>
                  </div>
                )}

                {/* 2-Column Top Financial KPIs */}
                <div className="mt-3 grid grid-cols-2 gap-2.5">
                  <div
                    className={`rounded-[10px] p-3 border ${
                      isNeg
                        ? "bg-[#FFF1F2] border-[#BE123C]/15"
                        : isWin
                          ? "bg-[#ECFDF5]/60 border-[#047857]/15"
                          : "bg-[#F8FAFC] border-[#0B1320]/[0.06]"
                    }`}
                  >
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#64748B]">
                      {mode === "reverse" ? t.colChargeToNet : t.netPerSaleShort}
                    </p>
                    <p
                      className={`mt-0.5 fin-num text-[22px] leading-tight font-bold ${
                        isNeg ? "text-[#BE123C]" : isWin ? "text-[#047857]" : "text-[#0B1320]"
                      }`}
                    >
                      {primaryVal.main}
                      <span className="text-sm font-medium text-[#64748B]">
                        {primaryVal.cents}
                      </span>
                    </p>
                    {showLocal && (
                      <p className="fin-num text-[11px] font-medium text-[#64748B]">
                        ≈ {formatLocal(mode === "reverse" ? reqPrice : res.netPerSale)}
                      </p>
                    )}
                  </div>

                  <div className="rounded-[10px] bg-[#F8FAFC] border border-[#0B1320]/[0.06] p-3">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#64748B]">
                      {t.effRateShort}
                    </p>
                    <p className="mt-0.5 fin-num text-[22px] leading-tight font-bold text-[#BE123C]">
                      {formatPercent(res.effectiveRatePct)}
                    </p>
                    {mode === "reverse" && (
                      <p className="fin-num text-[11px] text-[#64748B]">
                        {t.netPerSaleShort}: {formatCurrency(res.netPerSale)}
                      </p>
                    )}
                  </div>
                </div>

                {/* Itemized Right-Aligned Ledger Breakdown */}
                <div className="mt-3.5 space-y-1.5 border-t border-[#0B1320]/[0.06] pt-3 text-xs">
                  {res.breakdown.map((line) => (
                    <div key={line.label} className="flex justify-between gap-2">
                      <span className="text-[#475569]">{line.label}</span>
                      <span className="fin-num font-medium text-[#BE123C] text-right whitespace-nowrap">
                        −{formatCurrency(line.monthly)}
                        {t.moSuffix}
                      </span>
                    </div>
                  ))}
                  <div className="flex justify-between items-baseline border-t border-[#0B1320]/[0.08] pt-2.5 font-bold text-sm">
                    <span className="text-[#0B1320]">{t.annualNetTakeHome}</span>
                    <div className="text-right">
                      <span
                        className={`fin-num ${
                          res.annualNet <= 0
                            ? "text-[#BE123C]"
                            : isWin
                              ? "text-[#047857]"
                              : "text-[#0B1320]"
                        }`}
                      >
                        {formatCurrency(res.annualNet)}
                        {t.yrSuffix}
                      </span>
                      {showLocal && (
                        <span className="block fin-num text-[11px] font-medium text-[#64748B]">
                          ≈ {formatLocal(res.annualNet, true)}
                          {t.yrSuffix}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Quiet Secondary Footer Links (solid CTA is exclusively in Winner Banner above!) */}
              <div className="mt-3.5 pt-3 border-t border-[#0B1320]/[0.06] flex flex-wrap items-center justify-between gap-2">
                <Link
                  href={detailHref}
                  className="text-xs font-semibold text-[#0F3D5E] hover:underline"
                >
                  {openCalcLabel}
                </Link>
                <a
                  href={platformRates[meta.id]?.officialUrl || meta.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-partner={meta.id}
                  data-track-placement="compare_card"
                  className="inline-flex items-center gap-1 rounded-[8px] border border-[#0B1320]/15 bg-white px-2.5 py-1 text-xs font-semibold text-[#475569] hover:border-[#0F3D5E] hover:text-[#0F3D5E] transition-colors"
                >
                  <span>{t.officialPricingLabel}</span>
                  <ArrowUpRight className="h-3 w-3 shrink-0" />
                </a>
              </div>
            </div>
          );
        })}
      </div>

      {/* Contextual PRO Tax & FX Report Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 ledger-card p-3.5">
        <span className="text-xs font-medium text-[#475569]">
          {leftMeta.shortName} vs {rightMeta.shortName} · ${numericPrice} × {numericSales}/mo (
          {currency})
        </span>
        <div className="sm:w-80">
          <ProReportButton
            locale={locale}
            contextKey={comparison.slug}
            variant="contextual"
            triggerPlacement="breakdown_bar"
            snapshotSummary={`$${numericPrice} × ${numericSales}/mo · ${leftMeta.shortName} vs ${rightMeta.shortName}`}
          />
        </div>
      </div>

      {/* Local FX Conversion Panel when Non-USD currency selected */}
      {showLocal && (
        <CurrencyConverterBox
          variant="panel"
          locale={locale}
          isNonUsdPayout={isNonUsdPayout}
          onEnableNonUsdFx={() => setIsNonUsdPayout(true)}
        />
      )}
    </div>
  );
}
