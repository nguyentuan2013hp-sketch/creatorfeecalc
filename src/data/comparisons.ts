import type { PlatformId } from "@/lib/fees";
import type { PlatformFaq } from "./platforms";

export interface ComparisonWorkedExampleRow {
  plan: string;
  modeledRate: string;
  grossSales: string;
  estimatedFees: string;
  estimatedProceeds: string;
  highlight?: boolean;
}

export interface ComparisonWorkedExample {
  heading: string;
  verifiedDate: string;
  summary: string;
  rows: ComparisonWorkedExampleRow[];
  roundingTitle: string;
  roundingBody: string;
  taxTitle: string;
  taxBody: string;
  sources: Array<{ label: string; url: string }>;
}

export interface ComparisonMeta {
  slug: string;
  leftId: PlatformId;
  rightId: PlatformId;
  title: string;
  seoTitle: string;
  seoDescription: string;
  heroSummary: string;
  defaultPrice: number;
  defaultSales: number;
  defaultIntl?: boolean;
  defaultSub?: boolean;
  verdictSummary: string;
  keyDifferences: {
    topic: string;
    left: string;
    right: string;
  }[];
  whenToPickLeft: string[];
  whenToPickRight: string[];
  workedExample?: ComparisonWorkedExample;
  faqs: PlatformFaq[];
}

export const COMPARISONS: ComparisonMeta[] = [
  {
    slug: "creem-vs-paddle",
    leftId: "creem",
    rightId: "paddle",
    title: "Creem vs Paddle Fee Calculator",
    seoTitle: "Creem vs Paddle Fee Calculator: 3.9% vs 5% MoR Payout Math",
    seoDescription:
      "Compare Creem (3.9% + $0.40 MoR + payout fees) vs Paddle (5% + $0.50 all-in MoR) to see which Merchant of Record leaves higher annual net profit.",
    heroSummary:
      "Both offer flat all-in MoR pricing with zero international card or subscription markups—compare Creem's 3.9% + $0.40 (+ payout fee) against Paddle's 5% + $0.50.",
    defaultPrice: 29,
    defaultSales: 100,
    defaultIntl: true,
    defaultSub: true,
    verdictSummary:
      "At checkout, Creem (3.9% + $0.40) beats Paddle (5% + $0.50) by 1.1% + $0.10 on every order. Even after factoring in Creem's 1% ($7 min) bank payout fee, Creem usually edges out Paddle once monthly revenue exceeds ~$700, while Paddle remains the gold standard for enterprise B2B invoicing and PayPal support.",
    keyDifferences: [
      { topic: "Base MoR Checkout Rate", left: "3.9% + $0.40 all-in", right: "5.0% + $0.50 all-in" },
      { topic: "International & Subscription Markup", left: "$0 extra (included)", right: "$0 extra (included)" },
      { topic: "Bank Payout Fee", left: "1% ($7 minimum)", right: "Free USD wire/ACH (FX 1.5–3% non-USD)" },
      { topic: "Crypto / USDC Payouts", left: "Supported (2% Polygon USDC)", right: "Not supported" },
      { topic: "Global Tax / VAT (MoR)", left: "Included", right: "Included" },
    ],
    whenToPickLeft: [
      "You run an indie SaaS or AI app and want the lowest flat MoR rate (3.9% + $0.40) with fast approval.",
      "You want optional USDC crypto payouts or built-in affiliate/revenue-split features.",
    ],
    whenToPickRight: [
      "You sell B2B SaaS requiring PayPal checkout, enterprise invoicing, and mature global compliance.",
      "You settle into a USD bank account (Wise/Mercury) with zero bank withdrawal fee.",
    ],
    faqs: [
      {
        question: "Is Creem actually cheaper than Paddle after Creem's 1% payout fee?",
        answer:
          "Yes on most volumes above $700/month. Creem's checkout fee (3.9% + $0.40) plus a 1% bank payout (~4.86% + $0.40 effective) still slightly beats Paddle's 5.0% + $0.50—and saves even more on low-ticket items due to the $0.10 lower fixed fee.",
      },
      {
        question: "Do both Creem and Paddle act as Merchant of Record?",
        answer:
          "Yes. Both platforms handle global VAT, GST, and US state sales tax collection and remittance.",
      },
    ],
  },
  {
    slug: "dodo-payments-vs-lemon-squeezy",
    leftId: "dodo",
    rightId: "lemon-squeezy",
    title: "Dodo Payments vs Lemon Squeezy Fee Calculator",
    seoTitle: "Dodo Payments vs Lemon Squeezy Fee Calculator: March 2027 Migration Savings",
    seoDescription:
      "Compare Dodo Payments (4% + $0.40 base MoR) against existing Lemon Squeezy fees (5% + $0.50 base, shutting down March 31, 2027) across US cards, international buyers, subscriptions, and PayPal.",
    heroSummary:
      "Lemon Squeezy closes March 31, 2027—benchmark your existing 5% + $0.50 (+ surcharges) baseline against migrating to Dodo Payments' 4% + $0.40 MoR schedule.",
    defaultPrice: 29,
    defaultSales: 80,
    defaultIntl: true,
    defaultSub: true,
    verdictSummary:
      "Because Lemon Squeezy closed new sign-ups on Nov 16, 2026 and stops all transactions and renewals on March 31, 2027 (no extensions), this comparison serves existing Lemon Squeezy stores evaluating Dodo Payments as a migration destination. On domestic and international card checkouts, Dodo Payments (4% + $0.40 base) saves 1% + $0.10 per sale; only PayPal orders carry a higher surcharge on Dodo (+3.0% vs Lemon Squeezy's historical +1.5%).",
    keyDifferences: [
      { topic: "Platform Status (2027)", left: "Active MoR (open for migration)", right: "Closed to new stores · Shuts down 2027-03-31" },
      { topic: "Base MoR Rate (US Card)", left: "4.0% + $0.40", right: "5.0% + $0.50 (exit benchmark)" },
      { topic: "International Card Surcharge", left: "+1.5% (5.5% + $0.40)", right: "+1.5% (6.5% + $0.50)" },
      { topic: "Subscription Surcharge", left: "+0.5%", right: "+0.5%" },
      { topic: "PayPal Surcharge", left: "+3.0%", right: "+1.5%" },
      { topic: "Payout Fees", left: "Free ≥ $1,000 ($5 under $1k)", right: "Varies (~1.5% non-USD FX)" },
    ],
    whenToPickLeft: [
      "You are migrating an existing Lemon Squeezy store before March 31, 2027 and want to save 1% + $0.10 per card order.",
      "You want an active MoR with fast global onboarding, Apple/Google Pay, and local methods such as India UPI.",
    ],
    whenToPickRight: [
      "Not available for new store sign-ups (closed Nov 16, 2026); all transactions and renewals end March 31, 2027 with no extensions.",
      "Retained here strictly as a fee benchmark while existing stores plan migration to Dodo Payments, Paddle, Polar, Creem, or Stripe Managed Payments.",
    ],
    faqs: [
      {
        question: "When does Lemon Squeezy stop processing transactions and subscription renewals?",
        answer:
          "Per docs.lemonsqueezy.com/migration, Lemon Squeezy closed new sign-ups on Nov 16, 2026, launched its Stripe Managed Payments migration tool on Dec 2, 2026, recommends starting migration by mid-January 2027 (~8 weeks), and stops all transactions and subscription renewals on March 31, 2027 with no extensions.",
      },
      {
        question: "How much do I save migrating an existing Lemon Squeezy store to Dodo Payments before March 31, 2027?",
        answer:
          "On 100 monthly $29 card subscriptions ($2,900/mo), migrating from Lemon Squeezy to Dodo Payments saves $39/month ($468/year) across both US and international card buyers. If a large share of buyers use PayPal, check Dodo's +3.0% PayPal surcharge versus Paddle's 5% + $0.50 all-in rate.",
      },
      {
        question: "How does Dodo Payments' PayPal fee compare to Lemon Squeezy's historical rate?",
        answer:
          "Lemon Squeezy historically added +1.5% on PayPal checkouts (6.5% + $0.50), whereas Dodo Payments adds +3.0% (7.0% + $0.40). For PayPal-heavy migrating stores, Paddle (5% + $0.50 all-in) is often cheaper than Dodo.",
      },
      {
        question: "Can new SaaS stores still choose Lemon Squeezy over Dodo Payments?",
        answer:
          "No. Lemon Squeezy stopped accepting new users and stores on Nov 16, 2026. New stores should compare active MoR providers like Dodo Payments, Paddle, Polar.sh, or Creem.",
      },
    ],
  },
  {
    slug: "lemon-squeezy-vs-paddle",
    leftId: "lemon-squeezy",
    rightId: "paddle",
    title: "Lemon Squeezy vs Paddle Fee Calculator",
    seoTitle: "Lemon Squeezy vs Paddle Fee Calculator: March 2027 Migration Savings",
    seoDescription:
      "Compare existing Lemon Squeezy fees (shutting down March 31, 2027) against Paddle's flat 5% + $0.50 all-in MoR rate across international cards, PayPal, and subscriptions.",
    heroSummary:
      "Lemon Squeezy stops processing transactions and renewals on March 31, 2027—benchmark your existing Lemon Squeezy surcharges against migrating to Paddle's flat 5% + $0.50 MoR rate.",
    defaultPrice: 29,
    defaultSales: 100,
    defaultIntl: true,
    defaultSub: true,
    verdictSummary:
      "Lemon Squeezy stopped accepting new sign-ups on Nov 16, 2026 and permanently shuts down on March 31, 2027 (including subscription renewals, with no extensions). For existing stores migrating to Paddle, US one-time card fees stay identical (5% + $0.50), while international card, PayPal, or subscription stores typically save 2% to 3.5% of gross revenue by dropping Lemon Squeezy's stacked surcharges.",
    keyDifferences: [
      { topic: "Platform Status (2027)", left: "Closed to new stores · Shuts down 2027-03-31", right: "Active global MoR (open for migration)" },
      { topic: "Base MoR Rate", left: "5% + $0.50 (exit benchmark)", right: "5% + $0.50" },
      { topic: "International Card Fee", left: "+1.5% surcharge", right: "$0 extra (included)" },
      { topic: "PayPal Checkout Fee", left: "+1.5% surcharge", right: "$0 extra (included)" },
      { topic: "Subscription Renewal Fee", left: "+0.5% surcharge", right: "$0 extra (included)" },
      { topic: "Non-USD Payout FX", left: "Varies by payout (~1.5%)", right: "1.5%–3% FX if not USD" },
      { topic: "Global Tax / VAT (MoR)", left: "Included until 2027-03-31", right: "Included" },
    ],
    whenToPickLeft: [
      "Not available for new sign-ups (closed Nov 16, 2026); all payments and renewals stop March 31, 2027 with no extensions.",
      "Use this side strictly as your current fee benchmark while migrating by mid-January 2027 (Stripe Managed Payments or an active MoR).",
    ],
    whenToPickRight: [
      "You are migrating an existing Lemon Squeezy store before March 31, 2027 and sell subscriptions, PayPal, or non-US card orders.",
      "You want an active global MoR with flat 5% + $0.50 USD pricing and zero international or renewal surcharges.",
    ],
    faqs: [
      {
        question: "When does Lemon Squeezy stop processing transactions and subscription renewals?",
        answer:
          "According to docs.lemonsqueezy.com/migration, Lemon Squeezy stopped accepting new users and store sign-ups on Nov 16, 2026, released its Stripe Managed Payments migration tool on Dec 2, 2026, advises starting migration by mid-January 2027 (~8 weeks), and stops all transactions and subscription renewals on March 31, 2027 with no extensions.",
      },
      {
        question: "How much does migrating from Lemon Squeezy to Paddle save before March 31, 2027?",
        answer:
          "On US one-time card sales, both cost 5% + $0.50. On international card subscriptions, Lemon Squeezy's stacked rate is 7.0% + $0.50 vs Paddle's flat 5% + $0.50—saving 2.0% of gross revenue ($1,200/year on $5,000/mo MRR). On international PayPal subscriptions (8.5% + $0.50 vs 5% + $0.50), migrating to Paddle saves 3.5% of gross.",
      },
      {
        question: "Are both Lemon Squeezy and Paddle full Merchants of Record?",
        answer:
          "Both act as Merchant of Record for EU VAT, UK VAT, GST, and US sales tax, but Lemon Squeezy ceases all processing on March 31, 2027. Migrating to Paddle preserves full global MoR tax compliance without disruption.",
      },
      {
        question: "Should I migrate from Lemon Squeezy to Paddle or use the Stripe Managed Payments tool?",
        answer:
          "Stripe Managed Payments (launched Dec 2, 2026 at app.lemonsqueezy.com/migration) is available only to eligible regions and businesses. If you are ineligible—or want Paddle's flat 5% + $0.50 MoR schedule with built-in PayPal and B2B invoicing—Paddle is one of the strongest direct migration targets.",
      },
    ],
  },
  {
    slug: "polar-vs-paddle",
    leftId: "polar",
    rightId: "paddle",
    title: "Polar.sh vs Paddle Fee Calculator",
    seoTitle: "Polar.sh vs Paddle Fee Calculator: MoR Pricing & Break-Even",
    seoDescription:
      "Compare Polar.sh tiered MoR plans (Starter, Pro, Growth, Scale) vs Paddle's flat 5% + $0.50 all-in rate across US and international SaaS buyers.",
    heroSummary:
      "Compare Polar.sh's tiered MoR pricing against Paddle's flat 5% + $0.50 rate—including international card markups and monthly plan break-even.",
    defaultPrice: 49,
    defaultSales: 80,
    defaultIntl: false,
    defaultSub: true,
    verdictSummary:
      "For US-dominant SaaS above ~$1,500/mo MRR, Polar Pro ($20/mo + 3.8% + $0.40) beats Paddle (5% + $0.50). However, if most customers use non-US cards (+1.5% surcharge on Polar), Paddle remains cheaper on Starter and close on Pro.",
    keyDifferences: [
      { topic: "Entry / $0 Plan Rate", left: "5.0% + $0.50 (Starter)", right: "5.0% + $0.50" },
      { topic: "Paid Volume Tiers", left: "Pro 3.8% · Growth 3.6% · Scale 3.4%", right: "Custom enterprise quotes" },
      { topic: "International Card Fee", left: "+1.5% surcharge", right: "$0 extra (included)" },
      { topic: "Subscription Surcharge", left: "0% (included across tiers)", right: "0% (included)" },
      { topic: "Merchant of Record", left: "Full MoR", right: "Full MoR" },
    ],
    whenToPickLeft: [
      "You build developer tools, AI apps, or open-source products with mostly US cards and MRR above $1,500.",
      "You want self-serve public volume tiers down to 3.4% + $0.30 without sales calls.",
    ],
    whenToPickRight: [
      "A high share of your buyers are outside the US or prefer PayPal checkout.",
      "You want one predictable 5% + $0.50 rate with zero international card surcharges.",
    ],
    faqs: [
      {
        question: "At what revenue does Polar Pro beat Paddle?",
        answer:
          "On domestic US card transactions, Polar Pro ($20/mo + 3.8% + $0.40) beats Paddle (5% + $0.50) starting around $1,379–$1,650/month in gross revenue.",
      },
      {
        question: "Does Polar charge extra for international buyers?",
        answer:
          "Yes, Polar adds +1.5% on international (non-US) cards, whereas Paddle includes international cards in its 5% + $0.50 rate.",
      },
    ],
  },
  {
    slug: "gumroad-vs-lemon-squeezy",
    leftId: "gumroad",
    rightId: "lemon-squeezy",
    title: "Gumroad vs Lemon Squeezy Fee Calculator",
    seoTitle: "Gumroad vs Lemon Squeezy Fee Calculator: March 2027 Migration Cost",
    seoDescription:
      "Compare Gumroad (12.9% + $0.80 direct / 30% Discover) against existing Lemon Squeezy fees (shutting down March 31, 2027) to see the real cost of migrating.",
    heroSummary:
      "Lemon Squeezy closes March 31, 2027—measure the exact fee delta before moving an existing Lemon Squeezy store to Gumroad versus lower-fee active alternatives.",
    defaultPrice: 29,
    defaultSales: 60,
    defaultIntl: false,
    defaultSub: false,
    verdictSummary:
      "While Lemon Squeezy historically cost ~5.9%–7.9% less than Gumroad Direct on self-driven sales, Lemon Squeezy closed new sign-ups on Nov 16, 2026 and stops all transactions and renewals on March 31, 2027 (no extensions). Existing Lemon Squeezy stores moving to Gumroad Direct will pay significantly higher checkout fees unless they rely on Gumroad Discover—so compare Paddle, Dodo Payments, Payhip, Creem, or Polar before migrating.",
    keyDifferences: [
      { topic: "Platform Status (2027)", left: "Active MoR storefront", right: "Closed to new stores · Shuts down 2027-03-31" },
      { topic: "US Direct Card Sale", left: "12.9% + $0.80 (10%+$0.50 + card)", right: "5.0% + $0.50 (exit benchmark)" },
      { topic: "International Card Sale", left: "~14.4% + $0.80", right: "6.5% + $0.50" },
      { topic: "Marketplace Discovery", left: "Built-in Discover (30% cut)", right: "No marketplace (bring own traffic)" },
      { topic: "Volume Discount", left: "Drops to 5%+$0.50 past $20k/mo", right: "Discontinued on 2027-03-31" },
      { topic: "Global Tax / VAT (MoR)", left: "Included", right: "Included until 2027-03-31" },
    ],
    whenToPickLeft: [
      "You want an active MoR storefront with minimal setup and benefit from Gumroad Discover's built-in marketplace traffic.",
      "You are migrating a small digital product catalog from Lemon Squeezy and prioritize instant setup over lowest checkout fees.",
    ],
    whenToPickRight: [
      "Not available for new store sign-ups (closed Nov 16, 2026); all transactions and renewals stop March 31, 2027 with no extensions.",
      "Use this column strictly as your existing Lemon Squeezy fee baseline—for lower ongoing fees than Gumroad, compare Paddle, Dodo Payments, Payhip, Creem, or Polar.",
    ],
    faqs: [
      {
        question: "When does Lemon Squeezy stop processing transactions and subscription renewals?",
        answer:
          "Per docs.lemonsqueezy.com/migration, Lemon Squeezy stopped accepting new users and store sign-ups on Nov 16, 2026, launched its Stripe Managed Payments migration tool on Dec 2, 2026, advises starting migration by mid-January 2027 (~8 weeks), and stops all transactions and renewals on March 31, 2027 with no extensions.",
      },
      {
        question: "How much extra does moving an existing Lemon Squeezy store to Gumroad cost?",
        answer:
          "On 70 US direct card sales at $29 ($2,030/mo), Lemon Squeezy's baseline fee is $136.50/mo vs $317.87/mo on Gumroad Direct—an extra $181.37/month ($2,176/year). To keep fees near or below Lemon Squeezy before March 31, 2027, compare Paddle (5% + $0.50), Dodo Payments (4% + $0.40), Payhip Free (5% + card), or Payhip Plus ($29/mo + 2% + card).",
      },
      {
        question: "Can creators still switch from Gumroad to Lemon Squeezy?",
        answer:
          "No. Lemon Squeezy closed new registrations on Nov 16, 2026 and shuts down on March 31, 2027. Gumroad sellers seeking lower fees should compare Payhip, Paddle, Dodo Payments, Polar.sh, or Creem instead.",
      },
      {
        question: "Do both Gumroad and Lemon Squeezy handle EU VAT automatically?",
        answer:
          "Yes, both operate as Merchant of Record for global digital taxes, though Lemon Squeezy stops processing transactions on March 31, 2027. Gumroad remains active, while Paddle, Dodo Payments, Polar.sh, and Creem also offer full MoR coverage at lower rates.",
      },
    ],
  },
  {
    slug: "stan-store-vs-gumroad",
    leftId: "stan-store",
    rightId: "gumroad",
    title: "Stan Store vs Gumroad Fee Calculator",
    seoTitle: "Stan Store vs Gumroad Fee Calculator: $29/mo Break-Even Math",
    seoDescription:
      "Compare Stan Store ($29/mo + 0% fee + Stripe) against Gumroad (10% + $0.50 + Stripe) to find the exact monthly revenue where Stan Store saves thousands.",
    heroSummary:
      "Flat $29/month + 0% commission vs $0/month + 10% + $0.50 per order—find your exact break-even point and yearly profit gap.",
    defaultPrice: 29,
    defaultSales: 40,
    defaultIntl: false,
    defaultSub: false,
    verdictSummary:
      "Under ~$250–$290/month in sales, Gumroad's $0 monthly plan wins. The moment your store clears ~$300/month, Stan Store's 0% platform commission pulls rapidly ahead—saving over $1,100/year at $1,200/month.",
    keyDifferences: [
      { topic: "Monthly Fixed Plan", left: "$29/mo Creator ($99 Pro)", right: "$0/mo" },
      { topic: "Platform Transaction Cut", left: "0% across all tiers", right: "10% + $0.50 direct (30% Discover)" },
      { topic: "Payment Processing", left: "Stripe 2.9% + $0.30 / PayPal", right: "Card 2.9% + $0.30 / PayPal" },
      { topic: "Global Tax (MoR)", left: "Seller-managed", right: "Included (MoR)" },
      { topic: "Best Channel", left: "TikTok / IG link-in-bio + funnels", right: "Zero-overhead launch + Discover" },
    ],
    whenToPickLeft: [
      "You already sell over $300/month from Instagram, TikTok, or YouTube and want 0% platform commission.",
      "You want mobile-first link-in-bio checkout, calendar bookings, and upsells in one place.",
    ],
    whenToPickRight: [
      "You are validating a new product under $250/month and want $0 fixed monthly cost.",
      "You want Gumroad to handle EU/UK VAT and US sales tax automatically as Merchant of Record.",
    ],
    faqs: [
      {
        question: "At what monthly sales does Stan Store become cheaper than Gumroad?",
        answer:
          "Around $250–$290/month in gross sales (depending on average order price). For example, on ten $29 sales ($290/mo), Gumroad's extra 10% + $0.50 platform cut totals $34—already $5 higher than Stan Store's $29/mo plan.",
      },
      {
        question: "Does Stan Store handle sales tax like Gumroad?",
        answer:
          "No. Gumroad acts as Merchant of Record and remits VAT/sales tax automatically, whereas Stan Store connects to your own Stripe/PayPal and leaves tax compliance to you.",
      },
    ],
  },
  {
    slug: "gumroad-vs-payhip",
    leftId: "gumroad",
    rightId: "payhip",
    title: "Gumroad vs Payhip Fee Calculator",
    seoTitle: "Gumroad vs Payhip Fee Calculator: Free vs Plus vs Pro Savings",
    seoDescription:
      "Compare Gumroad fees against Payhip Free (5%), Plus ($29/mo + 2%), and Pro ($99/mo + 0%) plus Stripe/PayPal processing to find the lowest-cost storefront.",
    heroSummary:
      "See how quickly switching from Gumroad Direct to Payhip Free, Plus ($29/mo), or Pro ($99/mo) boosts net profit at your monthly volume.",
    defaultPrice: 29,
    defaultSales: 50,
    defaultIntl: false,
    defaultSub: false,
    verdictSummary:
      "Under standard self-driven domestic card checkout assumptions (excluding taxes, FX, refunds, and marketplace traffic), Payhip models lower fees than Gumroad Direct across typical revenue levels: Payhip Free saves 5% + $0.50 per order on Day 1, and Payhip Plus ($29/mo + 2%) lowers modeled fees further above ~$966.67/mo before rounding. Actual net proceeds depend on your connected gateway rate, tax scope, and whether you rely on Gumroad Discover.",
    keyDifferences: [
      { topic: "Free Plan Effective Rate (US Card)", left: "12.9% + $0.80", right: "7.9% + $0.30 (5% + Stripe)" },
      { topic: "Paid Plans to Cut Fees", left: "None (drops at $20k/mo)", right: "Plus $29/mo (2%) · Pro $99/mo (0%)" },
      { topic: "Payout Speed", left: "Weekly / scheduled payouts", right: "Instant via Stripe/PayPal" },
      { topic: "Marketplace Traffic", left: "Gumroad Discover (30%)", right: "None (bring your own audience)" },
    ],
    whenToPickLeft: [
      "You actively earn meaningful organic sales from Gumroad Discover.",
      "You want full global MoR coverage without connecting your own Stripe/PayPal.",
    ],
    whenToPickRight: [
      "You bring your own buyers and want instant Stripe/PayPal payouts with much lower fees.",
      "You sell over $1,000/month and want a predictable flat monthly plan (Plus or Pro).",
    ],
    workedExample: {
      heading: "Worked example: 50 sales at $19",
      verifiedDate: "2026-12-06",
      summary:
        "Fifty single-item USD card orders generate $950 before tax. Estimated proceeds are $787.50 on Gumroad Direct, $665.00 on Gumroad Discover, and $860.00 / $859.50 / $808.50 on Payhip Free / Plus / Pro. This example excludes refunds, chargebacks, discounts, FX, payout charges and taxes. The Payhip card rate is an illustration, not a universal gateway quote.",
      rows: [
        {
          plan: "Gumroad Direct",
          modeledRate: "10% + $0.50 + 2.9% + $0.30 card",
          grossSales: "$950.00",
          estimatedFees: "$162.50",
          estimatedProceeds: "$787.50",
        },
        {
          plan: "Gumroad Discover",
          modeledRate: "30% all-in (processing included)",
          grossSales: "$950.00",
          estimatedFees: "$285.00",
          estimatedProceeds: "$665.00",
        },
        {
          plan: "Payhip Free",
          modeledRate: "5% + 2.9% + $0.30 modeled card",
          grossSales: "$950.00",
          estimatedFees: "$90.00",
          estimatedProceeds: "$860.00",
          highlight: true,
        },
        {
          plan: "Payhip Plus",
          modeledRate: "$29/mo + 2% + 2.9% + $0.30 card",
          grossSales: "$950.00",
          estimatedFees: "$90.50",
          estimatedProceeds: "$859.50",
        },
        {
          plan: "Payhip Pro",
          modeledRate: "$99/mo + 0% + 2.9% + $0.30 card",
          grossSales: "$950.00",
          estimatedFees: "$141.50",
          estimatedProceeds: "$808.50",
        },
      ],
      roundingTitle: "Rounding",
      roundingBody:
        "At 2.9% + $0.30, the card fee on $19 is $0.851. Rounding each order gives $42.50 for 50 orders; summing before rounding gives $42.55. That $0.05 difference applies to rows with separate card processing. Gumroad Discover’s 30% already includes processing.",
      taxTitle: "Tax handling",
      taxBody:
        "Gumroad acts as Merchant of Record and handles applicable checkout tax collection and remittance where it has obligations. Payhip uses connected processors and separately handles covered digital EU/UK VAT and applicable US/Canadian sales tax. That is not blanket global MoR coverage.",
      sources: [
        { label: "Gumroad Pricing", url: "https://gumroad.com/pricing" },
        {
          label: "Gumroad Sales Tax & VAT",
          url: "https://gumroad.com/help/article/121-sales-tax-on-gumroad",
        },
        { label: "Payhip Pricing", url: "https://payhip.com/pricing" },
        {
          label: "Payhip EU/UK VAT & Tax",
          url: "https://help.payhip.com/article/105-eu-vat-on-digital-products",
        },
      ],
    },
    faqs: [
      {
        question: "Is Payhip really cheaper than Gumroad even on the Free plan?",
        answer:
          "Yes. Payhip Free charges 5% plus Stripe (2.9% + $0.30) = 7.9% + $0.30. Gumroad Direct charges 10% + $0.50 plus Stripe (2.9% + $0.30) = 12.9% + $0.80.",
      },
      {
        question: "Does Payhip require a Stripe or PayPal account?",
        answer:
          "Yes. Unlike Gumroad, Payhip connects directly to your Stripe or PayPal account so customer payments land right away.",
      },
      {
        question: "How much do I keep from 50 direct sales at $19?",
        answer:
          "The $950 example leaves $787.50 on Gumroad Direct or $860.00 on Payhip Free under the same modeled card fee. These are estimates, not payout quotes.",
      },
      {
        question: "When does Payhip Plus cost less than Free?",
        answer:
          "Above about $966.67 in monthly gross sales before rounding, because $29 ÷ (5% − 2%) ≈ $966.67. At $950 in this example, Free costs $0.50 less.",
      },
      {
        question: "How is a Merchant of Record different from a payment processor?",
        answer:
          "A MoR is the seller of record to the buyer and handles applicable checkout tax obligations. A payment processor moves the money; using one does not by itself transfer tax responsibility. Check Payhip’s separate tax coverage.",
      },
      {
        question: "What assumptions does CreatorFeeCalc use?",
        answer:
          "Fifty $19 USD card orders in one month, fees rounded per order, and platform fees separated from processing except when processing is included. The example excludes PayPal, international surcharges, taxes, FX, refunds, chargebacks and payout fees.",
      },
    ],
  },
  {
    slug: "buy-me-a-coffee-vs-kofi",
    leftId: "buymeacoffee",
    rightId: "kofi",
    title: "Buy Me a Coffee vs Ko-fi Fee Calculator",
    seoTitle: "Buy Me a Coffee vs Ko-fi Fee Calculator: Tips, Gold & PayPal",
    seoDescription:
      "Compare Buy Me a Coffee (5% + Stripe + 0.5% payout, no PayPal) vs Ko-fi (0% tips, 5% shop, $12 Gold, Stripe & PayPal) to see which creator tip page pays more.",
    heroSummary:
      "Compare Buy Me a Coffee's 8.4% + $0.30 Stripe-only cut against Ko-fi's 0% one-time tips, PayPal support, and $12/month Gold break-even.",
    defaultPrice: 10,
    defaultSales: 40,
    defaultIntl: false,
    defaultSub: false,
    verdictSummary:
      "Ko-fi wins on fees in almost every scenario: 0% platform fees on one-time tips (once Standard mode is toggled off) and a $12/mo Gold cap past $240/mo, plus PayPal support. Buy Me a Coffee only closes the gap when you turn on 'Supporter covers card fee'.",
    keyDifferences: [
      { topic: "Platform Fee (One-Time Tips)", left: "5% flat", right: "0% (with Standard mode OFF)" },
      { topic: "Platform Fee (Shop / Memberships)", left: "5% flat", right: "5% Free · 0% on Gold ($12/mo)" },
      { topic: "Stripe Payout Surcharge", left: "+0.5% payout fee", right: "$0 extra" },
      { topic: "PayPal Payout Support", left: "Not supported (Stripe only)", right: "Supported (Stripe + PayPal)" },
      { topic: "Supporter Covers Card Fee", left: "Built-in toggle", right: "Not built-in" },
    ],
    whenToPickLeft: [
      "You want the simplest minimalist tip page and plan to let supporters cover card processing fees.",
      "Your audience pays via Apple Pay / cards and you don't need PayPal payouts.",
    ],
    whenToPickRight: [
      "You want 0% platform fees on one-time donations or sell over $240/month in memberships/shop orders.",
      "You live outside Stripe's supported countries or your supporters prefer PayPal.",
    ],
    faqs: [
      {
        question: "Why does Ko-fi beat Buy Me a Coffee on default fees?",
        answer:
          "Buy Me a Coffee charges 5% platform + 2.9% + $0.30 Stripe + 0.5% payout (8.4% + $0.30). Ko-fi charges 0% platform fee on one-time tips (2.9% + $0.30) and caps all other fees at $12/month with Gold.",
      },
      {
        question: "Which one supports PayPal?",
        answer:
          "Only Ko-fi supports PayPal payouts. Buy Me a Coffee processes payouts exclusively through Stripe.",
      },
    ],
  },
  {
    slug: "substack-vs-patreon",
    leftId: "substack",
    rightId: "patreon",
    title: "Substack vs Patreon Fee Calculator",
    seoTitle: "Substack vs Patreon Fee Calculator: Real Creator Take-Home",
    seoDescription:
      "Compare Substack fees (13.6% + $0.30 web) vs Patreon fees (12.9% + $0.30 Standard or Legacy 5%–8%) across monthly, annual, and iOS memberships.",
    heroSummary:
      "Both take a headline 10% cut for new creators—compare how Stripe Billing's extra 0.7%, Legacy Patreon tiers, and iOS fees shift your actual payout.",
    defaultPrice: 10,
    defaultSales: 200,
    defaultIntl: false,
    defaultSub: true,
    verdictSummary:
      "On web cards for new creators, Patreon Standard (12.9% + $0.30) saves 0.7% over Substack (13.6% + $0.30) because Substack adds Stripe Billing's 0.7% fee. Legacy Patreon creators (5%–8%) save substantially more.",
    keyDifferences: [
      { topic: "Platform Fee (New Creators)", left: "10%", right: "10% Standard (post-Aug 2025)" },
      { topic: "Web Card Processing", left: "2.9% + $0.30 + 0.7% Stripe Billing", right: "2.9% + $0.30 (Legacy 5%+$0.10 if ≤$3)" },
      { topic: "Total US Web Effective Rate", left: "13.6% + $0.30", right: "12.9% + $0.30" },
      { topic: "Best Growth Lever", left: "Built-in Notes & newsletter referrals", right: "Multi-tier perks, podcasts & community" },
    ],
    whenToPickLeft: [
      "Your core product is a written newsletter and you want Substack's built-in recommendation network.",
      "You want email delivery + paid subscriptions bundled with zero setup.",
    ],
    whenToPickRight: [
      "You run a podcast, YouTube channel, or art community with multiple membership tiers.",
      "You hold a grandfathered Legacy Patreon account at 5% or 8%.",
    ],
    faqs: [
      {
        question: "Why is Substack 0.7% more expensive than Patreon on web cards?",
        answer:
          "Substack passes through Stripe Billing's 0.7% recurring subscription fee on top of Stripe's 2.9% + $0.30 card fee, making web fees 13.6% + $0.30 versus Patreon's 12.9% + $0.30.",
      },
      {
        question: "How do I cut fees on both Substack and Patreon?",
        answer:
          "Promote annual subscriptions (saving 11× the $0.30 per-charge flat fee each year) and encourage readers to subscribe via web browser rather than inside the iOS app.",
      },
    ],
  },
  {
    slug: "stripe-vs-paypal",
    leftId: "stripe",
    rightId: "paypal",
    title: "Stripe vs PayPal Fee Calculator",
    seoTitle: "Stripe vs PayPal Fee Calculator: Card, Cross-Border & FX Comparison",
    seoDescription:
      "Compare Stripe (2.9% + $0.30, ACH 0.8% $5 cap) vs PayPal (3.49% + $0.49 Checkout or 2.89% + $0.29 Advanced Card) across domestic, international, and FX payouts.",
    heroSummary:
      "Compare Stripe's 2.9% + $0.30 card baseline and $5-capped ACH against PayPal Checkout (3.49% + $0.49), PayPal Advanced Card (2.89% + $0.29), and cross-border FX spreads.",
    defaultPrice: 50,
    defaultSales: 60,
    defaultIntl: true,
    defaultSub: false,
    verdictSummary:
      "On standard checkouts, Stripe (2.9% + $0.30) beats PayPal Checkout (3.49% + $0.49) by 0.59% + $0.19 per order—and Stripe's ~1% FX conversion costs far less than PayPal's 3%–4% FX spread. PayPal Advanced Card (2.89% + $0.29) edges out Stripe on domestic US cards, while offering PayPal wallet checkout can lift conversion for non-card buyers.",
    keyDifferences: [
      { topic: "Standard US Online Rate", left: "2.9% + $0.30 (Cards)", right: "3.49% + $0.49 (PayPal Checkout)" },
      { topic: "Direct Card Checkout", left: "2.9% + $0.30", right: "2.99% + $0.49 Standard / 2.89% + $0.29 Advanced" },
      { topic: "International Card / Cross-Border", left: "+1.5% international card", right: "+1.5% cross-border commercial" },
      { topic: "Currency Conversion (FX)", left: "+1.0% currency conversion", right: "~3.0%–4.0% FX spread" },
      { topic: "US Bank Transfer (ACH)", left: "0.8% capped at $5.00", right: "Not standard on merchant checkout" },
    ],
    whenToPickLeft: [
      "Most buyers pay by credit/debit card, Apple Pay, or US bank ACH and you want lower fixed fees and 1% FX.",
      "You run SaaS subscriptions, API billing, or high-ticket invoices where Stripe ACH ($5 cap) saves hundreds.",
    ],
    whenToPickRight: [
      "Your buyers strongly prefer paying with PayPal balance, Pay Later, or regional wallets.",
      "Your business qualifies for PayPal Advanced Card Checkout (2.89% + $0.29) on domestic US card volume.",
    ],
    faqs: [
      {
        question: "How much cheaper is Stripe than PayPal on a $50 US sale?",
        answer:
          "On a domestic $50 order, Stripe deducts $1.75 (2.9% + $0.30) while PayPal Checkout deducts $2.24 (3.49% + $0.49)—a $0.49 saving per transaction, or $294/year at 50 orders per month.",
      },
      {
        question: "When is PayPal cheaper than Stripe?",
        answer:
          "Approved US businesses using PayPal Advanced Credit and Debit Card Payments pay 2.89% + $0.29—0.01% and $0.01 less than Stripe's 2.9% + $0.30 on domestic cards—provided no currency conversion is needed.",
      },
    ],
  },
  {
    slug: "stripe-vs-paddle",
    leftId: "stripe",
    rightId: "paddle",
    title: "Stripe vs Paddle Fee Calculator",
    seoTitle: "Stripe vs Paddle Fee Calculator: Direct Processing vs All-In MoR",
    seoDescription:
      "Compare Stripe (2.9% + $0.30 plus intl, Billing, and Tax add-ons) against Paddle (5% + $0.50 all-in Merchant of Record) for SaaS net profit and VAT compliance.",
    heroSummary:
      "Stripe starts lower at 2.9% + $0.30, but stacking international cards, Billing (+0.7%), and Tax (+0.5%) narrows the gap fast—see when Paddle's 5% + $0.50 MoR pays off.",
    defaultPrice: 49,
    defaultSales: 100,
    defaultIntl: true,
    defaultSub: true,
    verdictSummary:
      "For US-only one-time card payments, direct Stripe (2.9% + $0.30) keeps roughly 2.1% + $0.20 more than Paddle (5% + $0.50). Once you sell international SaaS subscriptions with Stripe Billing (+0.7%) and Stripe Tax (+0.5%), Stripe reaches 5.6% + $0.30 (6.6% with FX)—costing MORE than Paddle while still leaving VAT/sales tax filing on your shoulders.",
    keyDifferences: [
      { topic: "Base US Domestic Card", left: "2.9% + $0.30", right: "5.0% + $0.50 all-in" },
      { topic: "International Card + Sub + Tax", left: "5.6% + $0.30 (+1.5% intl, +0.7% Billing, +0.5% Tax)", right: "5.0% + $0.50 all-in" },
      { topic: "Global VAT & Sales Tax Filing", left: "Seller registers & files (Stripe Tax calculates only)", right: "Included — Full Merchant of Record" },
      { topic: "PayPal Checkout", left: "Not native (separate integration)", right: "Built-in at 5% + $0.50 (no extra fee)" },
      { topic: "Non-USD Payout FX", left: "+1.0% currency conversion", right: "Free USD payout (~1.5%–3% if non-USD)" },
    ],
    whenToPickLeft: [
      "Over 70% of your revenue is domestic US cards or high-ticket ACH ($5 cap) and you already have tax filing workflows.",
      "You need deep custom billing logic, Connect marketplace splits, or direct processor control.",
    ],
    whenToPickRight: [
      "You sell B2B or indie SaaS globally and want Paddle to handle EU VAT, UK VAT, GST, and US state sales tax filings.",
      "High international card and PayPal shares push stacked Stripe fees near or above Paddle's flat 5% + $0.50.",
    ],
    faqs: [
      {
        question: "Can direct Stripe actually cost more than Paddle?",
        answer:
          "Yes. On an international SaaS subscription using Stripe Billing (+0.7%) and Stripe Tax (+0.5%), Stripe totals 5.6% + $0.30 (or 6.6% + $0.30 with 1% FX), exceeding Paddle's 5% + $0.50 on USD settlements—before counting accounting fees for VAT filings.",
      },
      {
        question: "Does Stripe Tax make Stripe a Merchant of Record like Paddle?",
        answer:
          "No. Stripe Tax (+0.5%) calculates and tracks tax thresholds, but you remain the seller of record responsible for tax registrations, returns, and remittances.",
      },
    ],
  },
  {
    slug: "whop-vs-gumroad",
    leftId: "whop",
    rightId: "gumroad",
    title: "Whop vs Gumroad Fee Calculator",
    seoTitle: "Whop vs Gumroad Fee Calculator: 2.7% Base vs 12.9% Direct Cut",
    seoDescription:
      "Compare Whop (2.7% + $0.30 base plus optional Radar, Billing, Tax, and app add-ons) against Gumroad (12.9% + $0.80 direct / 30% Discover) for digital products.",
    heroSummary:
      "Compare Whop's low 2.7% + $0.30 starting rate (plus optional billing, tax, and community app add-ons) against Gumroad's 10% + $0.50 (+ card) direct rate and 30% Discover.",
    defaultPrice: 29,
    defaultSales: 60,
    defaultIntl: false,
    defaultSub: false,
    verdictSummary:
      "On self-driven traffic, Whop beats Gumroad Direct decisively: even with Radar/3DS ($0.10), Billing (+0.5%), and Tax Remittance (+2.0%) turned on (5.2% + $0.40 total), Whop saves over 7.7% + $0.40 per order versus Gumroad Direct (12.9% + $0.80). Gumroad only makes sense if you rely on Gumroad Discover traffic or want hands-off global MoR tax handling from sale one.",
    keyDifferences: [
      { topic: "US Direct Card Checkout", left: "2.7% + $0.30 (+ $0.10 Radar/3DS)", right: "12.9% + $0.80 (10%+$0.50 + card)" },
      { topic: "Optional Add-Ons / Upsells", left: "+0.5% Billing · +2% Tax · +3% legacy app", right: "Included in 10%+$0.50 cut" },
      { topic: "Marketplace Discovery", left: "Whop Marketplace (optional)", right: "Gumroad Discover (30% all-in)" },
      { topic: "Global Tax Compliance", left: "Optional +2% tax remittance add-on", right: "Built-in Merchant of Record" },
      { topic: "PayPal & ACH Support", left: "US ACH (0.8% $5 cap), no PayPal", right: "PayPal supported, no ACH" },
    ],
    whenToPickLeft: [
      "You drive your own buyers to courses, paid communities, software, or coaching and want fees starting at 2.7% + $0.30.",
      "You run Discord/Telegram memberships or recurring cohorts and want lower fees than Gumroad's 12.9% direct cut.",
    ],
    whenToPickRight: [
      "You want zero-setup digital downloads with automatic global VAT/sales tax remittance as Merchant of Record.",
      "You accept PayPal orders or benefit from Gumroad Discover's built-in organic marketplace.",
    ],
    faqs: [
      {
        question: "How much do I save switching from Gumroad to Whop at $2,000/month?",
        answer:
          "On 70 domestic $29 sales ($2,030/mo), Gumroad Direct takes $317.87/mo while Whop with Radar/3DS takes $82.81/mo—saving $235/month ($2,820/year). Even with Whop's +2% Tax and +0.5% Billing add-ons, Whop still saves over $2,200/year.",
      },
      {
        question: "Does Whop support PayPal like Gumroad?",
        answer:
          "No. Whop processes cards, Apple Pay, Google Pay, and US Bank ACH, whereas Gumroad supports both cards and PayPal.",
      },
    ],
  },
  {
    slug: "whop-vs-stan-store",
    leftId: "whop",
    rightId: "stan-store",
    title: "Whop vs Stan Store Fee Calculator",
    seoTitle: "Whop vs Stan Store Fee Calculator: $0/mo vs $29/mo Creator Storefront",
    seoDescription:
      "Compare Whop ($0/mo + 2.7% + $0.30 base + add-ons) vs Stan Store ($29–$299/mo + 0% fee + Stripe 2.9% + $0.30) to see which creator storefront keeps more net profit.",
    heroSummary:
      "Zero monthly subscription with modular add-ons on Whop vs $29–$299/month with 0% commission + Stripe on Stan Store—find which setup wins at your monthly revenue.",
    defaultPrice: 29,
    defaultSales: 50,
    defaultIntl: false,
    defaultSub: false,
    verdictSummary:
      "When you only need core checkout (2.7% + $0.40 incl. Radar/3DS), Whop beats Stan Store Creator ($29/mo + 2.9% + $0.30) at almost every volume because Whop has $0 monthly fee AND a lower base percentage. Stan Store pulls ahead only if you enable Whop's optional +2% Tax or +3% legacy app fees at higher monthly sales—or if you specifically want Stan's link-in-bio funnel and PayPal checkout.",
    keyDifferences: [
      { topic: "Monthly Fixed Plan", left: "$0/mo", right: "$29/mo Creator · $99 Pro · $299 Max" },
      { topic: "Base US Card Rate", left: "2.7% + $0.30 (+ $0.10 Radar/3DS)", right: "0% Stan + Stripe 2.9% + $0.30" },
      { topic: "Optional Feature Fees", left: "+0.5% Billing · +2% Tax · +3% legacy app", right: "Funnels & upsells included in $99 Pro" },
      { topic: "PayPal Checkout", left: "Not supported (Cards + US ACH)", right: "Supported (3.49% + $0.49)" },
      { topic: "Best Channel Fit", left: "Paid communities, cohorts & digital products", right: "TikTok / IG mobile link-in-bio + bookings" },
    ],
    whenToPickLeft: [
      "You want $0 monthly fixed overhead while testing offers or running paid communities and digital products.",
      "You sell high-ticket coaching via US Bank ACH (0.8%, $5 cap) and don't need PayPal.",
    ],
    whenToPickRight: [
      "You sell via TikTok or Instagram bio links and want mobile one-tap checkout, calendar bookings, and email flows included.",
      "Your customers pay with PayPal, or your volume makes Stan's flat $29/mo cheaper than Whop with +2% Tax/+3% app add-ons.",
    ],
    faqs: [
      {
        question: "Is Whop cheaper than Stan Store?",
        answer:
          "On basic US card sales without optional add-ons, yes—Whop ($0/mo + 2.7% + $0.40 incl. Radar/3DS) saves the $29/mo subscription AND 0.2% per order compared to Stan Store ($29/mo + 2.9% + $0.30). If you turn on Whop's +2% Tax or +3% app add-ons, Stan Store breaks even around $1,000–$1,500/month.",
      },
      {
        question: "Does either Whop or Stan Store act as a full Merchant of Record?",
        answer:
          "Neither is a default MoR. Stan Store leaves sales tax/VAT to the creator, while Whop offers an optional +2% Tax & Remittance add-on.",
      },
    ],
  },
];

export function getComparisonBySlug(slug: string): ComparisonMeta | undefined {
  return COMPARISONS.find((c) => c.slug === slug);
}
