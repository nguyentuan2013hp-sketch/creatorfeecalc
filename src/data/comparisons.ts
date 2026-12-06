import type { PlatformId } from "@/lib/fees";
import type { PlatformFaq } from "./platforms";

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
    seoTitle: "Dodo Payments vs Lemon Squeezy Fee Calculator: Real MoR Savings",
    seoDescription:
      "Compare Dodo Payments (4% + $0.40 base MoR) vs Lemon Squeezy (5% + $0.50 base MoR) across US cards, international buyers, subscriptions, and PayPal.",
    heroSummary:
      "Both stack +1.5% for international buyers and +0.5% for subscriptions—compare how Dodo Payments' 4% + $0.40 base undercuts Lemon Squeezy's 5% + $0.50.",
    defaultPrice: 29,
    defaultSales: 80,
    defaultIntl: true,
    defaultSub: true,
    verdictSummary:
      "On card checkouts (domestic or international), Dodo Payments (4% + $0.40 base) beats Lemon Squeezy (5% + $0.50 base) by a clean 1% + $0.10 per sale. On PayPal orders, Lemon Squeezy's +1.5% PayPal surcharge undercuts Dodo's +3.0% PayPal surcharge.",
    keyDifferences: [
      { topic: "Base MoR Rate (US Card)", left: "4.0% + $0.40", right: "5.0% + $0.50" },
      { topic: "International Card Surcharge", left: "+1.5% (5.5% + $0.40)", right: "+1.5% (6.5% + $0.50)" },
      { topic: "Subscription Surcharge", left: "+0.5%", right: "+0.5%" },
      { topic: "PayPal Surcharge", left: "+3.0%", right: "+1.5%" },
      { topic: "Payout Fees", left: "Free ≥ $1,000 ($5 under $1k)", right: "Varies (~1.5% non-USD FX)" },
    ],
    whenToPickLeft: [
      "Most buyers pay by card or Apple/Google Pay and you want to save 1% + $0.10 per order over Lemon Squeezy.",
      "You are an indie SaaS founder outside the US/EU looking for fast MoR onboarding and India UPI / global local methods.",
    ],
    whenToPickRight: [
      "A high share of your audience checks out via PayPal (+1.5% vs Dodo's +3.0%).",
      "You want Lemon Squeezy's built-in storefront templates and mature ecosystem integrations.",
    ],
    faqs: [
      {
        question: "How much do I save on Dodo Payments vs Lemon Squeezy for card SaaS?",
        answer:
          "On 100 monthly $29 subscriptions ($2,900/mo), Dodo Payments saves $39/month ($468/year) over Lemon Squeezy across both US and international card buyers.",
      },
      {
        question: "When is Lemon Squeezy cheaper than Dodo Payments?",
        answer:
          "When customers check out via PayPal, Lemon Squeezy adds +1.5% (6.5% + $0.50) whereas Dodo Payments adds +3.0% (7.0% + $0.40).",
      },
    ],
  },
  {
    slug: "lemon-squeezy-vs-paddle",
    leftId: "lemon-squeezy",
    rightId: "paddle",
    title: "Lemon Squeezy vs Paddle Fee Calculator",
    seoTitle: "Lemon Squeezy vs Paddle Fee Calculator: Real MoR Savings",
    seoDescription:
      "Compare Lemon Squeezy vs Paddle fees side by side. See how +1.5% international, +1.5% PayPal, and +0.5% subscription surcharges impact annual net profit.",
    heroSummary:
      "Both advertise 5% + $0.50 as Merchants of Record—but once international cards, PayPal, or subscriptions enter the mix, annual take-home diverges sharply.",
    defaultPrice: 29,
    defaultSales: 100,
    defaultIntl: true,
    defaultSub: true,
    verdictSummary:
      "On US-only one-time card payments, Lemon Squeezy and Paddle cost the exact same (5% + $0.50). As soon as you sell subscriptions or non-US customers buy with international cards or PayPal, Paddle's flat all-in rate typically saves 2% to 3.5% of gross revenue.",
    keyDifferences: [
      { topic: "Base MoR Rate", left: "5% + $0.50", right: "5% + $0.50" },
      { topic: "International Card Fee", left: "+1.5% surcharge", right: "$0 extra (included)" },
      { topic: "PayPal Checkout Fee", left: "+1.5% surcharge", right: "$0 extra (included)" },
      { topic: "Subscription Renewal Fee", left: "+0.5% surcharge", right: "$0 extra (included)" },
      { topic: "Non-USD Payout FX", left: "Varies by payout (~1.5%)", right: "1.5%–3% FX if not USD" },
      { topic: "Global Tax / VAT (MoR)", left: "Included", right: "Included" },
    ],
    whenToPickLeft: [
      "You sell one-time digital products or templates primarily to US cardholders.",
      "You want a built-in lightweight storefront, license keys, and quick indie setup.",
    ],
    whenToPickRight: [
      "Over 25% of your buyers are outside the US or pay via PayPal.",
      "You run recurring SaaS subscriptions and settle into a USD account.",
    ],
    faqs: [
      {
        question: "Why does Paddle beat Lemon Squeezy on global subscriptions?",
        answer:
          "Lemon Squeezy stacks +1.5% for international cards and +0.5% for subscriptions (7.0% + $0.50 total), whereas Paddle stays at 5% + $0.50 on USD settlements. On $5,000/mo in international MRR, that saves $1,200/year.",
      },
      {
        question: "Are both Lemon Squeezy and Paddle full Merchants of Record?",
        answer:
          "Yes. Both platforms handle EU VAT, UK VAT, GST, and US state sales tax compliance on your behalf.",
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
    seoTitle: "Gumroad vs Lemon Squeezy Fee Calculator: How Much You Save",
    seoDescription:
      "Compare Gumroad (12.9% + $0.80 direct / 30% Discover) against Lemon Squeezy (5% + $0.50 base MoR) to see your exact monthly and annual savings.",
    heroSummary:
      "Compare Gumroad's 10% + $0.50 (+ card processing) against Lemon Squeezy's MoR pricing and calculate your exact annual savings from migrating.",
    defaultPrice: 29,
    defaultSales: 60,
    defaultIntl: false,
    defaultSub: false,
    verdictSummary:
      "For creators bringing their own audience, Lemon Squeezy beats Gumroad by roughly 5.9%–7.9% of gross sales (plus $0.30 per order) while still acting as Merchant of Record for global taxes.",
    keyDifferences: [
      { topic: "US Direct Card Sale", left: "12.9% + $0.80 (10%+$0.50 + card)", right: "5.0% + $0.50 all-in" },
      { topic: "International Card Sale", left: "~14.4% + $0.80", right: "6.5% + $0.50" },
      { topic: "Marketplace Discovery", left: "Built-in Discover (30% cut)", right: "No marketplace (bring own traffic)" },
      { topic: "Volume Discount", left: "Drops to 5%+$0.50 past $20k/mo", right: "Custom enterprise pricing" },
      { topic: "Global Tax / VAT (MoR)", left: "Included", right: "Included" },
    ],
    whenToPickLeft: [
      "You are launching your first $9–$29 product and want Gumroad Discover's built-in marketplace traffic.",
      "You want zero setup friction and already have an established Gumroad audience.",
    ],
    whenToPickRight: [
      "You generate traffic via X, YouTube, SEO, or newsletters and don't rely on Gumroad Discover.",
      "You sell SaaS, Notion templates, or courses above $500/month and want to keep 6%+ more profit.",
    ],
    faqs: [
      {
        question: "How much do I save moving $2,000/month from Gumroad to Lemon Squeezy?",
        answer:
          "On 70 US direct card sales at $29 ($2,030/mo), Gumroad deducts $317.87/mo while Lemon Squeezy deducts $136.50/mo—saving you $181.37/month or $2,176/year.",
      },
      {
        question: "Do both handle EU VAT automatically?",
        answer:
          "Yes, both Gumroad and Lemon Squeezy operate as Merchant of Record and handle global digital sales tax.",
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
      "Payhip wins on price at every single revenue level for self-driven traffic: Payhip Free saves 5% + $0.50 per order on Day 1, and upgrading to Payhip Plus ($29/mo) past $967/mo cuts fees even further.",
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
];

export function getComparisonBySlug(slug: string): ComparisonMeta | undefined {
  return COMPARISONS.find((c) => c.slug === slug);
}
