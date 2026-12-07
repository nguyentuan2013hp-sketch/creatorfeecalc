"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  AlertTriangle,
  ArrowUpRight,
  Award,
  Check,
  CheckCircle2,
  Link2,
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
  formatStartWithCta,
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
import { trackEvent } from "@/lib/analytics";
import { parsePriceInput, parseSalesInput } from "@/lib/inputValidation";
import { useValidatedNumericField, validationBorderClass } from "@/lib/useValidatedField";
import { InputValidationNotice } from "@/components/InputValidationNotice";

interface Props {
  comparison: ComparisonCoreMeta;
  locale?: Locale;
  localizedHeadlines?: Partial<Record<PlatformId, string>>;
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

  // Platform-specific independent controls (never mutually exclusive)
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
              try { window.sessionStorage.removeItem(PRESERVE_DRAFT_KEY); } catch {}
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
      if (parsed.wf !== undefined || parsed.wb !== undefined || parsed.wt !== undefined || parsed.wg !== undefined) {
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
      case "gumroad": return { gc: gumroadChannel };
      case "polar": return { pt: polarTier };
      case "payhip": return { pht: payhipTier };
      case "stan-store": return { st: stanTier };
      case "patreon": return { pat: patreonTier, ...(paymentMethod === "ios" ? { ios: iosRate } : {}) };
      case "kofi": return { km: kofiMode };
      case "paypal": return { ppm: paypalMode };
      case "creem": return { cp: creemPayout };
      case "buymeacoffee": return { bmac: bmacSupporterCoversFee };
      case "substack": return paymentMethod === "ios" ? { ios: iosRate } : {};
      case "whop": return {
        wf: whopAddons.fraudAnd3ds,
        wb: whopAddons.billing,
        wt: whopAddons.taxRemittance,
        wg: whopAddons.gatedApp,
      };
      case "stripe": return { sb: stripeAddons.billing, stax: stripeAddons.taxBasic };
      default: return {};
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
      setCopiedLink(true);
      trackEvent("share_copy", { plat: comparison.slug, val: "link" });
      window.setTimeout(() => setCopiedLink(false), 2200);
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

  const getHeadlineRate = (id: PlatformId) => {
    const snap = platformRates[id];
    if (locale === "zh" && snap?.headlineZh) return snap.headlineZh;
    if (locale === "en" && snap?.headlineEn) return snap.headlineEn;
    return localizedHeadlines?.[id] || snap?.headlineEn || PLATFORMS[id].headlineRate;
  };

  const renderPlatformSpecificControl = (id: PlatformId) => {
    switch (id) {
      case "polar":
        return (
          <div key={id}>
            <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600">
              {t.labelPolarTier}
            </label>
            <select
              value={polarTier}
              onChange={(e) =>
                setPolarTier(e.target.value as "starter" | "pro" | "growth" | "scale")
              }
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white py-2 px-3 text-sm font-medium text-slate-900"
            >
              <option value="starter">{t.polarOptStarter}</option>
              <option value="pro">{t.polarOptPro}</option>
              <option value="growth">{t.polarOptGrowth}</option>
              <option value="scale">{t.polarOptScale}</option>
            </select>
          </div>
        );
      case "payhip":
        return (
          <div key={id}>
            <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600">
              {t.labelPayhipTier}
            </label>
            <select
              value={payhipTier}
              onChange={(e) => setPayhipTier(e.target.value as "free" | "plus" | "pro")}
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white py-2 px-3 text-sm font-medium text-slate-900"
            >
              <option value="free">{t.payhipOptFree}</option>
              <option value="plus">{t.payhipOptPlus}</option>
              <option value="pro">{t.payhipOptPro}</option>
            </select>
          </div>
        );
      case "stan-store":
        return (
          <div key={id}>
            <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600">
              {t.labelStanTier}
            </label>
            <select
              value={stanTier}
              onChange={(e) => setStanTier(e.target.value as "creator" | "pro" | "max")}
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white py-2 px-3 text-sm font-medium text-slate-900"
            >
              <option value="creator">{t.stanOptCreator}</option>
              <option value="pro">{t.stanOptPro}</option>
              <option value="max">{t.stanOptMax}</option>
            </select>
          </div>
        );
      case "creem":
        return (
          <div key={id}>
            <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600">
              {t.labelCreemPayout}
            </label>
            <select
              value={creemPayout}
              onChange={(e) => setCreemPayout(e.target.value as "none" | "bank" | "usdc")}
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white py-2 px-3 text-sm font-medium text-slate-900"
            >
              <option value="none">{t.creemOptNone}</option>
              <option value="bank">{t.creemOptBank}</option>
              <option value="usdc">{t.creemOptUsdc}</option>
            </select>
          </div>
        );
      case "kofi":
        return (
          <div key={id}>
            <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600">
              {t.labelKofiMode}
            </label>
            <select
              value={kofiMode}
              onChange={(e) =>
                setKofiMode(e.target.value as "standard" | "free-tip" | "free-shop" | "gold")
              }
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white py-2 px-3 text-sm font-medium text-slate-900"
            >
              <option value="free-tip">{t.kofiOptFreeTip}</option>
              <option value="free-shop">{t.kofiOptFreeShop}</option>
              <option value="standard">{t.kofiOptStandard}</option>
              <option value="gold">{t.kofiOptGold}</option>
            </select>
          </div>
        );
      case "gumroad":
        return (
          <div key={id}>
            <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600">
              {t.labelGumroadChannel}
            </label>
            <select
              value={gumroadChannel}
              onChange={(e) => setGumroadChannel(e.target.value as "direct" | "discover")}
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white py-2 px-3 text-sm font-medium text-slate-900"
            >
              <option value="direct">{t.gumroadOptDirect}</option>
              <option value="discover">{t.gumroadOptDiscover}</option>
            </select>
          </div>
        );
      case "patreon":
        return (
          <div key={id}>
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
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white py-2 px-3 text-sm font-medium text-slate-900"
            >
              <option value="standard">{t.patreonOptStandard}</option>
              <option value="legacy-pro">{t.patreonOptLegacyPro}</option>
              <option value="legacy-founders">{t.patreonOptLegacyFounders}</option>
              <option value="legacy-pro-merch">{t.patreonOptLegacyMerch}</option>
            </select>
          </div>
        );
      case "paypal":
        return (
          <div key={id}>
            <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600">
              {t.labelPaypalMode}
            </label>
            <select
              value={paypalMode}
              onChange={(e) =>
                setPaypalMode(e.target.value as "checkout" | "card" | "advanced")
              }
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white py-2 px-3 text-sm font-medium text-slate-900"
            >
              <option value="checkout">{t.paypalOptCheckout}</option>
              <option value="card">{t.paypalOptCard}</option>
              <option value="advanced">{t.paypalOptAdvanced}</option>
            </select>
          </div>
        );
      default:
        return null;
    }
  };

  const specificControls = [
    renderPlatformSpecificControl(comparison.leftId),
    renderPlatformSpecificControl(comparison.rightId),
  ].filter(Boolean);

  return (
    <div className="space-y-6">
      {/* Shared Controls */}
      <section className="rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6 shadow-sm space-y-4">
        {/* Mode Switch: Forward Net Payout vs Reverse Target Price */}
        <div className="inline-grid grid-cols-2 rounded-xl bg-slate-100 p-1 text-xs font-semibold sm:text-sm">
          <button
            type="button"
            onClick={() => setMode("forward")}
            className={`rounded-lg py-1.5 px-3 transition-all ${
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
              trackEvent("pricing_mode", { plat: comparison.slug, val: "reverse" });
            }}
            className={`rounded-lg py-1.5 px-3 transition-all ${
              mode === "reverse"
                ? "bg-white text-slate-950 shadow-sm"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            {t.modeReverse}
          </button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center justify-between gap-2">
              <label
                htmlFor="compare-price"
                className="block truncate text-xs font-semibold uppercase tracking-wide text-slate-600"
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
                  className="shrink-0 rounded-md border border-slate-200 bg-slate-50 px-1.5 py-0.5 font-mono text-[10px] font-bold text-emerald-700 hover:border-emerald-400 hover:bg-emerald-50 transition-colors"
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
                id="compare-price"
                type="number"
                min={isLocalInput ? undefined : 0.5}
                step={isLocalInput && priceDecimals === 0 ? "1" : "0.01"}
                value={isLocalInput ? localPriceDraft : price}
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
                className={`w-full rounded-xl border py-2 pr-3 font-mono font-bold text-slate-900 focus:outline-none ${
                  isLocalInput && currencyMeta.symbol.length > 1 ? "pl-10" : "pl-7"
                } ${validationBorderClass(priceField.isInvalid)}`}
              />
            </div>
            {isLocalInput && (
              <p className="mt-1 font-mono text-[11px] text-slate-500">
                {formatLocalInputUsdEquiv(locale, formatCurrency(numericPrice))}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="compare-sales"
              className="block text-xs font-semibold uppercase tracking-wide text-slate-600"
            >
              {t.monthlyOrdersLabel}
            </label>
            <input
              id="compare-sales"
              type="number"
              min={1}
              step={1}
              value={sales}
              aria-invalid={salesField.isInvalid || undefined}
              onChange={(e) => salesField.handleChange(e.target.value)}
              onBlur={salesField.commit}
              onKeyDown={(e) => {
                if (e.key === "Enter") salesField.commit();
              }}
              className={`mt-1.5 w-full rounded-xl border py-2 px-3 font-mono font-bold text-slate-900 focus:outline-none ${validationBorderClass(
                salesField.isInvalid
              )}`}
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600">
              {t.paymentMethodLabel}
            </label>
            <select
              value={paymentMethod}
              onChange={(e) => setPaymentMethod(e.target.value as PaymentMethod)}
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white py-2 px-3 text-sm font-medium text-slate-900 focus:border-emerald-600 focus:outline-none"
            >
              <option value="card">{t.card}</option>
              <option value="mixed">{t.mixed}</option>
              <option value="paypal">{t.paypal}</option>
              {supportsAnyAch && <option value="ach">{t.ach}</option>}
              {supportsIos && <option value="ios">{t.appleIos}</option>}
            </select>
          </div>

          <div className="flex flex-col justify-end gap-1.5">
            <div className="rounded-xl bg-slate-50 border border-slate-200/80 px-3.5 py-2.5 text-xs text-slate-600 flex items-center justify-between gap-2">
              <span>{mode === "reverse" ? revLabels.monthlyTarget : t.grossVolumeLabel}</span>
              <div className="text-right">
                <strong className="font-mono text-sm text-slate-950 tabular-nums">
                  {formatCurrency(mode === "reverse" ? numericPrice * numericSales : leftRes.monthlyGross)}
                  {t.moSuffix}
                </strong>
                {showLocal && (
                  <span className="block font-mono text-[10px] text-slate-500 tabular-nums">
                    ≈ {formatLocal(mode === "reverse" ? numericPrice * numericSales : leftRes.monthlyGross, true)}
                    {t.moSuffix}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>

        <InputValidationNotice fields={[priceField, salesField]} />

        {paymentMethod === "ach" && isInternational && (
          <div className="rounded-xl border border-amber-300 bg-amber-50/85 px-3.5 py-2.5 text-xs text-amber-950 flex flex-wrap items-center justify-between gap-2">
            <p className="flex items-start sm:items-center gap-1.5 leading-snug">
              <AlertCircle className="h-4 w-4 shrink-0 text-amber-600" />
              <span>{formatAchIntlConflictNotice(locale)}</span>
            </p>
            <button
              type="button"
              onClick={() => setIsInternational(false)}
              className="rounded-lg border border-amber-300 bg-white px-2.5 py-1 text-[11px] font-bold text-amber-900 hover:bg-amber-100 transition-colors shrink-0"
            >
              {formatTurnOffIntlBtn(locale)}
            </button>
          </div>
        )}

        {paymentMethod === "mixed" && (
          <div className="rounded-xl border border-emerald-200/80 bg-emerald-50/50 px-4 py-3 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div className="text-xs font-semibold text-emerald-950">
              {formatCompareMixedSplitText(paypalSharePct, locale)}
            </div>
            <div className="flex items-center gap-3 sm:w-72">
              <input
                aria-label={t.paypalShareAria}
                type="range"
                min={5}
                max={95}
                step={5}
                value={paypalSharePct}
                onChange={(e) => setPaypalSharePct(Number(e.target.value))}
                className="flex-1 accent-emerald-600 cursor-pointer"
              />
              <div className="flex gap-1">
                {[20, 30, 50].map((pct) => (
                  <button
                    key={pct}
                    type="button"
                    onClick={() => setPaypalSharePct(pct)}
                    className={`rounded border px-1.5 py-0.5 font-mono text-[10px] font-semibold ${
                      paypalSharePct === pct
                        ? "border-emerald-600 bg-emerald-600 text-white"
                        : "border-slate-200 bg-white text-slate-600"
                    }`}
                  >
                    {pct}%
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Independent Platform-Specific Controls Row */}
        {(specificControls.length > 0 || (supportsIos && paymentMethod === "ios") || includes("stripe") || includes("whop")) && (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 border-t border-slate-100 pt-4">
            {specificControls}
            {supportsIos && paymentMethod === "ios" && (
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600">
                  {t.labelAppleIosRate}
                </label>
                <select
                  value={String(iosRate)}
                  onChange={(e) => setIosRate(Number(e.target.value) as 0.15 | 0.3)}
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white py-2 px-3 text-sm font-medium text-slate-900"
                >
                  <option value="0.15">{t.iosOpt15}</option>
                  <option value="0.3">{t.iosOpt30}</option>
                </select>
              </div>
            )}
            {includes("stripe") && (
              <div className="sm:col-span-2 lg:col-span-3 rounded-xl bg-slate-50 p-3 text-xs text-slate-700 flex flex-wrap items-center gap-x-5 gap-y-2">
                <span className="font-semibold text-slate-900">{t.labelStripeAddons}:</span>
                <label className="inline-flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={stripeAddons.billing}
                    onChange={(e) =>
                      setStripeAddons((prev) => ({ ...prev, billing: e.target.checked }))
                    }
                    className="h-4 w-4 rounded border-slate-300 text-emerald-600"
                  />
                  <span>{t.stripeAddonBilling}</span>
                </label>
                <label className="inline-flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={stripeAddons.taxBasic}
                    onChange={(e) =>
                      setStripeAddons((prev) => ({ ...prev, taxBasic: e.target.checked }))
                    }
                    className="h-4 w-4 rounded border-slate-300 text-emerald-600"
                  />
                  <span>{t.stripeAddonTax}</span>
                </label>
              </div>
            )}
            {includes("whop") && (
              <div className="sm:col-span-2 lg:col-span-3 rounded-xl bg-slate-50 p-3 text-xs text-slate-700 flex flex-wrap items-center gap-x-5 gap-y-2">
                <span className="font-semibold text-slate-900">{t.labelWhopAddons}:</span>
                {[
                  { key: "fraudAnd3ds", label: t.whopAddonFraud },
                  { key: "billing", label: t.whopAddonBilling },
                  { key: "taxRemittance", label: t.whopAddonTax },
                  { key: "gatedApp", label: t.whopAddonApp },
                ].map((item) => (
                  <label key={item.key} className="inline-flex items-center gap-2 cursor-pointer">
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
                    <span>{item.label}</span>
                  </label>
                ))}
              </div>
            )}
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-4 text-sm text-slate-700">
          <div className="flex flex-wrap gap-5">
            {paymentMethod !== "ios" && (
              <>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isInternational}
                    onChange={(e) => setIsInternational(e.target.checked)}
                    className="h-4 w-4 rounded border-slate-300 text-emerald-600"
                  />
                  {t.intlCardsShort}
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isSubscription}
                    onChange={(e) => setIsSubscription(e.target.checked)}
                    className="h-4 w-4 rounded border-slate-300 text-emerald-600"
                  />
                  {t.recurringSub}
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isNonUsdPayout}
                    onChange={(e) => setIsNonUsdPayout(e.target.checked)}
                    className="h-4 w-4 rounded border-slate-300 text-emerald-600"
                  />
                  {t.nonUsdFxShort}
                </label>
              </>
            )}
            {includes("buymeacoffee") && (
              <label className="flex items-center gap-2 cursor-pointer font-medium text-emerald-900">
                <input
                  type="checkbox"
                  checked={bmacSupporterCoversFee}
                  onChange={(e) => setBmacSupporterCoversFee(e.target.checked)}
                  className="h-4 w-4 rounded border-emerald-400 text-emerald-600"
                />
                {t.labelBmacSupporter}
              </label>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-emerald-400 hover:text-emerald-700 transition-colors"
            >
              {copiedLink ? (
                <Check className="h-3.5 w-3.5 text-emerald-600" />
              ) : (
                <Link2 className="h-3.5 w-3.5 text-slate-400" />
              )}
              {copiedLink ? t.copiedLink : t.copyShareLink}
            </button>
            <ProReportButton
              locale={locale}
              contextKey={comparison.slug}
              snapshotSummary={`$${numericPrice} × ${numericSales}/mo · ${leftMeta.shortName} vs ${rightMeta.shortName}`}
              compact
            />
          </div>
        </div>
      </section>

      {/* Live Tax & Fee Rate Sync Panel */}
      <TaxAndRatesBox
        variant="panel"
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

      {/* Local FX Conversion Panel when Non-USD currency is selected */}
      {showLocal && (
        <CurrencyConverterBox
          variant="panel"
          locale={locale}
          isNonUsdPayout={isNonUsdPayout}
          onEnableNonUsdFx={() => setIsNonUsdPayout(true)}
        />
      )}

      {/* Winner Banner + Break-Even Crossover Bar */}
      <div
        className={`rounded-2xl border p-5 space-y-3 ${
          winner === "tie"
            ? "border-slate-200 bg-slate-100"
            : "border-emerald-200 bg-emerald-50"
        }`}
      >
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2.5">
            <Award className="h-6 w-6 text-emerald-700 shrink-0" />
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-emerald-800">
                {mode === "reverse"
                  ? formatCompareReverseHeader(locale, formatCurrency(numericPrice), numericSales)
                  : `${t.liveWinnerAt} ${formatCurrency(leftRes.monthlyGross)}${t.moSuffix}`}
              </p>
              <p className="text-lg font-bold text-slate-950">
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
          {winner !== "tie" && winnerMeta && (
            <div className="flex flex-col sm:items-end gap-2 shrink-0">
              <div className="flex flex-wrap items-center sm:justify-end gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-100 border border-emerald-300 px-3 py-1.5 font-mono text-xs font-bold text-emerald-900 tabular-nums">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-700" />
                  {mode === "reverse"
                    ? `−${formatCurrency(revDiffPerSale)} ${t.perSaleSuffix}`
                    : `+${formatCurrency(diffAnnual)}${t.yrNetSuffix}`}
                </span>
                <a
                  href={platformRates[winnerMeta.id]?.officialUrl || winnerMeta.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-partner={winnerMeta.id}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs sm:text-sm font-bold text-white shadow-sm hover:bg-emerald-700 transition-colors"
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
              </div>
              {showLocal && (
                <p className="font-mono text-xs font-semibold text-emerald-800 tabular-nums">
                  {mode === "reverse"
                    ? `≈ −${formatLocal(revDiffPerSale)}`
                    : `≈ +${formatLocal(diffAnnual, true)}${t.yrSuffix}`}
                </p>
              )}
              <p className="text-[10px] text-emerald-900/75">
                {formatPartnerDisclosure(locale)}
              </p>
            </div>
          )}
        </div>

        {/* Break-Even Crossover Insight (Forward mode) */}
        {mode === "forward" && (
        <div className="border-t border-emerald-200/70 pt-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-800">
          <span className="inline-flex items-start sm:items-center gap-1.5">
            <TrendingUp className="h-4 w-4 text-emerald-700 shrink-0 mt-0.5 sm:mt-0" />
            {crossover.hasCrossover &&
            crossover.crossoverSales &&
            crossover.crossoverMonthlyGross &&
            crossover.lowVolumeWinner !== "tie" &&
            crossover.highVolumeWinner !== "tie" ? (
              <span>
                <strong className="text-emerald-950">{t.breakEvenPrefix}</strong>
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
                <strong className="text-emerald-950">{t.allVolumeCurvePrefix}</strong>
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
                className="rounded-lg border border-emerald-300 bg-white px-2.5 py-1 font-mono text-[11px] font-bold text-emerald-800 hover:bg-emerald-100 transition-colors shrink-0"
              >
                {formatJumpOrdersBtn(locale, crossover.crossoverSales)}
              </button>
            )}
        </div>
        )}
      </div>

      {/* Side-by-Side Cards */}
      <div className="grid gap-6 md:grid-cols-2">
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

          return (
            <div
              key={meta.id}
              className={`rounded-2xl border bg-white p-5 sm:p-6 shadow-sm ${
                isWin ? "border-emerald-500 ring-2 ring-emerald-500/15" : "border-slate-200"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-lg font-bold text-slate-900">{meta.name}</h2>
                    {noPaypalWarning && (
                      <span className="rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-semibold text-amber-800">
                        {t.cardOnlyBadge}
                      </span>
                    )}
                    {mixedCardOnly && (
                      <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold text-slate-600">
                        {t.cardOnlyMixedBadge}
                      </span>
                    )}
                    {noAchWarning && (
                      <span className="rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-semibold text-amber-800">
                        {t.achUnsupportedBadge}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-500">{headline}</p>
                </div>
                {isWin && (
                  <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800 shrink-0">
                    {mode === "reverse" ? formatCompareReverseBadge(locale) : t.lowestFeesBadge}
                  </span>
                )}
              </div>

              {negNotice && (
                <div className="mt-3 flex items-start gap-2 rounded-xl border border-rose-300 bg-rose-50/90 px-3 py-2 text-[11px] text-rose-950">
                  <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-600" />
                  <span>{negNotice.title}</span>
                </div>
              )}

              <div className="mt-4 grid grid-cols-2 gap-3">
                <div
                  className={`rounded-xl p-3.5 ${
                    mode === "reverse"
                      ? "bg-emerald-50/70 border border-emerald-100"
                      : isNeg
                        ? "bg-rose-50/70"
                        : "bg-slate-50"
                  }`}
                >
                  <p
                    className={`text-[11px] font-semibold uppercase ${
                      mode === "reverse" ? "text-emerald-800" : "text-slate-500"
                    }`}
                  >
                    {mode === "reverse" ? t.colChargeToNet : t.netPerSaleShort}
                  </p>
                  <p
                    className={`mt-0.5 font-mono text-xl font-bold tabular-nums ${
                      mode === "reverse"
                        ? "text-emerald-950"
                        : isNeg
                          ? "text-rose-700"
                          : "text-emerald-700"
                    }`}
                  >
                    {formatCurrency(mode === "reverse" ? reqPrice : res.netPerSale)}
                  </p>
                  {showLocal && (
                    <p
                      className={`font-mono text-xs font-semibold tabular-nums ${
                        isNeg ? "text-rose-600" : "text-emerald-700/75"
                      }`}
                    >
                      ≈ {formatLocal(mode === "reverse" ? reqPrice : res.netPerSale)}
                    </p>
                  )}
                </div>
                <div className="rounded-xl bg-slate-50 p-3.5">
                  <p className="text-[11px] font-semibold uppercase text-slate-500">
                    {t.effRateShort}
                  </p>
                  <p className="mt-0.5 font-mono text-xl font-bold text-rose-700 tabular-nums">
                    {formatPercent(res.effectiveRatePct)}
                  </p>
                  {mode === "reverse" && (
                    <p className="mt-0.5 font-mono text-[11px] text-slate-500 tabular-nums">
                      {t.netPerSaleShort}: {formatCurrency(res.netPerSale)}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-4 space-y-2 text-sm border-t border-slate-100 pt-4">
                {res.breakdown.map((line) => (
                  <div key={line.label} className="flex justify-between gap-2 text-xs">
                    <span className="text-slate-600">{line.label}</span>
                    <span className="font-mono font-medium text-rose-700 tabular-nums">
                      −{formatCurrency(line.monthly)}
                      {t.moSuffix}
                    </span>
                  </div>
                ))}
                <div className="flex justify-between items-baseline border-t border-slate-100 pt-2.5 font-semibold">
                  <span className="text-slate-900">{t.annualNetTakeHome}</span>
                  <div className="text-right">
                    <span
                      className={`font-mono tabular-nums ${
                        res.annualNet <= 0 ? "text-rose-700" : "text-emerald-700"
                      }`}
                    >
                      {formatCurrency(res.annualNet)}
                      {t.yrSuffix}
                    </span>
                    {showLocal && (
                      <span className="block font-mono text-[11px] font-medium text-slate-500 tabular-nums">
                        ≈ {formatLocal(res.annualNet, true)}
                        {t.yrSuffix}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
                <Link
                  href={detailHref}
                  className="text-xs font-semibold text-emerald-700 hover:underline"
                >
                  {openCalcLabel}
                </Link>
                <a
                  href={platformRates[meta.id]?.officialUrl || meta.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-partner={meta.id}
                  className={
                    isWin
                      ? "inline-flex items-center gap-1 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-bold text-white shadow-sm hover:bg-emerald-700 transition-colors"
                      : "inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-600 hover:border-emerald-400 hover:text-emerald-700 transition-colors"
                  }
                >
                  <span>
                    {isWin ? formatStartWithCta(locale, meta.shortName) : t.officialPricingLabel}
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                </a>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
