import {
  calculatePlatformFee,
  PLATFORM_IS_MOR,
  PLATFORM_SUPPORTS_PAYPAL,
  type CalculatorInput,
  type PlatformFeeOverridesMap,
  type PlatformId,
} from "./fees.ts";

export function roundToCent(n: number): number {
  return Math.round((n + Number.EPSILON) * 100) / 100;
}

/* ========================================================================== */
/* T1: LEMON SQUEEZY 2027 MIGRATION CALCULATOR (Single-Source-of-Truth fees)  */
/* ========================================================================== */

export interface MigrationInput {
  price: number;
  monthlySales: number;
  isSubscription: boolean;
  intlSharePct: number; // 0..100
  paypalSharePct: number; // 0..100
  rateOverrides?: PlatformFeeOverridesMap;
}

export interface MigrationPlatformRow {
  platformId: PlatformId;
  name: string;
  formulaSummary: string;
  taxModel: string;
  isMor: boolean;
  migrationEffort: "Easy" | "Moderate" | "Complex" | "Current";
  compareHref: string;
  appliedTierLabel?: string;
  annualGross: number;
  monthlyFee: number;
  annualFee: number;
  monthlyNet: number;
  annualNet: number;
  effectiveRatePct: number;
  savingsVsLs: number;
  monthlySavingsVsLs: number;
}

export interface MigrationResult {
  annualGross: number;
  monthlyGross: number;
  baseline: MigrationPlatformRow;
  replacements: MigrationPlatformRow[];
  bestMor: MigrationPlatformRow;
  bestOverall: MigrationPlatformRow;
}

interface MigrationMeta {
  platformId: PlatformId;
  name: string;
  formulaSummary: string;
  taxModel: string;
  migrationEffort: "Easy" | "Moderate" | "Complex";
  compareHref: string;
}

export const T1_REPLACEMENTS: MigrationMeta[] = [
  {
    platformId: "creem",
    name: "Creem",
    formulaSummary: "3.9% + $0.40 all-in MoR",
    taxModel: "MoR Tax Handled",
    migrationEffort: "Easy",
    compareHref: "/compare/creem-vs-paddle",
  },
  {
    platformId: "polar",
    name: "Polar.sh",
    formulaSummary: "5%→3.4% tiered MoR (+1.5% intl)",
    taxModel: "MoR Tax Handled",
    migrationEffort: "Easy",
    compareHref: "/compare/polar-vs-paddle",
  },
  {
    platformId: "dodo",
    name: "Dodo Payments",
    formulaSummary: "4% + $0.40 (+1.5% intl, +0.5% sub)",
    taxModel: "MoR Tax Handled",
    migrationEffort: "Easy",
    compareHref: "/compare/dodo-payments-vs-lemon-squeezy",
  },
  {
    platformId: "paddle",
    name: "Paddle",
    formulaSummary: "5% + $0.50 all-in (0% surcharges)",
    taxModel: "MoR Tax Handled",
    migrationEffort: "Moderate",
    compareHref: "/compare/lemon-squeezy-vs-paddle",
  },
  {
    platformId: "payhip",
    name: "Payhip",
    formulaSummary: "Auto Free 5% / Plus $29 / Pro $99 + card",
    taxModel: "EU/UK VAT Only",
    migrationEffort: "Easy",
    compareHref: "/payhip-fee-calculator",
  },
  {
    platformId: "stripe",
    name: "Stripe Direct",
    formulaSummary: "2.9% + $0.30 (+intl, Billing, Tax 0.5%)",
    taxModel: "Self-Managed Tax",
    migrationEffort: "Complex",
    compareHref: "/compare/stripe-vs-paddle",
  },
];

function evaluateBlendedPlatform(
  platformId: PlatformId,
  input: MigrationInput
): {
  annualGross: number;
  monthlyFee: number;
  annualFee: number;
  monthlyNet: number;
  annualNet: number;
  effectiveRatePct: number;
  appliedTierLabel?: string;
} {
  const price = Math.max(0.5, Number.isFinite(input.price) ? input.price : 29);
  const monthlySales = Math.max(
    1,
    Math.round(Number.isFinite(input.monthlySales) ? input.monthlySales : 1)
  );
  const intlW = Math.max(0, Math.min(100, Number(input.intlSharePct) || 0)) / 100;
  const rawPpW = Math.max(0, Math.min(100, Number(input.paypalSharePct) || 0)) / 100;
  const ppW = PLATFORM_SUPPORTS_PAYPAL[platformId] ? rawPpW : 0;

  const baseInput: Partial<CalculatorInput> = {
    price,
    monthlySales,
    isSubscription: Boolean(input.isSubscription),
    isNonUsdPayout: false,
    taxRatePct: 0,
    autoOptimizeTier: true,
    rateOverrides: input.rateOverrides,
    ...(platformId === "stripe"
      ? { stripeAddons: { billing: Boolean(input.isSubscription), taxBasic: true } }
      : {}),
  };

  const corners: Array<{ weight: number; isInternational: boolean; paymentMethod: "card" | "paypal" }> = (
    [
      { weight: (1 - intlW) * (1 - ppW), isInternational: false, paymentMethod: "card" as const },
      { weight: intlW * (1 - ppW), isInternational: true, paymentMethod: "card" as const },
      { weight: (1 - intlW) * ppW, isInternational: false, paymentMethod: "paypal" as const },
      { weight: intlW * ppW, isInternational: true, paymentMethod: "paypal" as const },
    ]
  ).filter((c) => c.weight > 1e-9);

  let monthlyFee = 0;
  let monthlyNet = 0;
  let annualGross = 0;
  let appliedTierLabel: string | undefined;

  for (const corner of corners) {
    const res = calculatePlatformFee(platformId, {
      ...baseInput,
      isInternational: corner.isInternational,
      paymentMethod: corner.paymentMethod,
    });
    monthlyFee += res.totalMonthlyFee * corner.weight;
    monthlyNet += res.monthlyNet * corner.weight;
    annualGross = res.annualGross;
    if (!appliedTierLabel && res.appliedTierLabel) {
      appliedTierLabel = res.appliedTierLabel;
    }
  }

  const roundedMonthlyFee = roundToCent(monthlyFee);
  const roundedAnnualFee = roundToCent(roundedMonthlyFee * 12);
  const roundedMonthlyNet = roundToCent(monthlyNet);
  const roundedAnnualNet = roundToCent(roundedMonthlyNet * 12);
  const effectiveRatePct =
    annualGross > 0 ? roundToCent((roundedAnnualFee / annualGross) * 100) : 0;

  return {
    annualGross,
    monthlyFee: roundedMonthlyFee,
    annualFee: roundedAnnualFee,
    monthlyNet: roundedMonthlyNet,
    annualNet: roundedAnnualNet,
    effectiveRatePct,
    appliedTierLabel,
  };
}

export function computeLemonSqueezyMigration(input: MigrationInput): MigrationResult {
  const lsCalc = evaluateBlendedPlatform("lemon-squeezy", input);
  const baseline: MigrationPlatformRow = {
    platformId: "lemon-squeezy",
    name: "Lemon Squeezy",
    formulaSummary: "5% + $0.50 (+1.5% intl, +1.5% PayPal, +0.5% sub)",
    taxModel: "Ends Mar 2027",
    isMor: true,
    migrationEffort: "Current",
    compareHref: "/lemon-squeezy-fee-calculator",
    ...lsCalc,
    savingsVsLs: 0,
    monthlySavingsVsLs: 0,
  };

  const replacements: MigrationPlatformRow[] = T1_REPLACEMENTS.map((meta) => {
    const calc = evaluateBlendedPlatform(meta.platformId, input);
    const savingsVsLs = roundToCent(calc.annualNet - baseline.annualNet);
    const monthlySavingsVsLs = roundToCent(calc.monthlyNet - baseline.monthlyNet);
    return {
      platformId: meta.platformId,
      name: meta.name,
      formulaSummary: calc.appliedTierLabel
        ? `${meta.formulaSummary} · ${calc.appliedTierLabel}`
        : meta.formulaSummary,
      taxModel: meta.taxModel,
      isMor: PLATFORM_IS_MOR[meta.platformId],
      migrationEffort: meta.migrationEffort,
      compareHref: meta.compareHref,
      ...calc,
      savingsVsLs,
      monthlySavingsVsLs,
    };
  }).sort((a, b) => b.savingsVsLs - a.savingsVsLs);

  const bestMor = replacements.find((r) => r.isMor) ?? replacements[0];
  const bestOverall = replacements[0];

  return {
    annualGross: baseline.annualGross,
    monthlyGross: roundToCent(baseline.annualGross / 12),
    baseline,
    replacements,
    bestMor,
    bestOverall,
  };
}

/* ========================================================================== */
/* T2: CREATOR SPONSORSHIP & UGC RATE CALCULATOR                              */
/* ========================================================================== */

export type SponsorPlatform =
  | "youtube"
  | "tiktok"
  | "instagram"
  | "newsletter"
  | "podcast"
  | "ugc";

export type SponsorNiche = "finance" | "tech" | "business" | "lifestyle";
export type SponsorDeliverable = "dedicated" | "midroll" | "short";
export type UsageRightsRate = 0 | 0.3 | 0.6 | 1.0;
export type ExclusivityRate = 0 | 0.25 | 0.5;

export interface SponsorshipInput {
  platform: SponsorPlatform;
  volume: number;
  niche: SponsorNiche;
  deliverable: SponsorDeliverable;
  usage: UsageRightsRate;
  exclusivity: ExclusivityRate;
  rush: boolean;
}

export interface SponsorshipResult {
  base: number;
  usageAmt: number;
  exclusivityAmt: number;
  rushAmt: number;
  recommended: number;
  floor: number;
  anchor: number;
  paypalLoss: number;
  effectiveCpm: number;
}

export const SPONSOR_NICHE_CPM: Record<SponsorNiche, number> = {
  finance: 55,
  tech: 38,
  business: 34,
  lifestyle: 22,
};

export const SPONSOR_NICHE_LABELS: Record<SponsorNiche, string> = {
  finance: "Finance & SaaS",
  tech: "Tech & Dev",
  business: "Business & Career",
  lifestyle: "Lifestyle & Gaming",
};

export const SPONSOR_DELIVERABLE_MULT: Record<SponsorDeliverable, number> = {
  dedicated: 1.4,
  midroll: 1.0,
  short: 0.65,
};

export const SPONSOR_PLATFORM_FACTOR: Record<SponsorPlatform, number> = {
  youtube: 1.0,
  tiktok: 0.65,
  instagram: 0.85,
  newsletter: 0.45, // Models ~45% average newsletter open rate
  podcast: 1.1,
  ugc: 1.0,
};

export const SPONSOR_PLATFORM_LABELS: Record<SponsorPlatform, string> = {
  youtube: "YouTube",
  tiktok: "TikTok & Reels",
  instagram: "Instagram",
  newsletter: "Newsletter",
  podcast: "Podcast",
  ugc: "UGC Video Pack",
};

export const UGC_PER_VIDEO_BASE: Record<SponsorNiche, number> = {
  finance: 450,
  tech: 380,
  business: 350,
  lifestyle: 280,
};

export function computeSponsorshipRate(input: SponsorshipInput): SponsorshipResult {
  const volume = Math.max(1, Number.isFinite(input.volume) ? input.volume : 1);
  const cpm = SPONSOR_NICHE_CPM[input.niche] ?? 38;
  const delivMult = SPONSOR_DELIVERABLE_MULT[input.deliverable] ?? 1.0;

  let rawBase = 0;
  if (input.platform === "ugc") {
    const perVideo = UGC_PER_VIDEO_BASE[input.niche] ?? 350;
    rawBase = volume * perVideo * delivMult;
  } else {
    const effectiveImpressions = volume * (SPONSOR_PLATFORM_FACTOR[input.platform] ?? 1.0);
    rawBase = (effectiveImpressions / 1000) * cpm * delivMult;
  }

  const base = Math.max(100, Math.round(rawBase));
  const usageAmt = Math.round(base * (input.usage || 0));
  const exclusivityAmt = Math.round(base * (input.exclusivity || 0));
  const rushAmt = input.rush ? Math.round(base * 0.25) : 0;
  const recommended = base + usageAmt + exclusivityAmt + rushAmt;
  const floor = Math.round(recommended * 0.85);
  const anchor = Math.round(recommended * 1.25);
  const paypalLoss = roundToCent(recommended * 0.0349 + 0.49);
  const effectiveCpm =
    input.platform === "ugc"
      ? roundToCent(recommended / volume)
      : roundToCent((recommended / Math.max(1, volume)) * 1000);

  return {
    base,
    usageAmt,
    exclusivityAmt,
    rushAmt,
    recommended,
    floor,
    anchor,
    paypalLoss,
    effectiveCpm,
  };
}

/* ========================================================================== */
/* T3: CREATOR INVOICE GENERATOR + EXACT CENT-VERIFIED REVERSE FEE GROSS-UP   */
/* ========================================================================== */

export type InvoiceChannelId = "paypal" | "stripe" | "stripe_intl" | "wise";

export interface InvoiceChannelSpec {
  id: InvoiceChannelId;
  label: string;
  shortLabel: string;
  pct: number;
  fixed: number;
}

export const INVOICE_CHANNELS: Record<InvoiceChannelId, InvoiceChannelSpec> = {
  paypal: {
    id: "paypal",
    label: "PayPal Business (3.49% + $0.49)",
    shortLabel: "PayPal",
    pct: 0.0349,
    fixed: 0.49,
  },
  stripe: {
    id: "stripe",
    label: "Stripe Card (2.90% + $0.30)",
    shortLabel: "Stripe",
    pct: 0.029,
    fixed: 0.3,
  },
  stripe_intl: {
    id: "stripe_intl",
    label: "Stripe Intl Card (4.40% + $0.30)",
    shortLabel: "Stripe Intl",
    pct: 0.044,
    fixed: 0.3,
  },
  wise: {
    id: "wise",
    label: "Wise / ACH Bank Transfer ($0)",
    shortLabel: "Wise / ACH",
    pct: 0,
    fixed: 0,
  },
};

export interface InvoiceLineItem {
  id: string;
  description: string;
  qty: number;
  rate: number;
}

export interface ReverseGrossUpResult {
  targetNet: number;
  grossTotal: number;
  feePassOn: number;
  processorFeeOnGross: number;
  verifiedNetAfterFee: number;
}

/**
 * Exact cent-verified reverse fee gross-up:
 * Finds the exact invoice gross amount (in cents) such that
 *   grossTotal - roundToCent(grossTotal * pct + fixed) === targetNet
 */
export function computeReverseGrossUp(
  rawTargetNet: number,
  channelId: InvoiceChannelId
): ReverseGrossUpResult {
  const targetNet = roundToCent(Math.max(0, Number.isFinite(rawTargetNet) ? rawTargetNet : 0));
  const ch = INVOICE_CHANNELS[channelId] ?? INVOICE_CHANNELS.paypal;

  if (targetNet <= 0 || (ch.pct === 0 && ch.fixed === 0)) {
    return {
      targetNet,
      grossTotal: targetNet,
      feePassOn: 0,
      processorFeeOnGross: 0,
      verifiedNetAfterFee: targetNet,
    };
  }

  const approxGross = roundToCent((targetNet + ch.fixed) / (1 - ch.pct));
  const calcFee = (gross: number) => roundToCent(gross * ch.pct + ch.fixed);

  // Search a tight +/- 5 cent neighborhood to guarantee exact cent-level equality
  let bestGross = approxGross;
  let foundExact = false;
  for (let deltaCents = -5; deltaCents <= 5; deltaCents++) {
    const candidate = roundToCent(approxGross + deltaCents / 100);
    if (candidate < targetNet) continue;
    const fee = calcFee(candidate);
    const net = roundToCent(candidate - fee);
    if (Math.abs(net - targetNet) < 0.0001) {
      bestGross = candidate;
      foundExact = true;
      break;
    }
  }

  if (!foundExact) {
    // Fallback: smallest cent amount whose net >= targetNet
    let candidate = Math.max(targetNet, roundToCent(approxGross - 0.05));
    while (roundToCent(candidate - calcFee(candidate)) < targetNet) {
      candidate = roundToCent(candidate + 0.01);
    }
    bestGross = candidate;
  }

  const processorFeeOnGross = calcFee(bestGross);
  const feePassOn = roundToCent(bestGross - targetNet);
  const verifiedNetAfterFee = roundToCent(bestGross - processorFeeOnGross);

  return {
    targetNet,
    grossTotal: bestGross,
    feePassOn,
    processorFeeOnGross,
    verifiedNetAfterFee,
  };
}

export interface InvoiceComputation {
  channel: InvoiceChannelSpec;
  subtotal: number;
  taxAmt: number;
  targetNet: number;
  feePassOn: number;
  totalDue: number;
  verifiedNetAfterFee: number;
  rawFeeIfAbsorbed: number;
  annualFeeDrag24: number;
}

export function computeInvoiceTotals(params: {
  items: InvoiceLineItem[];
  taxPct: number;
  grossUp: boolean;
  channelId: InvoiceChannelId;
}): InvoiceComputation {
  const channel = INVOICE_CHANNELS[params.channelId] ?? INVOICE_CHANNELS.paypal;
  const subtotal = roundToCent(
    params.items.reduce((sum, item) => {
      const q = Math.max(0, Number.isFinite(item.qty) ? item.qty : 0);
      const r = Math.max(0, Number.isFinite(item.rate) ? item.rate : 0);
      return sum + q * r;
    }, 0)
  );
  const safeTaxPct = Math.max(0, Math.min(50, Number.isFinite(params.taxPct) ? params.taxPct : 0));
  const taxAmt = roundToCent(subtotal * (safeTaxPct / 100));
  const targetNet = roundToCent(subtotal + taxAmt);

  const rawFeeIfAbsorbed =
    targetNet > 0 && (channel.pct > 0 || channel.fixed > 0)
      ? roundToCent(targetNet * channel.pct + channel.fixed)
      : 0;

  if (params.grossUp && targetNet > 0 && (channel.pct > 0 || channel.fixed > 0)) {
    const rev = computeReverseGrossUp(targetNet, channel.id);
    return {
      channel,
      subtotal,
      taxAmt,
      targetNet,
      feePassOn: rev.feePassOn,
      totalDue: rev.grossTotal,
      verifiedNetAfterFee: rev.verifiedNetAfterFee,
      rawFeeIfAbsorbed,
      annualFeeDrag24: roundToCent(rawFeeIfAbsorbed * 24),
    };
  }

  return {
    channel,
    subtotal,
    taxAmt,
    targetNet,
    feePassOn: 0,
    totalDue: targetNet,
    verifiedNetAfterFee: roundToCent(targetNet - rawFeeIfAbsorbed),
    rawFeeIfAbsorbed,
    annualFeeDrag24: roundToCent(rawFeeIfAbsorbed * 24),
  };
}
