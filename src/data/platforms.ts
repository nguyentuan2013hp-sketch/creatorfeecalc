import type { PlatformId } from "@/lib/fees";

export interface PlatformFaq {
  question: string;
  answer: string;
}

export type PlatformCategory =
  | "Merchant of Record"
  | "Creator Storefront"
  | "Newsletter & Membership"
  | "Payment Processor";

export interface PlatformMeta {
  id: PlatformId;
  name: string;
  shortName: string;
  slug: string; // e.g. "gumroad-fee-calculator"
  hasStandalonePage: boolean;
  category: PlatformCategory;
  isMoR: boolean;
  headlineRate: string;
  monthlyPlanLabel: string;
  seoTitle: string;
  seoDescription: string;
  heroSummary: string;
  officialUrl: string;
  feeHighlights: string[];
  formulaSummary: string[];
  hiddenFeeWarnings: string[];
  bestFor: string;
  quickPrices: number[];
  faqs: PlatformFaq[];
  relatedComparisons: string[]; // comparison slugs
}

export const PLATFORMS: Record<PlatformId, PlatformMeta> = {
  creem: {
    id: "creem",
    name: "Creem",
    shortName: "Creem",
    slug: "creem-fee-calculator",
    hasStandalonePage: true,
    category: "Merchant of Record",
    isMoR: true,
    headlineRate: "3.9% + $0.40 all-in (MoR)",
    monthlyPlanLabel: "$0/mo",
    seoTitle: "Creem Fee Calculator: 3.9% + $0.40 MoR & Payout Estimator",
    seoDescription:
      "Calculate your exact Creem.io net payout with its flat 3.9% + $0.40 Merchant of Record rate, zero international/subscription surcharges, plus bank & USDC payout fees.",
    heroSummary:
      "Flat 3.9% + $0.40 MoR pricing with zero international or subscription markups—plus optional bank (1%, $7 min) and USDC (2%) payout cost modeling.",
    officialUrl: "https://www.creem.io/pricing",
    feeHighlights: [
      "Standard Merchant of Record pricing is a flat 3.9% + $0.40 per successful order with $0 monthly fees.",
      "One-time payments, subscriptions, and international cards all stay at 3.9% + $0.40 with no stacked checkout surcharges.",
      "Watch withdrawal costs: bank payouts cost 1% ($7 minimum, paid on the 1st and 15th) and Polygon USDC payouts cost 2%.",
    ],
    formulaSummary: [
      "Checkout Fee (Any Card / Subscription / Global) = Price × 3.9% + $0.40",
      "With Bank Payout = Checkout Fee + max($7, Net × 1.0%)",
      "With USDC Payout (Polygon) = Checkout Fee + Net × 2.0%",
    ],
    hiddenFeeWarnings: [
      "Checkout fees are lower than Paddle (3.9% vs 5%), but the 1% ($7 min) bank payout fee narrows the gap on small monthly withdrawals.",
      "Optional growth tools add extra percentages when enabled: Affiliate (+2%), Revenue Splits (+2%), and Abandoned-Cart Recovery (+5% on recovered orders).",
    ],
    bestFor: "Indie SaaS, AI apps, and global solo founders wanting low-friction MoR pricing below Paddle's 5%.",
    quickPrices: [15, 29, 49, 99, 199, 499],
    faqs: [
      {
        question: "What is Creem's exact fee?",
        answer:
          "Creem charges a flat 3.9% + $0.40 per transaction with $0 monthly fee, covering global sales tax/VAT as Merchant of Record. Bank payouts add 1% ($7 minimum) and USDC payouts add 2%.",
      },
      {
        question: "Is Creem cheaper than Paddle even after payout fees?",
        answer:
          "Usually yes once monthly payouts exceed ~$700. Even including the 1% bank withdrawal fee (~4.9% + $0.40 effective), Creem edges out Paddle's 5% + $0.50 on USD payouts.",
      },
      {
        question: "Does Creem charge extra for international cards or subscriptions?",
        answer:
          "No. Creem keeps the same 3.9% + $0.40 transaction rate across international buyers and recurring SaaS subscriptions.",
      },
    ],
    relatedComparisons: ["creem-vs-paddle"],
  },

  dodo: {
    id: "dodo",
    name: "Dodo Payments",
    shortName: "Dodo",
    slug: "dodo-payments-fee-calculator",
    hasStandalonePage: true,
    category: "Merchant of Record",
    isMoR: true,
    headlineRate: "4.0% + $0.40 (+ intl/sub/PayPal)",
    monthlyPlanLabel: "$0/mo",
    seoTitle: "Dodo Payments Fee Calculator: 4% + $0.40 MoR & Surcharges",
    seoDescription:
      "Calculate your true Dodo Payments payout after its 4% + $0.40 MoR base rate, +1.5% international, +0.5% subscription, and +3% PayPal surcharges.",
    heroSummary:
      "Model Dodo Payments' 4% + $0.40 pay-as-you-go MoR rate alongside +1.5% international cards, +0.5% subscriptions, and +3% PayPal/BNPL surcharges.",
    officialUrl: "https://dodopayments.com/pricing",
    feeHighlights: [
      "Pay-as-you-go MoR starts at 4.0% + $0.40 for domestic US cards/wallets with $0 monthly fees and global VAT/sales tax compliance.",
      "Surcharges stack by buyer profile: +1.5% international payments, +0.5% subscriptions/usage billing, and +3.0% for PayPal or BNPL.",
      "Standard payouts of $1,000+ are free ($5 under $1,000; $25 for non-US USD SWIFT wires), and ACH/SEPA direct debits cap at 1.5% ($15/€15 max).",
    ],
    formulaSummary: [
      "US Domestic One-Time Card = Price × 4.0% + $0.40",
      "International Card Subscription = Price × (4.0% + 1.5% + 0.5%) + $0.40 = 6.0% + $0.40",
      "PayPal / BNPL Checkout = Base + 3.0% surcharge",
    ],
    hiddenFeeWarnings: [
      "On an international recurring subscription, stacked surcharges push Dodo Payments to 6.0% + $0.40—1 percentage point above Paddle's flat 5% + $0.50.",
      "PayPal checkouts add +3.0%, and refunds incur a $1.00 refund processing fee ($30 per chargeback).",
    ],
    bestFor: "Global indie SaaS and AI developers (especially outside the US) selling domestic US cards, UPI/India, or one-time licenses.",
    quickPrices: [15, 29, 49, 99, 199, 499],
    faqs: [
      {
        question: "How much does Dodo Payments actually charge?",
        answer:
          "Base MoR pricing is 4% + $0.40 for US domestic one-time cards. International payments add +1.5%, recurring subscriptions add +0.5%, and PayPal/BNPL adds +3%.",
      },
      {
        question: "Is Dodo Payments cheaper than Lemon Squeezy?",
        answer:
          "On card payments, yes—Dodo Payments' 4% + $0.40 base undercuts Lemon Squeezy's 5% + $0.50 by 1% + $0.10 across both domestic and international card sales. On PayPal, Lemon Squeezy (+1.5%) can beat Dodo (+3.0%).",
      },
      {
        question: "Does Dodo Payments charge for payouts?",
        answer:
          "Standard payouts of $1,000 or more are free. Payouts under $1,000 carry a $5 fee, and USD SWIFT wires to non-US banks cost $25.",
      },
    ],
    relatedComparisons: ["dodo-payments-vs-lemon-squeezy"],
  },

  paddle: {
    id: "paddle",
    name: "Paddle",
    shortName: "Paddle",
    slug: "paddle-fee-calculator",
    hasStandalonePage: true,
    category: "Merchant of Record",
    isMoR: true,
    headlineRate: "5% + $0.50 all-in (MoR)",
    monthlyPlanLabel: "$0/mo",
    seoTitle: "Paddle Fee Calculator: MoR All-In Payout & Non-USD FX Estimator",
    seoDescription:
      "Calculate your exact Paddle net revenue with its flat 5% + $0.50 Merchant of Record pricing, zero intl/PayPal surcharges, and optional FX payout margin.",
    heroSummary:
      "Flat 5% + $0.50 all-in MoR pricing with zero checkout markups on international cards, PayPal, or subscriptions—just watch non-USD payout FX.",
    officialUrl: "https://www.paddle.com/pricing",
    feeHighlights: [
      "Paddle keeps one transparent 5% + $0.50 all-in Merchant of Record rate across domestic, international, PayPal, and subscription orders.",
      "Zero checkout surcharges make Paddle highly predictable for B2B SaaS with European or global buyers.",
      "Main hidden cost: settling payouts in non-USD currencies typically carries a 1.5%–3% FX spread.",
    ],
    formulaSummary: [
      "USD Settlement (Any Card / PayPal / Subscription) = Price × 5% + $0.50",
      "Non-USD Payout Estimate = Price × 5% + $0.50 + ~2.0% FX margin",
    ],
    hiddenFeeWarnings: [
      "Set your payout currency to USD (e.g., Wise Business or Mercury) to avoid Paddle's 1.5%–3% automatic FX spread.",
      "On micro-transactions under $10, the $0.50 fixed fee pushes effective rates above 10%.",
    ],
    bestFor: "Global B2B SaaS and subscription software with high international buyer and PayPal mix.",
    quickPrices: [15, 29, 49, 99, 199, 499],
    faqs: [
      {
        question: "Does Paddle charge extra for international cards or PayPal?",
        answer:
          "No. Paddle's 5% + $0.50 rate is all-in at checkout across international cards, PayPal, Apple Pay, and recurring subscriptions.",
      },
      {
        question: "How do I avoid Paddle's FX conversion margin?",
        answer:
          "Set your Paddle payout currency to USD and withdraw into a USD multi-currency account (like Wise Business or Mercury) rather than letting Paddle convert into local currency.",
      },
      {
        question: "Does Paddle handle EU VAT and US sales tax?",
        answer:
          "Yes. As Merchant of Record, Paddle calculates, collects, files, and remits global sales taxes, VAT, and GST on your behalf.",
      },
    ],
    relatedComparisons: ["lemon-squeezy-vs-paddle", "polar-vs-paddle", "creem-vs-paddle", "stripe-vs-paddle"],
  },

  polar: {
    id: "polar",
    name: "Polar.sh",
    shortName: "Polar.sh",
    slug: "polar-fee-calculator",
    hasStandalonePage: true,
    category: "Merchant of Record",
    isMoR: true,
    headlineRate: "5%+$0.50 down to 3.4%+$0.30",
    monthlyPlanLabel: "$0–$400/mo",
    seoTitle: "Polar.sh Fee Calculator: New Tiered Pricing & Break-Even Solver",
    seoDescription:
      "Calculate your Polar.sh net revenue across Starter ($0), Pro ($20), Growth ($100), and Scale ($400) plans and find your exact tier break-even point.",
    heroSummary:
      "Compare Polar.sh's four-tier MoR pricing (Starter to Scale) and auto-detect the exact monthly revenue where upgrading saves money.",
    officialUrl: "https://polar.sh/resources/pricing",
    feeHighlights: [
      "Polar offers 4 public tiers: Starter ($0/mo, 5% + $0.50), Pro ($20/mo, 3.8% + $0.40), Growth ($100/mo, 3.6% + $0.35), and Scale ($400/mo, 3.4% + $0.30).",
      "Subscription renewals carry 0% extra surcharge across all plans.",
      "International (non-US) cards incur a +1.5% surcharge, and Stripe Connect withdrawal fees apply on payouts.",
    ],
    formulaSummary: [
      "Starter ($0/mo) = Price × 5.0% + $0.50",
      "Pro ($20/mo) = $20/mo + Price × 3.8% + $0.40 (beats Starter past ~$1,379/mo)",
      "Growth ($100/mo) = $100/mo + Price × 3.6% + $0.35 (beats Pro past ~$5,634/mo)",
      "Scale ($400/mo) = $400/mo + Price × 3.4% + $0.30 (beats Growth past ~$19,048/mo)",
    ],
    hiddenFeeWarnings: [
      "International cards still add +1.5% on Polar.sh—toggle international buyers when comparing Polar Pro against Paddle or Creem.",
      "Polar passes through Stripe payout fees ($2/mo active payout + 0.25% + $0.25 domestic withdrawal).",
    ],
    bestFor: "Developer tools, AI SaaS, and open-source products scaling past $1,500/mo with mostly US cardholders.",
    quickPrices: [15, 29, 49, 99, 199, 499],
    faqs: [
      {
        question: "When is Polar.sh Pro ($20/mo) cheaper than Starter ($0/mo)?",
        answer:
          "Because Pro cuts transaction fees from 5% + $0.50 down to 3.8% + $0.40, it typically breaks even around $1,379–$1,650 in monthly gross sales depending on average order value.",
      },
      {
        question: "Does Polar.sh charge extra for subscriptions?",
        answer:
          "No. Polar dropped its 0.5% subscription surcharge under its tiered pricing schedule.",
      },
      {
        question: "Is Polar.sh cheaper than Paddle?",
        answer:
          "For US-heavy SaaS above ~$1,500/month, Polar Pro (3.8% + $0.40 + $20/mo) beats Paddle (5% + $0.50). If most buyers use non-US cards (+1.5% on Polar), Paddle can still win until higher tiers.",
      },
    ],
    relatedComparisons: ["polar-vs-paddle"],
  },

  "lemon-squeezy": {
    id: "lemon-squeezy",
    name: "Lemon Squeezy",
    shortName: "Lemon Squeezy",
    slug: "lemon-squeezy-fee-calculator",
    hasStandalonePage: true,
    category: "Merchant of Record",
    isMoR: true,
    headlineRate: "5% + $0.50 (+ up to 3.5% surcharges)",
    monthlyPlanLabel: "$0/mo",
    seoTitle: "Lemon Squeezy Fee Calculator & March 2027 Shutdown Migration Cost Benchmark",
    seoDescription:
      "Benchmark existing Lemon Squeezy fees (5% + $0.50 plus intl, PayPal & sub surcharges up to 8.5% + $0.50) before the March 31, 2027 shutdown against Paddle, Dodo, Polar, Creem, Payhip & Gumroad.",
    heroSummary:
      "Benchmark your existing Lemon Squeezy effective rate (5%–8.5% + $0.50) before the March 31, 2027 shutdown and compare net payout when migrating to active alternatives.",
    officialUrl: "https://docs.lemonsqueezy.com/migration",
    feeHighlights: [
      "Existing Merchant of Record schedule is 5% + $0.50 base, kept here strictly as a migration benchmark before the March 31, 2027 shutdown.",
      "Checkout surcharges stack individually: +1.5% non-US cards, +1.5% PayPal, and +0.5% subscriptions—reaching 8.5% + $0.50.",
      "New user and store sign-ups closed on 2026-11-16; existing stores can migrate via Stripe Managed Payments (launched 2026-12-02) or move to Paddle, Dodo Payments, Polar.sh, Creem, Payhip, or Gumroad.",
    ],
    formulaSummary: [
      "US Domestic One-Time Card = Price × 5% + $0.50",
      "International Card Subscription = Price × (5% + 1.5% + 0.5%) + $0.50 = 7.0% + $0.50",
      "International PayPal Subscription = Price × (5% + 1.5% + 1.5% + 0.5%) + $0.50 = 8.5% + $0.50",
    ],
    hiddenFeeWarnings: [
      "Official shutdown deadline: Lemon Squeezy stops processing all transactions and existing subscription renewals on March 31, 2027 (no extensions; recommended latest start is mid-January 2027).",
      "For global subscription SaaS, your existing effective Lemon Squeezy rate is 7.0%–8.5% + $0.50—migrating to Paddle or Creem often saves 2%–3.5% of gross revenue.",
    ],
    bestFor:
      "Existing Lemon Squeezy stores benchmarking exit costs ahead of the March 31, 2027 shutdown (closed to new sign-ups since 2026-11-16; new stores should choose an active platform).",
    quickPrices: [9, 19, 29, 49, 99, 199],
    faqs: [
      {
        question: "When does Lemon Squeezy stop processing transactions and subscription renewals?",
        answer:
          "According to docs.lemonsqueezy.com/migration, Lemon Squeezy stopped accepting new users and new store sign-ups on Nov 16, 2026, launched its Stripe Managed Payments migration tool on Dec 2, 2026, recommends starting migration by mid-January 2027 (~8 weeks), and permanently stops all transactions—including existing subscription renewals—on March 31, 2027 with no extensions offered.",
      },
      {
        question: "How much do fees change when migrating an existing Lemon Squeezy store before March 31, 2027?",
        answer:
          "Compared to Lemon Squeezy's 5% + $0.50 base (up to 7.0%–8.5% + $0.50 with international, subscription, and PayPal surcharges): moving to Paddle (5% + $0.50 flat USD) saves 2%–3.5% on global subscriptions; Dodo Payments (4% + $0.40 base) saves 1% + $0.10 on card orders; Creem (3.9% + $0.40 + payout fee) cuts checkout fees further; Payhip Free (5% + card) or Plus ($29/mo + 2% + card) is lower for direct card sales without full global MoR; Gumroad Direct (10% + $0.50 + card) costs ~5.9%–7.9% more.",
      },
      {
        question: "Why is my existing Lemon Squeezy fee higher than 5% + $0.50?",
        answer:
          "Lemon Squeezy adds +1.5% for non-US cards, +1.5% for PayPal checkouts, and +0.5% for subscription renewals. When all three apply, the checkout rate becomes 8.5% + $0.50.",
      },
      {
        question: "Should an existing Lemon Squeezy store migrate to Paddle or Stripe Managed Payments?",
        answer:
          "If your business and region are eligible for Stripe Managed Payments (via app.lemonsqueezy.com/migration), the official tool helps transfer active subscriptions smoothly. If you want an independent all-in MoR at a flat 5% + $0.50 with zero international card, PayPal, or subscription surcharges, Paddle typically saves 2%–3.5% of gross revenue on global SaaS.",
      },
      {
        question: "Can new sellers still open a Lemon Squeezy store instead of Gumroad or Payhip?",
        answer:
          "No. Lemon Squeezy stopped accepting new users and new store sign-ups on Nov 16, 2026 and shuts down on March 31, 2027. New sellers should evaluate active alternatives such as Paddle, Dodo Payments, Polar.sh, Creem, Payhip, Gumroad, or Stripe directly.",
      },
    ],
    relatedComparisons: ["lemon-squeezy-vs-paddle", "gumroad-vs-lemon-squeezy", "dodo-payments-vs-lemon-squeezy"],
  },

  gumroad: {
    id: "gumroad",
    name: "Gumroad",
    shortName: "Gumroad",
    slug: "gumroad-fee-calculator",
    hasStandalonePage: true,
    category: "Merchant of Record",
    isMoR: true,
    headlineRate: "10% + $0.50 (+ card) / 30% Discover",
    monthlyPlanLabel: "$0/mo",
    seoTitle: "Gumroad Fee Calculator: Direct vs Discover & Reverse Pricing",
    seoDescription:
      "Calculate your exact Gumroad payout after the 10% + $0.50 direct fee, card/PayPal processing, the $20k volume tier drop to 5%, or the 30% Discover cut.",
    heroSummary:
      "Model Gumroad direct sales (12.9% + $0.80 real domestic rate), 30% Discover marketplace orders, and the automatic 5% tier above $20,000/month.",
    officialUrl: "https://gumroad.com/pricing",
    feeHighlights: [
      "Direct sales carry a 10% + $0.50 platform cut plus separate card (2.9% + $0.30) or PayPal (3.49% + $0.49) processing.",
      "Once calendar-month direct sales exceed $20,000, the platform cut drops to 5% + $0.50 on incremental revenue.",
      "Gumroad Discover marketplace orders carry a flat 30% all-in cut (processing included).",
    ],
    formulaSummary: [
      "Direct Card Sale = Price × 10% + $0.50 (Gumroad) + Price × 2.9% + $0.30 (Card) = 12.9% + $0.80",
      "Direct PayPal Sale = Price × 10% + $0.50 (Gumroad) + Price × 3.49% + $0.49 (PayPal) = 13.49% + $0.99",
      "Gumroad Discover Sale = Price × 30% (all-in)",
    ],
    hiddenFeeWarnings: [
      "Processing is NOT included in Gumroad's headline 10% direct rate—your true US card cut starts at 12.9% + $0.80.",
      "On a $9 ebook, the combined $0.80 fixed fee alone eats 8.9%, pushing effective fees above 21.7%.",
    ],
    bestFor: "First-time digital product creators testing demand with zero monthly cost or leveraging Discover traffic.",
    quickPrices: [9, 19, 29, 49, 99, 199],
    faqs: [
      {
        question: "How much does Gumroad actually take?",
        answer:
          "On a direct US card sale under $20,000/month, Gumroad charges 10% + $0.50 plus 2.9% + $0.30 payment processing—effectively 12.9% + $0.80. On a $29 product, fees are $4.54 and you keep $24.46.",
      },
      {
        question: "Does Gumroad still charge 30% on Discover sales?",
        answer:
          "Yes. Any sale attributed to Gumroad Discover carries a flat 30% fee (processing included). You can toggle Discover off if you bring 100% of your own traffic.",
      },
      {
        question: "When does Gumroad's fee drop from 10% to 5%?",
        answer:
          "Direct sales drop from 10% + $0.50 to 5% + $0.50 on revenue above $20,000 within a calendar month. Card or PayPal processing still applies on top.",
      },
      {
        question: "Does Gumroad handle EU VAT and US sales tax?",
        answer:
          "Yes. Gumroad acts as Merchant of Record, collecting and remitting global VAT, GST, and applicable US state sales taxes automatically.",
      },
    ],
    relatedComparisons: ["gumroad-vs-lemon-squeezy", "gumroad-vs-payhip", "stan-store-vs-gumroad", "whop-vs-gumroad"],
  },

  "stan-store": {
    id: "stan-store",
    name: "Stan Store",
    shortName: "Stan Store",
    slug: "stan-store-fee-calculator",
    hasStandalonePage: true,
    category: "Creator Storefront",
    isMoR: false,
    headlineRate: "0% platform fee ($29–$299/mo + card)",
    monthlyPlanLabel: "$29 / $99 / $299",
    seoTitle: "Stan Store Fee Calculator: 0% Commission + Stripe & Break-Even",
    seoDescription:
      "Calculate your Stan Store net payout across Creator ($29/mo), Creator Pro ($99/mo), and Max ($299/mo) with 0% platform cut plus Stripe/PayPal fees.",
    heroSummary:
      "Zero platform commission across every tier—just $29–$299/month plus Stripe (2.9% + $0.30) or PayPal processing. See when it beats Gumroad.",
    officialUrl: "https://help.stan.store/article/31-creator-vs-creator-pro",
    feeHighlights: [
      "Stan Store charges 0% platform transaction fees on all plans: Creator ($29/mo), Creator Pro ($99/mo), and Creator Max ($299/mo).",
      "Third-party processing still applies: Stripe (2.9% + $0.30 US, +1.5% international) or PayPal (3.49% + $0.49).",
      "Creator ($29/mo) beats Gumroad Direct (10% + $0.50 extra cut) starting around ~$250–$290/month in sales.",
    ],
    formulaSummary: [
      "Creator ($29/mo) = $29/mo + 0% Stan + Stripe (2.9% + $0.30)",
      "Creator Pro ($99/mo) = $99/mo + 0% Stan + Stripe (2.9% + $0.30)",
      "Stripe Bank Cashout = 0.25% + $0.25 per payout ($1.00 min)",
    ],
    hiddenFeeWarnings: [
      "Below ~$290/mo in sales, Stan's $29/mo subscription costs more than a $0/mo platform like Payhip Free or Gumroad.",
      "Stan Store is not a Merchant of Record—global VAT/sales tax compliance remains the creator's responsibility.",
    ],
    bestFor: "Social-first creators on TikTok, Instagram, and YouTube selling guides, coaching, and courses above $500/month.",
    quickPrices: [19, 29, 49, 99, 199, 499],
    faqs: [
      {
        question: "Does Stan Store really take 0% transaction fees?",
        answer:
          "Yes, Stan takes 0% commission on all plans. However, Stripe (2.9% + $0.30 US cards, +1.5% international) or PayPal (3.49% + $0.49) still deduct standard processing fees.",
      },
      {
        question: "When is Stan Store ($29/mo) cheaper than Gumroad?",
        answer:
          "Because Gumroad charges an extra 10% + $0.50 on top of card processing, Stan Store Creator ($29/mo) pays for itself once monthly sales pass roughly $250–$290.",
      },
      {
        question: "What is the difference between Stan Creator ($29) and Creator Pro ($99)?",
        answer:
          "Both have 0% platform fees. Creator Pro adds email marketing flows, upsells, order bumps, payment plans, Klarna/Afterpay, and affiliate tracking.",
      },
    ],
    relatedComparisons: ["stan-store-vs-gumroad", "whop-vs-stan-store"],
  },

  payhip: {
    id: "payhip",
    name: "Payhip",
    shortName: "Payhip",
    slug: "payhip-fee-calculator",
    hasStandalonePage: true,
    category: "Creator Storefront",
    isMoR: false,
    headlineRate: "5% Free / 2% Plus / 0% Pro (+ card)",
    monthlyPlanLabel: "$0 / $29 / $99",
    seoTitle: "Payhip Fee Calculator: Free vs Plus vs Pro Break-Even Calculator",
    seoDescription:
      "Calculate your exact Payhip payout across Free (5%), Plus ($29/mo + 2%), and Pro ($99/mo + 0%) plans plus Stripe/PayPal fees and auto-find the cheapest tier.",
    heroSummary:
      "Calculate Payhip payouts after platform + Stripe/PayPal fees, and auto-detect whether Free, Plus ($29/mo), or Pro ($99/mo) keeps the most profit.",
    officialUrl: "https://payhip.com/pricing",
    feeHighlights: [
      "All 3 plans unlock identical storefront features—you only upgrade to cut transaction fees.",
      "Exact break-even math: Plus ($29/mo, 2%) beats Free (5%) at $967/month; Pro ($99/mo, 0%) beats Plus at $3,500/month.",
      "Stripe (2.9% + $0.30) or PayPal (3.49% + $0.49) processing applies on top of every plan.",
    ],
    formulaSummary: [
      "Free Forever = Price × 5% + Stripe (2.9% + $0.30) = 7.9% + $0.30",
      "Plus ($29/mo) = $29/mo + Price × 2% + Stripe (2.9% + $0.30)",
      "Pro ($99/mo) = $99/mo + 0% Payhip + Stripe (2.9% + $0.30)",
    ],
    hiddenFeeWarnings: [
      "Never stay on Payhip Free past $1,000/month—upgrading to Plus ($29/mo) immediately saves money.",
      "Payhip's 0% Pro plan still incurs Stripe/PayPal processing (~2.9% + $0.30).",
    ],
    bestFor: "Ebook, course, and template sellers moving off Gumroad to slash fees from 12.9% down to ~3%–7.9%.",
    quickPrices: [9, 19, 29, 49, 99, 199],
    faqs: [
      {
        question: "When should I upgrade from Payhip Free to Plus or Pro?",
        answer:
          "Upgrade to Plus ($29/mo) past $967/month in sales (3% savings = $29). Upgrade to Pro ($99/mo) past $3,500/month (2% savings = $70 difference).",
      },
      {
        question: "How much cheaper is Payhip than Gumroad?",
        answer:
          "Even on Payhip Free (7.9% + $0.30 with Stripe), you save 5% + $0.50 per sale versus Gumroad Direct (12.9% + $0.80). At $2,000/month, Payhip Plus saves over $1,900/year.",
      },
      {
        question: "Does Payhip handle EU/UK VAT?",
        answer:
          "Yes, Payhip automates EU and UK VAT collection and remittance on digital products, while connecting directly to your own Stripe or PayPal account.",
      },
    ],
    relatedComparisons: ["gumroad-vs-payhip"],
  },

  whop: {
    id: "whop",
    name: "Whop",
    shortName: "Whop",
    slug: "whop-fee-calculator",
    hasStandalonePage: true,
    category: "Creator Storefront",
    isMoR: false,
    headlineRate: "2.7% + $0.30 (+ optional add-ons)",
    monthlyPlanLabel: "$0/mo",
    seoTitle: "Whop Fee Calculator: Base 2.7% + $0.30 & Hidden Add-On Estimator",
    seoDescription:
      "Calculate your real Whop take-home revenue including base 2.7% + $0.30 processing, Radar/3DS, international cards, Billing (+0.5%), Tax (+2%), and app fees.",
    heroSummary:
      "Whop starts at 2.7% + $0.30, but Radar/3DS, subscription billing, tax remittance, and gated community apps add up fast. Toggle each add-on live.",
    officialUrl: "https://whop.com/pricing",
    feeHighlights: [
      "Base domestic card processing starts at 2.7% + $0.30 with $0/month fixed cost.",
      "Common add-ons: $0.07 Radar + $0.03 3DS, +1.5% international card, +1% FX, +0.5% Billing, and +2% optional tax remittance.",
      "Legacy or optional third-party community app automations (Discord, Telegram, TradingView) can still add a 3% app fee when enabled.",
    ],
    formulaSummary: [
      "Base Direct Card = Price × 2.7% + $0.30 (+ $0.10 Radar/3DS)",
      "With Billing + Tax Remittance = Price × (2.7% + 0.5% + 2.0%) + $0.40 = 5.2% + $0.40",
      "With Gated App + International = Add +3.0% (app) + 1.5% (intl)",
    ],
    hiddenFeeWarnings: [
      "Check whether your storefront still enables Billing (+0.5%), Tax Remittance (+2%), or legacy community app fees (+3%) before comparing Whop to Stripe or Paddle.",
      "Disputes carry a $15 chargeback fee.",
    ],
    bestFor: "Paid communities, Discord/Telegram memberships, coaching cohorts, and info-product sellers.",
    quickPrices: [19, 29, 49, 99, 199, 499],
    faqs: [
      {
        question: "What is Whop's real fee?",
        answer:
          "Simple US domestic card sales cost 2.7% + $0.30 (plus ~$0.10 Radar/3DS). Adding Billing (0.5%), Tax Remittance (2%), and international cards (1.5%) brings it to 6.7% + $0.40.",
      },
      {
        question: "Does Whop act as Merchant of Record?",
        answer:
          "Whop offers an optional +2% Tax & Remittance add-on for US/EU/UK tax handling, or you can manage taxes yourself to keep fees lower.",
      },
    ],
    relatedComparisons: ["whop-vs-gumroad", "whop-vs-stan-store"],
  },

  buymeacoffee: {
    id: "buymeacoffee",
    name: "Buy Me a Coffee",
    shortName: "Buy Me a Coffee",
    slug: "buy-me-a-coffee-fee-calculator",
    hasStandalonePage: true,
    category: "Newsletter & Membership",
    isMoR: false,
    headlineRate: "5% + Stripe (8.4% + $0.30 real US)",
    monthlyPlanLabel: "$0/mo",
    seoTitle: "Buy Me a Coffee Fee Calculator: Real 8.4% + $0.30 Cut & Fee Toggle",
    seoDescription:
      "Calculate your exact Buy Me a Coffee net payout after the 5% platform fee, Stripe 2.9% + $0.30, 0.5% payout fee, international +1%, and supporter-covers-fee toggle.",
    heroSummary:
      "Model Buy Me a Coffee's true 8.4% + $0.30 US rate (5% platform + Stripe + 0.5% payout), international +1%, and the supporter-covers-fee toggle.",
    officialUrl: "https://buymeacoffee.com/faq",
    feeHighlights: [
      "$0 monthly fee with a flat 5% platform fee across one-time tips, memberships, and shop sales.",
      "Stripe adds 2.9% + $0.30 card processing + 0.5% payout processing (+1.0% outside US, +0.5% recurring memberships), bringing domestic US totals to 8.4% + $0.30.",
      "PayPal payouts are NOT supported—creators must connect Stripe (cards, Apple Pay, Google Pay).",
    ],
    formulaSummary: [
      "US One-Time Tip/Sale = 5% (BMAC) + 2.9% + $0.30 (Stripe) + 0.5% (Payout) = 8.4% + $0.30",
      "International Membership = 8.4% + 1.0% (Intl) + 0.5% (Sub) + $0.30 = 9.9% + $0.30",
      "Supporter Covers Card Fee ON = 5.0% flat to creator",
    ],
    hiddenFeeWarnings: [
      "Buy Me a Coffee's 0.5% Stripe payout fee and +1.0% international fee mean a $5 international tip actually loses over 15% unless supporters cover card fees.",
      "Disabling 'Cover credit card fee' in settings shifts Stripe processing to the supporter so you keep a clean 95%.",
    ],
    bestFor: "Creators, bloggers, and open-source maintainers who want effortless tips and memberships via Stripe.",
    quickPrices: [3, 5, 10, 25, 50, 100],
    faqs: [
      {
        question: "How much does Buy Me a Coffee actually take?",
        answer:
          "By default on a US one-time tip, total fees are 8.4% + $0.30 (5% platform + 2.9% + $0.30 Stripe + 0.5% payout). On a $5 tip you keep ~$4.28; on $25 you keep ~$22.60.",
      },
      {
        question: "Does Buy Me a Coffee support PayPal?",
        answer:
          "No. Buy Me a Coffee discontinued PayPal payouts and processes exclusively via Stripe. If you need PayPal payouts, consider Ko-fi or Patreon.",
      },
      {
        question: "Can supporters pay the card processing fee on Buy Me a Coffee?",
        answer:
          "Yes. Turn off 'Cover credit card fee' in your Buy Me a Coffee settings so supporters pay the Stripe fee at checkout, leaving you with only the 5% platform fee.",
      },
    ],
    relatedComparisons: ["buy-me-a-coffee-vs-kofi"],
  },

  kofi: {
    id: "kofi",
    name: "Ko-fi",
    shortName: "Ko-fi",
    slug: "kofi-fee-calculator",
    hasStandalonePage: true,
    category: "Newsletter & Membership",
    isMoR: false,
    headlineRate: "0%–5% (+ card) / $12 Gold",
    monthlyPlanLabel: "$0 / $12/mo",
    seoTitle: "Ko-fi Fee Calculator: Free vs Standard 5% Trap & Gold $240 Break-Even",
    seoDescription:
      "Calculate your exact Ko-fi net payout across Standard (5%), Free mode (0% tips / 5% shop), and Ko-fi Gold ($12/mo, 0% fees) plus Stripe/PayPal processing.",
    heroSummary:
      "Avoid Ko-fi's default 5% Standard mode trap and pinpoint the exact $240/month break-even where Ko-fi Gold ($12/mo) pays for itself.",
    officialUrl: "https://ko-fi.com/gold",
    feeHighlights: [
      "New accounts default to 5% Standard/Contributor mode on everything until you toggle it off in payment settings.",
      "With Standard mode OFF: one-time tips are 0% Ko-fi fee (only Stripe/PayPal applies), while Shop, Commissions, and Memberships remain 5%.",
      "Ko-fi Gold ($12/mo) drops platform fees to 0% across all sales—breaking even at exactly $240/month.",
    ],
    formulaSummary: [
      "Free Mode One-Time Tip = 0% Ko-fi + Stripe (2.9% + $0.30)",
      "Standard Mode or Shop/Membership = 5% Ko-fi + Stripe (2.9% + $0.30) = 7.9% + $0.30",
      "Ko-fi Gold = $12/mo + 0% Ko-fi + Stripe (2.9% + $0.30)",
    ],
    hiddenFeeWarnings: [
      "Upgrading to Ko-fi Gold does NOT retroactively remove the 5% fee on older Stripe memberships created before upgrading.",
      "If you only accept one-time tips, turn OFF Standard mode instead of paying $12/mo for Gold.",
    ],
    bestFor: "Artists, indie devs, writers, and streamers taking tips, commissions, or PayPal/Stripe shop orders.",
    quickPrices: [5, 10, 15, 25, 50, 100],
    faqs: [
      {
        question: "When is Ko-fi Gold ($12/mo) worth it?",
        answer:
          "Ko-fi Gold removes the 5% fee on shop orders, commissions, and memberships. Once fee-bearing sales exceed $240/month ($240 × 5% = $12), Gold saves you money every month.",
      },
      {
        question: "Why is Ko-fi taking 5% on my one-time donations?",
        answer:
          "New accounts enable Standard/Contributor mode (5% on all payments) by default. Turn it off in payment settings to restore 0% platform fees on one-time tips.",
      },
    ],
    relatedComparisons: ["buy-me-a-coffee-vs-kofi"],
  },

  patreon: {
    id: "patreon",
    name: "Patreon",
    shortName: "Patreon",
    slug: "patreon-fee-calculator",
    hasStandalonePage: true,
    category: "Newsletter & Membership",
    isMoR: false,
    headlineRate: "10% Standard (+ 2.9% + $0.30)",
    monthlyPlanLabel: "$0/mo",
    seoTitle: "Patreon Fee Calculator: 10% Standard vs Legacy Plans & iOS Fee",
    seoDescription:
      "Calculate your Patreon take-home payout with the 10% Standard tier (post-Aug 2025), Legacy 5%/8%/11% tiers, micropayment processing, and iOS app fees.",
    heroSummary:
      "Calculate net creator payouts under Patreon's 10% Standard plan (or Legacy 5%/8%/11% plans with ≤$3 micropayment rates) and Apple iOS cuts.",
    officialUrl: "https://www.patreon.com/pricing",
    feeHighlights: [
      "Creators launching after August 4, 2025 are automatically on Patreon's single 10% Standard platform fee.",
      "Continuously published legacy creators retain their grandfathered tiers (Founders 5%, Pro 8%, Pro + Merch 11%).",
      "Legacy plans only: pledges of $3 or less use micropayment processing (5% + $0.10); the 10% Standard plan uses standard 2.9% + $0.30 even on ≤ $3 tiers.",
    ],
    formulaSummary: [
      "Standard Plan (> $3 pledge, US Card) = Price × 10% (Patreon) + Price × 2.9% + $0.30 = 12.9% + $0.30",
      "Standard (≤ $3) = 12.9% + $0.30 · Legacy Micropayment (≤ $3) = Legacy % + 5% + $0.10",
    ],
    hiddenFeeWarnings: [
      "Apple iOS in-app memberships lose 30% to Apple unless you enable iOS price adjustment or guide fans to web checkout.",
      "Payout withdrawal fees (PayPal, Payoneer, or wire) apply separately depending on country.",
    ],
    bestFor: "Podcasters, video creators, artists, and multi-tier fan communities.",
    quickPrices: [3, 5, 10, 15, 25, 50],
    faqs: [
      {
        question: "What is Patreon's fee for new creators?",
        answer:
          "New creators on the 10% Standard plan pay 10% plus standard processing (2.9% + $0.30 on US web cards). Only Legacy plans retain the 5% + $0.10 micropayment rate for pledges of $3 or less.",
      },
      {
        question: "Do older Patreon accounts still pay 5% or 8%?",
        answer:
          "Yes, creators continuously published before August 4, 2025 keep their Legacy Founders (5%), Pro (8%), or Pro + Merch (11%) tiers unless they unpublish or switch.",
      },
      {
        question: "Is Patreon cheaper than Substack?",
        answer:
          "On web cards, Patreon Standard (12.9% + $0.30) is 0.7% cheaper than Substack (13.6% + $0.30) because Substack passes through Stripe Billing's 0.7% recurring fee.",
      },
    ],
    relatedComparisons: ["substack-vs-patreon"],
  },

  substack: {
    id: "substack",
    name: "Substack",
    shortName: "Substack",
    slug: "substack-fee-calculator",
    hasStandalonePage: true,
    category: "Newsletter & Membership",
    isMoR: false,
    headlineRate: "13.6% + $0.30 (web) / up to 40% iOS",
    monthlyPlanLabel: "$0/mo",
    seoTitle: "Substack Fee Calculator: Real 13.6% + $0.30 Web Cut & iOS App Fee",
    seoDescription:
      "Calculate your exact Substack take-home revenue after Substack's 10%, Stripe's 2.9% + $0.30, Stripe Billing's 0.7%, and optional Apple iOS 15%–30% app cuts.",
    heroSummary:
      "Uncover Substack's true 13.6% + $0.30 web cut (10% Substack + Stripe + 0.7% Stripe Billing) and compare monthly vs. annual and iOS in-app payouts.",
    officialUrl: "https://substack.com/going-paid",
    feeHighlights: [
      "Web subscriptions deduct 10% (Substack) + 2.9% + $0.30 (Stripe card) + 0.7% (Stripe Billing) = 13.6% + $0.30 on US cards.",
      "In-app iOS subscriptions incur Apple's 15% (Small Business) or 30% cut unless subscribers check out on the web.",
      "Moving $5/mo readers to $50/yr annual plans shrinks the $0.30 per-charge drag by 12×.",
    ],
    formulaSummary: [
      "US Web Card Subscription = Price × (10% + 2.9% + 0.7%) + $0.30 = 13.6% + $0.30",
      "International Web Card = 15.1% + $0.30",
      "Apple iOS In-App Purchase = Apple Cut (15% or 30%) + Substack 10%",
    ],
    hiddenFeeWarnings: [
      "Most writers overlook Stripe Billing's 0.7% recurring fee—web fees are 13.6% + $0.30, not 12.9% + $0.30.",
      "On a $5/month plan, the $0.30 fixed fee alone consumes 6% (19.6% total). Annual plans immediately lift net margin.",
    ],
    bestFor: "Newsletter writers leveraging Substack Notes and recommendations to grow their first 1,000 paid subscribers.",
    quickPrices: [5, 8, 10, 15, 50, 100],
    faqs: [
      {
        question: "What is the exact Substack fee percentage?",
        answer:
          "For US web card subscriptions, total fees are 13.6% + $0.30 per charge: 10% Substack + 2.9% + $0.30 Stripe processing + 0.7% Stripe Billing.",
      },
      {
        question: "How much do I keep on a $5/month Substack subscription?",
        answer:
          "On a $5 US web subscription, total fees are $0.98 (19.6%), leaving $4.02. On a $50/year annual plan, fees are $7.10 (14.2%), saving $4.66 per reader per year.",
      },
      {
        question: "Does Substack charge for free newsletters?",
        answer: "No. Free newsletters are 100% free with unlimited subscribers.",
      },
    ],
    relatedComparisons: ["substack-vs-patreon"],
  },

  stripe: {
    id: "stripe",
    name: "Stripe (Direct)",
    shortName: "Stripe",
    slug: "stripe-fee-calculator",
    hasStandalonePage: true,
    category: "Payment Processor",
    isMoR: false,
    headlineRate: "2.9% + $0.30 (+ Billing / Tax / Intl)",
    monthlyPlanLabel: "$0/mo",
    seoTitle: "Stripe Fee Calculator: Domestic, International, Billing & Reverse Pricing",
    seoDescription:
      "Calculate exact Stripe net payouts and reverse list prices including 2.9% + $0.30 domestic cards, +1.5% international, +1.0% FX, +0.7% Billing, and +0.5% Tax.",
    heroSummary:
      "Direct Stripe processing baseline—lowest transaction cost at 2.9% + $0.30, with toggles for international cards, FX, Stripe Billing, and Stripe Tax.",
    officialUrl: "https://stripe.com/pricing",
    feeHighlights: [
      "Standard US domestic online card processing remains 2.9% + $0.30 with $0 monthly fee.",
      "Optional add-ons stack individually: +1.5% international cards, +1.0% currency conversion, +0.7% Stripe Billing, and +0.5% Stripe Tax Basic.",
      "Direct Stripe is NOT a Merchant of Record—you handle sales tax/VAT registration and filings yourself.",
    ],
    formulaSummary: [
      "US Domestic Card = Price × 2.9% + $0.30",
      "International SaaS (Billing + Tax) = Price × (2.9% + 1.5% + 0.7% + 0.5%) + $0.30 = 5.6% + $0.30",
    ],
    hiddenFeeWarnings: [
      "Once you stack international cards (+1.5%), currency conversion (+1.0%), Stripe Billing (+0.7%), and Stripe Tax (+0.5%), direct Stripe reaches 6.6% + $0.30—higher than Paddle or Creem without MoR tax filing.",
      "Disputes incur a $15 chargeback fee (non-refundable even if contested in some workflows).",
    ],
    bestFor: "Established SaaS teams and businesses with an existing company entity and tax workflow seeking the lowest US card rate.",
    quickPrices: [10, 29, 49, 99, 199, 499],
    faqs: [
      {
        question: "What is Stripe's real fee for international SaaS subscriptions?",
        answer:
          "Adding Stripe's 2.9% + $0.30 base, +1.5% international card fee, and +0.7% Stripe Billing equals 5.1% + $0.30 (plus +1.0% if currency conversion applies).",
      },
      {
        question: "How much should I charge on Stripe to net $100?",
        answer:
          "On a domestic US card (2.9% + $0.30), charge $103.30 to net $100.00 after Stripe's $3.30 processing fee.",
      },
      {
        question: "Does Stripe handle EU VAT and US sales tax like Paddle?",
        answer:
          "Standard Stripe does not act as Merchant of Record. Stripe Tax (+0.5%) calculates tax, but you are still legally responsible for registering and filing returns.",
      },
    ],
    relatedComparisons: ["stripe-vs-paypal", "stripe-vs-paddle"],
  },

  paypal: {
    id: "paypal",
    name: "PayPal (Direct)",
    shortName: "PayPal",
    slug: "paypal-fee-calculator",
    hasStandalonePage: true,
    category: "Payment Processor",
    isMoR: false,
    headlineRate: "3.49% + $0.49 (Checkout) / 2.89%+$0.29",
    monthlyPlanLabel: "$0/mo",
    seoTitle: "PayPal Fee Calculator: Commercial, Card, International & Reverse Price",
    seoDescription:
      "Calculate exact PayPal US merchant fees across PayPal Checkout (3.49% + $0.49), Standard Card (2.99% + $0.49), Advanced Card (2.89% + $0.29), +1.5% cross-border & FX.",
    heroSummary:
      "Calculate PayPal merchant fees across Checkout (3.49% + $0.49), Standard Card (2.99% + $0.49), and Advanced Checkout (2.89% + $0.29), plus +1.5% cross-border.",
    officialUrl: "https://www.paypal.com/us/business/paypal-business-fees",
    feeHighlights: [
      "US PayPal Checkout & Guest Checkout remain 3.49% + $0.49; Standard Credit/Debit Card is 2.99% + $0.49.",
      "Approved businesses using PayPal Expanded / Advanced Card Checkout pay a lower 2.89% + $0.29 domestic rate.",
      "Cross-border commercial payments add +1.50%, and currency conversions typically carry a 3%–4% FX spread.",
    ],
    formulaSummary: [
      "PayPal Checkout (US Domestic) = Price × 3.49% + $0.49",
      "International PayPal Checkout = Price × (3.49% + 1.50%) + $0.49 = 4.99% + $0.49",
      "Advanced Card Checkout (US) = Price × 2.89% + $0.29",
    ],
    hiddenFeeWarnings: [
      "PayPal's currency conversion spread (3%–4% above wholesale FX) is one of the steepest hidden costs in cross-border creator payments.",
      "Original processing fees are not refunded when you issue a customer refund, and standard chargeback disputes cost $15.",
    ],
    bestFor: "Freelancers, digital agencies, and international shops whose buyers strongly prefer paying with PayPal balance or Pay Later.",
    quickPrices: [10, 29, 50, 100, 250, 500],
    faqs: [
      {
        question: "How much does PayPal take on a $100 business payment?",
        answer:
          "On a domestic US PayPal Checkout payment (3.49% + $0.49), PayPal takes $3.98 and you keep $96.02. If the buyer is outside the US (+1.5%), PayPal takes $5.48.",
      },
      {
        question: "How do I get PayPal's lower 2.89% + $0.29 rate?",
        answer:
          "Apply for PayPal Expanded / Advanced Credit and Debit Card Payments inside your PayPal Business account—it undercuts even Stripe's 2.9% + $0.30 on US cards.",
      },
      {
        question: "How much should I invoice on PayPal to receive $100 net?",
        answer:
          "For a US domestic PayPal Checkout transaction (3.49% + $0.49), invoice $104.13 so you net $100.00 after fees.",
      },
    ],
    relatedComparisons: ["stripe-vs-paypal"],
  },
};

export const STANDALONE_PLATFORMS: PlatformMeta[] = Object.values(PLATFORMS).filter(
  (p) => p.hasStandalonePage
);

export function getPlatformBySlug(slug: string): PlatformMeta | undefined {
  return STANDALONE_PLATFORMS.find((p) => p.slug === slug);
}
