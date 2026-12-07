export const FEE_SCHEDULE_VERIFIED_DATE = "2026-12-06";

export type PlatformId =
  | "stripe"
  | "paypal"
  | "creem"
  | "dodo"
  | "paddle"
  | "polar"
  | "lemon-squeezy"
  | "whop"
  | "payhip"
  | "stan-store"
  | "gumroad"
  | "kofi"
  | "buymeacoffee"
  | "patreon"
  | "substack";

export type PaymentMethod = "card" | "paypal" | "mixed" | "ach" | "ios";
export type TaxPricingMode = "exclusive" | "inclusive";

export const PLATFORM_IS_MOR: Record<PlatformId, boolean> = {
  creem: true,
  dodo: true,
  paddle: true,
  polar: true,
  "lemon-squeezy": true,
  gumroad: true,
  stripe: false,
  paypal: false,
  whop: false,
  payhip: false,
  "stan-store": false,
  kofi: false,
  buymeacoffee: false,
  patreon: false,
  substack: false,
};

export const PLATFORM_SUPPORTS_PAYPAL: Record<PlatformId, boolean> = {
  stripe: false,
  paypal: true,
  creem: false,
  dodo: true,
  paddle: true,
  polar: false,
  "lemon-squeezy": true,
  whop: false,
  payhip: true,
  "stan-store": true,
  gumroad: true,
  kofi: true,
  buymeacoffee: false,
  patreon: true,
  substack: false,
};

export const PLATFORM_SUPPORTS_ACH: Record<PlatformId, boolean> = {
  stripe: true,
  paypal: false,
  creem: false,
  dodo: false,
  paddle: true,
  polar: false,
  "lemon-squeezy": false,
  whop: true,
  payhip: false,
  "stan-store": false,
  gumroad: false,
  kofi: false,
  buymeacoffee: false,
  patreon: false,
  substack: false,
};

/**
 * Optional live-override fee numbers fetched from /rates.json.
 * When present, calculatePlatformFee uses these synced values directly
 * instead of static defaults, so updating /rates.json updates math live.
 */
export interface PlatformFeeOverride {
  basePct?: number; // Primary platform or all-in percentage (e.g. 0.039 for 3.9%)
  baseFixed?: number; // Per-transaction fixed fee in USD (e.g. 0.40)
  intlSurchargePct?: number; // International card surcharge (e.g. 0.015)
  subSurchargePct?: number; // Recurring subscription surcharge (e.g. 0.005)
  paypalSurchargePct?: number; // PayPal checkout surcharge or processing pct
  paypalFixed?: number; // PayPal fixed fee when separate
  cardPct?: number; // Underlying card processing pct (for storefronts)
  cardFixed?: number; // Underlying card processing fixed fee
  monthlyFixed?: number; // Base plan monthly fee override
}

export type PlatformFeeOverridesMap = Partial<Record<PlatformId, PlatformFeeOverride>>;

export interface CalculatorInput {
  price: number; // Sale price in USD
  monthlySales: number; // Number of transactions per month
  paymentMethod: PaymentMethod;
  paypalSharePct?: number; // Used when paymentMethod === "mixed" (5-95, default 25)
  isInternational: boolean; // Non-US / international buyer card
  isSubscription: boolean; // Recurring subscription transaction
  isNonUsdPayout: boolean; // Non-USD settlement / FX conversion
  taxRatePct?: number; // Buyer VAT / GST / Sales Tax percentage (0-35)
  taxPricingMode?: TaxPricingMode; // exclusive = added at checkout; inclusive = absorbed in list price
  // Automatically choose the lowest-cost subscription tier for multi-tier platforms (Polar, Payhip, Ko-fi)
  autoOptimizeTier?: boolean;
  // Live fee overrides synced from /rates.json
  rateOverrides?: PlatformFeeOverridesMap;
  // Platform-specific optional controls
  gumroadChannel?: "direct" | "discover";
  polarTier?: "starter" | "pro" | "growth" | "scale";
  payhipTier?: "free" | "plus" | "pro";
  stanTier?: "creator" | "pro" | "max";
  patreonTier?: "standard" | "legacy-founders" | "legacy-pro" | "legacy-pro-merch";
  kofiMode?: "standard" | "free-tip" | "free-shop" | "gold";
  paypalMode?: "checkout" | "card" | "advanced";
  creemPayout?: "none" | "bank" | "usdc";
  bmacSupporterCoversFee?: boolean;
  whopAddons?: {
    fraudAnd3ds?: boolean; // $0.07 Radar + $0.03 3DS
    billing?: boolean; // +0.5%
    taxRemittance?: boolean; // +2.0%
    gatedApp?: boolean; // +3.0% (Discord/Telegram/etc.)
  };
  stripeAddons?: {
    billing?: boolean; // +0.7%
    taxBasic?: boolean; // +0.5%
  };
  iosRate?: 0.15 | 0.30; // Apple Small Business 15% vs Standard 30%
}

export interface FeeBreakdownLine {
  label: string;
  perSale: number;
  monthly: number;
  kind: "platform" | "processing" | "surcharge" | "fixed" | "tax";
}

export interface FeeResult {
  platformId: PlatformId;
  grossPerSale: number;
  monthlyGross: number;
  annualGross: number;
  platformFeePerSale: number;
  processingFeePerSale: number;
  surchargePerSale: number;
  monthlyFixedFee: number;
  totalFeePerSale: number; // Includes amortized monthly fixed fee
  totalMonthlyFee: number;
  totalAnnualFee: number;
  effectiveRatePct: number;
  netPerSale: number;
  monthlyNet: number;
  annualNet: number;
  breakdown: FeeBreakdownLine[];
  notes: string[];
  recommendedUpgrade?: string;
  appliedTierLabel?: string;
  supportsPayPal: boolean;
  supportsAch: boolean;
  paymentMethodSupported: boolean;
  taxRatePct: number;
  taxPricingMode: TaxPricingMode;
  buyerPaysPerSale: number;
  taxPerSale: number;
  monthlyTax: number;
  annualTax: number;
}

export interface BreakEvenResult {
  hasCrossover: boolean;
  crossoverSales: number | null; // Monthly orders where winner flips
  crossoverMonthlyGross: number | null; // Monthly gross USD where winner flips
  lowVolumeWinner: PlatformId | "tie";
  highVolumeWinner: PlatformId | "tie";
}

export const DEFAULT_INPUT: CalculatorInput = {
  price: 29,
  monthlySales: 50,
  paymentMethod: "card",
  paypalSharePct: 25,
  isInternational: false,
  isSubscription: false,
  isNonUsdPayout: false,
  taxRatePct: 0,
  taxPricingMode: "exclusive",
  autoOptimizeTier: false,
  gumroadChannel: "direct",
  polarTier: "starter",
  payhipTier: "free",
  stanTier: "creator",
  patreonTier: "standard",
  kofiMode: "standard",
  paypalMode: "checkout",
  creemPayout: "none",
  bmacSupporterCoversFee: false,
  whopAddons: {
    fraudAnd3ds: true,
    billing: false,
    taxRemittance: false,
    gatedApp: false,
  },
  stripeAddons: {
    billing: false,
    taxBasic: false,
  },
  iosRate: 0.15,
};

function round2(n: number): number {
  return Math.round((n + Number.EPSILON) * 100) / 100;
}

function fmtRatePair(pct: number, fixed: number, defaultStr: string, defPct: number, defFixed: number): string {
  if (Math.abs(pct - defPct) < 1e-6 && Math.abs(fixed - defFixed) < 1e-6) {
    return defaultStr;
  }
  const pStr = Number((pct * 100).toFixed(2)).toString();
  return `${pStr}% + $${fixed.toFixed(2)}`;
}

export function formatCurrency(amount: number): string {
  const safe = Number.isFinite(amount) ? amount : 0;
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(safe);
}

export function formatPercent(pct: number): string {
  const safe = Number.isFinite(pct) ? pct : 0;
  return `${safe.toFixed(2)}%`;
}

export function calculatePlatformFee(
  platformId: PlatformId,
  rawInput: Partial<CalculatorInput> = {}
): FeeResult {
  const input: CalculatorInput = {
    ...DEFAULT_INPUT,
    ...rawInput,
    whopAddons: { ...DEFAULT_INPUT.whopAddons, ...(rawInput.whopAddons || {}) },
    stripeAddons: { ...DEFAULT_INPUT.stripeAddons, ...(rawInput.stripeAddons || {}) },
  };

  const ov: PlatformFeeOverride = input.rateOverrides?.[platformId] || {};
  const rawListPrice = Number(input.price);
  const listPrice = Math.max(0.5, Number.isFinite(rawListPrice) ? rawListPrice : 0);
  const rawSales = Number(input.monthlySales);
  const sales = Math.max(1, Math.round(Number.isFinite(rawSales) ? rawSales : 1));

  // Mixed checkout split: weighted blend of Card / Apple Pay + PayPal
  if (input.paymentMethod === "mixed") {
    const share = Math.max(5, Math.min(95, Math.round(Number(input.paypalSharePct ?? 25))));
    const w = share / 100;
    const cardShare = 100 - share;
    if (!PLATFORM_SUPPORTS_PAYPAL[platformId]) {
      const cardOnly = calculatePlatformFee(platformId, { ...rawInput, paymentMethod: "card" });
      return {
        ...cardOnly,
        notes: [
          "Mixed checkout note: this platform does not support PayPal — 100% modeled on card / Apple Pay.",
          ...cardOnly.notes,
        ],
      };
    }
    const cardRes = calculatePlatformFee(platformId, {
      ...rawInput,
      paymentMethod: "card",
      ...(platformId === "paypal"
        ? { paypalMode: input.paypalMode === "advanced" ? "advanced" : "card" }
        : {}),
    });
    const ppRes = calculatePlatformFee(platformId, {
      ...rawInput,
      paymentMethod: "paypal",
      ...(platformId === "paypal" ? { paypalMode: "checkout" } : {}),
    });
    const blend = (a: number, b: number) => round2(a * (1 - w) + b * w);
    const ppMap = new Map(ppRes.breakdown.map((b) => [b.label, b]));
    const seen = new Set<string>();
    const mergedBreakdown: FeeBreakdownLine[] = [];
    for (const cLine of cardRes.breakdown) {
      const pLine = ppMap.get(cLine.label);
      if (pLine) {
        seen.add(cLine.label);
        mergedBreakdown.push({
          ...cLine,
          perSale: blend(cLine.perSale, pLine.perSale),
          monthly: blend(cLine.monthly, pLine.monthly),
        });
      } else {
        mergedBreakdown.push({
          ...cLine,
          label: `${cLine.label} [${cardShare}% card]`,
          perSale: round2(cLine.perSale * (1 - w)),
          monthly: round2(cLine.monthly * (1 - w)),
        });
      }
    }
    for (const pLine of ppRes.breakdown) {
      if (!seen.has(pLine.label)) {
        mergedBreakdown.push({
          ...pLine,
          label: `${pLine.label} [${share}% PayPal]`,
          perSale: round2(pLine.perSale * w),
          monthly: round2(pLine.monthly * w),
        });
      }
    }
    const totalMonthlyFee = blend(cardRes.totalMonthlyFee, ppRes.totalMonthlyFee);
    const monthlyNet = blend(cardRes.monthlyNet, ppRes.monthlyNet);
    const listMonthlyGross = listPrice * sales;
    const grossPerSale = round2(listPrice);
    const totalFeePerSale = round2(totalMonthlyFee / sales);
    const netPerSale = round2(
      grossPerSale -
        (cardRes.taxPricingMode === "inclusive" ? round2(cardRes.taxPerSale) : 0) -
        totalFeePerSale
    );
    return {
      ...cardRes,
      grossPerSale,
      platformFeePerSale: blend(cardRes.platformFeePerSale, ppRes.platformFeePerSale),
      processingFeePerSale: blend(cardRes.processingFeePerSale, ppRes.processingFeePerSale),
      surchargePerSale: blend(cardRes.surchargePerSale, ppRes.surchargePerSale),
      monthlyFixedFee: blend(cardRes.monthlyFixedFee, ppRes.monthlyFixedFee),
      totalFeePerSale,
      totalMonthlyFee,
      totalAnnualFee: round2(totalMonthlyFee * 12),
      effectiveRatePct: listMonthlyGross > 0 ? round2((totalMonthlyFee / listMonthlyGross) * 100) : 0,
      netPerSale,
      monthlyNet,
      annualNet: round2(monthlyNet * 12),
      breakdown: mergedBreakdown,
      notes: [
        `Mixed checkout split: ${cardShare}% Card / Apple Pay + ${share}% PayPal weighted average.`,
        ...cardRes.notes,
      ],
    };
  }

  const taxRatePct = Math.max(0, Math.min(35, Number(input.taxRatePct) || 0));
  const taxPricingMode: TaxPricingMode =
    input.taxPricingMode === "inclusive" ? "inclusive" : "exclusive";
  const taxRate = taxRatePct / 100;
  const buyerPaysPerSale =
    taxRate > 0 && taxPricingMode === "exclusive"
      ? listPrice * (1 + taxRate)
      : listPrice;
  const taxPerSale =
    taxRate > 0
      ? taxPricingMode === "exclusive"
        ? buyerPaysPerSale - listPrice
        : listPrice - listPrice / (1 + taxRate)
      : 0;
  const monthlyTax = taxPerSale * sales;
  const listMonthlyGross = listPrice * sales;
  // Payment processors & MoRs assess percentage fees on tax-inclusive checkout total
  const price = buyerPaysPerSale;
  const monthlyGross = buyerPaysPerSale * sales;

  const breakdown: FeeBreakdownLine[] = [];
  const notes: string[] = [];
  let platformFeeMonthly = 0;
  let processingFeeMonthly = 0;
  let surchargeMonthly = 0;
  let monthlyFixedFee = 0;
  let recommendedUpgrade: string | undefined;
  let appliedTierLabel: string | undefined;

  const addLine = (
    label: string,
    monthly: number,
    kind: FeeBreakdownLine["kind"]
  ) => {
    if (monthly <= 0) return;
    breakdown.push({
      label,
      perSale: monthly / sales,
      monthly,
      kind,
    });
    if (kind === "platform") platformFeeMonthly += monthly;
    else if (kind === "processing") processingFeeMonthly += monthly;
    else if (kind === "surcharge") surchargeMonthly += monthly;
    else if (kind === "fixed") monthlyFixedFee += monthly;
  };

  const addStandardNonUsdFx = (usePaypalFx: boolean) => {
    if (!input.isNonUsdPayout) return;
    if (usePaypalFx) {
      addLine("PayPal currency conversion estimate (~3.0%)", monthlyGross * 0.03, "surcharge");
    } else {
      addLine("Non-USD payout FX estimate (+1.0%)", monthlyGross * 0.01, "surcharge");
    }
  };

  switch (platformId) {
    case "creem": {
      const basePct = ov.basePct ?? 0.039;
      const baseFixed = ov.baseFixed ?? 0.4;
      const rateTag = fmtRatePair(basePct, baseFixed, "3.9% + $0.40", 0.039, 0.4);
      const base = monthlyGross * basePct + baseFixed * sales;
      addLine(`Creem MoR all-in fee (${rateTag})`, base, "platform");

      const netBeforePayout = Math.max(0, monthlyGross - monthlyTax - base);
      if (input.creemPayout === "bank") {
        const bankFee = Math.max(7, netBeforePayout * 0.01);
        addLine("Creem bank payout fee (1%, $7 min)", bankFee, "surcharge");
        appliedTierLabel = "Incl. 1% bank payout";
      } else if (input.creemPayout === "usdc") {
        addLine("Creem USDC Polygon payout fee (2.0%)", netBeforePayout * 0.02, "surcharge");
        appliedTierLabel = "Incl. 2% USDC payout";
      }

      if (input.isNonUsdPayout) {
        if (input.creemPayout === "none") {
          const bankFee = Math.max(7, netBeforePayout * 0.01);
          addLine("Creem bank payout estimate (1%, $7 min)", bankFee, "surcharge");
        }
        addLine("Non-USD payout FX estimate (+1.0%)", monthlyGross * 0.01, "surcharge");
      }

      notes.push("Merchant of Record: 3.9% + $0.40 flat covers global VAT/sales tax, international cards, and subscriptions.");
      notes.push("Note: Payouts incur 1% ($7 min) via bank transfer or 2% via USDC (Polygon). Optional add-ons: Affiliate +2%, Cart Recovery +5%.");
      break;
    }

    case "dodo": {
      const basePct = ov.basePct ?? 0.04;
      const baseFixed = ov.baseFixed ?? 0.4;
      const intlPct = ov.intlSurchargePct ?? 0.015;
      const subPct = ov.subSurchargePct ?? 0.005;
      const ppPct = ov.paypalSurchargePct ?? 0.03;
      const rateTag = fmtRatePair(basePct, baseFixed, "4.0% + $0.40", 0.04, 0.4);
      const base = monthlyGross * basePct + baseFixed * sales;
      addLine(`Dodo Payments base MoR fee (${rateTag})`, base, "platform");
      if (input.isInternational) {
        addLine("International payment surcharge (+1.5%)", monthlyGross * intlPct, "surcharge");
      }
      if (input.isSubscription) {
        addLine("Subscription & usage billing surcharge (+0.5%)", monthlyGross * subPct, "surcharge");
      }
      if (input.paymentMethod === "paypal") {
        addLine("PayPal / BNPL surcharge (+3.0%)", monthlyGross * ppPct, "surcharge");
      }
      if (input.isNonUsdPayout) {
        addLine("International payout / FX estimate (~1.5%)", monthlyGross * 0.015, "surcharge");
      }
      notes.push("Merchant of Record: $0/mo fixed fee; global VAT, GST & sales tax compliance included.");
      notes.push("Standard payouts ≥ $1,000 are free ($5 under $1,000; $25 for non-US USD SWIFT wires).");
      break;
    }

    case "paddle": {
      const basePct = ov.basePct ?? 0.05;
      const baseFixed = ov.baseFixed ?? 0.5;
      const rateTag = fmtRatePair(basePct, baseFixed, "5% + $0.50", 0.05, 0.5);
      const base = monthlyGross * basePct + baseFixed * sales;
      addLine(`Paddle MoR all-in fee (${rateTag})`, base, "platform");
      if (input.isNonUsdPayout) {
        const fx = monthlyGross * 0.02;
        addLine("Estimated non-USD FX payout margin (~2.0%)", fx, "surcharge");
      }
      notes.push("Merchant of Record: global VAT, GST & US sales tax handled automatically.");
      if (input.paymentMethod === "ach") {
        notes.push("Paddle B2B wire / ACH invoicing is included in the flat 5% + $0.50 MoR fee (invoices ≥ $100).");
      } else {
        notes.push("No extra checkout surcharge for international cards, PayPal, or subscriptions.");
      }
      break;
    }

    case "lemon-squeezy": {
      const basePct = ov.basePct ?? 0.05;
      const baseFixed = ov.baseFixed ?? 0.5;
      const intlPct = ov.intlSurchargePct ?? 0.015;
      const ppPct = ov.paypalSurchargePct ?? 0.015;
      const subPct = ov.subSurchargePct ?? 0.005;
      const rateTag = fmtRatePair(basePct, baseFixed, "5% + $0.50", 0.05, 0.5);
      const base = monthlyGross * basePct + baseFixed * sales;
      addLine(`Lemon Squeezy base MoR fee (${rateTag})`, base, "platform");
      if (input.isInternational) {
        addLine("International card surcharge (+1.5%)", monthlyGross * intlPct, "surcharge");
      }
      if (input.paymentMethod === "paypal") {
        addLine("PayPal checkout surcharge (+1.5%)", monthlyGross * ppPct, "surcharge");
      }
      if (input.isSubscription) {
        addLine("Subscription renewal surcharge (+0.5%)", monthlyGross * subPct, "surcharge");
      }
      if (input.isNonUsdPayout) {
        addLine("International payout / FX estimate (~1.5%)", monthlyGross * 0.015, "surcharge");
      }
      notes.push("Status notice: Lemon Squeezy closed new sign-ups (Nov 16, 2026) and winds down processing on March 31, 2027 — benchmark migration costs against Paddle, Creem, Dodo, or Polar.");
      notes.push("Merchant of Record: global sales tax & VAT handled by Lemon Squeezy.");
      notes.push("Note: Surcharges stack up to 8.5% + $0.50 on international PayPal subscriptions.");
      break;
    }

    case "polar": {
      const tiers = {
        starter: { name: "Starter", fixed: 0, pct: ov.basePct ?? 0.05, perTx: ov.baseFixed ?? 0.5 },
        pro: { name: "Pro", fixed: 20, pct: 0.038, perTx: 0.4 },
        growth: { name: "Growth", fixed: 100, pct: 0.036, perTx: 0.35 },
        scale: { name: "Scale", fixed: 400, pct: 0.034, perTx: 0.3 },
      } as const;

      let bestKey: keyof typeof tiers = "starter";
      let bestCost = Infinity;
      for (const [k, t] of Object.entries(tiers) as [keyof typeof tiers, (typeof tiers)[keyof typeof tiers]][]) {
        const c = t.fixed + monthlyGross * t.pct + t.perTx * sales;
        if (c < bestCost) {
          bestCost = c;
          bestKey = k;
        }
      }

      const tierKey: keyof typeof tiers = input.autoOptimizeTier
        ? bestKey
        : input.polarTier || "starter";
      const tier = tiers[tierKey];
      if (input.autoOptimizeTier && tierKey !== "starter") {
        appliedTierLabel = `Auto: ${tier.name} ($${tier.fixed}/mo)`;
      }

      if (tier.fixed > 0) {
        addLine(`Polar ${tier.name} monthly plan`, tier.fixed, "fixed");
      }
      addLine(
        `Polar ${tier.name} MoR fee (${(tier.pct * 100).toFixed(1)}% + $${tier.perTx.toFixed(2)})`,
        monthlyGross * tier.pct + tier.perTx * sales,
        "platform"
      );
      if (input.isInternational) {
        addLine("International card surcharge (+1.5%)", monthlyGross * (ov.intlSurchargePct ?? 0.015), "surcharge");
      }
      addStandardNonUsdFx(false);

      if (!input.autoOptimizeTier && bestKey !== tierKey) {
        const currentCost = tier.fixed + monthlyGross * tier.pct + tier.perTx * sales;
        const monthlySave = currentCost - bestCost;
        if (monthlySave >= 1) {
          recommendedUpgrade = `Switching to Polar ${tiers[bestKey].name} ($${tiers[bestKey].fixed}/mo) saves ${formatCurrency(monthlySave)}/mo at your volume.`;
        }
      }

      notes.push("Tiered pricing: 0% extra subscription surcharge across all plans.");
      notes.push("Full Merchant of Record; Stripe payout transfer fees ($2/mo active + 0.25% + $0.25) apply on withdrawal.");
      break;
    }

    case "gumroad": {
      if (input.gumroadChannel === "discover") {
        addLine("Gumroad Discover marketplace fee (30% all-in)", monthlyGross * 0.3, "platform");
        addStandardNonUsdFx(false);
        notes.push("Discover sales take a flat 30% cut (card processing included).");
      } else {
        const basePct = ov.basePct ?? 0.1;
        const baseFixed = ov.baseFixed ?? 0.5;
        const threshold = 20000;
        let platformPctFee = 0;
        if (monthlyGross <= threshold) {
          platformPctFee = monthlyGross * basePct;
          const rateTag = fmtRatePair(basePct, baseFixed, "10% + $0.50", 0.1, 0.5);
          addLine(`Gumroad direct platform fee (${rateTag})`, platformPctFee + baseFixed * sales, "platform");
        } else {
          platformPctFee = threshold * basePct + (monthlyGross - threshold) * 0.05;
          addLine(
            "Gumroad direct tiered fee (10% first $20k, 5% above + $0.50)",
            platformPctFee + baseFixed * sales,
            "platform"
          );
          notes.push("Volume discount applied: direct sales above $20,000/mo drop from 10% to 5%.");
        }

        if (input.paymentMethod === "paypal") {
          const ppPct = ov.paypalSurchargePct ?? 0.0349;
          const ppFixed = ov.paypalFixed ?? 0.49;
          addLine("PayPal processing (3.49% + $0.49)", monthlyGross * ppPct + ppFixed * sales, "processing");
        } else {
          const cPct = ov.cardPct ?? 0.029;
          const cFixed = ov.cardFixed ?? 0.3;
          addLine("Card processing (2.9% + $0.30)", monthlyGross * cPct + cFixed * sales, "processing");
        }
        if (input.isInternational) {
          addLine("International card fee estimate (+1.5%)", monthlyGross * (ov.intlSurchargePct ?? 0.015), "surcharge");
        }
        addStandardNonUsdFx(input.paymentMethod === "paypal");
        notes.push("Gumroad acts as Merchant of Record for global sales tax and VAT.");
      }
      break;
    }

    case "stan-store": {
      const tiers = {
        creator: { name: "Creator", fixed: ov.monthlyFixed ?? 29 },
        pro: { name: "Creator Pro", fixed: 99 },
        max: { name: "Creator Max", fixed: 299 },
      } as const;
      const tierKey = input.stanTier || "creator";
      const tier = tiers[tierKey];

      addLine(`Stan Store ${tier.name} monthly plan`, tier.fixed, "fixed");
      if (input.paymentMethod === "paypal") {
        addLine("PayPal processing (3.49% + $0.49)", monthlyGross * (ov.paypalSurchargePct ?? 0.0349) + (ov.paypalFixed ?? 0.49) * sales, "processing");
      } else {
        addLine("Stripe card processing (2.9% + $0.30)", monthlyGross * (ov.cardPct ?? 0.029) + (ov.cardFixed ?? 0.3) * sales, "processing");
      }
      if (input.isInternational) {
        addLine("International card surcharge (+1.5%)", monthlyGross * (ov.intlSurchargePct ?? 0.015), "surcharge");
      }
      addStandardNonUsdFx(input.paymentMethod === "paypal");

      if (monthlyGross < 290 && tierKey === "creator") {
        recommendedUpgrade = `Below $290/mo in sales, a $0/mo pay-as-you-go platform like Payhip Free or Gumroad costs less than Stan's $29/mo subscription.`;
      }
      notes.push("Stan Store takes 0% platform commission across all plans — only Stripe/PayPal processing and your monthly plan apply.");
      notes.push("Stripe bank cashouts add a small payout fee (0.25% + $0.25, $1.00 min); seller handles own tax compliance.");
      break;
    }

    case "buymeacoffee": {
      const basePct = ov.basePct ?? 0.05;
      addLine("Buy Me a Coffee platform fee (5.0%)", monthlyGross * basePct, "platform");
      if (input.bmacSupporterCoversFee) {
        notes.push("Supporter-paid fees enabled: buyers cover Stripe card processing at checkout so you only pay the 5% platform fee.");
      } else {
        addLine("Stripe card processing (2.9% + $0.30)", monthlyGross * (ov.cardPct ?? 0.029) + (ov.cardFixed ?? 0.3) * sales, "processing");
        addLine("Stripe payout processing (+0.5%)", monthlyGross * 0.005, "surcharge");
        if (input.isInternational) {
          addLine("International buyer fee (+1.0%)", monthlyGross * (ov.intlSurchargePct ?? 0.01), "surcharge");
        }
        if (input.isSubscription) {
          addLine("Recurring membership fee (+0.5%)", monthlyGross * (ov.subSurchargePct ?? 0.005), "surcharge");
        }
      }
      addStandardNonUsdFx(false);
      if (input.paymentMethod === "paypal") {
        notes.push("Important: Buy Me a Coffee discontinued PayPal payouts — all payments process via Stripe (cards, Apple Pay, Google Pay).");
      } else {
        notes.push("Official rates: 5% platform + Stripe (2.9% + $0.30) + 0.5% payout = 8.4% + $0.30 domestic US.");
      }
      break;
    }

    case "substack": {
      const basePct = ov.basePct ?? 0.1;
      if (input.paymentMethod === "ios") {
        const appleRate = input.iosRate ?? 0.15;
        addLine(`Apple iOS in-app purchase fee (${Math.round(appleRate * 100)}%)`, monthlyGross * appleRate, "processing");
        addLine("Substack platform fee (10%)", monthlyGross * basePct, "platform");
        notes.push("iOS in-app subscriptions incur Apple's 15% (Small Business) or 30% cut unless billed on the web.");
      } else {
        addLine("Substack platform fee (10%)", monthlyGross * basePct, "platform");
        addLine("Stripe card processing (2.9% + $0.30)", monthlyGross * (ov.cardPct ?? 0.029) + (ov.cardFixed ?? 0.3) * sales, "processing");
        addLine("Stripe Billing recurring fee (0.7%)", monthlyGross * (ov.subSurchargePct ?? 0.007), "surcharge");
        if (input.isInternational) {
          addLine("Stripe international card surcharge (+1.5%)", monthlyGross * (ov.intlSurchargePct ?? 0.015), "surcharge");
        }
        addStandardNonUsdFx(false);
        notes.push("Web paid subscriptions total 13.6% + $0.30 before international card fees.");
      }
      notes.push("Tip: Annual subscriptions dramatically cut the $0.30 per-charge flat fee compared to monthly billing.");
      break;
    }

    case "patreon": {
      const tierMap = {
        standard: { name: "Standard (Post-Aug 2025)", pct: ov.basePct ?? 0.1 },
        "legacy-founders": { name: "Legacy Founders", pct: 0.05 },
        "legacy-pro": { name: "Legacy Pro", pct: 0.08 },
        "legacy-pro-merch": { name: "Legacy Pro + Merch", pct: 0.11 },
      } as const;
      const key = input.patreonTier || "standard";
      const tier = tierMap[key];

      addLine(`Patreon ${tier.name} fee (${Math.round(tier.pct * 100)}%)`, monthlyGross * tier.pct, "platform");

      if (input.paymentMethod === "ios") {
        const appleRate = input.iosRate ?? 0.3;
        addLine(`Apple iOS in-app fee (${Math.round(appleRate * 100)}%)`, monthlyGross * appleRate, "processing");
      } else if (price <= 3 && key !== "standard") {
        addLine("Legacy micropayment processing (5% + $0.10 for pledges ≤ $3)", monthlyGross * 0.05 + 0.1 * sales, "processing");
      } else if (input.paymentMethod === "paypal") {
        addLine("PayPal processing (3.49% + $0.49)", monthlyGross * (ov.paypalSurchargePct ?? 0.0349) + (ov.paypalFixed ?? 0.49) * sales, "processing");
      } else {
        addLine("Payment processing (2.9% + $0.30)", monthlyGross * (ov.cardPct ?? 0.029) + (ov.cardFixed ?? 0.3) * sales, "processing");
      }
      if (input.isInternational && input.paymentMethod !== "ios") {
        addLine("Cross-border / currency surcharge estimate (+1.5%)", monthlyGross * (ov.intlSurchargePct ?? 0.015), "surcharge");
      }
      if (input.paymentMethod !== "ios") {
        addStandardNonUsdFx(input.paymentMethod === "paypal");
      }
      notes.push("Creators launching after August 4, 2025 are on Patreon's 10% Standard plan.");
      if (key === "standard" && price <= 3 && input.paymentMethod !== "ios") {
        notes.push("Patreon's 10% Standard plan applies standard processing (2.9% + $0.30 or PayPal) on ≤ $3 pledges; 5% + $0.10 micropayment rates only apply to Legacy plans.");
      }
      break;
    }

    case "payhip": {
      const tiers = {
        free: { name: "Free Forever", fixed: 0, pct: ov.basePct ?? 0.05 },
        plus: { name: "Plus", fixed: 29, pct: 0.02 },
        pro: { name: "Pro", fixed: 99, pct: 0 },
      } as const;

      let bestKey: keyof typeof tiers = "free";
      let bestCost = Infinity;
      for (const [k, t] of Object.entries(tiers) as [keyof typeof tiers, (typeof tiers)[keyof typeof tiers]][]) {
        const c = t.fixed + monthlyGross * t.pct;
        if (c < bestCost) {
          bestCost = c;
          bestKey = k;
        }
      }

      const tierKey: keyof typeof tiers = input.autoOptimizeTier
        ? bestKey
        : input.payhipTier || "free";
      const tier = tiers[tierKey];
      if (input.autoOptimizeTier && tierKey !== "free") {
        appliedTierLabel = `Auto: ${tier.name} ($${tier.fixed}/mo)`;
      }

      if (tier.fixed > 0) {
        addLine(`Payhip ${tier.name} monthly plan`, tier.fixed, "fixed");
      }
      if (tier.pct > 0) {
        addLine(`Payhip ${tier.name} transaction fee (${Math.round(tier.pct * 100)}%)`, monthlyGross * tier.pct, "platform");
      }

      if (input.paymentMethod === "paypal") {
        addLine("PayPal processing (3.49% + $0.49)", monthlyGross * (ov.paypalSurchargePct ?? 0.0349) + (ov.paypalFixed ?? 0.49) * sales, "processing");
      } else {
        addLine("Stripe card processing (2.9% + $0.30)", monthlyGross * (ov.cardPct ?? 0.029) + (ov.cardFixed ?? 0.3) * sales, "processing");
      }
      if (input.isInternational) {
        addLine("International card surcharge (+1.5%)", monthlyGross * (ov.intlSurchargePct ?? 0.015), "surcharge");
      }
      addStandardNonUsdFx(input.paymentMethod === "paypal");

      if (!input.autoOptimizeTier && bestKey !== tierKey) {
        const cur = tier.fixed + monthlyGross * tier.pct;
        const save = cur - bestCost;
        if (save >= 1) {
          recommendedUpgrade = `Payhip ${tiers[bestKey].name} ($${tiers[bestKey].fixed}/mo) saves ${formatCurrency(save)}/mo at $${Math.round(monthlyGross).toLocaleString()}/mo volume.`;
        }
      }

      notes.push("Break-even thresholds: Plus ($29/mo) beats Free past ~$967/mo; Pro ($99/mo) beats Plus past $3,500/mo.");
      break;
    }

    case "whop": {
      if (input.paymentMethod === "ach") {
        const achMonthly = Math.min(price * 0.008, 5.0) * sales;
        addLine("Whop US ACH Direct Debit (0.8%, $5 cap)", achMonthly, "platform");
      } else {
        const basePct = ov.basePct ?? 0.027;
        const baseFixed = ov.baseFixed ?? 0.3;
        const rateTag = fmtRatePair(basePct, baseFixed, "2.7% + $0.30", 0.027, 0.3);
        addLine(`Whop base card processing (${rateTag})`, monthlyGross * basePct + baseFixed * sales, "platform");
        if (input.whopAddons?.fraudAnd3ds) {
          addLine("Radar fraud ($0.07) + 3DS ($0.03)", 0.1 * sales, "surcharge");
          appliedTierLabel = "Incl. $0.10 Radar/3DS";
        }
        if (input.isInternational) {
          addLine("International card surcharge (+1.5%)", monthlyGross * (ov.intlSurchargePct ?? 0.015), "surcharge");
        }
      }
      if (input.isNonUsdPayout) {
        addLine("Currency conversion fee (+1.0%)", monthlyGross * 0.01, "surcharge");
      }
      if (input.whopAddons?.billing || input.isSubscription) {
        addLine("Whop Billing / subscription suite (+0.5%)", monthlyGross * (ov.subSurchargePct ?? 0.005), "surcharge");
      }
      if (input.whopAddons?.taxRemittance) {
        addLine("Tax & remittance add-on (+2.0%)", monthlyGross * 0.02, "surcharge");
      }
      if (input.whopAddons?.gatedApp) {
        addLine("Gated community app fee (+3.0%)", monthlyGross * 0.03, "surcharge");
      }
      notes.push("Whop starts at 2.7% + $0.30, but optional billing, tax remittance, and community app fees stack quickly.");
      break;
    }

    case "kofi": {
      const basePct = ov.basePct ?? 0.05;
      const goldMonthly = ov.monthlyFixed ?? 12;
      const breakEvenUsd = basePct > 0 ? Math.round(goldMonthly / basePct) : 240;
      const requestedMode = input.kofiMode || "standard";
      const mode =
        input.autoOptimizeTier && (requestedMode === "standard" || requestedMode === "free-shop") && monthlyGross > breakEvenUsd
          ? "gold"
          : requestedMode;

      if (input.autoOptimizeTier && mode === "gold" && requestedMode !== "gold") {
        appliedTierLabel = `Auto: Gold ($${goldMonthly}/mo)`;
      }

      if (mode === "gold") {
        addLine(`Ko-fi Gold monthly plan ($${goldMonthly}/mo)`, goldMonthly, "fixed");
      } else if (mode === "standard") {
        addLine("Ko-fi Standard/Contributor fee (5% on all)", monthlyGross * basePct, "platform");
      } else if (mode === "free-shop") {
        addLine("Ko-fi Shop / Membership fee (5%)", monthlyGross * basePct, "platform");
      } else {
        notes.push("Free mode (Standard turned OFF): 0% Ko-fi fee on one-time tips.");
      }

      if (input.paymentMethod === "paypal") {
        addLine("PayPal processing (3.49% + $0.49)", monthlyGross * (ov.paypalSurchargePct ?? 0.0349) + (ov.paypalFixed ?? 0.49) * sales, "processing");
      } else {
        addLine("Stripe card processing (2.9% + $0.30)", monthlyGross * (ov.cardPct ?? 0.029) + (ov.cardFixed ?? 0.3) * sales, "processing");
      }
      if (input.isInternational) {
        addLine("International card surcharge (+1.5%)", monthlyGross * (ov.intlSurchargePct ?? 0.015), "surcharge");
      }
      addStandardNonUsdFx(input.paymentMethod === "paypal");

      if (!input.autoOptimizeTier) {
        if ((mode === "standard" || mode === "free-shop") && monthlyGross > breakEvenUsd) {
          const save = monthlyGross * basePct - goldMonthly;
          recommendedUpgrade = `Ko-fi Gold ($12/mo, 0% platform fee) saves ${formatCurrency(save)}/mo once sales pass $240/mo.`;
        } else if (mode === "gold" && monthlyGross < breakEvenUsd) {
          recommendedUpgrade = `Below $240/mo, Ko-fi's 5% free tier costs less than the $12/mo Gold subscription.`;
        }
      }
      notes.push("Account tip: New accounts default to 5% Standard mode; switch it off in payment settings for 0% one-time tips.");
      break;
    }

    case "stripe": {
      if (input.paymentMethod === "ach") {
        const achMonthly = Math.min(price * 0.008, 5.0) * sales;
        addLine("Stripe US ACH Direct Debit (0.8%, $5 cap)", achMonthly, "processing");
        notes.push("US ACH Direct Debit caps at $5.00 per payment — ideal for $199+ courses, B2B invoices, and annual plans.");
      } else {
        const basePct = ov.basePct ?? 0.029;
        const baseFixed = ov.baseFixed ?? 0.3;
        const rateTag = fmtRatePair(basePct, baseFixed, "2.9% + $0.30", 0.029, 0.3);
        addLine(`Stripe domestic card fee (${rateTag})`, monthlyGross * basePct + baseFixed * sales, "processing");
        if (input.isInternational) {
          addLine("International card surcharge (+1.5%)", monthlyGross * (ov.intlSurchargePct ?? 0.015), "surcharge");
        }
      }
      if (input.isNonUsdPayout) {
        addLine("Currency conversion fee (+1.0%)", monthlyGross * 0.01, "surcharge");
      }
      if (input.stripeAddons?.billing || input.isSubscription) {
        addLine("Stripe Billing recurring fee (+0.7%)", monthlyGross * (ov.subSurchargePct ?? 0.007), "surcharge");
      }
      if (input.stripeAddons?.taxBasic) {
        addLine("Stripe Tax Basic (+0.5%)", monthlyGross * 0.005, "surcharge");
      }
      notes.push("Direct Stripe is not a Merchant of Record — you remain responsible for sales tax/VAT registration and filing.");
      break;
    }

    case "paypal": {
      const mode = input.paypalMode || "checkout";
      if (mode === "advanced") {
        addLine("PayPal Advanced Card Checkout (2.89% + $0.29)", monthlyGross * 0.0289 + 0.29 * sales, "processing");
      } else if (mode === "card") {
        addLine("PayPal Standard Card Processing (2.99% + $0.49)", monthlyGross * 0.0299 + 0.49 * sales, "processing");
      } else {
        const basePct = ov.basePct ?? 0.0349;
        const baseFixed = ov.baseFixed ?? 0.49;
        const rateTag = fmtRatePair(basePct, baseFixed, "3.49% + $0.49", 0.0349, 0.49);
        addLine(`PayPal Checkout commercial fee (${rateTag})`, monthlyGross * basePct + baseFixed * sales, "processing");
      }
      if (input.isInternational) {
        addLine("PayPal cross-border surcharge (+1.5%)", monthlyGross * (ov.intlSurchargePct ?? 0.015), "surcharge");
      }
      if (input.isNonUsdPayout) {
        addLine("PayPal currency conversion spread (~3.5%)", monthlyGross * 0.035, "surcharge");
      }
      notes.push("Direct PayPal is not a Merchant of Record; US merchant schedule adds +1.5% cross-border and ~3%–4% FX spread.");
      notes.push("Tip: Qualifying merchants can enable PayPal Expanded/Advanced Checkout (2.89% + $0.29) to beat standard 3.49% + $0.49.");
      break;
    }
  }

  const totalMonthlyFee =
    platformFeeMonthly + processingFeeMonthly + surchargeMonthly + monthlyFixedFee;
  const monthlyNet = monthlyGross - monthlyTax - totalMonthlyFee;
  const effectiveRatePct = listMonthlyGross > 0 ? (totalMonthlyFee / listMonthlyGross) * 100 : 0;

  if (taxRatePct > 0) {
    const isMor = PLATFORM_IS_MOR[platformId];
    if (taxPricingMode === "inclusive") {
      breakdown.unshift({
        label: isMor
          ? `Buyer VAT / Sales Tax (${taxRatePct.toFixed(1)}% incl., MoR auto-remitted)`
          : `Buyer VAT / Sales Tax (${taxRatePct.toFixed(1)}% incl., self-remitted)`,
        perSale: taxPerSale,
        monthly: monthlyTax,
        kind: "tax",
      });
    } else {
      notes.unshift(
        isMor
          ? `Tax-exclusive checkout: buyer pays ${formatCurrency(buyerPaysPerSale)} (incl. ${formatCurrency(taxPerSale)} tax at ${taxRatePct.toFixed(1)}%). MoR remits tax automatically; percentage fees apply on the tax-inclusive total.`
          : `Tax-exclusive checkout: buyer pays ${formatCurrency(buyerPaysPerSale)} (incl. ${formatCurrency(taxPerSale)} tax at ${taxRatePct.toFixed(1)}%). You must file and remit this tax yourself; processing fees apply on the total.`
      );
    }
  }

  const grossPerSale = round2(listPrice);
  const totalFeePerSale = round2(totalMonthlyFee / sales);
  const netPerSale = round2(
    grossPerSale -
      (taxPricingMode === "inclusive" ? round2(taxPerSale) : 0) -
      totalFeePerSale
  );

  return {
    platformId,
    grossPerSale,
    monthlyGross: round2(listMonthlyGross),
    annualGross: round2(listMonthlyGross * 12),
    platformFeePerSale: round2(platformFeeMonthly / sales),
    processingFeePerSale: round2(processingFeeMonthly / sales),
    surchargePerSale: round2(surchargeMonthly / sales),
    monthlyFixedFee: round2(monthlyFixedFee),
    totalFeePerSale,
    totalMonthlyFee: round2(totalMonthlyFee),
    totalAnnualFee: round2(totalMonthlyFee * 12),
    effectiveRatePct: round2(effectiveRatePct),
    netPerSale,
    monthlyNet: round2(monthlyNet),
    annualNet: round2(monthlyNet * 12),
    breakdown: breakdown.map((b) => ({
      ...b,
      perSale: round2(b.perSale),
      monthly: round2(b.monthly),
    })),
    notes,
    recommendedUpgrade,
    appliedTierLabel,
    supportsPayPal: PLATFORM_SUPPORTS_PAYPAL[platformId],
    supportsAch: PLATFORM_SUPPORTS_ACH[platformId],
    paymentMethodSupported:
      input.paymentMethod === "paypal"
        ? PLATFORM_SUPPORTS_PAYPAL[platformId]
        : input.paymentMethod === "ach"
          ? PLATFORM_SUPPORTS_ACH[platformId]
          : input.paymentMethod === "ios"
            ? platformId === "substack" || platformId === "patreon"
            : true,
    taxRatePct: round2(taxRatePct),
    taxPricingMode,
    buyerPaysPerSale: round2(buyerPaysPerSale),
    taxPerSale: round2(taxPerSale),
    monthlyTax: round2(monthlyTax),
    annualTax: round2(monthlyTax * 12),
  };
}

/**
 * Reverse Pricing Solver:
 * Finds the minimum list price (rounded up to nearest cent) such that
 * netPerSale >= targetNetPerSale AND monthlyNet >= targetNetPerSale * monthlySales
 * under the exact platform fee rules.
 */
export function calculateReversePrice(
  platformId: PlatformId,
  targetNetPerSale: number,
  rawInput: Partial<CalculatorInput> = {}
): { requiredPrice: number; result: FeeResult } {
  const rawTarget = Number(targetNetPerSale);
  const target = Math.max(0.5, Number.isFinite(rawTarget) ? rawTarget : 0);
  const rawSales =
    rawInput.monthlySales === undefined
      ? DEFAULT_INPUT.monthlySales
      : Number(rawInput.monthlySales);
  const sales = Math.max(
    1,
    Math.round(Number.isFinite(rawSales) ? rawSales : DEFAULT_INPUT.monthlySales)
  );
  const targetMonthly = round2(target * sales);
  const meetsTarget = (r: FeeResult) =>
    r.netPerSale >= target && r.monthlyNet >= targetMonthly;

  let low = target;
  let high = Math.max(target * 2.5 + 20, 50);

  while (!meetsTarget(calculatePlatformFee(platformId, { ...rawInput, price: high }))) {
    high *= 2;
    if (high > 1_000_000) break;
  }

  for (let i = 0; i < 45; i++) {
    const mid = (low + high) / 2;
    const res = calculatePlatformFee(platformId, { ...rawInput, price: mid });
    if (meetsTarget(res)) {
      high = mid;
    } else {
      low = mid;
    }
  }

  let requiredPrice = Math.ceil(high * 100) / 100;
  let result = calculatePlatformFee(platformId, { ...rawInput, price: requiredPrice });

  // Step down if float binary search ceiling overshot by 1 cent
  while (requiredPrice > 0.5) {
    const lower = round2(requiredPrice - 0.01);
    if (lower < 0.5) break;
    const lowerRes = calculatePlatformFee(platformId, { ...rawInput, price: lower });
    if (meetsTarget(lowerRes)) {
      requiredPrice = lower;
      result = lowerRes;
    } else {
      break;
    }
  }

  // Guard against cent-rounding boundary edge case
  while (!meetsTarget(result) && requiredPrice < high + 0.05) {
    requiredPrice = round2(requiredPrice + 0.01);
    result = calculatePlatformFee(platformId, { ...rawInput, price: requiredPrice });
  }

  return { requiredPrice, result };
}

/**
 * Break-Even Crossover Solver:
 * Detects whether two platforms swap rank as monthly order volume grows
 * (e.g. $0/mo percentage platform vs $29/mo 0%-fee plan, or Creem $7 min payout vs Paddle),
 * and finds the exact monthly order count where the high-volume winner takes over.
 */
export function calculateBreakEvenCrossover(
  leftId: PlatformId,
  rightId: PlatformId,
  rawInput: Partial<CalculatorInput> = {}
): BreakEvenResult {
  const rawPriceNum =
    rawInput.price === undefined ? DEFAULT_INPUT.price : Number(rawInput.price);
  const price = Math.max(
    0.5,
    Number.isFinite(rawPriceNum) ? rawPriceNum : DEFAULT_INPUT.price
  );
  const evalWinner = (sales: number): PlatformId | "tie" => {
    const l = calculatePlatformFee(leftId, { ...rawInput, monthlySales: sales });
    const r = calculatePlatformFee(rightId, { ...rawInput, monthlySales: sales });
    const diff = l.monthlyNet - r.monthlyNet;
    if (Math.abs(diff) < 0.02) return "tie";
    return diff > 0 ? leftId : rightId;
  };

  const wLow = evalWinner(1);
  // Scan coarse checkpoints up to ~20,000 orders/mo (or $500k/mo)
  const maxSales = Math.max(500, Math.min(20000, Math.ceil(250000 / price)));
  const checkpoints = [1, 2, 3, 5, 8, 12, 20, 35, 50, 80, 120, 200, 350, 500, 1000, 2500, 5000, maxSales]
    .filter((n, idx, arr) => n <= maxSales && arr.indexOf(n) === idx)
    .sort((a, b) => a - b);

  const rawSalesNum =
    rawInput.monthlySales === undefined
      ? DEFAULT_INPUT.monthlySales
      : Number(rawInput.monthlySales);
  const currentSales = Math.max(
    1,
    Math.round(Number.isFinite(rawSalesNum) ? rawSalesNum : DEFAULT_INPUT.monthlySales)
  );
  const candidates: BreakEvenResult[] = [];
  let prevSales = 1;
  let prevWinner = wLow;

  for (let i = 1; i < checkpoints.length; i++) {
    const curSales = checkpoints[i];
    const curWinner = evalWinner(curSales);
    if (
      prevWinner !== "tie" &&
      curWinner !== "tie" &&
      curWinner !== prevWinner
    ) {
      // Binary search exact integer order crossover in [prevSales, curSales]
      let lo = prevSales;
      let hi = curSales;
      while (hi - lo > 1) {
        const mid = Math.floor((lo + hi) / 2);
        const wMid = evalWinner(mid);
        if (wMid === curWinner || wMid === "tie") {
          hi = mid;
        } else {
          lo = mid;
        }
      }
      candidates.push({
        hasCrossover: true,
        crossoverSales: hi,
        crossoverMonthlyGross: round2(hi * price),
        lowVolumeWinner: prevWinner,
        highVolumeWinner: curWinner,
      });
    }
    if (curWinner !== "tie") {
      prevSales = curSales;
      prevWinner = curWinner;
    }
  }

  if (candidates.length > 0) {
    candidates.sort(
      (a, b) =>
        Math.abs((a.crossoverSales ?? 0) - currentSales) -
        Math.abs((b.crossoverSales ?? 0) - currentSales)
    );
    return candidates[0];
  }

  return {
    hasCrossover: false,
    crossoverSales: null,
    crossoverMonthlyGross: null,
    lowVolumeWinner: wLow,
    highVolumeWinner: evalWinner(maxSales),
  };
}

export const ALL_PLATFORM_IDS: PlatformId[] = [
  "stripe",
  "paypal",
  "creem",
  "dodo",
  "paddle",
  "polar",
  "lemon-squeezy",
  "whop",
  "stan-store",
  "payhip",
  "kofi",
  "buymeacoffee",
  "patreon",
  "substack",
  "gumroad",
];

export function comparePlatforms(
  platformIds: PlatformId[],
  rawInput: Partial<CalculatorInput> = {}
): FeeResult[] {
  return platformIds
    .map((id) => calculatePlatformFee(id, rawInput))
    .sort((a, b) => {
      if (a.paymentMethodSupported !== b.paymentMethodSupported) {
        return a.paymentMethodSupported ? -1 : 1;
      }
      return b.annualNet - a.annualNet;
    });
}
