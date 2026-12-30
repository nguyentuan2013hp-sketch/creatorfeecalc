export interface ToolFaqItem {
  question: string;
  answer: string;
}

export interface ToolArticleSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export const T1_CONTENT: {
  sections: ToolArticleSection[];
  faqs: ToolFaqItem[];
} = {
  sections: [
    {
      heading: "Why Lemon Squeezy Fees Stack Higher Than 5% + $0.50",
      paragraphs: [
        "Lemon Squeezy markets a headline rate of 5% + $0.50 per transaction, but real SaaS and digital product sellers almost never pay the headline figure. Three additional surcharges apply on top of the base Merchant of Record fee: +1.5% for international (non-US) cards, +1.5% when buyers check out with PayPal, and +0.5% on recurring subscription renewals. For a global micro-SaaS where 45% of buyers are outside the United States and 15% choose PayPal, the blended effective rate rises past 7.6% to 8.3% before currency conversion.",
        "Because Lemon Squeezy closed new merchant sign-ups on November 16, 2026 and stops processing all transactions—including active subscription renewals—on March 31, 2027, every remaining seller must migrate to a new Merchant of Record or direct payment stack. Comparing your exact order price, international buyer mix, and PayPal checkout share reveals thousands of dollars in annual take-home differences between replacements.",
      ],
    },
    {
      heading: "Worked Example: Micro-SaaS at $29/mo × 120 Active Subscribers",
      paragraphs: [
        "Consider a developer running a $29/month SaaS product with 120 active subscribers ($3,480/month or $41,760/year gross), 45% international EU/UK cards, and 15% PayPal checkouts. Using CreatorFeeCalc's single-source fee engine, Lemon Squeezy deducts roughly $3,390/year (8.12% effective rate) because international, PayPal, and recurring surcharges stack on every billing cycle.",
        "Migrating the same $41,760/year book to Creem (flat 3.9% + $0.40 all-in MoR) reduces annual checkout fees to about $2,205/year (5.28% effective rate)—saving roughly $1,185/year while keeping global VAT and sales tax compliance fully handled. Moving to Polar.sh automatically upgrades to the optimal tier (Pro at $20/mo + 3.8% + $0.40 + 1.5% international), while Paddle holds a predictable 5% + $0.50 all-in rate with zero international, PayPal, or renewal surcharges.",
      ],
      bullets: [
        "Creem (3.9% + $0.40 flat): Lowest all-in MoR checkout fee for global SaaS; factor in 1% ($7 min) bank payout fees when withdrawing.",
        "Polar.sh (Auto-tiered Starter → Scale): Best for developer tools and open-source SaaS; zero subscription surcharge across all plans.",
        "Paddle (5% + $0.50 all-in): Strongest choice for B2B invoicing, high EU/PayPal share, and enterprise procurement workflows.",
        "Dodo Payments (4% + $0.40 + surcharges): Competitive MoR for emerging-market founders with $0 monthly minimums.",
        "Payhip (Auto Free / Plus $29 / Pro $99): Unbeatable for digital downloads and courses once monthly volume crosses $967/mo (Plus) or $3,500/mo (Pro).",
        "Stripe Direct (2.9% + $0.30 + Billing + Tax): Lowest raw processing fee on domestic cards, but you own global VAT/sales tax registration and remittance.",
      ],
    },
    {
      heading: "5-Step Cutover Checklist Before March 31, 2027",
      paragraphs: [
        "Payment migrations fail when founders wait until the final 14 days to start KYB verification. Most Merchant of Record providers require 5 to 14 business days to review your business entity, refund policy, and product URLs before enabling live payouts. Export your subscriber CSV, license keys, and renewal dates early, then route new checkouts to your replacement MoR first while testing webhooks in staging.",
      ],
    },
  ],
  faqs: [
    {
      question: "When does Lemon Squeezy stop processing subscription renewals?",
      answer:
        "Lemon Squeezy closed new merchant sign-ups on November 16, 2026 and stops processing all transactions—including existing subscription renewals—on March 31, 2027. Active subscribers must be migrated to a replacement billing system before their next renewal after that date.",
    },
    {
      question: "Does this migration calculator use the same fee formulas as the main CreatorFeeCalc hub?",
      answer:
        "Yes. Every row directly invokes the exact CreatorFeeCalc single-source fee engine, including cent-level rounding, international card surcharges, PayPal checkout splits, recurring billing fees, and automatic Payhip/Polar tier optimization.",
    },
    {
      question: "Which Merchant of Record replacement is cheapest after Lemon Squeezy?",
      answer:
        "At most micro-SaaS volumes ($1k–$20k/mo), Creem (3.9% + $0.40 flat) and Polar.sh (auto-tiered Pro/Growth) deliver the highest annual net among full Merchants of Record. If your audience pays heavily via PayPal or B2B wire invoices, Paddle's flat 5% + $0.50 with zero surcharges often wins.",
    },
    {
      question: "Should I switch from Lemon Squeezy to Stripe Direct to save fees?",
      answer:
        "Stripe Direct looks cheaper on paper (2.9% + $0.30), but once you add international card surcharges (+1.5%), Stripe Billing (+0.7%), and Stripe Tax (+0.5%), the gap shrinks—and Stripe is not a Merchant of Record. Unless you already have an accountant filing US sales tax and EU/UK VAT, a full MoR saves far more in compliance overhead.",
    },
  ],
};

export const T2_CONTENT: {
  sections: ToolArticleSection[];
  cpmBenchmarks: Array<{ niche: string; youtube: string; newsletter: string; ugc: string }>;
  faqs: ToolFaqItem[];
} = {
  sections: [
    {
      heading: "How Creator Sponsorship Pricing Actually Works",
      paragraphs: [
        "Most creators underprice brand deals because they quote a flat CPM on raw views and give away paid-advertising usage rights, category exclusivity, and rush turnarounds for free. Professional talent managers separate every quote into two layers: Base Media Value (the organic reach of your integration) and Commercial Licensing Add-Ons (the right for a brand to run your face as paid ads on Meta/TikTok or block competing sponsors).",
        "Our calculator models organic reach using platform-adjusted effective impressions: YouTube mid-roll views count at 1.0x, TikTok and Reels apply a 0.65x reach adjustment for shorter watch depth, Instagram applies 0.85x, newsletters model a 45% open rate on subscriber count, and podcasts apply a 1.1x multiplier for high listener trust. UGC video packs price per deliverable rather than audience size because brands are buying ad creative, not distribution.",
      ],
    },
    {
      heading: "Pricing Usage Rights, Exclusivity, and Three-Tier Negotiation",
      paragraphs: [
        "Paid-ads usage rights (whitelisting or Spark Ads) turn your video into a performance marketing asset that can generate revenue for months. Industry standard licensing adds +30% of base media value for 30 days of paid usage, +60% for 90 days, and +100% for full or perpetual buyouts. Category exclusivity prevents you from accepting competing sponsors during the lock window and typically adds +25% for 30 days or +50% for 90 days.",
        "Always present three numbers in your head before replying to a brand brief: your Anchor Quote (+25% above target) to open negotiations, your Recommended Rate (market-fair package total), and your Floor Rate (-15% walk-away minimum). Never accept a deal below your floor unless the brand reduces scope—such as dropping paid-ads usage or shortening exclusivity.",
      ],
    },
    {
      heading: "Protect Your Net Take-Home When Invoicing the Brand",
      paragraphs: [
        "Closing a $2,945 sponsorship only to absorb $103+ in PayPal commercial fees quietly erodes 3.5% of your annual income. After exporting your Rate Card PNG and sending your pitch email, use our one-click Fee-Pass-On Invoice bridge to pre-fill a clean A4 PDF invoice with PayPal or Stripe reverse gross-up—or request ACH / Wise bank transfer for $0 processing fees.",
      ],
    },
  ],
  cpmBenchmarks: [
    { niche: "Finance & SaaS", youtube: "$45 – $65 CPM", newsletter: "$50 – $80 CPM (opens)", ugc: "$400 – $550 / video" },
    { niche: "Tech & Dev", youtube: "$32 – $45 CPM", newsletter: "$35 – $55 CPM (opens)", ugc: "$340 – $450 / video" },
    { niche: "Business & Career", youtube: "$28 – $40 CPM", newsletter: "$30 – $50 CPM (opens)", ugc: "$300 – $400 / video" },
    { niche: "Lifestyle & Gaming", youtube: "$18 – $26 CPM", newsletter: "$20 – $32 CPM (opens)", ugc: "$240 – $340 / video" },
  ],
  faqs: [
    {
      question: "How much should I charge for paid-ads usage rights (whitelisting)?",
      answer:
        "Standard creator contracts charge +30% of the base deliverable rate for 30 days of paid-ads usage, +60% for 90 days, and +100% for full or perpetual buyouts. Never include perpetual paid-ads usage inside a base organic rate.",
    },
    {
      question: "Why does UGC pricing ignore follower count?",
      answer:
        "User-Generated Content (UGC) brands pay for scriptwriting, filming, editing, and ad-ready hooks—not distribution to your personal audience. Pricing per video ($280–$450+ base) plus paid usage rights reflects the creative production value.",
    },
    {
      question: "What is the difference between Floor, Recommended, and Anchor quotes?",
      answer:
        "Your Anchor (+25%) gives room for brand procurement teams to negotiate down without cutting into your margin. Recommended is your fair market rate. Floor (-15%) is your strict walk-away minimum—if a brand wants lower pricing, remove usage rights or exclusivity.",
    },
    {
      question: "Is the Rate Card PNG export free and watermark-free?",
      answer:
        "Yes. Clicking Download Rate Card PNG renders a crisp 1080×1350 PNG directly in your browser using HTML5 Canvas with zero signup and zero server uploads.",
    },
  ],
};

export const T3_CONTENT: {
  sections: ToolArticleSection[];
  faqs: ToolFaqItem[];
} = {
  sections: [
    {
      heading: "How Reverse Payment Fee Gross-Up Works (Exact Formula)",
      paragraphs: [
        "When you agree to a $2,500 sponsorship or consulting project and send a $2,500 PayPal invoice, PayPal deducts 3.49% + $0.49 ($87.74), leaving only $2,412.26 in your account. Adding a naive 3.49% surcharge ($87.25) still leaves you short because PayPal charges 3.49% on the surcharge itself.",
        "Reverse fee gross-up solves for the exact gross invoice total so your net payout after processor deductions equals your agreed target to the exact penny: Gross = (Target Net + Fixed Fee) / (1 - Percentage Rate). For a $2,500.00 net target on PayPal Business (3.49% + $0.49), the cent-verified gross-up total is $2,590.91. When PayPal deducts 3.49% + $0.49 ($90.91) from $2,590.91, your exact net deposit is $2,500.00.",
      ],
      bullets: [
        "PayPal Business (3.49% + $0.49): On $2,500 net, gross-up adds $90.91 so you receive exactly $2,500.00.",
        "Stripe Domestic Card (2.90% + $0.30): On $2,500 net, gross-up adds $74.97 so you receive exactly $2,500.00.",
        "Stripe International Card (4.40% + $0.30): On $2,500 net, gross-up adds $115.38 so you receive exactly $2,500.00.",
        "Wise / US ACH Bank Transfer ($0): Zero card processing drag—always offer ACH or Wise as the fee-free alternative on brand invoices.",
      ],
    },
    {
      heading: "Invoice Best Practices for Brand Deals and UGC Retainers",
      paragraphs: [
        "Brand accounts-payable departments process invoices faster when every document includes a unique invoice number, clear issue and Net 15 due dates, itemized deliverables (including usage-right windows), and explicit payment instructions. Keep the Payment Processing Fee Pass-On line item transparent so brands can either pay by card/PayPal with the convenience fee or switch to zero-fee ACH/Wise transfer.",
        "Every calculation and PDF print layout in this generator runs 100% locally in your browser. None of your client names, studio emails, or invoice amounts are ever uploaded to a server or tracked in analytics.",
      ],
    },
  ],
  faqs: [
    {
      question: "Is it legal to pass PayPal or Stripe processing fees to a brand client?",
      answer:
        "For B2B sponsorship and freelance invoices, offering a fee-free payment option (such as ACH bank transfer or Wise) alongside an optional card/PayPal convenience line item is standard practice. Check local jurisdiction rules if invoicing retail consumers.",
    },
    {
      question: "How do I save the invoice as a clean A4 PDF without browser clutter?",
      answer:
        "Click Download / Print PDF and choose 'Save as PDF' as your print destination. Our dedicated @media print stylesheet automatically hides the website header, editor panel, and footer so only the clean Swiss A4 invoice is printed.",
    },
    {
      question: "Are my client names, email addresses, or invoice numbers uploaded anywhere?",
      answer:
        "No. All invoice editing, reverse fee math, and PDF generation happen 100% locally inside your browser. Zero personal or client data leaves your device.",
    },
    {
      question: "Why does the reverse fee gross-up add slightly more than 3.49%?",
      answer:
        "Because PayPal and Stripe assess their percentage fee on the total billed amount—including the fee pass-on itself. Dividing by (1 - rate) and verifying to the exact cent guarantees your bank deposit matches your agreed net rate.",
    },
  ],
};
