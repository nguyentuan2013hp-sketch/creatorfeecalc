import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import http from "node:http";
import os from "node:os";
import path from "node:path";
import { execFileSync, spawn } from "node:child_process";
import {
  calculateBreakEvenCrossover,
  calculatePlatformFee,
  calculateReversePrice,
  comparePlatforms,
  ALL_PLATFORM_IDS,
  FEE_SCHEDULE_VERIFIED_DATE,
} from "../src/lib/fees.ts";
import { PLATFORMS } from "../src/data/platforms.ts";
import {
  SUPPORTED_LOCALES,
  NON_DEFAULT_LOCALES,
  INDEXED_LOCALES,
  isIndexedLocale,
  LOCALE_META,
  getLocaleFromPathname,
  stripLocalePrefix,
  localizePath,
  buildCanonicalUrl,
  buildAlternates,
} from "../src/lib/locales.ts";
import { COMPARISONS } from "../src/data/comparisons.ts";
import {
  getHomeSeo,
  getTrustSeo,
  getLocalizedPlatform,
  getLocalizedComparison,
} from "../src/data/locales/index.ts";
import { localizeFeeResult } from "../src/data/locales/feesI18n.ts";
import { parsePriceInput, parseSalesInput } from "../src/lib/inputValidation.ts";
import {
  formatAchIntlConflictNotice,
  formatFilterMorBtn,
  formatHubMobileEditInputs,
  formatHubMobileResultsJump,
  formatHubNonMorWarning,
  formatHubReverseLabels,
  formatHubReverseShareHeader,
  formatHubReverseShareLine,
  formatHubTaxFormulaNote,
  formatHubTaxStripLine,
  formatLemonSqueezySunsetBanner,
  formatLocalInputUsdEquiv,
  formatNegativeNetNotice,
  formatPriceValidationHint,
  formatSalesValidationHint,
  formatSunsetShortBadge,
  formatTurnOffIntlBtn,
  formatCompareReverseHeader,
  formatCompareReverseWinnerDiff,
  formatCompareReverseBadge,
  formatCreemQuickTableBadge,
  formatNotFoundCopy,
  formatStartWithCta,
  formatSwitchAndSaveCta,
  formatTryAltCta,
  formatTableTopStartCta,
  formatPartnerDisclosure,
  formatProReportCopy,
} from "../src/data/locales/formatters.ts";
import {
  PRO_REPORT_WAITLIST_VALUE,
  isValidWaitlistEmail,
  buildProReportEventPayload,
} from "../src/lib/proReport.ts";
import { TRUST_COPY } from "../src/data/locales/trust.ts";
import { buildCalcHref, parseCalcSearchParams } from "../src/lib/queryParams.ts";
import { buildLocalQuickPrices } from "../src/lib/currencyUtils.ts";
import { matchesPlatformSearch } from "../src/lib/platformSearch.ts";
import { resolveMonetizationMode } from "../src/lib/monetization.ts";
import { rewriteAffiliateAnchor } from "../src/lib/affiliateRewrite.ts";
import {
  buildIndexNowPayload,
  extractUrlsFromSitemap,
  runSubmitIndexNow,
} from "../scripts/submit-indexnow.mjs";


test("Stripe direct domestic $50 sale => $1.75 fee, $48.25 net", () => {
  const res = calculatePlatformFee("stripe", { price: 50, monthlySales: 10 });
  assert.equal(res.totalFeePerSale, 1.75);
  assert.equal(res.netPerSale, 48.25);
  assert.equal(res.effectiveRatePct, 3.5);
});

test("Creem flat MoR $100 sale stays 3.9% + $0.40 even on intl subscription", () => {
  const res = calculatePlatformFee("creem", {
    price: 100,
    monthlySales: 10,
    isInternational: true,
    isSubscription: true,
  });
  assert.equal(res.totalFeePerSale, 4.3);
  assert.equal(res.netPerSale, 95.7);
});

test("Dodo Payments $100 sale stacks intl + subscription + PayPal accurately", () => {
  const domestic = calculatePlatformFee("dodo", { price: 100, monthlySales: 10 });
  assert.equal(domestic.totalFeePerSale, 4.4);
  assert.equal(domestic.netPerSale, 95.6);

  const stacked = calculatePlatformFee("dodo", {
    price: 100,
    monthlySales: 10,
    isInternational: true,
    isSubscription: true,
    paymentMethod: "paypal",
  });
  // 4% + 1.5% + 0.5% + 3% = 9.0% + $0.40 = $9.40
  assert.equal(stacked.totalFeePerSale, 9.4);
  assert.equal(stacked.netPerSale, 90.6);
});

test("Stan Store Creator $29/mo + Stripe 2.9%+$0.30 (0% platform cut)", () => {
  const res = calculatePlatformFee("stan-store", {
    price: 50,
    monthlySales: 20, // $1,000/mo gross
    stanTier: "creator",
  });
  // Fixed: $29; Stripe: 2.9% of $1000 ($29) + $0.30*20 ($6) = $35 => total $64/mo => $3.20/sale
  assert.equal(res.totalMonthlyFee, 64);
  assert.equal(res.totalFeePerSale, 3.2);
  assert.equal(res.netPerSale, 46.8);
});

test("Buy Me a Coffee 5% + Stripe + 0.5% payout vs supporter-covers-fee", () => {
  const standard = calculatePlatformFee("buymeacoffee", {
    price: 20,
    monthlySales: 10,
  });
  // 5% ($1.00) + 2.9%+$0.30 ($0.88) + 0.5% ($0.10) = $1.98
  assert.equal(standard.totalFeePerSale, 1.98);
  assert.equal(standard.netPerSale, 18.02);

  const supporterPaid = calculatePlatformFee("buymeacoffee", {
    price: 20,
    monthlySales: 10,
    bmacSupporterCoversFee: true,
  });
  // Only 5% platform fee ($1.00)
  assert.equal(supporterPaid.totalFeePerSale, 1.0);
  assert.equal(supporterPaid.netPerSale, 19.0);
});

test("PayPal Checkout vs Advanced Card + cross-border surcharge", () => {
  const checkout = calculatePlatformFee("paypal", {
    price: 100,
    monthlySales: 10,
    paypalMode: "checkout",
  });
  // 3.49% + $0.49 = $3.98
  assert.equal(checkout.totalFeePerSale, 3.98);
  assert.equal(checkout.netPerSale, 96.02);

  const advancedIntl = calculatePlatformFee("paypal", {
    price: 100,
    monthlySales: 10,
    paypalMode: "advanced",
    isInternational: true,
  });
  // 2.89% + 1.5% = 4.39% + $0.29 = $4.68
  assert.equal(advancedIntl.totalFeePerSale, 4.68);
  assert.equal(advancedIntl.netPerSale, 95.32);
});

test("Polar Starter $50 domestic sale => $3.00 fee, $47.00 net", () => {
  const res = calculatePlatformFee("polar", {
    price: 50,
    monthlySales: 10,
    polarTier: "starter",
  });
  assert.equal(res.totalFeePerSale, 3.0);
  assert.equal(res.netPerSale, 47.0);
});

test("Polar Pro break-even recommendation above $1,379/mo", () => {
  const res = calculatePlatformFee("polar", {
    price: 50,
    monthlySales: 60, // $3,000/mo
    polarTier: "starter",
  });
  assert.ok(res.recommendedUpgrade && res.recommendedUpgrade.includes("Polar Pro"));
});

test("Payhip Free $50 domestic card => $4.25 fee, $45.75 net", () => {
  const res = calculatePlatformFee("payhip", {
    price: 50,
    monthlySales: 10,
    payhipTier: "free",
  });
  assert.equal(res.totalFeePerSale, 4.25);
  assert.equal(res.netPerSale, 45.75);
});

test("Payhip Plus beats Free past ~$967/mo and Pro beats Plus past $3,500/mo", () => {
  const mid = calculatePlatformFee("payhip", {
    price: 50,
    monthlySales: 30, // $1,500/mo
    payhipTier: "free",
  });
  assert.ok(mid.recommendedUpgrade && mid.recommendedUpgrade.includes("Payhip Plus"));

  const high = calculatePlatformFee("payhip", {
    price: 50,
    monthlySales: 100, // $5,000/mo
    payhipTier: "plus",
  });
  assert.ok(high.recommendedUpgrade && high.recommendedUpgrade.includes("Payhip Pro"));
});

test("Lemon Squeezy stacks intl + PayPal + subscription up to 8.5% + $0.50", () => {
  const res = calculatePlatformFee("lemon-squeezy", {
    price: 100,
    monthlySales: 10,
    paymentMethod: "paypal",
    isInternational: true,
    isSubscription: true,
  });
  assert.equal(res.totalFeePerSale, 9.0);
  assert.equal(res.netPerSale, 91.0);
});

test("Paddle stays 5% + $0.50 regardless of intl card or subscription", () => {
  const res = calculatePlatformFee("paddle", {
    price: 100,
    monthlySales: 10,
    isInternational: true,
    isSubscription: true,
    isNonUsdPayout: false,
  });
  assert.equal(res.totalFeePerSale, 5.5);
  assert.equal(res.netPerSale, 94.5);
});

test("Gumroad Direct vs Discover & $20k volume discount", () => {
  const direct = calculatePlatformFee("gumroad", {
    price: 100,
    monthlySales: 10,
    gumroadChannel: "direct",
  });
  // 10% + $0.50 = $10.50; Stripe 2.9% + $0.30 = $3.20 => total $13.70
  assert.equal(direct.totalFeePerSale, 13.7);

  const discover = calculatePlatformFee("gumroad", {
    price: 100,
    monthlySales: 10,
    gumroadChannel: "discover",
  });
  assert.equal(discover.totalFeePerSale, 30.0);
  assert.equal(discover.netPerSale, 70.0);

  const highVol = calculatePlatformFee("gumroad", {
    price: 100,
    monthlySales: 300,
    gumroadChannel: "direct",
  });
  assert.equal(highVol.platformFeePerSale, 8.83);
});

test("Substack web totals 13.6% + $0.30", () => {
  const res = calculatePlatformFee("substack", {
    price: 10,
    monthlySales: 100,
    paymentMethod: "card",
  });
  assert.equal(res.totalFeePerSale, 1.66);
  assert.equal(res.netPerSale, 8.34);
});

test("Ko-fi Gold break-even at $240/mo", () => {
  const res = calculatePlatformFee("kofi", {
    price: 20,
    monthlySales: 20, // $400/mo
    kofiMode: "standard",
  });
  assert.ok(res.recommendedUpgrade && res.recommendedUpgrade.includes("Ko-fi Gold"));
});

test("Patreon $3 pledge applies 2.9%+$0.30 on Standard vs 5%+$0.10 on Legacy plans", () => {
  const std = calculatePlatformFee("patreon", {
    price: 3,
    monthlySales: 10,
    patreonTier: "standard",
    paymentMethod: "card",
  });
  // 10% ($0.30) + 2.9%+$0.30 ($0.387) = $0.687/sale => $6.87/mo => $0.69/sale, $2.31 net
  assert.equal(std.totalMonthlyFee, 6.87);
  assert.equal(std.totalFeePerSale, 0.69);
  assert.equal(std.netPerSale, 2.31);
  assert.ok(std.notes.some((n) => n.includes("only apply to Legacy plans")));

  const founders = calculatePlatformFee("patreon", {
    price: 3,
    monthlySales: 10,
    patreonTier: "legacy-founders",
    paymentMethod: "card",
  });
  // 5% ($0.15) + 5%+$0.10 ($0.25) = $0.40/sale => $2.60 net
  assert.equal(founders.totalFeePerSale, 0.4);
  assert.equal(founders.netPerSale, 2.6);

  const pro = calculatePlatformFee("patreon", {
    price: 3,
    monthlySales: 10,
    patreonTier: "legacy-pro",
    paymentMethod: "card",
  });
  // 8% ($0.24) + 5%+$0.10 ($0.25) = $0.49/sale => $2.51 net
  assert.equal(pro.totalFeePerSale, 0.49);
  assert.equal(pro.netPerSale, 2.51);
});

test("Negative net calculation preserves true loss instead of clamping to zero", () => {
  const res = calculatePlatformFee("gumroad", {
    price: 0.5,
    monthlySales: 10,
    taxRatePct: 21,
    taxPricingMode: "inclusive",
    gumroadChannel: "direct",
  });
  assert.ok(res.netPerSale < 0, `Expected negative netPerSale, got ${res.netPerSale}`);
  assert.ok(res.monthlyNet < 0, `Expected negative monthlyNet, got ${res.monthlyNet}`);
  assert.ok(res.annualNet < 0, `Expected negative annualNet, got ${res.annualNet}`);
});

test("Reverse pricing guarantees netPerSale >= targetNetPerSale on all 15 platforms", () => {
  assert.equal(ALL_PLATFORM_IDS.length, 15);
  for (const id of ALL_PLATFORM_IDS) {
    const target = 29;
    const { requiredPrice, result } = calculateReversePrice(id, target, {
      monthlySales: 25,
    });
    assert.ok(
      result.netPerSale >= target,
      `${id}: net ${result.netPerSale} should be >= ${target} at requiredPrice ${requiredPrice}`
    );
    assert.ok(
      result.netPerSale <= target + 0.05,
      `${id}: net ${result.netPerSale} should be tightly bounded near ${target}`
    );
  }
});

test("comparePlatforms ranks highest annualNet first across all 15 platforms", () => {
  const ranked = comparePlatforms(ALL_PLATFORM_IDS, { price: 29, monthlySales: 50 });
  assert.equal(ranked.length, 15);
  for (let i = 1; i < ranked.length; i++) {
    assert.ok(ranked[i - 1].annualNet >= ranked[i].annualNet);
  }
});

test("autoOptimizeTier upgrades Polar, Payhip, and Ko-fi above break-even", () => {
  const polarOpt = calculatePlatformFee("polar", { price: 29, monthlySales: 100, autoOptimizeTier: true });
  const polarStarter = calculatePlatformFee("polar", { price: 29, monthlySales: 100, autoOptimizeTier: false });
  assert.ok(polarOpt.annualNet > polarStarter.annualNet);
  assert.ok(polarOpt.appliedTierLabel && polarOpt.appliedTierLabel.includes("Pro"));

  const payhipOpt = calculatePlatformFee("payhip", { price: 29, monthlySales: 100, autoOptimizeTier: true });
  const payhipFree = calculatePlatformFee("payhip", { price: 29, monthlySales: 100, autoOptimizeTier: false });
  assert.ok(payhipOpt.annualNet > payhipFree.annualNet);
  assert.ok(payhipOpt.appliedTierLabel && payhipOpt.appliedTierLabel.includes("Plus"));

  const kofiOpt = calculatePlatformFee("kofi", { price: 29, monthlySales: 100, autoOptimizeTier: true });
  const kofiStd = calculatePlatformFee("kofi", { price: 29, monthlySales: 100, autoOptimizeTier: false });
  assert.ok(kofiOpt.annualNet > kofiStd.annualNet);
  assert.ok(kofiOpt.appliedTierLabel && kofiOpt.appliedTierLabel.includes("Gold"));
});

test("isNonUsdPayout increases fees consistently across all 15 platforms", () => {
  for (const id of ALL_PLATFORM_IDS) {
    const usd = calculatePlatformFee(id, { price: 50, monthlySales: 20, isNonUsdPayout: false });
    const fx = calculatePlatformFee(id, { price: 50, monthlySales: 20, isNonUsdPayout: true });
    assert.ok(
      fx.totalMonthlyFee > usd.totalMonthlyFee,
      `${id}: non-USD FX fee (${fx.totalMonthlyFee}) should exceed USD fee (${usd.totalMonthlyFee})`
    );
  }
});

test("supportsPayPal metadata accurately marks card-only vs PayPal-enabled platforms", () => {
  assert.equal(calculatePlatformFee("buymeacoffee", { price: 20, monthlySales: 10 }).supportsPayPal, false);
  assert.equal(calculatePlatformFee("stripe", { price: 20, monthlySales: 10 }).supportsPayPal, false);
  assert.equal(calculatePlatformFee("paddle", { price: 20, monthlySales: 10 }).supportsPayPal, true);
  assert.equal(calculatePlatformFee("kofi", { price: 20, monthlySales: 10 }).supportsPayPal, true);
});

test("Tax-exclusive EU 21% VAT applies MoR % fee on checkout total and remits tax", () => {
  const res = calculatePlatformFee("paddle", {
    price: 100,
    monthlySales: 10,
    taxRatePct: 21,
    taxPricingMode: "exclusive",
  });
  assert.equal(res.buyerPaysPerSale, 121.0);
  assert.equal(res.taxPerSale, 21.0);
  assert.equal(res.totalFeePerSale, 6.55);
  assert.equal(res.netPerSale, 93.45);
});

test("Tax-inclusive UK 20% VAT extracts tax from list price and adds tax breakdown line", () => {
  const res = calculatePlatformFee("stripe", {
    price: 120,
    monthlySales: 10,
    taxRatePct: 20,
    taxPricingMode: "inclusive",
  });
  assert.equal(res.buyerPaysPerSale, 120.0);
  assert.equal(res.taxPerSale, 20.0);
  assert.equal(res.totalFeePerSale, 3.78);
  assert.equal(res.netPerSale, 96.22);
  assert.ok(res.breakdown.some((b) => b.kind === "tax" && b.perSale === 20.0));
});

test("Reverse pricing accounts for 20% tax-inclusive VAT accurately", () => {
  const target = 50;
  for (const id of ["paddle", "stripe", "gumroad"]) {
    const { requiredPrice, result } = calculateReversePrice(id, target, {
      monthlySales: 20,
      taxRatePct: 20,
      taxPricingMode: "inclusive",
    });
    assert.ok(requiredPrice > target * 1.2, `${id}: requiredPrice ${requiredPrice} should cover 20% VAT + fees`);
    assert.ok(result.netPerSale >= target, `${id}: net ${result.netPerSale} should be >= ${target}`);
  }
});

test("Mixed checkout split blends Card/Apple Pay and PayPal accurately", () => {
  const res = calculatePlatformFee("lemon-squeezy", {
    price: 100,
    monthlySales: 10,
    paymentMethod: "mixed",
    paypalSharePct: 25,
  });
  assert.equal(res.totalMonthlyFee, 58.75);
  assert.equal(res.monthlyNet, 941.25);
  assert.ok(res.notes.some((n) => n.includes("75% Card / Apple Pay + 25% PayPal")));

  const stripeMix = calculatePlatformFee("stripe", {
    price: 50,
    monthlySales: 10,
    paymentMethod: "mixed",
    paypalSharePct: 30,
  });
  assert.equal(stripeMix.totalFeePerSale, 1.75);
  assert.ok(stripeMix.notes.some((n) => n.includes("does not support PayPal")));
});

test("US Bank ACH Direct Debit applies 0.8% with $5 cap on Stripe & Whop", () => {
  const stripe200 = calculatePlatformFee("stripe", {
    price: 200,
    monthlySales: 10,
    paymentMethod: "ach",
    isInternational: true,
  });
  assert.equal(stripe200.totalFeePerSale, 1.6);
  assert.equal(stripe200.netPerSale, 198.4);

  const stripe1000 = calculatePlatformFee("stripe", {
    price: 1000,
    monthlySales: 5,
    paymentMethod: "ach",
  });
  assert.equal(stripe1000.totalFeePerSale, 5.0);
  assert.equal(stripe1000.netPerSale, 995.0);

  const whop1000 = calculatePlatformFee("whop", {
    price: 1000,
    monthlySales: 5,
    paymentMethod: "ach",
    whopAddons: { fraudAnd3ds: true, billing: false, taxRemittance: false, gatedApp: false },
  });
  assert.equal(whop1000.totalFeePerSale, 5.0);
});

test("comparePlatforms ranks paymentMethod-supported platforms before unsupported ones", () => {
  const paypalRanked = comparePlatforms(ALL_PLATFORM_IDS, {
    price: 29,
    monthlySales: 100,
    paymentMethod: "paypal",
    autoOptimizeTier: true,
  });
  assert.equal(paypalRanked[0].supportsPayPal, true);
  let seenUnsupported = false;
  for (const r of paypalRanked) {
    if (!r.paymentMethodSupported) seenUnsupported = true;
    else assert.equal(seenUnsupported, false, "Supported PayPal platform should never appear below unsupported one");
  }

  const achRanked = comparePlatforms(ALL_PLATFORM_IDS, {
    price: 500,
    monthlySales: 10,
    paymentMethod: "ach",
  });
  assert.equal(achRanked[0].supportsAch, true);
  assert.equal(achRanked[0].platformId === "stripe" || achRanked[0].platformId === "whop", true);
});

test("rateOverrides from live /rates.json dynamically change calculated fees and reverse pricing", () => {
  // Override Paddle from 5% + $0.50 to 4.2% + $0.35 on a $100 x 10 sale
  const custom = calculatePlatformFee("paddle", {
    price: 100,
    monthlySales: 10,
    rateOverrides: {
      paddle: { basePct: 0.042, baseFixed: 0.35 },
    },
  });
  assert.equal(custom.totalFeePerSale, 4.55);
  assert.equal(custom.netPerSale, 95.45);
  assert.ok(custom.breakdown[0].label.includes("4.2% + $0.35"));

  // Reverse pricing respects live override too
  const rev = calculateReversePrice("paddle", 95.45, {
    monthlySales: 10,
    rateOverrides: {
      paddle: { basePct: 0.042, baseFixed: 0.35 },
    },
  });
  assert.equal(rev.requiredPrice, 100.0);
});

test("calculateBreakEvenCrossover finds exact monthly order tipping points", () => {
  // Gumroad Direct (10%+$0.50 + Stripe) vs Stan Store Creator ($29/mo + Stripe) at $29/sale
  // Difference is Gumroad's 10%+$0.50 ($3.40/sale) vs Stan's $29/mo fixed => 29 / 3.40 = 8.53 => 9 orders!
  const stanVsGum = calculateBreakEvenCrossover("stan-store", "gumroad", {
    price: 29,
    stanTier: "creator",
    gumroadChannel: "direct",
  });
  assert.equal(stanVsGum.hasCrossover, true);
  assert.equal(stanVsGum.lowVolumeWinner, "gumroad");
  assert.equal(stanVsGum.highVolumeWinner, "stan-store");
  assert.equal(stanVsGum.crossoverSales, 9);

  // Creem (3.9%+$0.40 + $7 min bank payout) vs Paddle (5%+$0.50) at $29/sale
  const creemVsPaddle = calculateBreakEvenCrossover("creem", "paddle", {
    price: 29,
    creemPayout: "bank",
  });
  assert.equal(creemVsPaddle.hasCrossover, true);
  assert.equal(creemVsPaddle.lowVolumeWinner, "paddle");
  assert.equal(creemVsPaddle.highVolumeWinner, "creem");
  assert.ok(creemVsPaddle.crossoverSales >= 10 && creemVsPaddle.crossoverSales <= 20);
});

test("Locale routing helpers handle root EN, prefixes, hashes, and alternates cleanly", () => {
  assert.equal(SUPPORTED_LOCALES.length, 7);
  assert.equal(NON_DEFAULT_LOCALES.length, 6);

  assert.equal(getLocaleFromPathname("/"), "en");
  assert.equal(getLocaleFromPathname("/paddle-fee-calculator"), "en");
  assert.equal(getLocaleFromPathname("/es"), "es");
  assert.equal(getLocaleFromPathname("/ja/paddle-fee-calculator"), "ja");
  assert.equal(getLocaleFromPathname("/zh/compare/creem-vs-paddle"), "zh");

  assert.equal(stripLocalePrefix("/es"), "/");
  assert.equal(stripLocalePrefix("/fr/methodology"), "/methodology");
  assert.equal(stripLocalePrefix("/paddle-fee-calculator"), "/paddle-fee-calculator");

  assert.equal(localizePath("/", "en"), "/");
  assert.equal(localizePath("/", "es"), "/es");
  assert.equal(localizePath("/paddle-fee-calculator?price=29", "ja"), "/ja/paddle-fee-calculator?price=29");
  assert.equal(localizePath("/es/#compare-all", "de"), "/de#compare-all");

  assert.deepEqual([...INDEXED_LOCALES], ["en"]);
  assert.equal(isIndexedLocale("en"), true);
  for (const loc of NON_DEFAULT_LOCALES) {
    assert.equal(isIndexedLocale(loc), false, `${loc} should be non-indexed while EN-only mode is active`);
  }

  assert.equal(buildCanonicalUrl("/", "https://www.creatorfeecalc.com"), "https://www.creatorfeecalc.com/");
  assert.equal(
    buildCanonicalUrl("/kofi-fee-calculator", "https://www.creatorfeecalc.com"),
    "https://www.creatorfeecalc.com/kofi-fee-calculator"
  );

  const enHomeAlt = buildAlternates("/", "en", "https://www.creatorfeecalc.com");
  assert.equal(enHomeAlt.canonical, "https://www.creatorfeecalc.com/");
  assert.equal(enHomeAlt.languages, undefined);

  const esHomeAlt = buildAlternates("/", "es", "https://www.creatorfeecalc.com");
  assert.equal(esHomeAlt.canonical, "https://www.creatorfeecalc.com/es");
  assert.equal(esHomeAlt.languages, undefined);

  const llmsTxt = fs.readFileSync(path.join(process.cwd(), "public/llms.txt"), "utf8");
  assert.ok(llmsTxt.includes("https://www.creatorfeecalc.com/"));
  assert.ok(llmsTxt.includes("https://www.creatorfeecalc.com/methodology"));
  assert.ok(llmsTxt.includes("https://www.creatorfeecalc.com/tools"));
  assert.ok(llmsTxt.includes("https://www.creatorfeecalc.com/tools/lemon-squeezy-migration-calculator"));
  assert.ok(llmsTxt.includes("https://www.creatorfeecalc.com/tools/sponsorship-rate-calculator"));
  assert.ok(llmsTxt.includes("https://www.creatorfeecalc.com/tools/creator-invoice-generator"));
  assert.ok(llmsTxt.includes("hello@creatorfeecalc.com"));
  assert.doesNotMatch(llmsTxt, /sites\.wuxiaoyu\.net|\.pages\.dev|workers\.dev/i);
  for (const id of ALL_PLATFORM_IDS) {
    assert.ok(
      llmsTxt.includes(`https://www.creatorfeecalc.com/${PLATFORMS[id].slug}`),
      `public/llms.txt missing platform URL for ${id}`
    );
  }
});

test("All 7 locales provide complete SEO, 15 platforms, 13 comparisons, and 5 trust pages without 2026", () => {
  assert.equal(COMPARISONS.length, 13);
  const trustTabs = ["methodology", "about", "contact", "privacy", "terms"];
  for (const locale of SUPPORTED_LOCALES) {
    assert.ok(LOCALE_META[locale]);
    const homeSeo = getHomeSeo(locale);
    assert.ok(homeSeo.title.length > 10 && homeSeo.description.length > 30);
    assert.ok(!homeSeo.title.includes("2026") && !homeSeo.description.includes("2026"), `${locale} home SEO contains 2026`);

    for (const tab of trustTabs) {
      const tSeo = getTrustSeo(tab, locale);
      assert.ok(tSeo.title.length > 5 && tSeo.description.length > 15);
      assert.ok(!tSeo.title.includes("2026") && !tSeo.description.includes("2026"));
    }

    for (const id of ALL_PLATFORM_IDS) {
      const plat = getLocalizedPlatform(id, locale);
      assert.ok(plat.seoTitle.length > 5, `${locale}/${id} missing seoTitle`);
      assert.ok(plat.seoDescription.length > 20, `${locale}/${id} missing seoDescription`);
      assert.ok(plat.faqs.length > 0, `${locale}/${id} missing faqs`);
      assert.ok(!plat.seoTitle.includes("2026") && !plat.seoDescription.includes("2026"));
      if (locale !== "en") {
        const enPlat = getLocalizedPlatform(id, "en");
        assert.notEqual(plat.heroSummary, enPlat.heroSummary, `${locale}/${id} heroSummary untranslated`);
      }
    }

    for (const comp of COMPARISONS) {
      const lc = getLocalizedComparison(comp.slug, locale);
      assert.ok(lc, `${locale}/${comp.slug} missing comparison`);
      assert.ok(lc.seoTitle.length > 5 && lc.seoDescription.length > 20);
      assert.ok(lc.faqs.length > 0);
      assert.ok(!lc.seoTitle.includes("2026") && !lc.seoDescription.includes("2026"));
      if (locale !== "en") {
        assert.notEqual(lc.verdictSummary, comp.verdictSummary, `${locale}/${comp.slug} verdict untranslated`);
      }
    }
  }
});

test("localizeFeeResult runs cleanly across all 7 locales and translates non-EN breakdown labels", () => {
  for (const locale of SUPPORTED_LOCALES) {
    for (const id of ALL_PLATFORM_IDS) {
      const base = calculatePlatformFee(id, {
        price: 50,
        monthlySales: 20,
        isInternational: true,
        isSubscription: true,
        taxRatePct: 20,
        taxPricingMode: "inclusive",
      });
      const localized = localizeFeeResult(base, locale);
      assert.equal(localized.breakdown.length, base.breakdown.length);
      if (locale !== "en" && base.breakdown.length > 0) {
        assert.notEqual(
          localized.breakdown.map((b) => b.label).join("|"),
          base.breakdown.map((b) => b.label).join("|"),
          `${locale}/${id} breakdown labels were not translated`
        );
      }
    }
  }
});

test("Lemon Squeezy shutdown notice and Patreon $3 Standard note localize across all 7 locales", () => {
  const lsBase = calculatePlatformFee("lemon-squeezy", { price: 29, monthlySales: 10 });
  const patreonBase = calculatePlatformFee("patreon", { price: 3, monthlySales: 10, patreonTier: "standard" });
  const patreonEn = localizeFeeResult(patreonBase, "en");
  const lsEn = localizeFeeResult(lsBase, "en");

  for (const locale of SUPPORTED_LOCALES) {
    const lsLoc = localizeFeeResult(lsBase, locale);
    const patLoc = localizeFeeResult(patreonBase, locale);
    assert.equal(lsLoc.notes.length, lsBase.notes.length);
    assert.equal(patLoc.notes.length, patreonBase.notes.length);
    if (locale !== "en") {
      assert.notEqual(lsLoc.notes[0], lsEn.notes[0], `${locale} Lemon Squeezy shutdown note not translated`);
      assert.notEqual(
        patLoc.notes[patLoc.notes.length - 1],
        patreonEn.notes[patreonEn.notes.length - 1],
        `${locale} Patreon $3 Standard note not translated`
      );
    }
  }
});

test("parsePriceInput validates min $0.50, accepts $9.99/$19.99 cents, and handles empty/zero/negative", () => {
  assert.deepEqual(parsePriceInput(""), { value: 0.5, issue: "empty", normalized: "0.50" });
  assert.deepEqual(parsePriceInput("0"), { value: 0.5, issue: "below_min", normalized: "0.50" });
  assert.deepEqual(parsePriceInput("-5"), { value: 0.5, issue: "below_min", normalized: "0.50" });
  assert.deepEqual(parsePriceInput("0.3"), { value: 0.5, issue: "below_min", normalized: "0.50" });
  assert.deepEqual(parsePriceInput("0.50"), { value: 0.5, issue: null, normalized: "0.50" });
  assert.deepEqual(parsePriceInput("9.99"), { value: 9.99, issue: null, normalized: "9.99" });
  assert.deepEqual(parsePriceInput("19.99"), { value: 19.99, issue: null, normalized: "19.99" });
  assert.deepEqual(parsePriceInput("19.999"), { value: 20, issue: "precision", normalized: "20" });
  assert.deepEqual(parsePriceInput("abc"), { value: 0.5, issue: "empty", normalized: "0.50" });
});

test("parseSalesInput rounds decimals, enforces min 1 order, and handles empty/zero/negative", () => {
  assert.deepEqual(parseSalesInput(""), { value: 1, issue: "empty", normalized: "1" });
  assert.deepEqual(parseSalesInput("0"), { value: 1, issue: "below_min", normalized: "1" });
  assert.deepEqual(parseSalesInput("-3"), { value: 1, issue: "below_min", normalized: "1" });
  assert.deepEqual(parseSalesInput("0.4"), { value: 1, issue: "below_min", normalized: "1" });
  assert.deepEqual(parseSalesInput("2.5"), { value: 3, issue: "non_integer", normalized: "3" });
  assert.deepEqual(parseSalesInput("2.4"), { value: 2, issue: "non_integer", normalized: "2" });
  assert.deepEqual(parseSalesInput("100"), { value: 100, issue: null, normalized: "100" });
});

test("calculateBreakEvenCrossover clamps price 0 and monthlySales 0 to 0.50 / 1 instead of defaults", () => {
  const res = calculateBreakEvenCrossover("stan-store", "gumroad", {
    price: 0,
    monthlySales: 0,
  });
  assert.ok(res.crossoverMonthlyGross === null || res.crossoverMonthlyGross < 100);
});

test("Validation hints are localized across all 7 locales without English fallback", () => {
  const priceIssues = ["empty", "below_min", "precision"];
  const salesIssues = ["empty", "below_min", "non_integer"];
  for (const locale of SUPPORTED_LOCALES) {
    for (const issue of priceIssues) {
      for (const adjusted of [false, true]) {
        const msg = formatPriceValidationHint(locale, issue, "0.50", adjusted);
        assert.ok(msg.length > 5);
        if (locale !== "en") {
          assert.notEqual(msg, formatPriceValidationHint("en", issue, "0.50", adjusted));
        }
      }
    }
    for (const issue of salesIssues) {
      for (const adjusted of [false, true]) {
        const msg = formatSalesValidationHint(locale, issue, "3", adjusted);
        assert.ok(msg.length > 5);
        if (locale !== "en") {
          assert.notEqual(msg, formatSalesValidationHint("en", issue, "3", adjusted));
        }
      }
    }
  }
});

test("matchesPlatformSearch supports punctuation-free queries and aliases across locales", () => {
  assert.equal(matchesPlatformSearch("kofi", "kofi", "en"), true);
  assert.equal(matchesPlatformSearch("kofi", "Ko-fi", "zh"), true);
  assert.equal(matchesPlatformSearch("lemon-squeezy", "lemonsqueezy", "en"), true);
  assert.equal(matchesPlatformSearch("buymeacoffee", "bmac", "en"), true);
  assert.equal(matchesPlatformSearch("polar", "polarsh", "de"), true);
  assert.equal(matchesPlatformSearch("creem", "mor", "en"), true);
  assert.equal(matchesPlatformSearch("stripe", "mor", "en"), false);
  assert.equal(matchesPlatformSearch("stripe", "self", "en"), true);
  assert.equal(matchesPlatformSearch("stripe", "自行报税", "zh"), true);
});

test("Whop surfaces Incl. $0.10 Radar/3DS label on card and localizes across all 7 locales", () => {
  const cardRes = calculatePlatformFee("whop", { price: 29, monthlySales: 100, paymentMethod: "card" });
  assert.equal(cardRes.appliedTierLabel, "Incl. $0.10 Radar/3DS");
  for (const locale of SUPPORTED_LOCALES) {
    const loc = localizeFeeResult(cardRes, locale);
    assert.ok(loc.appliedTierLabel && loc.appliedTierLabel.length > 3);
  }
  const achRes = calculatePlatformFee("whop", { price: 199, monthlySales: 20, paymentMethod: "ach" });
  assert.equal(achRes.appliedTierLabel, undefined);
});

test("New tax/MoR/ACH conflict formatters are localized across all 7 locales", () => {
  for (const locale of SUPPORTED_LOCALES) {
    const stripIncl = formatHubTaxStripLine({
      locale,
      taxRatePct: 21,
      taxPricingMode: "inclusive",
      taxMonthlyStr: "$503.31",
      secondaryAmountStr: "$2,396.69",
    });
    const stripExcl = formatHubTaxStripLine({
      locale,
      taxRatePct: 21,
      taxPricingMode: "exclusive",
      taxMonthlyStr: "$609.00",
      secondaryAmountStr: "$3,509.00",
    });
    const taxNote = formatHubTaxFormulaNote(locale);
    const nonMor = formatHubNonMorWarning(locale, "Ko-fi", "Creem");
    const morBtn = formatFilterMorBtn(locale);
    const achWarn = formatAchIntlConflictNotice(locale);
    const intlBtn = formatTurnOffIntlBtn(locale);

    for (const s of [stripIncl, stripExcl, taxNote, nonMor, morBtn, achWarn, intlBtn]) {
      assert.ok(s.length > 4);
    }
    if (locale !== "en") {
      assert.notEqual(taxNote, formatHubTaxFormulaNote("en"));
      assert.notEqual(nonMor, formatHubNonMorWarning("en", "Ko-fi", "Creem"));
      assert.notEqual(achWarn, formatAchIntlConflictNotice("en"));
    }
  }
});

test("Sunset, negative net, mobile jump, reverse hub, and FX formatters localize across all 7 locales", () => {
  for (const locale of SUPPORTED_LOCALES) {
    const badge = formatSunsetShortBadge(locale);
    const banner = formatLemonSqueezySunsetBanner(locale);
    const neg = formatNegativeNetNotice(locale, "$0.50", "$0.95");
    const jump = formatHubMobileResultsJump(locale, "Creem", "$1,384.70", false);
    const jumpRev = formatHubMobileResultsJump(locale, "Creem", "$30.63", true);
    const editBtn = formatHubMobileEditInputs(locale);
    const revLabels = formatHubReverseLabels(locale);
    const revHeader = formatHubReverseShareHeader({
      locale,
      targetNet: 29,
      sales: 25,
      taxRatePct: 0,
      taxPricingMode: "exclusive",
      fxNote: "",
    });
    const revLine = formatHubReverseShareLine({
      locale,
      index: 0,
      name: "Creem",
      tierSuffix: "",
      requiredPriceStr: "$30.63",
      effRateStr: "5.3%",
      localStr: "",
    });
    const localEq = formatLocalInputUsdEquiv(locale, "$29.00");

    assert.ok(badge.length > 3);
    assert.ok(banner.title.length > 5 && banner.body.length > 20 && banner.cta.length > 3);
    assert.ok(neg.title.length > 5 && neg.body.length > 15);
    assert.ok(jump.length > 10 && jumpRev.length > 10 && editBtn.length > 3);
    assert.ok(revLabels.targetNetLabel.length > 3 && revLabels.csvColRequired.length > 5);
    assert.ok(revHeader.length > 10 && revLine.length > 10 && localEq.length > 5);

    if (locale !== "en") {
      assert.notEqual(badge, formatSunsetShortBadge("en"));
      assert.notEqual(banner.title, formatLemonSqueezySunsetBanner("en").title);
      assert.notEqual(neg.title, formatNegativeNetNotice("en", "$0.50", "$0.95").title);
      assert.notEqual(jump, formatHubMobileResultsJump("en", "Creem", "$1,384.70", false));
      assert.notEqual(editBtn, formatHubMobileEditInputs("en"));
      assert.notEqual(revLabels.targetNetLabel, formatHubReverseLabels("en").targetNetLabel);
      assert.notEqual(localEq, formatLocalInputUsdEquiv("en", "$29.00"));
    }
  }
});

test("Cent-level accounting consistency holds across all 15 platforms and mixed checkout", () => {
  const round2 = (n) => Math.round((n + Number.EPSILON) * 100) / 100;
  for (const id of ALL_PLATFORM_IDS) {
    for (const paymentMethod of ["card", "mixed"]) {
      for (const taxPricingMode of ["exclusive", "inclusive"]) {
        const res = calculatePlatformFee(id, {
          price: 29.99,
          monthlySales: 17,
          paymentMethod,
          paypalSharePct: 30,
          isInternational: true,
          isSubscription: true,
          taxRatePct: taxPricingMode === "inclusive" ? 20 : 0,
          taxPricingMode,
          stanTier: "creator",
          creemPayout: "bank",
        });
        const taxDed = taxPricingMode === "inclusive" ? res.taxPerSale : 0;
        const expectedNet = round2(res.grossPerSale - res.totalFeePerSale - taxDed);
        assert.equal(
          res.netPerSale,
          expectedNet,
          `${id} (${paymentMethod}, ${taxPricingMode}): netPerSale ${res.netPerSale} !== ${expectedNet}`
        );
      }
    }
  }
});

test("Reverse pricing satisfies both per-sale and monthly net targets including amortized fixed fees", () => {
  const cases = [
    { id: "stan-store", target: 29, sales: 10, extra: { stanTier: "creator" } },
    { id: "creem", target: 29, sales: 10, extra: { creemPayout: "bank" } },
    { id: "polar", target: 50, sales: 15, extra: { polarTier: "pro" } },
    { id: "kofi", target: 15, sales: 5, extra: { kofiMode: "gold" } },
  ];
  for (const c of cases) {
    const { requiredPrice, result } = calculateReversePrice(c.id, c.target, {
      monthlySales: c.sales,
      ...c.extra,
    });
    const targetMonthly = Math.round((c.target * c.sales + Number.EPSILON) * 100) / 100;
    assert.ok(result.netPerSale >= c.target, `${c.id} netPerSale ${result.netPerSale} < ${c.target}`);
    assert.ok(result.monthlyNet >= targetMonthly, `${c.id} monthlyNet ${result.monthlyNet} < ${targetMonthly}`);
    if (requiredPrice > 0.5) {
      const below = calculatePlatformFee(c.id, {
        price: Number((requiredPrice - 0.01).toFixed(2)),
        monthlySales: c.sales,
        ...c.extra,
      });
      assert.ok(
        below.netPerSale < c.target || below.monthlyNet < targetMonthly,
        `${c.id} stepped-down price ${(requiredPrice - 0.01).toFixed(2)} still satisfied both targets`
      );
    }
  }
});

test("queryParams round-trips curIn and all platform-specific options cleanly", () => {
  const href = buildCalcHref("/gumroad-fee-calculator", {
    price: 49,
    sales: 30,
    pay: "mixed",
    pp: 35,
    intl: true,
    sub: false,
    fx: true,
    tax: 20,
    taxMode: "inclusive",
    cur: "JPY",
    curIn: "local",
    lang: "zh",
    mode: "reverse",
    explicitShare: true,
    gc: "discover",
    pt: "pro",
    pht: "plus",
    st: "max",
    pat: "legacy-pro-merch",
    km: "free-shop",
    ppm: "advanced",
    cp: "usdc",
    bmac: true,
    ios: 0.3,
    wf: false,
    wb: true,
    wt: true,
    wg: false,
    sb: true,
    stax: true,
  });
  assert.ok(href.startsWith("/zh/gumroad-fee-calculator?"));
  const parsed = parseCalcSearchParams(href.split("?")[1]);
  assert.equal(parsed.cur, "JPY");
  assert.equal(parsed.curIn, "local");
  assert.equal(parsed.mode, "reverse");
  assert.equal(parsed.gc, "discover");
  assert.equal(parsed.pt, "pro");
  assert.equal(parsed.pht, "plus");
  assert.equal(parsed.st, "max");
  assert.equal(parsed.pat, "legacy-pro-merch");
  assert.equal(parsed.km, "free-shop");
  assert.equal(parsed.ppm, "advanced");
  assert.equal(parsed.cp, "usdc");
  assert.equal(parsed.bmac, true);
  assert.equal(parsed.ios, 0.3);
  assert.equal(parsed.wf, false);
  assert.equal(parsed.wb, true);
  assert.equal(parsed.wt, true);
  assert.equal(parsed.wg, false);
  assert.equal(parsed.sb, true);
  assert.equal(parsed.stax, true);
});

test("buildLocalQuickPrices generates rounded local currency quick chips", () => {
  const jpy = buildLocalQuickPrices([9, 19, 29, 49], "¥", 159.24, 0);
  assert.equal(jpy.length, 4);
  assert.ok(jpy.every((item) => item.label.startsWith("¥") && Number(item.usdStr) >= 0.5));
  assert.equal(new Set(jpy.map((item) => item.localVal)).size, 4);

  const eur = buildLocalQuickPrices([9, 19, 29, 49], "€", 0.9125, 2);
  assert.equal(eur.length, 4);
  assert.ok(eur.every((item) => item.label.startsWith("€") && Number(item.usdStr) >= 0.5));
});

test("New compare reverse, Creem badge, 404, and contact copy formatters localize across all 7 locales", () => {
  for (const locale of SUPPORTED_LOCALES) {
    const revHead = formatCompareReverseHeader(locale, "$29.00", 50);
    const revDiff = formatCompareReverseWinnerDiff(locale, "Creem", "$0.40", "$30.63", "$31.03");
    const revBadge = formatCompareReverseBadge(locale);
    const creemBadge = formatCreemQuickTableBadge(locale, 50);
    const nf = formatNotFoundCopy(locale);
    const contact = TRUST_COPY[locale].contact;

    assert.ok(revHead.length > 5 && revDiff.length > 10 && revBadge.length > 3);
    assert.ok(creemBadge.includes("50") && creemBadge.length > 10);
    assert.ok(nf.seoTitle.length > 5 && nf.title.length > 5 && nf.ctaHome.length > 5);
    assert.ok(contact.copyEmail.length >= 2 && contact.copiedEmail.length >= 2);

    if (locale !== "en") {
      assert.notEqual(revBadge, formatCompareReverseBadge("en"));
      assert.notEqual(creemBadge, formatCreemQuickTableBadge("en", 50));
      assert.notEqual(nf.title, formatNotFoundCopy("en").title);
      assert.notEqual(contact.copyEmail, TRUST_COPY.en.contact.copyEmail);
    }
  }
});

test("Outbound CTA and Fake-door Pro Report copy localize across all 7 locales without Unlimited", () => {
  for (const locale of SUPPORTED_LOCALES) {
    const startCta = formatStartWithCta(locale, "Payhip");
    const switchFwd = formatSwitchAndSaveCta(locale, "Payhip", "$1,200", false);
    const switchRev = formatSwitchAndSaveCta(locale, "Payhip", "$1.40", true);
    const tryAlt = formatTryAltCta(locale, "Whop");
    const topStart = formatTableTopStartCta(locale);
    const disclosure = formatPartnerDisclosure(locale);
    const pro = formatProReportCopy(locale);

    assert.ok(startCta.includes("Payhip"));
    assert.ok(switchFwd.includes("Payhip") && switchFwd.includes("$1,200"));
    assert.ok(switchRev.includes("Payhip") && switchRev.includes("$1.40"));
    assert.ok(tryAlt.includes("Whop"));
    assert.ok(topStart.length >= 2);
    assert.ok(disclosure.length > 10);
    assert.ok(pro.buttonLabel.length > 5 && pro.priceTag.includes("$9"));
    assert.equal(pro.bullets.length, 3);

    const allProText = [
      pro.buttonLabel,
      pro.earlyAccessBadge,
      pro.title,
      pro.subtitle,
      pro.priceTag,
      pro.priceScope,
      ...pro.bullets,
      pro.successTitle,
      pro.successBody,
    ].join(" ");
    assert.ok(!/unlimited/i.test(allProText), `Unexpected "Unlimited" in ${locale} Pro Report copy`);

    if (locale !== "en") {
      assert.notEqual(startCta, formatStartWithCta("en", "Payhip"));
      assert.notEqual(switchFwd, formatSwitchAndSaveCta("en", "Payhip", "$1,200", false));
      assert.notEqual(tryAlt, formatTryAltCta("en", "Whop"));
      assert.notEqual(disclosure, formatPartnerDisclosure("en"));
      assert.notEqual(pro.buttonLabel, formatProReportCopy("en").buttonLabel);
    }
  }
});

test("Fake-door Pro Report validation and zero-PII telemetry payloads", () => {
  assert.equal(isValidWaitlistEmail("creator@example.com"), true);
  assert.equal(isValidWaitlistEmail("  alice+test@sub.domain.co  "), true);
  assert.equal(isValidWaitlistEmail(""), false);
  assert.equal(isValidWaitlistEmail("not-an-email"), false);
  assert.equal(isValidWaitlistEmail("user@domain"), false);

  const clickEv = buildProReportEventPayload("click", "hub");
  assert.deepEqual(clickEv, {
    eventName: "pro_report_click",
    params: { plat: "hub" },
  });

  const waitlistEv = buildProReportEventPayload("waitlist", "gumroad-vs-payhip");
  assert.deepEqual(waitlistEv, {
    eventName: "pro_report_waitlist",
    params: { plat: "gumroad-vs-payhip", val: PRO_REPORT_WAITLIST_VALUE },
  });
  assert.equal(PRO_REPORT_WAITLIST_VALUE, "annual_pdf_excel_9");

  // Ensure serialized payload never contains "@" or email keys
  const serialized = JSON.stringify(waitlistEv);
  assert.ok(!serialized.includes("@"));
  assert.ok(!serialized.includes("email"));
});

test("tracking.json preserves all 16 empty affiliateUrls and CTA/404 contracts hold", () => {
  const root = process.cwd();
  const tracking = JSON.parse(fs.readFileSync(path.join(root, "public/tracking.json"), "utf8"));
  const entries = Object.entries(tracking.affiliateUrls);
  assert.equal(entries.length, 16);
  for (const [partner, url] of entries) {
    assert.equal(url, "", `Expected empty affiliateUrl for ${partner}`);
  }

  assert.equal(tracking.waitlistEndpoint, "");
  assert.equal(tracking.proCheckoutUrl, "");

  // HubComparator: no internal <Link> should contain <ArrowUpRight
  const hubSrc = fs.readFileSync(path.join(root, "src/components/HubComparator.tsx"), "utf8");
  const internalLinkBlocks = hubSrc.match(/<Link[\s\S]*?<\/Link>/g) || [];
  for (const block of internalLinkBlocks) {
    assert.ok(
      !block.includes("ArrowUpRight"),
      `Internal <Link> in HubComparator.tsx must not use ArrowUpRight: ${block.slice(0, 120)}`
    );
  }
  assert.ok(hubSrc.includes('data-partner={bestRow.platformId}'));
  assert.ok(hubSrc.includes('data-partner={bestMorRow.platformId}'));
  assert.ok(hubSrc.includes('data-partner={row.platformId}'));
  // Bare official links default to rel="noopener noreferrer"; sponsored is added only on affiliate rewrite
  assert.ok(!hubSrc.includes('rel="noopener noreferrer sponsored"'));

  const analyticsSrc = fs.readFileSync(path.join(root, "src/lib/analytics.tsx"), "utf8");
  const affiliateRewriteSrc = fs.readFileSync(
    path.join(root, "src/lib/affiliateRewrite.ts"),
    "utf8"
  );
  assert.ok(affiliateRewriteSrc.includes('a.rel = "noopener noreferrer sponsored"'));
  assert.ok(affiliateRewriteSrc.includes('a.setAttribute("data-affiliate", "1")'));
  assert.ok(affiliateRewriteSrc.includes('a.getAttribute("data-monetization-sponsor") === "1"'));
  assert.ok(analyticsSrc.includes("rewriteAffiliateAnchor(a, affiliateUrls)"));
  assert.ok(analyticsSrc.includes('a.getAttribute("data-monetization-sponsor") === "1"'));
  assert.ok(analyticsSrc.includes('anchor.getAttribute("data-monetization-sponsor") === "1"'));
  assert.ok(analyticsSrc.includes('window.dataLayer?.push(arguments)'));
  assert.ok(analyticsSrc.includes('if (eventName === "outbound_click" && params.plat)'));

  // CompareCalculator & ComparePageView: data-partner + no double arrow
  const compCalcSrc = fs.readFileSync(path.join(root, "src/components/CompareCalculator.tsx"), "utf8");
  assert.ok(compCalcSrc.includes('data-partner={winnerMeta.id}'));
  assert.ok(compCalcSrc.includes('data-partner={meta.id}'));
  const compViewSrc = fs.readFileSync(path.join(root, "src/components/ComparePageView.tsx"), "utf8");
  assert.ok(!compViewSrc.includes("{openCalcLabel}\n                  <ArrowRight"));
  assert.ok(!compViewSrc.includes("{openCalcLabel}\r\n                  <ArrowRight"));

  // PlatformCalculator: alternatives outbound CTA has data-partner
  const platCalcSrc = fs.readFileSync(path.join(root, "src/components/PlatformCalculator.tsx"), "utf8");
  assert.ok(platCalcSrc.includes('data-partner={alt.platformId}'));
  assert.ok(platCalcSrc.includes('data-partner={platformId}'));

  // 404 metadata title does not duplicate brand suffix
  const notFoundSrc = fs.readFileSync(path.join(root, "src/app/not-found.tsx"), "utf8");
  assert.ok(!notFoundSrc.includes("| CreatorFeeCalc"));
});

test("4 new comparison pages exist across all 7 locales with bidirectional platform links and accurate fee math", () => {
  const expectedNew = [
    { slug: "stripe-vs-paypal", leftId: "stripe", rightId: "paypal" },
    { slug: "stripe-vs-paddle", leftId: "stripe", rightId: "paddle" },
    { slug: "whop-vs-gumroad", leftId: "whop", rightId: "gumroad" },
    { slug: "whop-vs-stan-store", leftId: "whop", rightId: "stan-store" },
  ];

  for (const spec of expectedNew) {
    const comp = COMPARISONS.find((c) => c.slug === spec.slug);
    assert.ok(comp, `Missing comparison ${spec.slug}`);
    assert.equal(comp.leftId, spec.leftId);
    assert.equal(comp.rightId, spec.rightId);
    assert.ok(comp.keyDifferences.length >= 4);
    assert.ok(comp.whenToPickLeft.length >= 2);
    assert.ok(comp.whenToPickRight.length >= 2);
    assert.ok(comp.faqs.length >= 2);

    // Bidirectional relatedComparisons links
    assert.ok(
      PLATFORMS[spec.leftId].relatedComparisons.includes(spec.slug),
      `${spec.leftId} missing relatedComparison ${spec.slug}`
    );
    assert.ok(
      PLATFORMS[spec.rightId].relatedComparisons.includes(spec.slug),
      `${spec.rightId} missing relatedComparison ${spec.slug}`
    );

    // All 7 locales have complete translations
    for (const locale of SUPPORTED_LOCALES) {
      const loc = getLocalizedComparison(spec.slug, locale);
      assert.ok(loc, `Missing ${locale} localization for ${spec.slug}`);
      assert.ok(loc.title.length > 5);
      assert.ok(loc.verdictSummary.length > 30);
      assert.equal(loc.keyDifferences.length, comp.keyDifferences.length);
      assert.equal(loc.faqs.length, comp.faqs.length);
    }

    // Fee calculation sanity for default scenario
    const leftRes = calculatePlatformFee(spec.leftId, {
      price: comp.defaultPrice,
      monthlySales: comp.defaultSales,
      isInternational: Boolean(comp.defaultIntl),
      isSubscription: Boolean(comp.defaultSub),
    });
    const rightRes = calculatePlatformFee(spec.rightId, {
      price: comp.defaultPrice,
      monthlySales: comp.defaultSales,
      isInternational: Boolean(comp.defaultIntl),
      isSubscription: Boolean(comp.defaultSub),
    });
    assert.ok(leftRes.annualNet > 0 && rightRes.annualNet > 0);
  }
});

test("Verified ISO date is consistent across fees.ts, rates.json, and site.ts", () => {
  const root = process.cwd();
  const rates = JSON.parse(fs.readFileSync(path.join(root, "public/rates.json"), "utf8"));
  assert.match(FEE_SCHEDULE_VERIFIED_DATE, /^\d{4}-\d{2}-\d{2}$/);
  assert.equal(rates.verifiedAt, FEE_SCHEDULE_VERIFIED_DATE);
  for (const [id, entry] of Object.entries(rates.platformRates)) {
    assert.equal(
      entry.verifiedDate,
      FEE_SCHEDULE_VERIFIED_DATE,
      `rates.json platformRates.${id}.verifiedDate mismatch`
    );
  }
});

test("Client components and client-shared locale helpers never import runtime UI_COPY", () => {
  const root = process.cwd();
  const walk = (dir) => {
    let files = [];
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) files = files.concat(walk(full));
      else if (entry.name.endsWith(".ts") || entry.name.endsWith(".tsx")) files.push(full);
    }
    return files;
  };

  const clientSharedHelpers = new Set([
    path.join(root, "src/data/locales/formatters.ts"),
    path.join(root, "src/data/locales/uiHelpers.ts"),
    path.join(root, "src/data/locales/feesI18n.ts"),
  ]);

  const runtimeUiImportRe = /import\s+(?!type\b)[^;]*?from\s+["'](?:\.\/ui(?:\.ts)?|@\/data\/locales\/ui)["']/;

  for (const file of walk(path.join(root, "src"))) {
    const src = fs.readFileSync(file, "utf8");
    const isClientModule = /^\s*["']use client["'];/m.test(src);
    if (!isClientModule && !clientSharedHelpers.has(file)) continue;
    assert.ok(
      !runtimeUiImportRe.test(src),
      `Client-reachable module ${path.relative(root, file)} must not import runtime UI_COPY from ui.ts`
    );
  }
});

test("tracking.json exposes hot-switchable ads & useExternalCmp contract and resolveMonetizationMode handles all modes safely", () => {
  const root = process.cwd();
  const tracking = JSON.parse(fs.readFileSync(path.join(root, "public/tracking.json"), "utf8"));

  assert.equal(tracking.useExternalCmp, true);
  assert.equal(tracking.ads.enabled, true);
  assert.equal(tracking.ads.adsenseClientId, "ca-pub-3136870535380142");
  assert.equal(tracking.ads.slots.belowWorkbench, "");
  assert.equal(tracking.ads.slots.belowComparison, "");
  assert.equal(tracking.ads.directSponsor.enabled, false);
  assert.equal(tracking.ads.directSponsor.badge, "Sponsored Partner");
  const adsTxt = fs.readFileSync(path.join(root, "public/ads.txt"), "utf8");
  assert.ok(
    adsTxt.includes("google.com, pub-3136870535380142, DIRECT, f08c47fec0942fa0"),
    "public/ads.txt must contain the verified Google AdSense publisher line"
  );

  // Auto Ads enabled with empty manual slot IDs: zero manual slot DOM across placements and consent states
  for (const consent of [null, "denied", "granted"]) {
    assert.deepEqual(resolveMonetizationMode(tracking, consent, "belowWorkbench"), { kind: "none" });
    assert.deepEqual(resolveMonetizationMode(tracking, consent, "belowComparison"), { kind: "none" });
  }

  // Direct sponsor mode: active with valid https URL, blocks unsafe schemes
  const sponsorCfg = {
    useExternalCmp: false,
    ads: {
      enabled: false,
      directSponsor: {
        enabled: true,
        badge: "Sponsored Partner",
        name: "Creem",
        headline: "Flat 3.9% MoR fees for SaaS founders.",
        ctaText: "Start with Creem",
        url: "https://www.creem.io/?ref=cfc",
      },
    },
  };
  const sponsorMode = resolveMonetizationMode(sponsorCfg, "denied", "belowWorkbench");
  assert.equal(sponsorMode.kind, "sponsor");
  if (sponsorMode.kind === "sponsor") {
    assert.equal(sponsorMode.partnerKey, "sponsor_creem");
    assert.equal(sponsorMode.url, "https://www.creem.io/?ref=cfc");
  }

  const unsafeSponsorCfg = {
    ads: {
      directSponsor: {
        enabled: true,
        name: "Bad",
        headline: "Unsafe",
        url: "javascript:alert(1)",
      },
    },
  };
  assert.deepEqual(resolveMonetizationMode(unsafeSponsorCfg, "granted", "belowWorkbench"), {
    kind: "none",
  });

  // AdSense mode: strictly requires consent === "granted" OR useExternalCmp === true
  const adsenseCfg = {
    useExternalCmp: false,
    ads: {
      enabled: true,
      adsenseClientId: "ca-pub-1234567890123456",
      slots: {
        belowWorkbench: "1122334455",
        belowComparison: "",
      },
      directSponsor: { enabled: false },
    },
  };
  assert.deepEqual(resolveMonetizationMode(adsenseCfg, null, "belowWorkbench"), { kind: "none" });
  assert.deepEqual(resolveMonetizationMode(adsenseCfg, "denied", "belowWorkbench"), { kind: "none" });
  assert.deepEqual(resolveMonetizationMode(adsenseCfg, "granted", "belowWorkbench"), {
    kind: "adsense",
    clientId: "ca-pub-1234567890123456",
    slotId: "1122334455",
  });
  // Empty slot for belowComparison stays disabled
  assert.deepEqual(resolveMonetizationMode(adsenseCfg, "granted", "belowComparison"), {
    kind: "none",
  });
  // External Google TCF v2.2 CMP allows AdSense mount without local consent banner choice
  const extCmpCfg = { ...adsenseCfg, useExternalCmp: true };
  assert.deepEqual(resolveMonetizationMode(extCmpCfg, null, "belowWorkbench"), {
    kind: "adsense",
    clientId: "ca-pub-1234567890123456",
    slotId: "1122334455",
  });

  // Verify MonetizationSlot mounts, ConsentBanner external CMP guard (no double-popup flash), and Consent Mode v2 EU/non-EU split
  const homeSrc = fs.readFileSync(path.join(root, "src/components/HomePageView.tsx"), "utf8");
  const platSrc = fs.readFileSync(path.join(root, "src/components/PlatformPageView.tsx"), "utf8");
  const compSrc = fs.readFileSync(path.join(root, "src/components/ComparePageView.tsx"), "utf8");
  const consentSrc = fs.readFileSync(path.join(root, "src/components/ConsentBanner.tsx"), "utf8");
  const layoutSrc = fs.readFileSync(path.join(root, "src/components/LocaleRootLayout.tsx"), "utf8");
  assert.ok(homeSrc.includes('<MonetizationSlot placement="belowWorkbench" />'));
  assert.ok(platSrc.includes('<MonetizationSlot placement="belowComparison" />'));
  assert.ok(compSrc.includes('<MonetizationSlot placement="belowComparison" />'));
  assert.ok(consentSrc.includes("useExternalCmp"));
  assert.ok(consentSrc.includes("useState(true)"), "ConsentBanner must default externalCmp=true to prevent double-popup flash");
  assert.ok(
    layoutSrc.includes("region:cfcEu,wait_for_update:500") &&
      layoutSrc.includes("gtag('consent','default',{ad_storage:'granted',ad_user_data:'granted',ad_personalization:'granted',analytics_storage:'granted',functionality_storage:'granted',security_storage:'granted'});"),
    "Consent Mode v2 must keep EU region denied with wait_for_update while granting non-EU ad_storage & analytics_storage"
  );
});

test("Clarity unmask/mask attributes protect user email while unmasking public fee layouts", () => {
  const root = process.cwd();
  const layoutSrc = fs.readFileSync(path.join(root, "src/components/LocaleRootLayout.tsx"), "utf8");
  const notFoundSrc = fs.readFileSync(path.join(root, "src/app/not-found.tsx"), "utf8");
  const proSrc = fs.readFileSync(path.join(root, "src/components/ProReportButton.tsx"), "utf8");

  assert.ok(/<main\b[^>]*data-clarity-unmask="true"/.test(layoutSrc));
  assert.ok(/<main\b[^>]*data-clarity-unmask="true"/.test(notFoundSrc));
  assert.ok(/<input[\s\S]*?type="email"[\s\S]*?data-clarity-mask="true"[\s\S]*?\/>/.test(proSrc));
  // User email must never be interpolated into mailto: href attributes (prevents DOM attribute PII leakage)
  assert.ok(!proSrc.includes("My email:"));
});

test("P1/P2 contracts: direct sponsor links are immune to affiliate rewrites, AdSense resets on re-consent, and Footer avoids dead CMP buttons", () => {
  const root = process.cwd();

  function createMockAnchor({ href, rel, attrs = {} }) {
    const map = new Map(Object.entries({ href, ...attrs }));
    const anchor = {
      href,
      rel,
      getAttribute(name) {
        return map.has(name) ? map.get(name) : null;
      },
      setAttribute(name, value) {
        map.set(name, String(value));
      },
      removeAttribute(name) {
        map.delete(name);
      },
    };
    return anchor;
  }

  // Direct sponsor pointing at a tracked 16-platform domain (creem.io)
  const sponsorAnchor = createMockAnchor({
    href: "https://www.creem.io/?ref=direct_sponsor_deal",
    rel: "noopener noreferrer sponsored",
    attrs: {
      "data-monetization-sponsor": "1",
      "data-partner": "sponsor_creem",
    },
  });

  // Case 1: affiliateUrls empty -> must NOT strip rel="sponsored" or overwrite data-partner
  assert.equal(rewriteAffiliateAnchor(sponsorAnchor, { creem: "" }), false);
  assert.equal(sponsorAnchor.href, "https://www.creem.io/?ref=direct_sponsor_deal");
  assert.equal(sponsorAnchor.rel, "noopener noreferrer sponsored");
  assert.equal(sponsorAnchor.getAttribute("data-partner"), "sponsor_creem");
  assert.equal(sponsorAnchor.getAttribute("data-affiliate"), null);

  // Case 2: affiliateUrls populated -> must NOT hijack sponsor href or data-partner
  assert.equal(
    rewriteAffiliateAnchor(sponsorAnchor, { creem: "https://creem.io/?via=affiliate_override" }),
    false
  );
  assert.equal(sponsorAnchor.href, "https://www.creem.io/?ref=direct_sponsor_deal");
  assert.equal(sponsorAnchor.rel, "noopener noreferrer sponsored");
  assert.equal(sponsorAnchor.getAttribute("data-partner"), "sponsor_creem");

  // Case 3: regular non-sponsor partner anchor IS rewritten normally
  const regularAnchor = createMockAnchor({
    href: "https://www.creem.io/",
    rel: "noopener noreferrer",
  });
  assert.equal(
    rewriteAffiliateAnchor(regularAnchor, { creem: "https://creem.io/?via=affiliate_override" }),
    true
  );
  assert.equal(regularAnchor.href, "https://creem.io/?via=affiliate_override");
  assert.equal(regularAnchor.rel, "noopener noreferrer sponsored");
  assert.equal(regularAnchor.getAttribute("data-partner"), "creem");
  assert.equal(regularAnchor.getAttribute("data-affiliate"), "1");

  // Reset back when affiliateUrls cleared
  assert.equal(rewriteAffiliateAnchor(regularAnchor, { creem: "" }), true);
  assert.equal(regularAnchor.href, "https://www.creem.io/");
  assert.equal(regularAnchor.rel, "noopener noreferrer");
  assert.equal(regularAnchor.getAttribute("data-affiliate"), null);

  // P2: MonetizationSlot resets pushedKeyRef on non-adsense state and caps mobile height to prevent CLS
  const slotSrc = fs.readFileSync(path.join(root, "src/components/MonetizationSlot.tsx"), "utf8");
  assert.ok(slotSrc.includes("pushedKeyRef.current = null;"));
  assert.ok(slotSrc.includes("max-h-[120px]"));
  assert.ok(slotSrc.includes("overflow-hidden"));
  assert.ok(slotSrc.includes('data-full-width-responsive="false"'));

  // P2: Footer hides Cookie Settings when useExternalCmp is true and no external CMP API exists
  const footerSrc = fs.readFileSync(path.join(root, "src/components/Footer.tsx"), "utf8");
  const consentLibSrc = fs.readFileSync(path.join(root, "src/lib/consent.ts"), "utf8");
  assert.ok(footerSrc.includes("hasExternalCmpUi"));
  assert.ok(footerSrc.includes("openExternalCmpPreferences"));
  assert.ok(consentLibSrc.includes("showRevocationMessage"));
  assert.ok(consentLibSrc.includes("__tcfapi"));
});

test("submit-indexnow extracts sitemap URLs and passes --dry-run cleanly", async () => {
  const root = process.cwd();
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "cfc-indexnow-test-"));
  try {
    const sampleSitemap = path.join(tmpDir, "sitemap.xml");
    fs.writeFileSync(
      sampleSitemap,
      [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
        "  <url><loc>https://www.creatorfeecalc.com</loc></url>",
        "  <url><loc>https://www.creatorfeecalc.com/zh</loc></url>",
        "  <url><loc>https://www.creatorfeecalc.com/zh</loc></url>",
        "</urlset>",
      ].join("\n"),
      "utf8"
    );

    const urls = extractUrlsFromSitemap(fs.readFileSync(sampleSitemap, "utf8"));
    assert.deepEqual(urls, [
      "https://www.creatorfeecalc.com",
      "https://www.creatorfeecalc.com/zh",
    ]);

    const payload = buildIndexNowPayload({
      sitemapPath: sampleSitemap,
      keyFilePath: path.join(root, "public/c7f4a9e2b81d4f63a5e092c17d8b3e46.txt"),
    });
    assert.equal(payload.host, "www.creatorfeecalc.com");
    assert.equal(payload.key, "c7f4a9e2b81d4f63a5e092c17d8b3e46");
    assert.equal(
      payload.keyLocation,
      "https://www.creatorfeecalc.com/c7f4a9e2b81d4f63a5e092c17d8b3e46.txt"
    );
    assert.equal(payload.urlList.length, 2);

    const res = await runSubmitIndexNow(["--dry-run", "--sitemap", sampleSitemap]);
    assert.equal(res.status, "dry-run");
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

test("Deploy scripts pass bash -n, use LF endings, wire atomic Nginx root, and losslessly forward-merge shared JSON", () => {
  const root = process.cwd();
  const bootstrapPath = path.join(root, "deploy/bootstrap-site.sh");
  const releasePath = path.join(root, "deploy/atomic-release.sh");
  const nginxPath = path.join(root, "deploy/nginx/creatorfeecalc.conf");
  const deployWorkflowPath = path.join(root, ".github/workflows/deploy.yml");

  const bootstrapSrc = fs.readFileSync(bootstrapPath, "utf8");
  const releaseSrc = fs.readFileSync(releasePath, "utf8");
  const nginxSrc = fs.readFileSync(nginxPath, "utf8");
  const deployWorkflowSrc = fs.readFileSync(deployWorkflowPath, "utf8");

  // Strict LF line endings so scripts never break on Linux servers
  assert.ok(!bootstrapSrc.includes("\r\n"), "deploy/bootstrap-site.sh must use LF line endings");
  assert.ok(!releaseSrc.includes("\r\n"), "deploy/atomic-release.sh must use LF line endings");

  // Nginx root must point to atomic symlink and serve /ads.txt without stale caching
  assert.ok(nginxSrc.includes("root /var/www/creatorfeecalc/current;"));
  assert.ok(nginxSrc.includes("location = /ads.txt"));

  // Deploy workflow must never run on pull_request and must follow standard Secrets contract
  assert.ok(!deployWorkflowSrc.includes("pull_request:"));
  assert.ok(deployWorkflowSrc.includes("DEPLOY_HOST"));
  assert.ok(deployWorkflowSrc.includes("DEPLOY_USER"));
  assert.ok(deployWorkflowSrc.includes("DEPLOY_SSH_KEY"));

  // Resolve bash cleanly across Linux/macOS and Windows (Git Bash)
  let bashBin = "bash";
  if (process.platform === "win32") {
    const candidates = [];
    try {
      const gitExec = execFileSync("git", ["--exec-path"], { encoding: "utf8" }).trim();
      candidates.push(path.resolve(gitExec, "../../../bin/bash.exe"));
    } catch {
      // Ignore if git is unavailable
    }
    candidates.push(
      "C:\\Program Files\\Git\\bin\\bash.exe",
      "C:\\Program Files (x86)\\Git\\bin\\bash.exe"
    );
    const found = candidates.find((p) => fs.existsSync(p));
    assert.ok(found, "Git Bash executable not found for bash -n validation");
    bashBin = found;
  }
  execFileSync(bashBin, ["-n", bootstrapPath, releasePath], { stdio: "pipe" });

  // Extract the exact Python merge snippet from deploy/atomic-release.sh and verify lossless forward merge
  const pyMatch = releaseSrc.match(/<<'PYEOF'\n([\s\S]*?)\nPYEOF/);
  assert.ok(pyMatch, "Could not locate Python merge snippet in deploy/atomic-release.sh");
  const pyScript = pyMatch[1];

  let pythonBin = "python3";
  if (process.platform === "win32") {
    pythonBin = "python";
  }

  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "cfc-merge-test-"));
  try {
    const defaultTrackingPath = path.join(root, "public/tracking.json");
    const liveSharedPath = path.join(tmpDir, "tracking.json");

    // Case 1: legacy live v1.3 tracking.json with populated affiliateUrls and no ads/useExternalCmp
    fs.writeFileSync(
      liveSharedPath,
      JSON.stringify(
        {
          version: "v1.3",
          updatedAt: "2026-12-06",
          waitlistEndpoint: "/api/waitlist",
          proCheckoutUrl: "https://checkout.example.com/pro",
          analytics: {
            beaconEnabled: true,
            beaconEndpoint: "/api/event",
            gaMeasurementId: "G-LIVE123",
            clarityProjectId: "liveclarity",
            gtmContainerId: "GTM-LIVE",
          },
          affiliateUrls: {
            creem: "https://creem.io/?ref=live_partner",
            paddle: "https://paddle.com/?ref=live_paddle",
            dodo: "",
          },
        },
        null,
        2
      ),
      "utf8"
    );

    execFileSync(pythonBin, ["-c", pyScript, defaultTrackingPath, liveSharedPath], {
      stdio: "pipe",
    });

    const merged = JSON.parse(fs.readFileSync(liveSharedPath, "utf8"));
    // Existing live values 100% preserved
    assert.equal(merged.affiliateUrls.creem, "https://creem.io/?ref=live_partner");
    assert.equal(merged.affiliateUrls.paddle, "https://paddle.com/?ref=live_paddle");
    assert.equal(merged.proCheckoutUrl, "https://checkout.example.com/pro");
    assert.equal(merged.analytics.gaMeasurementId, "G-LIVE123");
    // Newly introduced default fields seamlessly backfilled
    assert.equal(merged.useExternalCmp, true);
    assert.equal(merged.ads.enabled, true);
    assert.equal(merged.ads.adsenseClientId, "ca-pub-3136870535380142");
    assert.equal(merged.ads.directSponsor.badge, "Sponsored Partner");
    assert.equal(merged.affiliateUrls.wise, "");
    assert.equal(Object.keys(merged.affiliateUrls).length, 16);

    // Case 2: partial live ads config preserves live clientId & enabled while backfilling directSponsor
    fs.writeFileSync(
      liveSharedPath,
      JSON.stringify(
        {
          useExternalCmp: true,
          ads: {
            enabled: true,
            adsenseClientId: "ca-pub-9876543210987654",
            slots: { belowWorkbench: "9988776655" },
          },
          affiliateUrls: { creem: "https://creem.io/?ref=keep" },
        },
        null,
        2
      ),
      "utf8"
    );

    execFileSync(pythonBin, ["-c", pyScript, defaultTrackingPath, liveSharedPath], {
      stdio: "pipe",
    });

    const merged2 = JSON.parse(fs.readFileSync(liveSharedPath, "utf8"));
    assert.equal(merged2.useExternalCmp, true);
    assert.equal(merged2.ads.enabled, true);
    assert.equal(merged2.ads.adsenseClientId, "ca-pub-9876543210987654");
    assert.equal(merged2.ads.slots.belowWorkbench, "9988776655");
    assert.equal(merged2.ads.slots.belowComparison, "");
    assert.equal(merged2.ads.directSponsor.enabled, false);
    assert.equal(merged2.affiliateUrls.creem, "https://creem.io/?ref=keep");

    // Case 3: unconfigured live ads block (enabled: false, adsenseClientId: "", useExternalCmp: false) gets release AdSense & external CMP defaults without wiping affiliateUrls
    fs.writeFileSync(
      liveSharedPath,
      JSON.stringify(
        {
          version: "v1.2",
          updatedAt: "live",
          useExternalCmp: false,
          ads: {
            enabled: false,
            adsenseClientId: "",
            slots: { belowWorkbench: "", belowComparison: "" },
          },
          affiliateUrls: { creem: "https://creem.io/?ref=keep_live" },
        },
        null,
        2
      ),
      "utf8"
    );

    execFileSync(pythonBin, ["-c", pyScript, defaultTrackingPath, liveSharedPath], {
      stdio: "pipe",
    });

    const merged3 = JSON.parse(fs.readFileSync(liveSharedPath, "utf8"));
    assert.equal(merged3.useExternalCmp, true);
    assert.equal(merged3.ads.enabled, true);
    assert.equal(merged3.ads.adsenseClientId, "ca-pub-3136870535380142");
    assert.equal(merged3.affiliateUrls.creem, "https://creem.io/?ref=keep_live");

    // Case 4: operator kill-switch (populated adsenseClientId + enabled: false) is respected
    fs.writeFileSync(
      liveSharedPath,
      JSON.stringify(
        {
          ads: {
            enabled: false,
            adsenseClientId: "ca-pub-3136870535380142",
            slots: { belowWorkbench: "", belowComparison: "" },
          },
        },
        null,
        2
      ),
      "utf8"
    );

    execFileSync(pythonBin, ["-c", pyScript, defaultTrackingPath, liveSharedPath], {
      stdio: "pipe",
    });

    const merged4 = JSON.parse(fs.readFileSync(liveSharedPath, "utf8"));
    assert.equal(merged4.ads.enabled, false);
    assert.equal(merged4.ads.adsenseClientId, "ca-pub-3136870535380142");
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

test("E2E atomic-release.sh: zero-downtime legacy rollback on old Nginx root + clean switch, sentinel verify, rates freshness & override", async () => {
  const root = process.cwd();
  const releaseScript = path.join(root, "deploy/atomic-release.sh");

  let bashBin = "bash";
  if (process.platform === "win32") {
    const candidates = [];
    try {
      const gitExec = execFileSync("git", ["--exec-path"], { encoding: "utf8" }).trim();
      candidates.push(path.resolve(gitExec, "../../../bin/bash.exe"));
    } catch {
      // Ignore if git unavailable
    }
    candidates.push(
      "C:\\Program Files\\Git\\bin\\bash.exe",
      "C:\\Program Files (x86)\\Git\\bin\\bash.exe"
    );
    const found = candidates.find((p) => fs.existsSync(p));
    assert.ok(found, "Git Bash executable not found for E2E atomic-release test");
    bashBin = found;
  }

  const toPosix = (p) => (process.platform === "win32" ? p.replace(/\\/g, "/") : p);

  const tmpRoot = fs.mkdtempSync(path.join(os.tmpdir(), "cfc-e2e-atomic-"));
  const siteRoot = path.join(tmpRoot, "site");
  const artifactDir = path.join(tmpRoot, "artifact");
  fs.mkdirSync(siteRoot, { recursive: true });
  fs.mkdirSync(artifactDir, { recursive: true });

  // Build legacy flat site in siteRoot
  fs.writeFileSync(path.join(siteRoot, "index.html"), '<!doctype html><html lang="en"><body>legacy-v0</body></html>', "utf8");
  fs.writeFileSync(path.join(siteRoot, "zh.html"), '<!doctype html><html lang="zh-Hans"><body>legacy-zh</body></html>', "utf8");
  fs.writeFileSync(
    path.join(siteRoot, "tracking.json"),
    JSON.stringify(
      {
        version: "v1.3",
        affiliateUrls: { creem: "https://creem.io/?ref=live_rescue", paddle: "" },
      },
      null,
      2
    ),
    "utf8"
  );
  fs.writeFileSync(
    path.join(siteRoot, "ads.txt"),
    "# Legacy comment-only ads.txt\n# custom-live-comment\n",
    "utf8"
  );
  fs.writeFileSync(
    path.join(siteRoot, "rates.json"),
    JSON.stringify({ verifiedAt: "2025-01-01", platformRates: { paddle: { basePct: 0.05 } } }),
    "utf8"
  );
  // Simulate a stray real directory named "current" to verify CURRENT_LINK symlink guard
  fs.mkdirSync(path.join(siteRoot, "current"), { recursive: true });
  fs.writeFileSync(path.join(siteRoot, "current", "stray.txt"), "stray", "utf8");

  // Build fresh release artifact directory
  fs.writeFileSync(path.join(artifactDir, "index.html"), '<!doctype html><html lang="en"><body>release-v2</body></html>', "utf8");
  fs.writeFileSync(path.join(artifactDir, "zh.html"), '<!doctype html><html lang="zh-Hans"><body>release-zh-v2</body></html>', "utf8");
  fs.copyFileSync(path.join(root, "public/tracking.json"), path.join(artifactDir, "tracking.json"));
  fs.copyFileSync(path.join(root, "public/ads.txt"), path.join(artifactDir, "ads.txt"));
  fs.writeFileSync(
    path.join(artifactDir, "rates.json"),
    JSON.stringify({
      verifiedAt: "2026-12-08",
      platformRates: {
        paddle: { basePct: 0.05, baseFixed: 0.5 },
        creem: { basePct: 0.039, baseFixed: 0.4 },
      },
    }),
    "utf8"
  );
  fs.writeFileSync(path.join(artifactDir, "sitemap.xml"), "<urlset></urlset>", "utf8");
  fs.writeFileSync(path.join(artifactDir, "robots.txt"), "User-agent: *\nAllow: /\n", "utf8");

  // Local mock Nginx HTTP server whose docRoot can switch between flat siteRoot and siteRoot/current
  let activeDocRoot = siteRoot;
  const server = http.createServer((req, res) => {
    const reqPath = (req.url || "/").split("?")[0];
    if (reqPath === "/zh/") {
      res.writeHead(301, { Location: "/zh" });
      res.end();
      return;
    }

    let filePath;
    if (reqPath === "/") {
      filePath = path.join(activeDocRoot, "index.html");
    } else if (reqPath === "/zh") {
      filePath = path.join(activeDocRoot, "zh.html");
    } else {
      filePath = path.join(activeDocRoot, reqPath.replace(/^\/+/, ""));
    }

    if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
      res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
      res.end(fs.readFileSync(filePath));
    } else {
      res.writeHead(404);
      res.end("Not Found");
    }
  });

  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const addr = server.address();
  const port = typeof addr === "object" && addr ? addr.port : 0;

  const runRelease = (sha) =>
    new Promise((resolve) => {
      const child = spawn(bashBin, [toPosix(releaseScript), toPosix(artifactDir), sha], {
        env: {
          ...process.env,
          MSYS: "winsymlinks:native",
          SITE_ROOT: toPosix(siteRoot),
          SITE_HOST: "www.creatorfeecalc.com",
          SMOKE_SCHEME: "http",
          SMOKE_HOST: "127.0.0.1",
          SMOKE_PORT: String(port),
          NGINX_CONF_PATH: toPosix(path.join(tmpRoot, "no-nginx.conf")),
          NEEDSRADAR_API: toPosix(path.join(tmpRoot, "no-radar.py")),
          NEEDSRADAR_DB: toPosix(path.join(tmpRoot, "no-radar.db")),
        },
        stdio: ["ignore", "pipe", "pipe"],
      });
      let stdout = "";
      let stderr = "";
      child.stdout.on("data", (d) => (stdout += d.toString()));
      child.stderr.on("data", (d) => (stderr += d.toString()));
      child.on("close", (code) => resolve({ code, stdout, stderr }));
    });

  try {
    // --- Scenario A: Old Nginx still points at flat siteRoot (NOT /current) ---
    activeDocRoot = siteRoot;
    const resA = await runRelease("sha-fail-001");
    assert.notEqual(resA.code, 0, `Expected non-zero exit when Nginx root is still flat; stdout=${resA.stdout}`);
    assert.ok(
      resA.stderr.includes("sentinel") || resA.stderr.includes("atomic-release.txt"),
      `Expected sentinel mismatch diagnostic, got: ${resA.stderr}`
    );

    // Crucial P0 verification: old site STILL serves HTTP 200 after rollback (zero 404 downtime!)
    const homeAfterRollback = await fetch(`http://127.0.0.1:${port}/`);
    assert.equal(homeAfterRollback.status, 200);
    assert.ok((await homeAfterRollback.text()).includes("legacy-v0"));

    // tracking.json was losslessly rescued & forward-merged; shared/rates.json was NOT created
    const rescuedTracking = JSON.parse(
      fs.readFileSync(path.join(siteRoot, "shared/tracking.json"), "utf8")
    );
    assert.equal(rescuedTracking.affiliateUrls.creem, "https://creem.io/?ref=live_rescue");
    assert.equal(rescuedTracking.useExternalCmp, true);
    assert.equal(rescuedTracking.ads.enabled, true);
    assert.equal(rescuedTracking.ads.adsenseClientId, "ca-pub-3136870535380142");
    const syncedAdsTxt = fs.readFileSync(path.join(siteRoot, "shared/ads.txt"), "utf8");
    assert.ok(syncedAdsTxt.includes("# custom-live-comment"), "Existing live ads.txt lines must be preserved");
    assert.ok(
      syncedAdsTxt.includes("google.com, pub-3136870535380142, DIRECT, f08c47fec0942fa0"),
      "Release ads.txt publisher entry must be synced into existing shared/ads.txt"
    );
    assert.equal(
      fs.existsSync(path.join(siteRoot, "shared/rates.json")),
      false,
      "Legacy migration must NOT create shared/rates.json"
    );

    // Stray real directory "current" was backed up and replaced by clean symlink
    assert.equal(fs.lstatSync(path.join(siteRoot, "current")).isSymbolicLink(), true);
    const relEntries = fs.readdirSync(path.join(siteRoot, "releases"));
    assert.ok(relEntries.some((name) => name.startsWith("stray-current-backup-")));
    assert.ok(relEntries.some((name) => name.startsWith("legacy-pre-atomic-")));

    // --- Scenario B: Nginx now points at siteRoot/current ---
    activeDocRoot = path.join(siteRoot, "current");
    const resB = await runRelease("sha-ok-002");
    assert.equal(
      resB.code,
      0,
      `Expected clean release pass when Nginx points to current.\nSTDOUT:\n${resB.stdout}\nSTDERR:\n${resB.stderr}`
    );

    const homeLive = await fetch(`http://127.0.0.1:${port}/`);
    assert.equal(homeLive.status, 200);
    assert.ok((await homeLive.text()).includes("release-v2"));

    const sentinelLive = await fetch(`http://127.0.0.1:${port}/.well-known/atomic-release.txt`);
    assert.equal(sentinelLive.status, 200);
    assert.equal((await sentinelLive.text()).trim(), "sha-ok-002");

    // Live affiliateUrls still preserved; rates.json is fresh 2026-12-08 (not locked by 2025-01-01)
    const trackingLive = await (await fetch(`http://127.0.0.1:${port}/tracking.json`)).json();
    assert.equal(trackingLive.affiliateUrls.creem, "https://creem.io/?ref=live_rescue");

    const ratesLive = await (await fetch(`http://127.0.0.1:${port}/rates.json`)).json();
    assert.equal(ratesLive.verifiedAt, "2026-12-08");
    assert.equal(ratesLive.platformRates.paddle.basePct, 0.05);

    // Post-smoke cleanup removed legacy top-level flat files under siteRoot
    assert.equal(fs.existsSync(path.join(siteRoot, "index.html")), false);
    assert.equal(fs.existsSync(path.join(siteRoot, "zh.html")), false);
    assert.equal(fs.existsSync(path.join(siteRoot, "rates.json")), false);

    // --- Scenario B2: Explicit shared/rates.override.json overlays onto fresh release rates.json ---
    fs.writeFileSync(
      path.join(siteRoot, "shared/rates.override.json"),
      JSON.stringify({ platformRates: { paddle: { basePct: 0.042 } } }),
      "utf8"
    );
    const resB2 = await runRelease("sha-ok-003");
    assert.equal(resB2.code, 0, `Expected pass with rates.override.json.\nSTDERR:\n${resB2.stderr}`);
    const ratesOverridden = await (await fetch(`http://127.0.0.1:${port}/rates.json`)).json();
    assert.equal(ratesOverridden.verifiedAt, "2026-12-08");
    assert.equal(ratesOverridden.platformRates.paddle.basePct, 0.042);
    assert.equal(ratesOverridden.platformRates.paddle.baseFixed, 0.5);
    assert.equal(ratesOverridden.platformRates.creem.basePct, 0.039);
  } finally {
    await new Promise((resolve) => server.close(resolve));
    fs.rmSync(tmpRoot, { recursive: true, force: true });
  }
});

test("gumroad-vs-payhip EN GEO worked example, verdict boundaries, and 4 direct-answer FAQs stay accurate", () => {
  const comp = COMPARISONS.find((c) => c.slug === "gumroad-vs-payhip");
  assert.ok(comp, "Missing gumroad-vs-payhip comparison");
  // Calculator defaults must remain 50 x $29
  assert.equal(comp.defaultPrice, 29);
  assert.equal(comp.defaultSales, 50);

  // Narrowed verdict without overbroad universal claim
  assert.equal(comp.verdictSummary.includes("wins on price at every single revenue level"), false);
  assert.ok(comp.verdictSummary.includes("966.67"));

  // Reproducible 50 x $19 worked example
  assert.ok(comp.workedExample, "Missing workedExample on gumroad-vs-payhip");
  assert.equal(comp.workedExample.verifiedDate, FEE_SCHEDULE_VERIFIED_DATE);
  assert.equal(comp.workedExample.heading, "Worked example: 50 sales at $19");
  assert.ok(comp.workedExample.summary.includes("$787.50 on Gumroad Direct"));
  assert.ok(comp.workedExample.summary.includes("$665.00 on Gumroad Discover"));
  assert.ok(comp.workedExample.summary.includes("$860.00 / $859.50 / $808.50"));
  assert.ok(comp.workedExample.roundingBody.includes("$0.05"));
  assert.ok(comp.workedExample.taxBody.includes("Merchant of Record"));
  assert.equal(comp.workedExample.rows.length, 5);

  // Verify the 4 newly added direct-answer FAQs exist on EN comparison (and flow into FAQPage JSON-LD)
  const expectedQuestions = [
    "How much do I keep from 50 direct sales at $19?",
    "When does Payhip Plus cost less than Free?",
    "How is a Merchant of Record different from a payment processor?",
    "What assumptions does CreatorFeeCalc use?",
  ];
  for (const q of expectedQuestions) {
    assert.ok(
      comp.faqs.some((f) => f.question === q && f.answer.length > 40),
      `Missing GEO FAQ question: ${q}`
    );
  }
  assert.equal(comp.faqs.length, 6);
});

test("Lemon Squeezy 2027-03-31 official shutdown banner, milestones, and migration FAQs cover all 7 locales x 4 routes", () => {
  const lsComps = [
    "lemon-squeezy-vs-paddle",
    "gumroad-vs-lemon-squeezy",
    "dodo-payments-vs-lemon-squeezy",
  ];
  const enBanner = formatLemonSqueezySunsetBanner("en");
  for (const locale of SUPPORTED_LOCALES) {
    const banner = formatLemonSqueezySunsetBanner(locale);
    assert.equal(banner.officialUrl, "https://docs.lemonsqueezy.com/migration");
    assert.equal(banner.milestones.length, 4);
    assert.equal(banner.milestones[0].date, "2026-11-16");
    assert.equal(banner.milestones[1].date, "2026-12-02");
    assert.equal(banner.milestones[3].date, "2027-03-31");
    assert.ok(banner.benchmarkNote.length > 30);
    if (locale !== "en") {
      assert.notEqual(banner.benchmarkNote, enBanner.benchmarkNote, `${locale} sunset benchmarkNote untranslated`);
      assert.notEqual(banner.milestones[3].label, enBanner.milestones[3].label, `${locale} sunset milestone untranslated`);
    }

    const plat = getLocalizedPlatform("lemon-squeezy", locale);
    assert.ok(plat.faqs.length >= 5, `${locale} lemon-squeezy platform missing migration FAQs`);
    assert.ok(
      plat.faqs.some((f) => f.answer.includes("docs.lemonsqueezy.com/migration") && f.answer.includes("2027")),
      `${locale} lemon-squeezy platform FAQ missing official migration citation`
    );

    for (const slug of lsComps) {
      const comp = getLocalizedComparison(slug, locale);
      assert.ok(comp, `${locale}/${slug} missing`);
      assert.ok(comp.faqs.length >= 4, `${locale}/${slug} missing migration FAQs`);
      assert.ok(
        comp.faqs.some((f) => f.answer.includes("docs.lemonsqueezy.com/migration") && f.answer.includes("2027")),
        `${locale}/${slug} FAQ missing official migration citation`
      );
      assert.ok(
        comp.verdictSummary.includes("2027"),
        `${locale}/${slug} verdictSummary missing 2027 shutdown boundary`
      );
    }
  }
});

test("ProReportButton portals modal to document.body with viewport-safe centering, scroll lock, and accessible controls", () => {
  const root = process.cwd();
  const proSrc = fs.readFileSync(path.join(root, "src/components/ProReportButton.tsx"), "utf8");
  const headerSrc = fs.readFileSync(path.join(root, "src/components/Header.tsx"), "utf8");

  // SSR-safe React portal to document.body escapes header backdrop-filter containing block
  assert.ok(proSrc.includes('import { createPortal } from "react-dom"'));
  assert.ok(proSrc.includes('typeof document !== "undefined"'));
  assert.ok(proSrc.includes("createPortal(") && proSrc.includes("document.body"));

  // Full-viewport backdrop above sticky header + safe dialog bounds & no horizontal overflow
  assert.ok(proSrc.includes("fixed inset-0 z-[9999]"));
  assert.ok(proSrc.includes("max-w-[480px]"));
  assert.ok(proSrc.includes("max-h-[calc(100dvh-32px)]"));
  assert.ok(proSrc.includes("overflow-x-hidden"));

  // >= 40x40 close button target + Escape/backdrop close + body scroll lock cleanup
  assert.ok(proSrc.includes('data-pro-report-close="1"'));
  assert.ok(proSrc.includes("h-10 w-10"));
  assert.ok(proSrc.includes('e.key === "Escape"'));
  assert.ok(proSrc.includes('document.body.style.overflow = "hidden"'));
  assert.ok(proSrc.includes("document.body.style.overflow = prevOverflow"));

  // Accessible inline validation without alert()
  assert.ok(proSrc.includes("aria-invalid={Boolean(error)}"));
  assert.ok(proSrc.includes('role="alert"'));
  assert.ok(!/\balert\s*\(/.test(proSrc));

  // Header wires PRO Report trigger for both desktop top bar and mobile drawer
  assert.ok(headerSrc.includes('contextKey="header"'));
  assert.ok(headerSrc.includes('contextKey="header_mobile"'));
});



