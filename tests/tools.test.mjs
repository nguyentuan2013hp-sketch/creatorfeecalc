import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

import { calculatePlatformFee } from "../src/lib/fees.ts";
import {
  computeInvoiceTotals,
  computeLemonSqueezyMigration,
  computeReverseGrossUp,
  computeSponsorshipRate,
  INVOICE_CHANNELS,
  roundToCent,
} from "../src/lib/toolsMath.ts";

/* ========================================================================== */
/* T1: Lemon Squeezy Migration Calculator parity with single-source fees.ts   */
/* ========================================================================== */

test("T1 matches single-source fees.ts penny-for-penny at 0% intl / 0% PayPal", () => {
  const mig = computeLemonSqueezyMigration({
    price: 29,
    monthlySales: 120,
    isSubscription: true,
    intlSharePct: 0,
    paypalSharePct: 0,
  });

  const lsDirect = calculatePlatformFee("lemon-squeezy", {
    price: 29,
    monthlySales: 120,
    paymentMethod: "card",
    isInternational: false,
    isSubscription: true,
    isNonUsdPayout: false,
    taxRatePct: 0,
    autoOptimizeTier: true,
  });

  assert.equal(mig.baseline.annualNet, lsDirect.annualNet);
  assert.equal(mig.baseline.annualFee, lsDirect.totalAnnualFee);

  for (const row of mig.replacements) {
    const direct = calculatePlatformFee(row.platformId, {
      price: 29,
      monthlySales: 120,
      paymentMethod: "card",
      isInternational: false,
      isSubscription: true,
      isNonUsdPayout: false,
      taxRatePct: 0,
      autoOptimizeTier: true,
      ...(row.platformId === "stripe"
        ? { stripeAddons: { billing: true, taxBasic: true } }
        : {}),
    });
    assert.equal(
      row.annualNet,
      direct.annualNet,
      `${row.platformId} annualNet must match fees.ts exactly`
    );
    assert.equal(
      row.annualFee,
      direct.totalAnnualFee,
      `${row.platformId} annualFee must match fees.ts exactly`
    );
  }
});

test("T1 matches single-source fees.ts penny-for-penny at 100% intl / 100% PayPal", () => {
  const mig = computeLemonSqueezyMigration({
    price: 49,
    monthlySales: 80,
    isSubscription: true,
    intlSharePct: 100,
    paypalSharePct: 100,
  });

  const lsDirect = calculatePlatformFee("lemon-squeezy", {
    price: 49,
    monthlySales: 80,
    paymentMethod: "paypal",
    isInternational: true,
    isSubscription: true,
    isNonUsdPayout: false,
    taxRatePct: 0,
    autoOptimizeTier: true,
  });

  assert.equal(mig.baseline.annualNet, lsDirect.annualNet);
  assert.equal(mig.baseline.annualFee, lsDirect.totalAnnualFee);
  assert.equal(mig.replacements.length, 6);
  assert.equal(mig.bestMor.isMor, true);
  assert.ok(mig.bestMor.savingsVsLs > 0, "Best MoR should save money vs LS at 100% intl/PayPal");
});

test("T1 auto-optimizes Payhip tiers at high monthly volume ($149 x 35 = $5,215/mo -> Pro)", () => {
  const mig = computeLemonSqueezyMigration({
    price: 149,
    monthlySales: 35,
    isSubscription: false,
    intlSharePct: 30,
    paypalSharePct: 20,
  });

  const payhipRow = mig.replacements.find((r) => r.platformId === "payhip");
  assert.ok(payhipRow, "Payhip row must exist");
  assert.ok(
    payhipRow.appliedTierLabel?.includes("Pro"),
    `Expected Payhip Pro tier at $5,215/mo, got "${payhipRow.appliedTierLabel}"`
  );
});

/* ========================================================================== */
/* T2: Sponsorship & UGC Rate Calculator tiers and multipliers                */
/* ========================================================================== */

test("T2 YouTube 50k Tech Mid-Roll + 30d Usage + 30d Exclusivity matches waterfall", () => {
  const res = computeSponsorshipRate({
    platform: "youtube",
    volume: 50000,
    niche: "tech",
    deliverable: "midroll",
    usage: 0.3,
    exclusivity: 0.25,
    rush: false,
  });

  // Base = 50 * $38 = $1,900; Usage = +$570; Excl = +$475; Total = $2,945
  assert.equal(res.base, 1900);
  assert.equal(res.usageAmt, 570);
  assert.equal(res.exclusivityAmt, 475);
  assert.equal(res.rushAmt, 0);
  assert.equal(res.recommended, 2945);
  assert.equal(res.floor, Math.round(2945 * 0.85));
  assert.equal(res.anchor, Math.round(2945 * 1.25));
  assert.equal(res.paypalLoss, roundToCent(2945 * 0.0349 + 0.49));
});

test("T2 UGC 3 videos + Full 100% Usage + 90d 50% Exclusivity + 48h Rush", () => {
  const res = computeSponsorshipRate({
    platform: "ugc",
    volume: 3,
    niche: "finance",
    deliverable: "dedicated", // 1.4x
    usage: 1.0,
    exclusivity: 0.5,
    rush: true,
  });

  // Base = 3 * 450 * 1.4 = 1890
  assert.equal(res.base, 1890);
  assert.equal(res.usageAmt, 1890);
  assert.equal(res.exclusivityAmt, 945);
  assert.equal(res.rushAmt, Math.round(1890 * 0.25));
  assert.equal(res.recommended, res.base + res.usageAmt + res.exclusivityAmt + res.rushAmt);
  assert.ok(res.floor < res.recommended && res.recommended < res.anchor);
});

test("T2 Newsletter 25k Subs models 45% open rate multiplier", () => {
  const res = computeSponsorshipRate({
    platform: "newsletter",
    volume: 25000,
    niche: "finance", // $55 CPM
    deliverable: "midroll",
    usage: 0,
    exclusivity: 0.25,
    rush: false,
  });

  // Effective impressions = 25000 * 0.45 = 11250 -> 11.25 * 55 = 618.75 -> 619
  assert.equal(res.base, 619);
  assert.equal(res.exclusivityAmt, Math.round(619 * 0.25));
  assert.equal(res.recommended, res.base + res.exclusivityAmt);
});

/* ========================================================================== */
/* T3: Reverse Fee Gross-Up exact cent-level verification                     */
/* ========================================================================== */

test("T3 Reverse Fee Gross-Up guarantees exact penny net payout across all channels", () => {
  const testTargets = [
    10,
    49.99,
    99.5,
    450,
    1200,
    1337.42,
    2500,
    2945,
    4999.95,
    10000,
  ];
  const channels = ["paypal", "stripe", "stripe_intl", "wise"];

  for (const chId of channels) {
    const ch = INVOICE_CHANNELS[chId];
    for (const targetNet of testTargets) {
      const rev = computeReverseGrossUp(targetNet, chId);
      const recalculatedFee = roundToCent(rev.grossTotal * ch.pct + ch.fixed);
      const netAfterFee = roundToCent(rev.grossTotal - recalculatedFee);

      assert.equal(
        netAfterFee,
        roundToCent(targetNet),
        `Channel=${chId} target=${targetNet}: gross=${rev.grossTotal}, fee=${recalculatedFee}, net=${netAfterFee}`
      );
      assert.equal(rev.verifiedNetAfterFee, roundToCent(targetNet));
      if (chId === "wise") {
        assert.equal(rev.feePassOn, 0);
        assert.equal(rev.grossTotal, roundToCent(targetNet));
      } else {
        assert.ok(rev.feePassOn > 0);
        assert.equal(roundToCent(rev.targetNet + rev.feePassOn), rev.grossTotal);
      }
    }
  }
});

test("T3 computeInvoiceTotals handles multi-line items, tax, and gross-up toggle", () => {
  const onRes = computeInvoiceTotals({
    items: [
      { id: "1", description: "YouTube Mid-Roll", qty: 1, rate: 2000 },
      { id: "2", description: "30d Paid Ads Usage", qty: 1, rate: 500 },
    ],
    taxPct: 0,
    grossUp: true,
    channelId: "paypal",
  });

  assert.equal(onRes.subtotal, 2500);
  assert.equal(onRes.verifiedNetAfterFee, 2500);
  assert.equal(onRes.totalDue, 2590.91);
  assert.equal(onRes.feePassOn, 90.91);

  const offRes = computeInvoiceTotals({
    items: [{ id: "1", description: "YouTube Mid-Roll", qty: 1, rate: 2500 }],
    taxPct: 0,
    grossUp: false,
    channelId: "paypal",
  });

  assert.equal(offRes.totalDue, 2500);
  assert.equal(offRes.feePassOn, 0);
  assert.equal(offRes.verifiedNetAfterFee, roundToCent(2500 - roundToCent(2500 * 0.0349 + 0.49)));
});

/* ========================================================================== */
/* Architecture & Hygiene Contracts                                           */
/* ========================================================================== */

test("Header has Free Tools dropdown and zero # anchor links; tools use zero <details> tags", () => {
  const root = process.cwd();
  const headerSrc = fs.readFileSync(path.join(root, "src/components/Header.tsx"), "utf8");
  assert.ok(headerSrc.includes("data-nav-tools-trigger"), "Header must include Free Tools dropdown trigger");
  assert.ok(headerSrc.includes("/tools/lemon-squeezy-migration-calculator"));
  assert.ok(headerSrc.includes("/tools/sponsorship-rate-calculator"));
  assert.ok(headerSrc.includes("/tools/creator-invoice-generator"));
  assert.ok(!headerSrc.includes("/#compare-all"), "Header must not contain #compare-all anchor");
  assert.ok(!headerSrc.includes("/#comparisons"), "Header must not contain #comparisons anchor");

  const toolsDir = path.join(root, "src/components/tools");
  for (const file of fs.readdirSync(toolsDir)) {
    const src = fs.readFileSync(path.join(toolsDir, file), "utf8");
    assert.ok(!/<details\b/i.test(src), `${file} must not use native <details> elements`);
  }
});
