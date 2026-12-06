import type { Locale } from "../../lib/locales.ts";

export interface UiCopyShape {
  // Header & Footer
  brandSub: string;
  navAll: string;
  navComparisons: string;
  navMethodology: string;
  navCta: string;
  displayCurrencyAria: string;
  langSwitcherAria: string;
  footerDesc: string;
  footerVerified: string;
  footerCalcHead: string;
  footerCompHead: string;
  footerTrustHead: string;
  footerMethodology: string;
  footerAbout: string;
  footerContact: string;
  footerPrivacy: string;
  footerTerms: string;
  footerDisclaimer: string;
  footerNotAffiliated: string;
  footerRankingDisclosure: string;
  footerFeeSuffix: string;
  footerCompareSuffix: string;

  // Hero
  heroBadge: string;
  heroTitle: string;
  heroSub: string;
  heroPill1: string;
  heroPill2: string;
  heroPill3: string;
  heroStatPlatforms: string;
  heroStatMor: string;
  heroStatComps: string;
  heroQuickJump: string;

  // Hub Workbench
  hubTitle: string;
  hubSub: string;
  scenariosLabel: string;
  resetLabel: string;
  presetSaas: string;
  presetDigital: string;
  presetCourse: string;
  presetTips: string;
  monthlyGross: string;
  annualGross: string;
  productPrice: string;
  monthlySales: string;
  buyerPayment: string;
  card: string;
  mixed: string;
  paypal: string;
  ach: string;
  appleIos: string;
  intlBuyers: string;
  recurringSub: string;
  nonUsdFx: string;
  morOnly: string;

  // Hub KPI strip & filters
  kpiCheapest: string;
  kpiBestMor: string;
  kpiMaxSavings: string;
  kpiVsHighest: string;
  kpiRateLabel: string;
  catAll: string;
  catMor: string;
  catStore: string;
  catSub: string;
  catDirect: string;

  colPlatform: string;
  colTaxMor: string;
  colFeeSale: string;
  colEffRate: string;
  colMonthlyNet: string;
  colAnnualNet: string;
  colVsBest: string;
  fullMor: string;
  selfManaged: string;
  bestBadge: string;

  // Hub extras
  scenarioTierRules: string;
  tagIntl: string;
  tagSub: string;
  tagFx: string;
  tagAutoTier: string;
  pillIntlCards: string;
  pillRecurringSub: string;
  paypalShareAria: string;
  quickSplitLabel: string;
  fxEditBtn: string;
  fxResetLiveBtn: string;
  fxRefreshTitle: string;
  fxSpreadOffMsg: string;
  fxEnableBtn: string;
  fxWiseTipMsg: string;
  fxWiseLinkText: string;
  kpiCalcLink: string;
  kpiOfficialLink: string;
  breakEvenPrefix: string;
  filterPlaceholder: string;
  sortAria: string;
  sortOptAnnualNet: string;
  sortOptEffRate: string;
  sortOptFeeSale: string;
  noMatchingPlatforms: string;
  selfTaxShort: string;
  unsupportedShort: string;
  officialShort: string;
  officialFeeShort: string;
  perOrderUnit: string;
  naShort: string;
  exportCsvBtn: string;
  csvExportedBtn: string;

  // Dedicated section
  dedicatedTitle: string;
  dedicatedSub: string;
  feeCalcSuffix: string;
  calcPayoutCta: string;
  officialPricingLabel: string;
  h2hTitle: string;
  h2hSub: string;
  compareSideBySide: string;

  // Educational
  eduTitle: string;
  edu1Title: string;
  edu1Body: string;
  edu2Title: string;
  edu2Body: string;
  edu3Title: string;
  edu3Body: string;

  // Single platform & compare shared
  homeCrumb: string;
  backToHub: string;
  verifiedBadge: string;
  modeNetPayout: string;
  modeReverse: string;
  labelForwardPrice: string;
  labelReversePrice: string;
  labelMonthlyVolume: string;
  labelSalesChannel: string;
  labelPolarTier: string;
  labelPayhipTier: string;
  labelStanTier: string;
  labelPatreonTier: string;
  labelKofiMode: string;
  labelPaypalMode: string;
  labelCreemPayout: string;
  labelGumroadChannel: string;
  labelAppleIosRate: string;
  labelCheckoutMethod: string;
  labelIntlCard: string;
  labelIntlBmac: string;
  labelRecurringSub: string;
  labelNonUsdPayout: string;
  labelBmacSupporter: string;
  labelWhopAddons: string;
  labelStripeAddons: string;

  // Option labels inside Single & Compare
  creemOptNone: string;
  creemOptBank: string;
  creemOptUsdc: string;
  paypalOptCheckout: string;
  paypalOptCard: string;
  paypalOptAdvanced: string;
  stanOptCreator: string;
  stanOptPro: string;
  stanOptMax: string;
  gumroadOptDirect: string;
  gumroadOptDiscover: string;
  polarOptStarter: string;
  polarOptPro: string;
  polarOptGrowth: string;
  polarOptScale: string;
  payhipOptFree: string;
  payhipOptPlus: string;
  payhipOptPro: string;
  patreonOptStandard: string;
  patreonOptLegacyPro: string;
  patreonOptLegacyFounders: string;
  patreonOptLegacyMerch: string;
  kofiOptStandard: string;
  kofiOptFreeTip: string;
  kofiOptFreeShop: string;
  kofiOptGold: string;
  iosOpt15: string;
  iosOpt30: string;
  stripeAddonBilling: string;
  stripeAddonTax: string;
  whopAddonFraud: string;
  whopAddonBilling: string;
  whopAddonTax: string;
  whopAddonApp: string;

  // Single Platform Page Hero & Table
  morBadgeFull: string;
  selfTaxBadgeFull: string;
  forwardReversePill: string;
  paypalSupportedPill: string;
  cardWalletOnlyPill: string;
  usBankAchPill: string;
  officialScheduleSnap: string;
  monthlyPlanShort: string;
  globalTaxLabel: string;
  morHandledShort: string;
  sellerFiledShort: string;
  allComparisonsLink: string;

  reverseHeading: string;
  reverseNotePrefix: string;
  reverseNoteMid: string;
  reverseNoteEnd: string;
  perSaleSuffix: string;
  youKeepSale: string;
  ofWord: string;
  totalFeesSale: string;
  effectiveRate: string;
  monthlyNetLabel: string;
  salesUnit: string;
  yrNetSuffix: string;
  revenueSplit: string;
  keepWord: string;
  feesWord: string;
  legendKeep: string;
  legendPlatform: string;
  legendOther: string;
  planTipTitle: string;
  colFeeComp: string;
  colPerSale: string;
  colMonthly: string;
  taxTagBadge: string;
  netTakeHome: string;
  cheaperAltsTitle: string;
  all15Link: string;
  saveYrPrefix: string;
  yrSuffix: string;
  moSuffix: string;
  netWordShort: string;
  quickTableTitleSuffix: string;
  quickTableSub: string;
  colSalePrice: string;
  colTotalFees: string;
  colYouKeep: string;
  colChargeToNet: string;
  howFeesWorkPrefix: string;
  howFeesWorkSuffix: string;
  transparentFormulas: string;
  hiddenCostsTitle: string;
  bestFit: string;
  verifyOfficialPrefix: string;
  verifyOfficialSuffix: string;
  compareSideTitlePrefix: string;
  compareSideTitleSuffix: string;
  runComparison: string;
  faqTitlePrefix: string;
  faqTitleSuffix: string;
  faqTitlePlain: string;
  h2hBadge: string;
  sideBySideSnapshot: string;
  salePriceLabel: string;
  monthlyOrdersLabel: string;
  paymentMethodLabel: string;
  grossVolumeLabel: string;
  intlCardsShort: string;
  nonUsdFxShort: string;
  liveWinnerAt: string;
  tieLabel: string;
  savesYou: string;
  lowestFeesBadge: string;
  netPerSaleShort: string;
  effRateShort: string;
  annualNetTakeHome: string;
  allVolumeCurvePrefix: string;
  identicalCurvesMsg: string;
  openFullCalcPrefix: string;
  openFullCalcSuffix: string;
  bottomLineVerdict: string;
  colFeeDimension: string;
  whenToPick: string;
  autoOptimizeTier: string;
  autoOptimizeHint: string;
  onlyPaypalSupported: string;
  onlyAchSupported: string;
  cardOnlyBadge: string;
  cardOnlyMixedBadge: string;
  achUnsupportedBadge: string;
  achSupportedBadge: string;
  copyShareLink: string;
  copiedLink: string;
  copySummary: string;
  copiedSummary: string;
  fixedPlanAmortNote: string;
  quickTableFixedNote: string;
  morBadgeShort: string;
  selfTaxBadgeShort: string;
  morAutoRemitsShort: string;
  sellerSelfFilesShort: string;

  // Tax & Rates Box
  taxSidebarTitle: string;
  taxPanelTitle: string;
  taxRefreshShort: string;
  taxUpdatedShort: string;
  taxRefreshFull: string;
  taxSyncedFull: string;
  taxRefreshTitleAttr: string;
  taxSyncingStatus: string;
  taxSyncErrorStatus: string;
  taxFreeShortLabel: string;
  taxInclShortTag: string;
  taxPlusShortTag: string;
  taxRegionAria: string;
  taxCustomRateOpt: string;
  taxCustomPctAria: string;
  taxModeExclusiveBtn: string;
  taxModeInclusiveBtn: string;
  taxVerifiedBadge: string;
  taxMorCompliance: string;
  taxSellerFilesCompliance: string;
  taxBuyerPaysOrder: string;
  taxMonthlyMorRemits: string;
  taxMonthlySelfFile: string;

  // Currency Converter Box
  fxLoadingStatus: string;
  fxOfflineStatus: string;
  fxBaselineHintStatus: string;
  fxPanelTitle: string;
  fxSidebarTitle: string;
  fxSelectAria: string;
  fxAllCurrenciesAria: string;
  fxRefreshBtn: string;
  fxUpdatedBtn: string;
  fxRefreshSidebarBtn: string;
  fxUpdatedSidebarBtn: string;
  fxActiveLabel: string;
  fxCustomBankBtn: string;
  fxResetLiveText: string;
  fxOkBtn: string;
  fxCancelAria: string;
  fxSaveAria: string;
  fxEnableBtnFull: string;

  // CSV column headers
  csvRank: string;
  csvPlatform: string;
  csvCategory: string;
  csvTaxModel: string;
  csvPlanTier: string;
  csvEffRate: string;
  csvFeeOrder: string;
  csvMonthlyNet: string;
  csvAnnualNet: string;
  csvFxRate: string;
  csvBuyerTax: string;
  csvTaxMode: string;
  csvTaxOrder: string;
  csvOfficialUrl: string;
  csvModeInclusive: string;
  csvModeExclusive: string;
}

export const UI_COPY: Record<Locale, UiCopyShape> = {
  en: {
    brandSub: "Fee Intelligence · 15 Platforms",
    navAll: "15-Platform Hub",
    navComparisons: "Comparisons",
    navMethodology: "Formulas",
    navCta: "Compare Now",
    displayCurrencyAria: "Display currency",
    langSwitcherAria: "Language switcher",
    footerDesc:
      "Independent fee & payout calculators for indie SaaS founders, digital sellers, and creators. 100% browser-side — no sign-up, zero tracking of your revenue.",
    footerVerified: "Official schedules continuously verified · 15 platforms",
    footerCalcHead: "Platform Calculators",
    footerCompHead: "Head-to-Head Comparisons",
    footerTrustHead: "Transparency & Docs",
    footerMethodology: "Fee Formulas & Audit Log",
    footerAbout: "About CreatorFeeCalc",
    footerContact: "Report a Fee Update",
    footerPrivacy: "Privacy Policy",
    footerTerms: "Terms of Use",
    footerDisclaimer:
      "© CreatorFeeCalc. Figures are planning estimates; confirm final settlement terms with your payment provider.",
    footerNotAffiliated:
      "Independent tool — not affiliated with any listed payment processor or creator platform.",
    footerRankingDisclosure:
      "Rankings are 100% formula-driven; select partner links may earn a referral commission at zero extra cost to you.",
    footerFeeSuffix: "Fees",
    footerCompareSuffix: "",

    heroBadge: "Official Schedules · 15 Platforms · 100% Local & Free",
    heroTitle: "See What You Actually Keep — Not the Headline Rate",
    heroSub:
      "Compare real net payouts across 15 MoR, creator storefront, and direct payment platforms—factoring in international card markups, PayPal fees, subscription surcharges, and payout FX.",
    heroPill1: "15 verified platforms",
    heroPill2: "Reverse target-net pricing",
    heroPill3: "Auto tier break-even alerts",
    heroStatPlatforms: "Platforms Covered",
    heroStatMor: "Tax-Handled MoRs",
    heroStatComps: "Side-by-Side Duels",
    heroQuickJump: "Jump to category",

    hubTitle: "Live 15-Platform Payout Workbench",
    hubSub:
      "Adjust your price, order volume, and buyer profile on the left to rank every platform by real net take-home.",
    scenariosLabel: "Quick Scenarios",
    resetLabel: "Reset",
    presetSaas: "Global SaaS ($29 × 100)",
    presetDigital: "Digital Product ($19 × 50)",
    presetCourse: "High-Ticket ($199 × 20)",
    presetTips: "Creator Tips ($5 × 200)",
    monthlyGross: "Monthly Gross",
    annualGross: "Annual Gross",
    productPrice: "Product Price (USD)",
    monthlySales: "Monthly Orders",
    buyerPayment: "Buyer Checkout",
    card: "Card / Apple Pay",
    mixed: "Card + PayPal",
    paypal: "PayPal Only",
    ach: "US Bank ACH",
    appleIos: "Apple iOS IAP (15%/30%)",
    intlBuyers: "International buyers (+1.5%)",
    recurringSub: "Recurring subscription",
    nonUsdFx: "Non-USD payout / FX spread",
    morOnly: "MoR tax-handled only",

    kpiCheapest: "Lowest-Fee Winner",
    kpiBestMor: "Best Tax-Handled MoR",
    kpiMaxSavings: "Max Annual Savings",
    kpiVsHighest: "vs. highest-fee option",
    kpiRateLabel: "eff. rate",
    catAll: "All",
    catMor: "MoR Tax-Handled",
    catStore: "Creator Shops",
    catSub: "Memberships & Tips",
    catDirect: "Direct Processors",

    colPlatform: "Platform",
    colTaxMor: "Tax Model",
    colFeeSale: "Fee / Order",
    colEffRate: "Effective Rate",
    colMonthlyNet: "Monthly Net",
    colAnnualNet: "Annual Net",
    colVsBest: "vs. #1",
    fullMor: "MoR Included",
    selfManaged: "Self-managed",
    bestBadge: "#1 Best",

    scenarioTierRules: "Scenario & Tier Rules",
    tagIntl: "Intl",
    tagSub: "Sub",
    tagFx: "FX",
    tagAutoTier: "Auto-tier",
    pillIntlCards: "Intl Cards",
    pillRecurringSub: "Recurring Sub",
    paypalShareAria: "PayPal checkout share",
    quickSplitLabel: "Quick split:",
    fxEditBtn: "Edit",
    fxResetLiveBtn: "Live",
    fxRefreshTitle: "Refresh live FX",
    fxSpreadOffMsg: "Non-USD payout FX fee is off",
    fxEnableBtn: "+Enable",
    fxWiseTipMsg: "Avoid 1.5%–3% FX spread with USD account",
    fxWiseLinkText: "Wise USD →",
    kpiCalcLink: "Calculator →",
    kpiOfficialLink: "Official",
    breakEvenPrefix: "Break-even tipping point: ",
    filterPlaceholder: "Filter platform / MoR…",
    sortAria: "Sort platforms",
    sortOptAnnualNet: "Annual Net",
    sortOptEffRate: "Eff. Rate",
    sortOptFeeSale: "Fee / Sale",
    noMatchingPlatforms: "No matching platforms found.",
    selfTaxShort: "Self-tax",
    unsupportedShort: "Unsupported",
    officialShort: "Official",
    officialFeeShort: "Official",
    perOrderUnit: "/order",
    naShort: "N/A",
    exportCsvBtn: "Export CSV",
    csvExportedBtn: "CSV exported",

    dedicatedTitle: "15 Dedicated Platform Calculators",
    dedicatedSub:
      "Open any platform for custom plan tiers, volume discounts, payout FX toggles, and reverse target-net pricing.",
    feeCalcSuffix: "Fee Calculator",
    calcPayoutCta: "Open calculator",
    officialPricingLabel: "Official pricing",
    h2hTitle: "9 Head-to-Head Fee Comparisons",
    h2hSub: "Put two competing platforms side by side at your exact monthly revenue.",
    compareSideBySide: "Compare side by side",

    eduTitle: "Three Fee Traps That Quietly Shrink Creator & SaaS Margins",
    edu1Title: "Stacked Checkout Surcharges",
    edu1Body:
      "A 5% base rate turns into 7%–8.5% once international cards (+1.5%), PayPal (+1.5% to +3%), and subscription billing (+0.5% to +0.7%) stack together.",
    edu2Title: "Fixed Per-Order Drag",
    edu2Body:
      "On a $5 tip or $9 template, $0.30–$0.80 per-order fixed fees silently drain 6%–9% on top of percentage cuts. Annual billing or reverse pricing stops the leak.",
    edu3Title: "Missed Plan Break-Even Points",
    edu3Body:
      "Fixed monthly plans on Ko-fi Gold ($12), Stan Store ($29), Payhip Plus ($29), or Polar Pro ($20) pay for themselves at just $240–$1,500/month.",

    homeCrumb: "Home",
    backToHub: "← Compare All 15 Platforms",
    verifiedBadge: "Official Schedule",
    modeNetPayout: "Net Payout",
    modeReverse: "Reverse Price",
    labelForwardPrice: "Product / Plan Price (USD)",
    labelReversePrice: "Target Net Take-Home / Sale (USD)",
    labelMonthlyVolume: "Monthly Orders / Subscribers",
    labelSalesChannel: "Sales Channel",
    labelPolarTier: "Polar.sh Tier",
    labelPayhipTier: "Payhip Plan Tier",
    labelStanTier: "Stan Store Plan",
    labelPatreonTier: "Patreon Creator Tier",
    labelKofiMode: "Ko-fi Fee Mode",
    labelPaypalMode: "PayPal Checkout Tier",
    labelCreemPayout: "Creem Withdrawal Method",
    labelGumroadChannel: "Gumroad Channel",
    labelAppleIosRate: "Apple iOS Commission",
    labelCheckoutMethod: "Buyer Checkout Method",
    labelIntlCard: "International (non-US) buyer (+1.5%)",
    labelIntlBmac: "International buyer outside US (+1.0%)",
    labelRecurringSub: "Recurring subscription (+0.5%)",
    labelNonUsdPayout: "Non-USD payout / FX spread",
    labelBmacSupporter: "Let supporters cover Stripe card fee",
    labelWhopAddons: "Whop Optional Add-Ons",
    labelStripeAddons: "Stripe Optional Add-Ons",

    creemOptNone: "Checkout fees only (3.9% + $0.40)",
    creemOptBank: "Include Bank Payout (+1%, $7 min)",
    creemOptUsdc: "Include USDC Polygon Payout (+2%)",
    paypalOptCheckout: "PayPal Checkout (3.49% + $0.49)",
    paypalOptCard: "Standard Credit/Debit Card (2.99% + $0.49)",
    paypalOptAdvanced: "Expanded / Advanced Card (2.89% + $0.29)",
    stanOptCreator: "Creator — $29/mo + 0% fee",
    stanOptPro: "Creator Pro — $99/mo + 0% fee",
    stanOptMax: "Creator Max — $299/mo + 0% fee",
    gumroadOptDirect: "Direct (10% + $0.50)",
    gumroadOptDiscover: "Discover (30% all-in)",
    polarOptStarter: "Starter — $0/mo (5.0% + $0.50)",
    polarOptPro: "Pro — $20/mo (3.8% + $0.40)",
    polarOptGrowth: "Growth — $100/mo (3.6% + $0.35)",
    polarOptScale: "Scale — $400/mo (3.4% + $0.30)",
    payhipOptFree: "Free Forever — $0/mo + 5%",
    payhipOptPlus: "Plus — $29/mo + 2%",
    payhipOptPro: "Pro — $99/mo + 0%",
    patreonOptStandard: "Standard (Post-Aug 2025) — 10%",
    patreonOptLegacyPro: "Legacy Pro — 8%",
    patreonOptLegacyFounders: "Legacy Founders — 5%",
    patreonOptLegacyMerch: "Legacy Pro + Merch — 11%",
    kofiOptStandard: "Standard / Contributor (Default) — 5% all",
    kofiOptFreeTip: "Free Mode (Standard OFF) — 0% 1-time tips",
    kofiOptFreeShop: "Free Mode — 5% Shop / Memberships",
    kofiOptGold: "Ko-fi Gold ($12/mo) — 0% all",
    iosOpt15: "Apple Small Biz (15%)",
    iosOpt30: "Standard App Store (30%)",
    stripeAddonBilling: "Stripe Billing recurring (+0.7%)",
    stripeAddonTax: "Stripe Tax Basic (+0.5%)",
    whopAddonFraud: "Radar fraud ($0.07) + 3DS ($0.03)",
    whopAddonBilling: "Billing / subscription suite (+0.5%)",
    whopAddonTax: "Tax & remittance add-on (+2.0%)",
    whopAddonApp: "Legacy/optional community app (+3.0%)",

    morBadgeFull: "Merchant of Record",
    selfTaxBadgeFull: "Direct / Self-Tax",
    forwardReversePill: "Forward Net & Reverse List Price",
    paypalSupportedPill: "PayPal Supported",
    cardWalletOnlyPill: "Card & Wallet Only",
    usBankAchPill: "US Bank ACH",
    officialScheduleSnap: "Official Schedule Snapshot",
    monthlyPlanShort: "Monthly Plan",
    globalTaxLabel: "Global Tax",
    morHandledShort: "MoR Handled",
    sellerFiledShort: "Seller-Filed",
    allComparisonsLink: "All comparisons →",

    reverseHeading: "Charge This Price to Net",
    reverseNotePrefix: "Pricing at",
    reverseNoteMid: "absorbs",
    reverseNoteEnd: "in fees and nets you",
    perSaleSuffix: "per sale.",
    youKeepSale: "Net / Sale",
    ofWord: "of",
    totalFeesSale: "Total Fee / Sale",
    effectiveRate: "Effective rate",
    monthlyNetLabel: "Monthly Net",
    salesUnit: "orders",
    yrNetSuffix: "/ yr net",
    revenueSplit: "Revenue Split",
    keepWord: "Keep",
    feesWord: "Fees",
    legendKeep: "You Keep",
    legendPlatform: "Platform Cut",
    legendOther: "Processing / Surcharges / Plan",
    planTipTitle: "Plan Break-Even Alert",
    colFeeComp: "Fee Line Item",
    colPerSale: "Per Order",
    colMonthly: "Monthly",
    taxTagBadge: "TAX",
    netTakeHome: "Net Take-Home",
    cheaperAltsTitle: "Lower-Fee Alternatives at Your Volume",
    all15Link: "All 15 platforms →",
    saveYrPrefix: "Save",
    yrSuffix: "/yr",
    moSuffix: "/mo",
    netWordShort: "Net",
    quickTableTitleSuffix: "Quick-Reference Payout Table (US Card)",
    quickTableSub:
      "Instant take-home estimates across common price points plus exact reverse list prices to net each target.",
    colSalePrice: "Sale Price",
    colTotalFees: "Total Fees",
    colYouKeep: "You Keep",
    colChargeToNet: "Charge to Net Full Price",
    howFeesWorkPrefix: "How",
    howFeesWorkSuffix: "Fees Work",
    transparentFormulas: "Exact Formulas",
    hiddenCostsTitle: "Hidden Costs & Gotchas",
    bestFit: "Best For",
    verifyOfficialPrefix: "Check official",
    verifyOfficialSuffix: "pricing",
    compareSideTitlePrefix: "Compare",
    compareSideTitleSuffix: "Side by Side",
    runComparison: "Open comparison",
    faqTitlePrefix: "FAQ —",
    faqTitleSuffix: "Fees",
    faqTitlePlain: "Frequently Asked Questions",
    h2hBadge: "Head-to-Head Comparison · Official Schedules",
    sideBySideSnapshot: "Side-by-Side Snapshot",
    salePriceLabel: "Price (USD)",
    monthlyOrdersLabel: "Monthly Orders",
    paymentMethodLabel: "Checkout Method",
    grossVolumeLabel: "Monthly Gross:",
    intlCardsShort: "International buyers (+1.5%)",
    nonUsdFxShort: "Non-USD payout / FX",
    liveWinnerAt: "Winner at",
    tieLabel: "tie under these settings",
    savesYou: "saves you",
    lowestFeesBadge: "Lowest Fees",
    netPerSaleShort: "Net / Order",
    effRateShort: "Effective Rate",
    annualNetTakeHome: "Annual Net Take-Home",
    allVolumeCurvePrefix: "All-volume curve: ",
    identicalCurvesMsg: "Both platforms have identical net curves under current settings.",
    openFullCalcPrefix: "Full",
    openFullCalcSuffix: "Calculator →",
    bottomLineVerdict: "Bottom-Line Verdict",
    colFeeDimension: "Dimension",
    whenToPick: "Pick",
    autoOptimizeTier: "Auto-pick optimal paid tier",
    autoOptimizeHint: "Auto-upgrades Polar, Payhip & Ko-fi when volume crosses break-even",
    onlyPaypalSupported: "Hide PayPal-unsupported platforms",
    onlyAchSupported: "Hide ACH-unsupported platforms",
    cardOnlyBadge: "No PayPal (Card est.)",
    cardOnlyMixedBadge: "Card only (100%)",
    achUnsupportedBadge: "No ACH (Card est.)",
    achSupportedBadge: "US ACH",
    copyShareLink: "Share link",
    copiedLink: "Link copied",
    copySummary: "Copy summary",
    copiedSummary: "Summary copied",
    fixedPlanAmortNote: "Includes monthly plan fee amortized across",
    quickTableFixedNote: "Includes monthly subscription amortized across",
    morBadgeShort: "MoR Tax-Handled",
    selfTaxBadgeShort: "Self-Managed Tax",
    morAutoRemitsShort: "MoR auto-remits",
    sellerSelfFilesShort: "Seller self-files",

    taxSidebarTitle: "Tax & Latest Rates",
    taxPanelTitle: "Live Tax & Fee Rate Sync (VAT / Sales Tax)",
    taxRefreshShort: "Refresh",
    taxUpdatedShort: "Updated",
    taxRefreshFull: "Refresh Tax Rates",
    taxSyncedFull: "Synced Latest Rates",
    taxRefreshTitleAttr:
      "Sync latest platform fee & regional VAT/sales tax schedule into live calculator",
    taxSyncingStatus: "Syncing latest platform & tax rates…",
    taxSyncErrorStatus: "Sync failed — using built-in baseline rates",
    taxFreeShortLabel: "0% Tax-Free",
    taxInclShortTag: "incl.",
    taxPlusShortTag: "+tax",
    taxRegionAria: "Buyer Tax Region Preset",
    taxCustomRateOpt: "Custom buyer tax rate…",
    taxCustomPctAria: "Custom tax percentage",
    taxModeExclusiveBtn: "Tax-Exclusive (+tax)",
    taxModeInclusiveBtn: "Tax-Inclusive (in price)",
    taxVerifiedBadge: "Verified",
    taxMorCompliance: "MoR Auto Tax Compliance",
    taxSellerFilesCompliance: "Non-MoR · Seller Files Tax",
    taxBuyerPaysOrder: "Buyer Pays / Order",
    taxMonthlyMorRemits: "Monthly Tax (MoR Remits)",
    taxMonthlySelfFile: "Monthly Tax (Self-File)",

    fxLoadingStatus: "Fetching live rate…",
    fxOfflineStatus: "Offline — using baseline rate",
    fxBaselineHintStatus: "Baseline rate · click refresh for live FX",
    fxPanelTitle: "Live Payout Currency Converter",
    fxSidebarTitle: "Payout Currency",
    fxSelectAria: "Select payout currency",
    fxAllCurrenciesAria: "All payout currencies",
    fxRefreshBtn: "Refresh live FX",
    fxUpdatedBtn: "Rates updated",
    fxRefreshSidebarBtn: "Refresh FX",
    fxUpdatedSidebarBtn: "Updated",
    fxActiveLabel: "Active FX:",
    fxCustomBankBtn: "Custom bank rate",
    fxResetLiveText: "Reset live",
    fxOkBtn: "OK",
    fxCancelAria: "Cancel",
    fxSaveAria: "Save custom rate",
    fxEnableBtnFull: "Enable FX spread",

    csvRank: "Rank",
    csvPlatform: "Platform",
    csvCategory: "Category",
    csvTaxModel: "Tax Model",
    csvPlanTier: "Plan Tier",
    csvEffRate: "Effective Rate (%)",
    csvFeeOrder: "Fee/Order (USD)",
    csvMonthlyNet: "Monthly Net (USD)",
    csvAnnualNet: "Annual Net (USD)",
    csvFxRate: "FX Rate (1 USD)",
    csvBuyerTax: "Buyer Tax (%)",
    csvTaxMode: "Tax Mode",
    csvTaxOrder: "Tax/Order (USD)",
    csvOfficialUrl: "Official Pricing URL",
    csvModeInclusive: "Tax-Inclusive",
    csvModeExclusive: "Tax-Exclusive",
  },
  zh: {
    brandSub: "15 大创作者与 SaaS 收款费率工作台",
    navAll: "15 平台总榜",
    navComparisons: "两两对决",
    navMethodology: "计算公式",
    navCta: "开始测算",
    displayCurrencyAria: "显示币种",
    langSwitcherAria: "语言切换",
    footerDesc:
      "面向独立开发者、SaaS 创始人与数字创作者的真实费率工作台。100% 浏览器本地计算——免登录、不留存任何营收数据。",
    footerVerified: "官方费率持续核验 · 共 15 个平台",
    footerCalcHead: "单平台费率计算器",
    footerCompHead: "热门平台两两对决",
    footerTrustHead: "透明说明与文档",
    footerMethodology: "费率公式与核验清单",
    footerAbout: "关于 CreatorFeeCalc",
    footerContact: "反馈费率变动",
    footerPrivacy: "隐私政策",
    footerTerms: "使用条款",
    footerDisclaimer:
      "© CreatorFeeCalc。测算结果仅作定价与选型参考，最终结算请以各支付平台官方账单为准。",
    footerNotAffiliated:
      "独立第三方工具，与文中任何支付通道或创作者平台均无隶属关系。",
    footerRankingDisclosure:
      "排名 100% 由公开公式驱动；部分合作链接可能产生推荐佣金，不增加您的任何费用。",
    footerFeeSuffix: "费率",
    footerCompareSuffix: "对比",

    heroBadge: "官方费率核验 · 覆盖 15 大平台 · 免费免注册",
    heroTitle: "别只看官网标价，秒算 15 大收款与创作者平台真实到手",
    heroSub:
      "跨境非美卡 +1.5%、PayPal 加收、订阅计费、苹果内购税与提现汇损，全按官方真实规则一键拆解，并支持「按目标净赚反推标价」。",
    heroPill1: "15 大主流收款与 MoR",
    heroPill2: "目标净赚反推标价",
    heroPill3: "付费套餐回本线提醒",
    heroStatPlatforms: "实测收录平台",
    heroStatMor: "MoR 全包税平台",
    heroStatComps: "热门两两对决",
    heroQuickJump: "按类型直达",

    hubTitle: "15 平台实时净到手对比工作台",
    hubSub:
      "左侧输入客单价与月订单量，或一键套用典型业务场景，右侧实时按年净收入排名。",
    scenariosLabel: "典型场景一键预设",
    resetLabel: "重置",
    presetSaas: "全球订阅 SaaS ($29 × 100)",
    presetDigital: "数字模板 / 电子书 ($19 × 50)",
    presetCourse: "高客单课程 ($199 × 20)",
    presetTips: "小额专栏打赏 ($5 × 200)",
    monthlyGross: "预估月毛收入",
    annualGross: "预估年毛收入",
    productPrice: "商品单价（USD）",
    monthlySales: "月订单数",
    buyerPayment: "买家付款方式",
    card: "刷卡 / Apple Pay",
    mixed: "卡 + PayPal 混合",
    paypal: "全 PayPal",
    ach: "美国银行 ACH",
    appleIos: "Apple iOS 内购 (15%/30%)",
    intlBuyers: "国际（非美）买家 (+1.5%)",
    recurringSub: "周期订阅制订单",
    nonUsdFx: "含非美元提现 / 汇损",
    morOnly: "仅看 MoR 包税平台",

    kpiCheapest: "当前最省钱平台",
    kpiBestMor: "最省钱 MoR 包税",
    kpiMaxSavings: "选对平台年省差价",
    kpiVsHighest: "对比同组最高扣费",
    kpiRateLabel: "综合费率",
    catAll: "全部",
    catMor: "MoR 包税",
    catStore: "创作者商店",
    catSub: "专栏与打赏",
    catDirect: "直连通道",

    colPlatform: "平台",
    colTaxMor: "税务模式",
    colFeeSale: "单笔总扣",
    colEffRate: "真实综合费率",
    colMonthlyNet: "月净到手",
    colAnnualNet: "年净到手",
    colVsBest: "对比第 1 名",
    fullMor: "MoR 全包税",
    selfManaged: "自行报税",
    bestBadge: "第 1 最省",

    scenarioTierRules: "交易场景与套餐规则",
    tagIntl: "国际卡",
    tagSub: "订阅",
    tagFx: "非美结算",
    tagAutoTier: "自动择优套餐",
    pillIntlCards: "非美/国际卡",
    pillRecurringSub: "周期订阅",
    paypalShareAria: "PayPal 付款占比",
    quickSplitLabel: "常用占比：",
    fxEditBtn: "改牌价",
    fxResetLiveBtn: "恢复",
    fxRefreshTitle: "刷新实时汇率",
    fxSpreadOffMsg: "未计入非美元提现汇损",
    fxEnableBtn: "+开启汇损",
    fxWiseTipMsg: "用美元账户收款可省 1.5%–3% 汇损",
    fxWiseLinkText: "Wise 多币种 →",
    kpiCalcLink: "进入精算 →",
    kpiOfficialLink: "官方费率",
    breakEvenPrefix: "盈亏拐点测算：",
    filterPlaceholder: "搜索平台名 / MoR…",
    sortAria: "排序维度",
    sortOptAnnualNet: "按年净到手",
    sortOptEffRate: "按综合费率",
    sortOptFeeSale: "按单笔扣费",
    noMatchingPlatforms: "未找到匹配的平台，试试清空搜索词。",
    selfTaxShort: "自理税",
    unsupportedShort: "不支持该通道",
    officialShort: "官网",
    officialFeeShort: "官网费率",
    perOrderUnit: "/单",
    naShort: "不支持",
    exportCsvBtn: "导出 CSV",
    csvExportedBtn: "已导出 CSV",

    dedicatedTitle: "15 大收款平台专属费率计算器",
    dedicatedSub:
      "进入任意平台，解锁专属月费档位、大额阶梯折扣、提现方式切换与「反向算标价」。",
    feeCalcSuffix: "费率计算器",
    calcPayoutCta: "进入精算",
    officialPricingLabel: "官方费率页",
    h2hTitle: "9 组热门平台两两对决",
    h2hSub: "输入你的真实客单价与月销量，直接看两家谁每年帮你多留钱。",
    compareSideBySide: "进入对决测算",

    eduTitle: "SaaS 与创作者收款最容易踩的 3 个隐形费率坑",
    edu1Title: "1. 结账附加费层层叠加",
    edu1Body:
      "官网写着 5% 起步，一旦叠加上非美卡 (+1.5%)、PayPal (+1.5%～+3%) 和订阅续费 (+0.5%～+0.7%)，实际扣费常飙升到 7%～8.5%。",
    edu2Title: "2. 固定笔数费吞掉低价品利润",
    edu2Body:
      "卖 $5 专栏或 $9 模板时，单笔 $0.30～$0.80 固定费就能额外吃掉 6%～9% 利润。改推年付或用反向定价可立刻止损。",
    edu3Title: "3. 错过月费套餐的黄金回本线",
    edu3Body:
      "Ko-fi Gold ($12)、Stan Store ($29)、Payhip Plus ($29) 或 Polar Pro ($20) 在月销 $240–$1,500 时就会比免费档更省钱。",

    homeCrumb: "首页",
    backToHub: "← 返回 15 平台全景比价",
    verifiedBadge: "官方费率核验",
    modeNetPayout: "正向算净到手",
    modeReverse: "反向算标价",
    labelForwardPrice: "商品 / 订阅标价（USD）",
    labelReversePrice: "每单目标净到手（USD）",
    labelMonthlyVolume: "预估月订单 / 订阅数",
    labelSalesChannel: "销售渠道",
    labelPolarTier: "Polar.sh 套餐档位",
    labelPayhipTier: "Payhip 套餐档位",
    labelStanTier: "Stan Store 套餐",
    labelPatreonTier: "Patreon 创作者档位",
    labelKofiMode: "Ko-fi 收费模式",
    labelPaypalMode: "PayPal 收款通道",
    labelCreemPayout: "Creem 提现方式",
    labelGumroadChannel: "Gumroad 销售渠道",
    labelAppleIosRate: "Apple 内购抽成档位",
    labelCheckoutMethod: "买家结账方式",
    labelIntlCard: "国际（非美国）银行卡 (+1.5%)",
    labelIntlBmac: "美国以外国际买家 (+1.0%)",
    labelRecurringSub: "周期订阅订单 (+0.5%)",
    labelNonUsdPayout: "非美元提现 / 汇损点差",
    labelBmacSupporter: "开启「由粉丝承担 Stripe 卡费」",
    labelWhopAddons: "Whop 可叠加功能附加费",
    labelStripeAddons: "Stripe 可选附加套件",

    creemOptNone: "仅测算结账端 (3.9% + $0.40)",
    creemOptBank: "含银行提现费 (+1%，最低 $7)",
    creemOptUsdc: "含 Polygon USDC 提现 (+2%)",
    paypalOptCheckout: "PayPal Checkout 标准商业 (3.49% + $0.49)",
    paypalOptCard: "标准借记/信用卡 (2.99% + $0.49)",
    paypalOptAdvanced: "Advanced 高级刷卡通道 (2.89% + $0.29)",
    stanOptCreator: "Creator — $29/月 + 0% 平台费",
    stanOptPro: "Creator Pro — $99/月 + 0% 平台费",
    stanOptMax: "Creator Max — $299/月 + 0% 平台费",
    gumroadOptDirect: "直客 (10% + $0.50)",
    gumroadOptDiscover: "Discover (30% 全包)",
    polarOptStarter: "Starter — $0/月 (5.0% + $0.50)",
    polarOptPro: "Pro — $20/月 (3.8% + $0.40)",
    polarOptGrowth: "Growth — $100/月 (3.6% + $0.35)",
    polarOptScale: "Scale — $400/月 (3.4% + $0.30)",
    payhipOptFree: "Free 免费档 — $0/月 + 5%",
    payhipOptPlus: "Plus — $29/月 + 2%",
    payhipOptPro: "Pro — $99/月 + 0%",
    patreonOptStandard: "Standard（2025.8 后新号）— 10%",
    patreonOptLegacyPro: "老账号 Legacy Pro — 8%",
    patreonOptLegacyFounders: "老账号 Legacy Founders — 5%",
    patreonOptLegacyMerch: "老账号 Legacy Pro + Merch — 11%",
    kofiOptStandard: "Standard / Contributor（默认）— 全单 5%",
    kofiOptFreeTip: "免费模式（已关闭 Standard）— 一次性打赏 0%",
    kofiOptFreeShop: "免费模式 — 商店 / 会员抽 5%",
    kofiOptGold: "Ko-fi Gold ($12/月) — 全单 0% 平台费",
    iosOpt15: "苹果小微企业 (15%)",
    iosOpt30: "标准苹果税 (30%)",
    stripeAddonBilling: "Stripe Billing 周期订阅 (+0.7%)",
    stripeAddonTax: "Stripe Tax 基础计税 (+0.5%)",
    whopAddonFraud: "Radar 防欺诈 ($0.07) + 3DS ($0.03)",
    whopAddonBilling: "订阅计费套件 Billing (+0.5%)",
    whopAddonTax: "全球税务代报服务 (+2.0%)",
    whopAddonApp: "旧版/可选社群门禁应用 (+3.0%)",

    morBadgeFull: "MoR 自动包税",
    selfTaxBadgeFull: "卖家自理税",
    forwardReversePill: "支持正向净到手 & 反向算标价",
    paypalSupportedPill: "支持 PayPal 结账",
    cardWalletOnlyPill: "仅支持卡 / 钱包",
    usBankAchPill: "支持 US Bank ACH",
    officialScheduleSnap: "官方基准费率速览",
    monthlyPlanShort: "固定月费",
    globalTaxLabel: "税务合规",
    morHandledShort: "MoR 全包",
    sellerFiledShort: "卖家自理",
    allComparisonsLink: "查看全部对比 →",

    reverseHeading: "每单想净到手",
    reverseNotePrefix: "建议标价定为",
    reverseNoteMid: "，扣除总费用",
    reverseNoteEnd: "后，每单实收",
    perSaleSuffix: "。",
    youKeepSale: "每单净到手",
    ofWord: "占",
    totalFeesSale: "每单总扣费",
    effectiveRate: "真实综合费率",
    monthlyNetLabel: "月净到手",
    salesUnit: "单",
    yrNetSuffix: "/ 年净收入",
    revenueSplit: "每笔收入去向",
    keepWord: "净到手",
    feesWord: "总扣费",
    legendKeep: "创作者净到手",
    legendPlatform: "平台抽成",
    legendOther: "通道费 / 附加费 / 月费分摊",
    planTipTitle: "套餐省钱提醒",
    colFeeComp: "扣费明细项",
    colPerSale: "单笔金额",
    colMonthly: "每月合计",
    taxTagBadge: "税额",
    netTakeHome: "实际净到手",
    cheaperAltsTitle: "同等月流水下更省钱的平台",
    all15Link: "查看全部 15 家 →",
    saveYrPrefix: "年省",
    yrSuffix: "/年",
    moSuffix: "/月",
    netWordShort: "月净到手",
    quickTableTitleSuffix: "常见定价速查表（美国本地卡）",
    quickTableSub: "一眼看清常见价位的单笔扣费、净到手，以及「想净赚该金额应定标价」。",
    colSalePrice: "商品标价",
    colTotalFees: "单笔总扣费",
    colYouKeep: "实际到手",
    colChargeToNet: "想净赚标价应定为",
    howFeesWorkPrefix: "",
    howFeesWorkSuffix: "收费规则拆解",
    transparentFormulas: "核心计算公式",
    hiddenCostsTitle: "隐形扣费与避坑提醒",
    bestFit: "最适合场景",
    verifyOfficialPrefix: "核对",
    verifyOfficialSuffix: "官方定价页",
    compareSideTitlePrefix: "",
    compareSideTitleSuffix: "相关对决测算",
    runComparison: "进入对比",
    faqTitlePrefix: "常见问题 — ",
    faqTitleSuffix: "费率答疑",
    faqTitlePlain: "常见问题解答",
    h2hBadge: "两两深度对决 · 官方费率核验",
    sideBySideSnapshot: "双方官方费率速览",
    salePriceLabel: "商品单价（USD）",
    monthlyOrdersLabel: "月订单数",
    paymentMethodLabel: "付款方式",
    grossVolumeLabel: "预估月毛流水：",
    intlCardsShort: "国际（非美）买家",
    nonUsdFxShort: "非美元提现 / 汇损",
    liveWinnerAt: "当前月流水胜出",
    tieLabel: "在当前设置下费用持平",
    savesYou: "每年帮你多省",
    lowestFeesBadge: "更省钱",
    netPerSaleShort: "每单净到手",
    effRateShort: "真实综合费率",
    annualNetTakeHome: "预估年净到手",
    allVolumeCurvePrefix: "全销量区间结论：",
    identicalCurvesMsg: "当前参数下两家平台净到手曲线持平。",
    openFullCalcPrefix: "打开完整",
    openFullCalcSuffix: "计算器 →",
    bottomLineVerdict: "选型结论",
    colFeeDimension: "对比维度",
    whenToPick: "什么时候选",
    autoOptimizeTier: "自动匹配最优付费档位",
    autoOptimizeHint: "超回本线自动切 Polar Pro / Payhip Plus / Ko-fi Gold 公平对比",
    onlyPaypalSupported: "仅显示支持 PayPal 的平台",
    onlyAchSupported: "仅显示支持美国 ACH 的平台",
    cardOnlyBadge: "不支持 PayPal（按卡估算）",
    cardOnlyMixedBadge: "仅支持刷卡 (100%)",
    achUnsupportedBadge: "不支持 ACH（按卡估算）",
    achSupportedBadge: "支持 ACH",
    copyShareLink: "复制分享链接",
    copiedLink: "链接已复制",
    copySummary: "复制对比摘要",
    copiedSummary: "摘要已复制",
    fixedPlanAmortNote: "已按每月固定月费分摊至",
    quickTableFixedNote: "固定月费已按每月",
    morBadgeShort: "MoR 包税",
    selfTaxBadgeShort: "需自行报税",
    morAutoRemitsShort: "MoR 自动代缴",
    sellerSelfFilesShort: "需卖家自行申报",

    taxSidebarTitle: "买家税率与最新费率",
    taxPanelTitle: "最新平台费率与买家税率（VAT / 销售税）",
    taxRefreshShort: "刷新税率",
    taxUpdatedShort: "已更新",
    taxRefreshFull: "刷新最新税率",
    taxSyncedFull: "已同步最新税率与费率",
    taxRefreshTitleAttr:
      "从线上配置实时同步并重算 15 家平台最新费率与 12 地区 VAT/销售税率",
    taxSyncingStatus: "正在同步最新平台费率与各国税率…",
    taxSyncErrorStatus: "拉取失败，当前使用本地内置基准费率",
    taxFreeShortLabel: "免税 0%",
    taxInclShortTag: "含税",
    taxPlusShortTag: "另加",
    taxRegionAria: "买家地区税率预设",
    taxCustomRateOpt: "自定义买家税率…",
    taxCustomPctAria: "自定义税率百分比",
    taxModeExclusiveBtn: "标价不含税 (+另加税)",
    taxModeInclusiveBtn: "标价含税 (从标价扣税)",
    taxVerifiedBadge: "官方已核验",
    taxMorCompliance: "MoR 全球自动代收代报税",
    taxSellerFilesCompliance: "非 MoR · 需卖家自行申报税务",
    taxBuyerPaysOrder: "买家结账实付",
    taxMonthlyMorRemits: "月代缴税额 (MoR 包办)",
    taxMonthlySelfFile: "月待报税额 (需自报)",

    fxLoadingStatus: "正在获取最新汇率…",
    fxOfflineStatus: "拉取失败，当前使用基准汇率",
    fxBaselineHintStatus: "内置基准汇率 · 点刷新获取实时牌价",
    fxPanelTitle: "实时到手汇率换算",
    fxSidebarTitle: "到手币种换算",
    fxSelectAria: "选择换算币种",
    fxAllCurrenciesAria: "更多换算币种",
    fxRefreshBtn: "刷新最新汇率",
    fxUpdatedBtn: "已更新最新汇率",
    fxRefreshSidebarBtn: "刷新汇率",
    fxUpdatedSidebarBtn: "已刷新",
    fxActiveLabel: "当前换算汇率：",
    fxCustomBankBtn: "自定义结汇汇率",
    fxResetLiveText: "恢复实时价",
    fxOkBtn: "确定",
    fxCancelAria: "取消",
    fxSaveAria: "保存自定义汇率",
    fxEnableBtnFull: "一键开启汇损模拟",

    csvRank: "排名",
    csvPlatform: "平台",
    csvCategory: "分类",
    csvTaxModel: "税务模式",
    csvPlanTier: "匹配套餐",
    csvEffRate: "真实综合费率(%)",
    csvFeeOrder: "单笔总扣(USD)",
    csvMonthlyNet: "月净到手(USD)",
    csvAnnualNet: "年净到手(USD)",
    csvFxRate: "换算汇率(1 USD)",
    csvBuyerTax: "买家税率(%)",
    csvTaxMode: "计税方式",
    csvTaxOrder: "单笔税额(USD)",
    csvOfficialUrl: "官方费率页",
    csvModeInclusive: "标价含税",
    csvModeExclusive: "结账另加税",
  },
  es: {
    brandSub: "Inteligencia de Tarifas · 15 Plataformas",
    navAll: "Hub 15 Plataformas",
    navComparisons: "Comparativas",
    navMethodology: "Fórmulas",
    navCta: "Comparar ahora",
    displayCurrencyAria: "Moneda de visualización",
    langSwitcherAria: "Selector de idioma",
    footerDesc:
      "Calculadoras independientes de comisiones y pagos netos para fundadores SaaS, vendedores digitales y creadores. 100% en tu navegador — sin registro ni rastreo de ingresos.",
    footerVerified: "Tarifas oficiales verificadas continuamente · 15 plataformas",
    footerCalcHead: "Calculadoras por Plataforma",
    footerCompHead: "Comparativas Cara a Cara",
    footerTrustHead: "Transparencia y Docs",
    footerMethodology: "Fórmulas y Auditoría",
    footerAbout: "Sobre CreatorFeeCalc",
    footerContact: "Reportar Cambio de Tarifa",
    footerPrivacy: "Política de Privacidad",
    footerTerms: "Términos de Uso",
    footerDisclaimer:
      "© CreatorFeeCalc. Cifras estimadas para planificación; confirma los términos finales con tu procesador de pagos.",
    footerNotAffiliated:
      "Herramienta independiente — sin afiliación con ninguna pasarela o plataforma listada.",
    footerRankingDisclosure:
      "Los rankings se calculan 100% por fórmula; algunos enlaces pueden generar comisión sin costo adicional para ti.",
    footerFeeSuffix: "Tarifas",
    footerCompareSuffix: "",

    heroBadge: "Tarifas Oficiales · 15 Plataformas · 100% Local y Gratis",
    heroTitle: "Descubre Cuánto Retienes Realmente — No Solo la Tasa Anunciada",
    heroSub:
      "Compara ingresos netos reales en 15 MoR, tiendas de creadores y procesadores directos—incluyendo recargos por tarjetas internacionales, PayPal, suscripciones y cambio de divisa.",
    heroPill1: "15 plataformas verificadas",
    heroPill2: "Precio inverso por neto objetivo",
    heroPill3: "Alertas de punto de equilibrio",
    heroStatPlatforms: "Plataformas Cubiertas",
    heroStatMor: "MoR con Impuestos",
    heroStatComps: "Duelos Directos",
    heroQuickJump: "Ir por categoría",

    hubTitle: "Mesa de Trabajo de Pagos Netos (15 Plataformas)",
    hubSub:
      "Ajusta precio, pedidos mensuales y perfil de pago a la izquierda para ordenar cada plataforma por ingreso neto real.",
    scenariosLabel: "Escenarios Rápidos",
    resetLabel: "Restablecer",
    presetSaas: "SaaS Global ($29 × 100)",
    presetDigital: "Producto Digital ($19 × 50)",
    presetCourse: "Curso High-Ticket ($199 × 20)",
    presetTips: "Propinas ($5 × 200)",
    monthlyGross: "Bruto Mensual",
    annualGross: "Bruto Anual",
    productPrice: "Precio del Producto (USD)",
    monthlySales: "Pedidos Mensuales",
    buyerPayment: "Método de Pago",
    card: "Tarjeta / Apple Pay",
    mixed: "Tarjeta + PayPal",
    paypal: "Solo PayPal",
    ach: "ACH Bancario EE. UU.",
    appleIos: "Apple iOS IAP (15%/30%)",
    intlBuyers: "Compradores internacionales (+1.5%)",
    recurringSub: "Suscripción recurrente",
    nonUsdFx: "Retiro fuera de USD / tipo de cambio",
    morOnly: "Solo MoR con impuestos incluidos",

    kpiCheapest: "Menor Comisión",
    kpiBestMor: "Mejor MoR con Impuestos",
    kpiMaxSavings: "Ahorro Anual Máximo",
    kpiVsHighest: "vs. la opción más cara",
    kpiRateLabel: "tasa efectiva",
    catAll: "Todas",
    catMor: "MoR (Impuestos Incl.)",
    catStore: "Tiendas de Creadores",
    catSub: "Membresías y Propinas",
    catDirect: "Pasarelas Directas",

    colPlatform: "Plataforma",
    colTaxMor: "Modelo Fiscal",
    colFeeSale: "Comisión / Pedido",
    colEffRate: "Tasa Efectiva",
    colMonthlyNet: "Neto Mensual",
    colAnnualNet: "Neto Anual",
    colVsBest: "vs. #1",
    fullMor: "MoR Incluido",
    selfManaged: "Autogestionado",
    bestBadge: "#1 Mejor",

    scenarioTierRules: "Escenario y Reglas de Plan",
    tagIntl: "Intl",
    tagSub: "Suscr.",
    tagFx: "FX",
    tagAutoTier: "Plan óptimo",
    pillIntlCards: "Tarjetas Intl",
    pillRecurringSub: "Suscripción",
    paypalShareAria: "Porcentaje pagado con PayPal",
    quickSplitLabel: "División rápida:",
    fxEditBtn: "Editar",
    fxResetLiveBtn: "En vivo",
    fxRefreshTitle: "Actualizar FX en vivo",
    fxSpreadOffMsg: "Margen FX fuera de USD desactivado",
    fxEnableBtn: "+Activar",
    fxWiseTipMsg: "Evita 1.5%–3% de cambio con cuenta USD",
    fxWiseLinkText: "Wise USD →",
    kpiCalcLink: "Calculadora →",
    kpiOfficialLink: "Oficial",
    breakEvenPrefix: "Punto de equilibrio: ",
    filterPlaceholder: "Filtrar plataforma / MoR…",
    sortAria: "Ordenar plataformas",
    sortOptAnnualNet: "Neto Anual",
    sortOptEffRate: "Tasa Efectiva",
    sortOptFeeSale: "Comisión / Pedido",
    noMatchingPlatforms: "No se encontraron plataformas.",
    selfTaxShort: "Imp. propios",
    unsupportedShort: "No compatible",
    officialShort: "Oficial",
    officialFeeShort: "Oficial",
    perOrderUnit: "/pedido",
    naShort: "N/D",
    exportCsvBtn: "Exportar CSV",
    csvExportedBtn: "CSV exportado",

    dedicatedTitle: "15 Calculadoras Dedicadas por Plataforma",
    dedicatedSub:
      "Abre cualquier plataforma para configurar planes mensuales, descuentos por volumen, FX y cálculo inverso de precios.",
    feeCalcSuffix: "Calculadora de Tarifas",
    calcPayoutCta: "Abrir calculadora",
    officialPricingLabel: "Tarifas oficiales",
    h2hTitle: "9 Comparativas Directas de Comisiones",
    h2hSub: "Enfrenta dos plataformas competidoras con tu facturación mensual exacta.",
    compareSideBySide: "Comparar lado a lado",

    eduTitle: "Tres Trampas de Comisiones que Reducen tus Márgenes SaaS",
    edu1Title: "1. Recargos Acumulados en el Checkout",
    edu1Body:
      "Una tarifa base del 5% sube a 7%–8.5% al sumar tarjetas internacionales (+1.5%), PayPal (+1.5% a +3%) y facturación recurrente (+0.5% a +0.7%).",
    edu2Title: "2. Lastre de la Cuota Fija por Transacción",
    edu2Body:
      "En una propina de $5 o plantilla de $9, $0.30–$0.80 fijos consumen un 6%–9% adicional. Cobrar anual o usar precio inverso frena esta fuga.",
    edu3Title: "3. Ignorar el Punto de Equilibrio de Planes",
    edu3Body:
      "Planes fijos como Ko-fi Gold ($12), Stan Store ($29), Payhip Plus ($29) o Polar Pro ($20) se amortizan desde $240–$1,500 al mes.",

    homeCrumb: "Inicio",
    backToHub: "← Comparar las 15 Plataformas",
    verifiedBadge: "Tarifa Oficial",
    modeNetPayout: "Pago Neto",
    modeReverse: "Precio Inverso",
    labelForwardPrice: "Precio del Producto / Plan (USD)",
    labelReversePrice: "Neto Objetivo por Venta (USD)",
    labelMonthlyVolume: "Pedidos / Suscriptores al Mes",
    labelSalesChannel: "Canal de Venta",
    labelPolarTier: "Plan Polar.sh",
    labelPayhipTier: "Plan Payhip",
    labelStanTier: "Plan Stan Store",
    labelPatreonTier: "Plan de Creador Patreon",
    labelKofiMode: "Modo de Comisión Ko-fi",
    labelPaypalMode: "Nivel de Checkout PayPal",
    labelCreemPayout: "Método de Retiro Creem",
    labelGumroadChannel: "Canal Gumroad",
    labelAppleIosRate: "Comisión Apple iOS",
    labelCheckoutMethod: "Método de Checkout del Comprador",
    labelIntlCard: "Comprador internacional (fuera EE. UU., +1.5%)",
    labelIntlBmac: "Comprador fuera de EE. UU. (+1.0%)",
    labelRecurringSub: "Suscripción recurrente (+0.5%)",
    labelNonUsdPayout: "Retiro fuera de USD / margen FX",
    labelBmacSupporter: "Que los seguidores paguen la tarifa Stripe",
    labelWhopAddons: "Complementos Opcionales de Whop",
    labelStripeAddons: "Complementos Opcionales de Stripe",

    creemOptNone: "Solo checkout (3.9% + $0.40)",
    creemOptBank: "Con retiro bancario (+1%, mín. $7)",
    creemOptUsdc: "Con retiro USDC Polygon (+2%)",
    paypalOptCheckout: "PayPal Checkout (3.49% + $0.49)",
    paypalOptCard: "Tarjeta Estándar (2.99% + $0.49)",
    paypalOptAdvanced: "Tarjeta Avanzada / Expanded (2.89% + $0.29)",
    stanOptCreator: "Creator — $29/mes + 0% comisión",
    stanOptPro: "Creator Pro — $99/mes + 0% comisión",
    stanOptMax: "Creator Max — $299/mes + 0% comisión",
    gumroadOptDirect: "Directo (10% + $0.50)",
    gumroadOptDiscover: "Discover (30% todo incluido)",
    polarOptStarter: "Starter — $0/mes (5.0% + $0.50)",
    polarOptPro: "Pro — $20/mes (3.8% + $0.40)",
    polarOptGrowth: "Growth — $100/mes (3.6% + $0.35)",
    polarOptScale: "Scale — $400/mes (3.4% + $0.30)",
    payhipOptFree: "Free Forever — $0/mes + 5%",
    payhipOptPlus: "Plus — $29/mes + 2%",
    payhipOptPro: "Pro — $99/mes + 0%",
    patreonOptStandard: "Standard (desde ago 2025) — 10%",
    patreonOptLegacyPro: "Legacy Pro — 8%",
    patreonOptLegacyFounders: "Legacy Founders — 5%",
    patreonOptLegacyMerch: "Legacy Pro + Merch — 11%",
    kofiOptStandard: "Standard / Contributor (Por defecto) — 5%",
    kofiOptFreeTip: "Modo Gratis (Standard OFF) — 0% propinas",
    kofiOptFreeShop: "Modo Gratis — 5% Tienda / Membresías",
    kofiOptGold: "Ko-fi Gold ($12/mes) — 0% en todo",
    iosOpt15: "Apple Pequeña Empresa (15%)",
    iosOpt30: "App Store Estándar (30%)",
    stripeAddonBilling: "Stripe Billing recurrente (+0.7%)",
    stripeAddonTax: "Stripe Tax Basic (+0.5%)",
    whopAddonFraud: "Radar antifraude ($0.07) + 3DS ($0.03)",
    whopAddonBilling: "Suite de suscripciones Billing (+0.5%)",
    whopAddonTax: "Gestión y remisión fiscal (+2.0%)",
    whopAddonApp: "App de comunidad heredada/opcional (+3.0%)",

    morBadgeFull: "Merchant of Record",
    selfTaxBadgeFull: "Directo / Impuestos Propios",
    forwardReversePill: "Neto Directo y Precio Inverso",
    paypalSupportedPill: "Acepta PayPal",
    cardWalletOnlyPill: "Solo Tarjeta y Wallet",
    usBankAchPill: "ACH Bancario EE. UU.",
    officialScheduleSnap: "Resumen de Tarifa Oficial",
    monthlyPlanShort: "Plan Mensual",
    globalTaxLabel: "Impuestos Globales",
    morHandledShort: "Gestionado por MoR",
    sellerFiledShort: "Declaración Propia",
    allComparisonsLink: "Todas las comparativas →",

    reverseHeading: "Precio a Cobrar para Retener",
    reverseNotePrefix: "Un precio de",
    reverseNoteMid: "absorbe",
    reverseNoteEnd: "en comisiones y te deja",
    perSaleSuffix: "netos por venta.",
    youKeepSale: "Neto / Venta",
    ofWord: "de",
    totalFeesSale: "Comisión / Venta",
    effectiveRate: "Tasa efectiva",
    monthlyNetLabel: "Neto Mensual",
    salesUnit: "pedidos",
    yrNetSuffix: "/ año neto",
    revenueSplit: "Desglose del Ingreso",
    keepWord: "Retienes",
    feesWord: "Comisiones",
    legendKeep: "Tu Neto",
    legendPlatform: "Comisión Plataforma",
    legendOther: "Pasarela / Recargos / Plan",
    planTipTitle: "Alerta de Ahorro por Plan",
    colFeeComp: "Concepto de Comisión",
    colPerSale: "Por Pedido",
    colMonthly: "Mensual",
    taxTagBadge: "IMP.",
    netTakeHome: "Ingreso Neto Real",
    cheaperAltsTitle: "Alternativas Más Baratas en Tu Volumen",
    all15Link: "Las 15 plataformas →",
    saveYrPrefix: "Ahorra",
    yrSuffix: "/año",
    moSuffix: "/mes",
    netWordShort: "Neto",
    quickTableTitleSuffix: "Tabla Rápida de Pagos (Tarjeta EE. UU.)",
    quickTableSub:
      "Estimación instantánea por niveles de precio y el precio inverso exacto para retener cada monto íntegro.",
    colSalePrice: "Precio de Venta",
    colTotalFees: "Comisión Total",
    colYouKeep: "Tú Retienes",
    colChargeToNet: "Cobrar para Retener",
    howFeesWorkPrefix: "Cómo Funcionan las Tarifas de",
    howFeesWorkSuffix: "",
    transparentFormulas: "Fórmulas Exactas",
    hiddenCostsTitle: "Costos Ocultos y Alertas",
    bestFit: "Ideal Para",
    verifyOfficialPrefix: "Ver precios oficiales de",
    verifyOfficialSuffix: "",
    compareSideTitlePrefix: "Comparar",
    compareSideTitleSuffix: "Cara a Cara",
    runComparison: "Abrir comparativa",
    faqTitlePrefix: "Preguntas Frecuentes —",
    faqTitleSuffix: "",
    faqTitlePlain: "Preguntas Frecuentes",
    h2hBadge: "Comparativa Directa · Tarifas Oficiales",
    sideBySideSnapshot: "Comparativa Rápida",
    salePriceLabel: "Precio (USD)",
    monthlyOrdersLabel: "Pedidos Mensuales",
    paymentMethodLabel: "Método de Pago",
    grossVolumeLabel: "Bruto Mensual:",
    intlCardsShort: "Compradores internacionales (+1.5%)",
    nonUsdFxShort: "Retiro fuera de USD / FX",
    liveWinnerAt: "Ganador con",
    tieLabel: "empatados con esta configuración",
    savesYou: "te ahorra",
    lowestFeesBadge: "Menor Comisión",
    netPerSaleShort: "Neto / Pedido",
    effRateShort: "Tasa Efectiva",
    annualNetTakeHome: "Ingreso Neto Anual",
    allVolumeCurvePrefix: "Curva en todo volumen: ",
    identicalCurvesMsg: "Ambas plataformas tienen curvas idénticas con los ajustes actuales.",
    openFullCalcPrefix: "Calculadora",
    openFullCalcSuffix: "completa →",
    bottomLineVerdict: "Veredicto Final",
    colFeeDimension: "Dimensión",
    whenToPick: "Cuándo elegir",
    autoOptimizeTier: "Elegir automáticamente el plan óptimo",
    autoOptimizeHint: "Cambia a Polar Pro, Payhip Plus y Ko-fi Gold al superar el equilibrio",
    onlyPaypalSupported: "Ocultar plataformas sin PayPal",
    onlyAchSupported: "Ocultar plataformas sin ACH",
    cardOnlyBadge: "Sin PayPal (est. tarjeta)",
    cardOnlyMixedBadge: "Solo tarjeta (100%)",
    achUnsupportedBadge: "Sin ACH (est. tarjeta)",
    achSupportedBadge: "ACH EE. UU.",
    copyShareLink: "Copiar enlace",
    copiedLink: "Enlace copiado",
    copySummary: "Copiar resumen",
    copiedSummary: "Resumen copiado",
    fixedPlanAmortNote: "Incluye cuota mensual amortizada en",
    quickTableFixedNote: "Incluye suscripción mensual amortizada en",
    morBadgeShort: "MoR Impuestos Incl.",
    selfTaxBadgeShort: "Impuestos Propios",
    morAutoRemitsShort: "MoR declara impuestos",
    sellerSelfFilesShort: "Declaración propia",

    taxSidebarTitle: "Impuestos y Tarifas",
    taxPanelTitle: "Sincronización de Tarifas e Impuestos (IVA / Sales Tax)",
    taxRefreshShort: "Actualizar",
    taxUpdatedShort: "Actualizado",
    taxRefreshFull: "Actualizar Impuestos",
    taxSyncedFull: "Tarifas Actualizadas",
    taxRefreshTitleAttr:
      "Sincronizar tarifas de 15 plataformas e impuestos VAT/Sales Tax de 12 regiones",
    taxSyncingStatus: "Sincronizando tarifas e impuestos…",
    taxSyncErrorStatus: "Error al sincronizar — usando base local",
    taxFreeShortLabel: "0% Sin Imp.",
    taxInclShortTag: "incl.",
    taxPlusShortTag: "+imp.",
    taxRegionAria: "Región fiscal del comprador",
    taxCustomRateOpt: "Tasa impositiva personalizada…",
    taxCustomPctAria: "Porcentaje de impuesto personalizado",
    taxModeExclusiveBtn: "Precio sin imp. (+imp.)",
    taxModeInclusiveBtn: "Precio con imp. incluido",
    taxVerifiedBadge: "Verificado",
    taxMorCompliance: "MoR Cumplimiento Fiscal Automático",
    taxSellerFilesCompliance: "Sin MoR · Vendedor Declara Impuestos",
    taxBuyerPaysOrder: "Paga el Comprador / Pedido",
    taxMonthlyMorRemits: "Impuesto Mensual (Remite MoR)",
    taxMonthlySelfFile: "Impuesto Mensual (Autodeclaración)",

    fxLoadingStatus: "Obteniendo tipo de cambio…",
    fxOfflineStatus: "Sin conexión — usando tasa base",
    fxBaselineHintStatus: "Tasa base · pulsa actualizar para FX en vivo",
    fxPanelTitle: "Conversor de Divisa de Retiro en Vivo",
    fxSidebarTitle: "Moneda de Retiro",
    fxSelectAria: "Seleccionar divisa de retiro",
    fxAllCurrenciesAria: "Todas las divisas de retiro",
    fxRefreshBtn: "Actualizar FX en vivo",
    fxUpdatedBtn: "Tasas actualizadas",
    fxRefreshSidebarBtn: "Actualizar FX",
    fxUpdatedSidebarBtn: "Actualizado",
    fxActiveLabel: "FX Activo:",
    fxCustomBankBtn: "Tasa bancaria personalizada",
    fxResetLiveText: "Volver a vivo",
    fxOkBtn: "OK",
    fxCancelAria: "Cancelar",
    fxSaveAria: "Guardar tasa personalizada",
    fxEnableBtnFull: "Activar margen FX",

    csvRank: "Puesto",
    csvPlatform: "Plataforma",
    csvCategory: "Categoría",
    csvTaxModel: "Modelo Fiscal",
    csvPlanTier: "Plan",
    csvEffRate: "Tasa Efectiva (%)",
    csvFeeOrder: "Comisión/Pedido (USD)",
    csvMonthlyNet: "Neto Mensual (USD)",
    csvAnnualNet: "Neto Anual (USD)",
    csvFxRate: "Tipo de Cambio (1 USD)",
    csvBuyerTax: "Impuesto Comprador (%)",
    csvTaxMode: "Modo Fiscal",
    csvTaxOrder: "Impuesto/Pedido (USD)",
    csvOfficialUrl: "URL Tarifas Oficiales",
    csvModeInclusive: "Impuestos Incluidos",
    csvModeExclusive: "Más Impuestos",
  },
  ja: {
    brandSub: "手数料シミュレーション · 15プラットフォーム",
    navAll: "15社一覧",
    navComparisons: "2社比較",
    navMethodology: "計算式",
    navCta: "今すぐ計算",
    displayCurrencyAria: "表示通貨",
    langSwitcherAria: "言語切り替え",
    footerDesc:
      "個人開発者・SaaS創業者・デジタルクリエイター向けの実質手数料＆手取り計算ツール。100%ブラウザ上で動作し、登録不要・売上データの保存は一切ありません。",
    footerVerified: "公式料金表を継続検証 · 全15プラットフォーム",
    footerCalcHead: "プラットフォーム別計算機",
    footerCompHead: "主要サービス直接比較",
    footerTrustHead: "透明性・ドキュメント",
    footerMethodology: "計算式と検証基準",
    footerAbout: "CreatorFeeCalcについて",
    footerContact: "料金改定を報告",
    footerPrivacy: "プライバシーポリシー",
    footerTerms: "利用規約",
    footerDisclaimer:
      "© CreatorFeeCalc。試算結果は価格設定・比較の参考値です。最終的な精算条件は各決済サービスの公式明細をご確認ください。",
    footerNotAffiliated:
      "独立系ツールであり、掲載されたいかなる決済代行会社・クリエイタープラットフォームとも提携・所属関係はありません。",
    footerRankingDisclosure:
      "順位は100%公開計算式で算出されます。一部の提携リンクから紹介料を得る場合がありますが、利用者の負担は増えません。",
    footerFeeSuffix: "手数料",
    footerCompareSuffix: "比較",

    heroBadge: "公式料金検証済み · 15プラットフォーム · 完全無料・登録不要",
    heroTitle: "見かけの料率ではなく、実際の手取り額を正確に比較",
    heroSub:
      "15のMoR・クリエイターストア・直接決済サービスの実質手取りを瞬時に試算。海外カード手数料、PayPal加算、サブスク課金、為替スプレッド、希望手取りからの逆算価格にも対応。",
    heroPill1: "検証済み15プラットフォーム",
    heroPill2: "目標手取りからの逆算価格",
    heroPill3: "有料プラン損益分岐アラート",
    heroStatPlatforms: "対応サービス",
    heroStatMor: "税務代行MoR",
    heroStatComps: "2社直接比較",
    heroQuickJump: "カテゴリー別",

    hubTitle: "15プラットフォーム リアルタイム手取り比較ベンチマーク",
    hubSub:
      "左パネルで商品単価・月間注文数・購入者条件を調整すると、右側の年間純利益ランキングが即座に更新されます。",
    scenariosLabel: "クイックシナリオ",
    resetLabel: "リセット",
    presetSaas: "グローバルSaaS ($29 × 100)",
    presetDigital: "デジタル商品 ($19 × 50)",
    presetCourse: "高単価講座 ($199 × 20)",
    presetTips: "投げ銭・チップ ($5 × 200)",
    monthlyGross: "月間総売上",
    annualGross: "年間総売上",
    productPrice: "商品価格 (USD)",
    monthlySales: "月間注文件数",
    buyerPayment: "決済方法",
    card: "カード / Apple Pay",
    mixed: "カード + PayPal",
    paypal: "PayPalのみ",
    ach: "米国銀行ACH",
    appleIos: "Apple iOS課金 (15%/30%)",
    intlBuyers: "海外（非米国）購入者 (+1.5%)",
    recurringSub: "継続サブスクリプション",
    nonUsdFx: "非USD出金 / 為替スプレッド",
    morOnly: "MoR（税務代行）のみ表示",

    kpiCheapest: "最安・最高手取り",
    kpiBestMor: "最安MoR（税務代行）",
    kpiMaxSavings: "年間最大節約額",
    kpiVsHighest: "最高コスト選択肢との差",
    kpiRateLabel: "実質料率",
    catAll: "すべて",
    catMor: "MoR 税務代行",
    catStore: "クリエイターストア",
    catSub: "メンバーシップ＆支援",
    catDirect: "直接決済PSP",

    colPlatform: "プラットフォーム",
    colTaxMor: "税務モデル",
    colFeeSale: "1件あたり手数料",
    colEffRate: "実質手数料率",
    colMonthlyNet: "月間手取り",
    colAnnualNet: "年間手取り",
    colVsBest: "1位との差",
    fullMor: "MoR 税務代行",
    selfManaged: "自己申告",
    bestBadge: "1位 最安",

    scenarioTierRules: "条件・プラン自動ルール",
    tagIntl: "海外カード",
    tagSub: "継続",
    tagFx: "為替",
    tagAutoTier: "最適プラン",
    pillIntlCards: "海外カード",
    pillRecurringSub: "サブスク",
    paypalShareAria: "PayPal決済比率",
    quickSplitLabel: "比率プリセット：",
    fxEditBtn: "変更",
    fxResetLiveBtn: "実勢",
    fxRefreshTitle: "最新為替を更新",
    fxSpreadOffMsg: "非USD為替手数料はオフ",
    fxEnableBtn: "+有効化",
    fxWiseTipMsg: "USD口座受取で1.5%–3%の為替損を回避",
    fxWiseLinkText: "Wise USD →",
    kpiCalcLink: "詳細計算 →",
    kpiOfficialLink: "公式",
    breakEvenPrefix: "損益分岐点：",
    filterPlaceholder: "サービス名 / MoR で検索…",
    sortAria: "並び替え基準",
    sortOptAnnualNet: "年間手取り順",
    sortOptEffRate: "実質料率順",
    sortOptFeeSale: "1件手数料順",
    noMatchingPlatforms: "該当するプラットフォームが見つかりません。",
    selfTaxShort: "自己申告",
    unsupportedShort: "非対応",
    officialShort: "公式",
    officialFeeShort: "公式料金",
    perOrderUnit: "/件",
    naShort: "非対応",
    exportCsvBtn: "CSV出力",
    csvExportedBtn: "CSV出力済み",

    dedicatedTitle: "15サービス個別 手数料計算機",
    dedicatedSub:
      "各プラットフォームの個別ページでは、プラン別料金、ボリューム割引、出金方法、希望手取りからの価格逆算を行えます。",
    feeCalcSuffix: "手数料計算機",
    calcPayoutCta: "詳細を計算",
    officialPricingLabel: "公式料金ページ",
    h2hTitle: "人気サービス 2社徹底比較（9組）",
    h2hSub: "あなたの実際の月商で2社を並べ、年間手取りの差額を正確に算出します。",
    compareSideBySide: "比較計算を開く",

    eduTitle: "SaaS・クリエイターの利益を静かに削る3つの手数料の罠",
    edu1Title: "1. 重ね掛けされるチェックアウト追加手数料",
    edu1Body:
      "基本料率5%に見えても、海外カード（+1.5%）、PayPal（+1.5%〜+3%）、サブスク課金（+0.5%〜+0.7%）が重なると実質7%〜8.5%に達します。",
    edu2Title: "2. 低単価商品の利益を圧迫する固定手数料",
    edu2Body:
      "$5の投げ銭や$9のテンプレートでは、1件$0.30〜$0.80の固定費だけで6%〜9%余分に引かれます。年額プランや逆算価格設定で損失を防げます。",
    edu3Title: "3. 有料プランの損益分岐点の見落とし",
    edu3Body:
      "Ko-fi Gold ($12)、Stan Store ($29)、Payhip Plus ($29)、Polar Pro ($20) などの月額プランは月商$240〜$1,500程度で無料プランよりお得になります。",

    homeCrumb: "ホーム",
    backToHub: "← 全15社一覧へ戻る",
    verifiedBadge: "公式料金検証",
    modeNetPayout: "手取り額を計算",
    modeReverse: "販売価格を逆算",
    labelForwardPrice: "商品 / プラン価格 (USD)",
    labelReversePrice: "1件あたりの目標手取り (USD)",
    labelMonthlyVolume: "月間注文件数 / 会員数",
    labelSalesChannel: "販売チャネル",
    labelPolarTier: "Polar.sh プラン",
    labelPayhipTier: "Payhip プラン",
    labelStanTier: "Stan Store プラン",
    labelPatreonTier: "Patreon クリエイタープラン",
    labelKofiMode: "Ko-fi 料金モード",
    labelPaypalMode: "PayPal 決済タイプ",
    labelCreemPayout: "Creem 出金方法",
    labelGumroadChannel: "Gumroad 販売経路",
    labelAppleIosRate: "Apple iOS 手数料率",
    labelCheckoutMethod: "購入者の決済手段",
    labelIntlCard: "米国外（国際）カード購入 (+1.5%)",
    labelIntlBmac: "米国外の国際購入者 (+1.0%)",
    labelRecurringSub: "継続サブスクリプション (+0.5%)",
    labelNonUsdPayout: "非USD出金 / 為替スプレッド",
    labelBmacSupporter: "支援者にStripeカード手数料を負担してもらう",
    labelWhopAddons: "Whop オプション追加機能",
    labelStripeAddons: "Stripe オプション機能",

    creemOptNone: "決済手数料のみ (3.9% + $0.40)",
    creemOptBank: "銀行出金手数料込み (+1%, 最低$7)",
    creemOptUsdc: "USDC Polygon出金込み (+2%)",
    paypalOptCheckout: "PayPal Checkout (3.49% + $0.49)",
    paypalOptCard: "標準クレジットカード決済 (2.99% + $0.49)",
    paypalOptAdvanced: "Expanded / Advancedカード決済 (2.89% + $0.29)",
    stanOptCreator: "Creator — $29/月 + 0% 手数料",
    stanOptPro: "Creator Pro — $99/月 + 0% 手数料",
    stanOptMax: "Creator Max — $299/月 + 0% 手数料",
    gumroadOptDirect: "直販リンク (10% + $0.50)",
    gumroadOptDiscover: "Discover (30% 一括)",
    polarOptStarter: "Starter — $0/月 (5.0% + $0.50)",
    polarOptPro: "Pro — $20/月 (3.8% + $0.40)",
    polarOptGrowth: "Growth — $100/月 (3.6% + $0.35)",
    polarOptScale: "Scale — $400/月 (3.4% + $0.30)",
    payhipOptFree: "Free Forever — $0/月 + 5%",
    payhipOptPlus: "Plus — $29/月 + 2%",
    payhipOptPro: "Pro — $99/月 + 0%",
    patreonOptStandard: "Standard (2025年8月以降) — 10%",
    patreonOptLegacyPro: "旧 Legacy Pro — 8%",
    patreonOptLegacyFounders: "旧 Legacy Founders — 5%",
    patreonOptLegacyMerch: "旧 Legacy Pro + Merch — 11%",
    kofiOptStandard: "Standard / Contributor (初期設定) — 全件5%",
    kofiOptFreeTip: "無料モード (Standard OFF) — 単発投げ銭 0%",
    kofiOptFreeShop: "無料モード — ショップ / 会員 5%",
    kofiOptGold: "Ko-fi Gold ($12/月) — 全件 0%",
    iosOpt15: "Apple 小規模事業者 (15%)",
    iosOpt30: "通常 App Store (30%)",
    stripeAddonBilling: "Stripe Billing サブスク課金 (+0.7%)",
    stripeAddonTax: "Stripe Tax Basic (+0.5%)",
    whopAddonFraud: "Radar 不正検知 ($0.07) + 3DS ($0.03)",
    whopAddonBilling: "Billing / サブスク機能 (+0.5%)",
    whopAddonTax: "税務計算・納付代行 (+2.0%)",
    whopAddonApp: "旧仕様/任意のコミュニティ連携 (+3.0%)",

    morBadgeFull: "Merchant of Record",
    selfTaxBadgeFull: "直接決済 / 税務自己申告",
    forwardReversePill: "手取り試算＆販売価格の逆算",
    paypalSupportedPill: "PayPal対応",
    cardWalletOnlyPill: "カード・ウォレット専用",
    usBankAchPill: "米国銀行ACH対応",
    officialScheduleSnap: "公式料金サマリー",
    monthlyPlanShort: "月額固定費",
    globalTaxLabel: "グローバル税務",
    morHandledShort: "MoR代行",
    sellerFiledShort: "自己申告",
    allComparisonsLink: "全比較一覧 →",

    reverseHeading: "目標手取りを得るための推奨販売価格",
    reverseNotePrefix: "販売価格",
    reverseNoteMid: "に設定すると手数料",
    reverseNoteEnd: "が差し引かれ、純手取り",
    perSaleSuffix: "が残ります。",
    youKeepSale: "1件手取り",
    ofWord: "/",
    totalFeesSale: "1件手数料計",
    effectiveRate: "実質手数料率",
    monthlyNetLabel: "月間手取り",
    salesUnit: "件",
    yrNetSuffix: "/ 年間手取り",
    revenueSplit: "売上の内訳",
    keepWord: "手取り",
    feesWord: "手数料",
    legendKeep: "手取り額",
    legendPlatform: "プラットフォーム手数料",
    legendOther: "決済費 / 追加料 / 月額按分",
    planTipTitle: "プラン最適化ヒント",
    colFeeComp: "手数料内訳",
    colPerSale: "1件あたり",
    colMonthly: "月間合計",
    taxTagBadge: "税額",
    netTakeHome: "実質純手取り",
    cheaperAltsTitle: "同じ月商でよりお得な代替サービス",
    all15Link: "全15社を見る →",
    saveYrPrefix: "年",
    yrSuffix: "/年",
    moSuffix: "/月",
    netWordShort: "手取り",
    quickTableTitleSuffix: "価格別手取り早見表（米国カード）",
    quickTableSub:
      "主要価格帯での手数料・手取り額、および同額を手元に残すための逆算定価を一覧で確認できます。",
    colSalePrice: "販売価格",
    colTotalFees: "手数料合計",
    colYouKeep: "手取り額",
    colChargeToNet: "満額手取りの逆算価格",
    howFeesWorkPrefix: "",
    howFeesWorkSuffix: "の手数料ルール解説",
    transparentFormulas: "計算式",
    hiddenCostsTitle: "隠れたコストと注意点",
    bestFit: "おすすめの用途",
    verifyOfficialPrefix: "",
    verifyOfficialSuffix: "公式料金ページを確認",
    compareSideTitlePrefix: "",
    compareSideTitleSuffix: "関連比較",
    runComparison: "比較ページへ",
    faqTitlePrefix: "よくある質問 — ",
    faqTitleSuffix: "手数料",
    faqTitlePlain: "よくある質問",
    h2hBadge: "2社徹底比較 · 公式料金検証済み",
    sideBySideSnapshot: "公式料金スナップショット",
    salePriceLabel: "単価 (USD)",
    monthlyOrdersLabel: "月間注文数",
    paymentMethodLabel: "決済手段",
    grossVolumeLabel: "月間総売上：",
    intlCardsShort: "海外（非米国）購入者 (+1.5%)",
    nonUsdFxShort: "非USD出金 / 為替",
    liveWinnerAt: "この売上規模での勝者：",
    tieLabel: "現在の条件では同額です",
    savesYou: "が年間",
    lowestFeesBadge: "よりお得",
    netPerSaleShort: "1件手取り",
    effRateShort: "実質料率",
    annualNetTakeHome: "年間手取り合計",
    allVolumeCurvePrefix: "全数量での傾向：",
    identicalCurvesMsg: "現在の設定では両社の手取り曲線は一致します。",
    openFullCalcPrefix: "",
    openFullCalcSuffix: "詳細計算機へ →",
    bottomLineVerdict: "総合結論",
    colFeeDimension: "比較項目",
    whenToPick: "選ぶべきケース：",
    autoOptimizeTier: "最適な有料プランを自動適用",
    autoOptimizeHint: "損益分岐点を超えると Polar Pro / Payhip Plus / Ko-fi Gold を自動選択",
    onlyPaypalSupported: "PayPal非対応サービスを除外",
    onlyAchSupported: "ACH非対応サービスを除外",
    cardOnlyBadge: "PayPal非対応 (カード換算)",
    cardOnlyMixedBadge: "カードのみ (100%)",
    achUnsupportedBadge: "ACH非対応 (カード換算)",
    achSupportedBadge: "米国ACH対応",
    copyShareLink: "共有リンクをコピー",
    copiedLink: "リンクをコピーしました",
    copySummary: "試算サマリーをコピー",
    copiedSummary: "コピーしました",
    fixedPlanAmortNote: "月額固定費を月",
    quickTableFixedNote: "月額プラン料金を月",
    morBadgeShort: "MoR 税務代行",
    selfTaxBadgeShort: "税務自己申告",
    morAutoRemitsShort: "MoRが自動納税",
    sellerSelfFilesShort: "自己納税が必要",

    taxSidebarTitle: "税率・最新料率",
    taxPanelTitle: "最新料金・消費税/VAT 同期コントロール",
    taxRefreshShort: "更新",
    taxUpdatedShort: "更新済",
    taxRefreshFull: "最新税率を更新",
    taxSyncedFull: "最新データ同期済み",
    taxRefreshTitleAttr: "15社の最新料金と12地域のVAT・消費税率を同期して再計算します",
    taxSyncingStatus: "最新料金・税率を同期中…",
    taxSyncErrorStatus: "同期失敗 — 内蔵基準レートを使用中",
    taxFreeShortLabel: "非課税 0%",
    taxInclShortTag: "税込",
    taxPlusShortTag: "+外税",
    taxRegionAria: "購入者地域の税率プリセット",
    taxCustomRateOpt: "カスタム税率を入力…",
    taxCustomPctAria: "カスタム税率パーセント",
    taxModeExclusiveBtn: "外税表示 (+加算)",
    taxModeInclusiveBtn: "内税表示 (価格に含む)",
    taxVerifiedBadge: "公式検証済",
    taxMorCompliance: "MoR 税務自動申告・納付",
    taxSellerFilesCompliance: "非MoR · 販売者が税務申告",
    taxBuyerPaysOrder: "購入者支払額 / 件",
    taxMonthlyMorRemits: "月間税額 (MoR代行納付)",
    taxMonthlySelfFile: "月間税額 (自己申告対象)",

    fxLoadingStatus: "最新為替を取得中…",
    fxOfflineStatus: "オフライン — 基準レート使用中",
    fxBaselineHintStatus: "基準レート · 更新でリアルタイム取得",
    fxPanelTitle: "リアルタイム受取通貨換算",
    fxSidebarTitle: "受取通貨",
    fxSelectAria: "受取通貨を選択",
    fxAllCurrenciesAria: "すべての受取通貨",
    fxRefreshBtn: "最新為替を更新",
    fxUpdatedBtn: "レート更新済み",
    fxRefreshSidebarBtn: "為替更新",
    fxUpdatedSidebarBtn: "更新済",
    fxActiveLabel: "適用レート：",
    fxCustomBankBtn: "銀行レートを手入力",
    fxResetLiveText: "実勢に戻す",
    fxOkBtn: "確定",
    fxCancelAria: "キャンセル",
    fxSaveAria: "カスタムレートを保存",
    fxEnableBtnFull: "為替コスト試算を有効化",

    csvRank: "順位",
    csvPlatform: "プラットフォーム",
    csvCategory: "カテゴリー",
    csvTaxModel: "税務モデル",
    csvPlanTier: "適用プラン",
    csvEffRate: "実質料率(%)",
    csvFeeOrder: "1件手数料(USD)",
    csvMonthlyNet: "月間手取り(USD)",
    csvAnnualNet: "年間手取り(USD)",
    csvFxRate: "為替レート(1 USD)",
    csvBuyerTax: "適用税率(%)",
    csvTaxMode: "課税方式",
    csvTaxOrder: "1件税額(USD)",
    csvOfficialUrl: "公式料金URL",
    csvModeInclusive: "内税",
    csvModeExclusive: "外税",
  },
  de: {
    brandSub: "Gebühren-Analyse · 15 Plattformen",
    navAll: "15-Plattform-Hub",
    navComparisons: "Vergleiche",
    navMethodology: "Formeln",
    navCta: "Jetzt vergleichen",
    displayCurrencyAria: "Anzeigewährung",
    langSwitcherAria: "Sprachauswahl",
    footerDesc:
      "Unabhängige Gebühren- und Auszahlungsrechner für Indie-SaaS-Gründer, digitale Verkäufer und Creator. 100 % im Browser — ohne Anmeldung, ohne Umsatz-Tracking.",
    footerVerified: "Offizielle Gebühren laufend geprüft · 15 Plattformen",
    footerCalcHead: "Plattform-Rechner",
    footerCompHead: "Direkte Vergleiche",
    footerTrustHead: "Transparenz & Doku",
    footerMethodology: "Rechenformeln & Methodik",
    footerAbout: "Über CreatorFeeCalc",
    footerContact: "Gebührenänderung melden",
    footerPrivacy: "Datenschutz",
    footerTerms: "Nutzungsbedingungen",
    footerDisclaimer:
      "© CreatorFeeCalc. Ergebnisse sind Planungswerte; endgültige Konditionen bitte direkt beim Zahlungsanbieter prüfen.",
    footerNotAffiliated:
      "Unabhängiges Tool — keine Verbindung zu den gelisteten Zahlungsdienstleistern oder Plattformen.",
    footerRankingDisclosure:
      "Rankings basieren zu 100 % auf öffentlichen Formeln; ausgewählte Partnerlinks können eine Provision ohne Mehrkosten für Sie erzielen.",
    footerFeeSuffix: "Gebühren",
    footerCompareSuffix: "",

    heroBadge: "Offizielle Tarife · 15 Plattformen · 100 % Lokal & Kostenlos",
    heroTitle: "Sehen Sie Ihren Echten Nettoertrag — Nicht Nur den Grundpreis",
    heroSub:
      "Vergleichen Sie reale Auszahlungen über 15 MoR-, Creator-Shop- und Direktzahlungsplattformen — inklusive Auslandsgebühren, PayPal, Abo-Aufschlägen und Währungswechsel.",
    heroPill1: "15 geprüfte Plattformen",
    heroPill2: "Rückwärts-Preisberechnung",
    heroPill3: "Tarif-Break-Even-Hinweise",
    heroStatPlatforms: "Plattformen",
    heroStatMor: "MoR inkl. Steuer",
    heroStatComps: "Direktduelle",
    heroQuickJump: "Nach Kategorie",

    hubTitle: "Live-Auszahlungsvergleich für 15 Plattformen",
    hubSub:
      "Passen Sie links Preis, Monatsbestellungen und Käuferprofil an, um alle Anbieter nach echtem Nettoertrag zu sortieren.",
    scenariosLabel: "Schnellszenarien",
    resetLabel: "Zurücksetzen",
    presetSaas: "Globales SaaS ($29 × 100)",
    presetDigital: "Digitalprodukt ($19 × 50)",
    presetCourse: "High-Ticket ($199 × 20)",
    presetTips: "Trinkgelder ($5 × 200)",
    monthlyGross: "Monatsbrutto",
    annualGross: "Jahresbrutto",
    productPrice: "Produktpreis (USD)",
    monthlySales: "Bestellungen / Monat",
    buyerPayment: "Zahlungsart",
    card: "Karte / Apple Pay",
    mixed: "Karte + PayPal",
    paypal: "Nur PayPal",
    ach: "US-Bank ACH",
    appleIos: "Apple iOS IAP (15%/30%)",
    intlBuyers: "Internationale Käufer (+1,5 %)",
    recurringSub: "Wiederkehrendes Abo",
    nonUsdFx: "Nicht-USD-Auszahlung / FX",
    morOnly: "Nur MoR mit Steuerabwicklung",

    kpiCheapest: "Günstigster Anbieter",
    kpiBestMor: "Bester MoR mit Steuer",
    kpiMaxSavings: "Max. jährliche Ersparnis",
    kpiVsHighest: "ggü. teuerster Option",
    kpiRateLabel: "eff. Gebühr",
    catAll: "Alle",
    catMor: "MoR (Steuer inkl.)",
    catStore: "Creator-Shops",
    catSub: "Abos & Spenden",
    catDirect: "Direkt-Anbieter",

    colPlatform: "Plattform",
    colTaxMor: "Steuermodell",
    colFeeSale: "Gebühr / Order",
    colEffRate: "Effektivsatz",
    colMonthlyNet: "Netto / Monat",
    colAnnualNet: "Netto / Jahr",
    colVsBest: "ggü. #1",
    fullMor: "MoR Inklusive",
    selfManaged: "Selbst versteuert",
    bestBadge: "#1 Beste",

    scenarioTierRules: "Szenario & Tarifregeln",
    tagIntl: "Ausland",
    tagSub: "Abo",
    tagFx: "FX",
    tagAutoTier: "Auto-Tarif",
    pillIntlCards: "Auslandskarten",
    pillRecurringSub: "Abo-Zahlung",
    paypalShareAria: "PayPal-Anteil beim Checkout",
    quickSplitLabel: "Schnellwahl:",
    fxEditBtn: "Ändern",
    fxResetLiveBtn: "Live",
    fxRefreshTitle: "Live-Wechselkurs aktualisieren",
    fxSpreadOffMsg: "Nicht-USD-Auszahlungsgebühr ist aus",
    fxEnableBtn: "+Aktivieren",
    fxWiseTipMsg: "1,5 %–3 % FX-Spanne mit USD-Konto sparen",
    fxWiseLinkText: "Wise USD →",
    kpiCalcLink: "Rechner →",
    kpiOfficialLink: "Offiziell",
    breakEvenPrefix: "Break-Even-Punkt: ",
    filterPlaceholder: "Plattform / MoR filtern…",
    sortAria: "Plattformen sortieren",
    sortOptAnnualNet: "Jahresnetto",
    sortOptEffRate: "Effektivsatz",
    sortOptFeeSale: "Gebühr / Order",
    noMatchingPlatforms: "Keine passenden Plattformen gefunden.",
    selfTaxShort: "Eigensteuer",
    unsupportedShort: "Nicht unterstützt",
    officialShort: "Offiziell",
    officialFeeShort: "Offiziell",
    perOrderUnit: "/Order",
    naShort: "k. A.",
    exportCsvBtn: "CSV exportieren",
    csvExportedBtn: "CSV exportiert",

    dedicatedTitle: "15 Spezifische Plattform-Rechner",
    dedicatedSub:
      "Öffnen Sie jede Plattform für Tarifstufen, Volumenrabatte, Währungsumschaltung und Rückwärts-Preisberechnung.",
    feeCalcSuffix: "Gebührenrechner",
    calcPayoutCta: "Rechner öffnen",
    officialPricingLabel: "Offizielle Preise",
    h2hTitle: "9 Direkte Plattform-Vergleiche",
    h2hSub: "Vergleichen Sie zwei Anbieter direkt mit Ihrem exakten Monatsumsatz.",
    compareSideBySide: "Direkt vergleichen",

    eduTitle: "Drei Gebührenfallen, die Creator- & SaaS-Margen Schmäleren",
    edu1Title: "1. Gestapelte Checkout-Aufschläge",
    edu1Body:
      "Aus 5 % Grundgebühr werden schnell 7 %–8,5 %, sobald Auslandskarten (+1,5 %), PayPal (+1,5 % bis +3 %) und Abo-Gebühren (+0,5 % bis +0,7 %) zusammenkommen.",
    edu2Title: "2. Hohe Fixgebühren bei Kleinbeträgen",
    edu2Body:
      "Bei einem $5-Tipp oder $9-Template fressen $0,30–$0,80 Fixgebühr zusätzlich 6 %–9 % auf. Jahresabos oder Rückwärtspreise stoppen den Verlust.",
    edu3Title: "3. Verpasste Tarif-Break-Even-Punkte",
    edu3Body:
      "Monatspakete bei Ko-fi Gold ($12), Stan Store ($29), Payhip Plus ($29) oder Polar Pro ($20) lohnen sich bereits ab $240–$1.500/Monat.",

    homeCrumb: "Start",
    backToHub: "← Alle 15 Plattformen vergleichen",
    verifiedBadge: "Offizieller Tarif",
    modeNetPayout: "Netto-Auszahlung",
    modeReverse: "Zielpreis-Rechner",
    labelForwardPrice: "Produkt- / Paketpreis (USD)",
    labelReversePrice: "Gewünschter Nettoertrag / Order (USD)",
    labelMonthlyVolume: "Bestellungen / Abos pro Monat",
    labelSalesChannel: "Vertriebskanal",
    labelPolarTier: "Polar.sh-Tarif",
    labelPayhipTier: "Payhip-Tarif",
    labelStanTier: "Stan Store-Plan",
    labelPatreonTier: "Patreon-Tarif",
    labelKofiMode: "Ko-fi-Gebührenmodus",
    labelPaypalMode: "PayPal-Checkout-Tarif",
    labelCreemPayout: "Creem-Auszahlungsmethode",
    labelGumroadChannel: "Gumroad-Kanal",
    labelAppleIosRate: "Apple iOS-Provision",
    labelCheckoutMethod: "Käufer-Zahlungsart",
    labelIntlCard: "Internationaler Käufer (außerhalb US, +1,5 %)",
    labelIntlBmac: "Internationaler Käufer außerhalb US (+1,0 %)",
    labelRecurringSub: "Wiederkehrendes Abo (+0,5 %)",
    labelNonUsdPayout: "Nicht-USD-Auszahlung / FX-Spanne",
    labelBmacSupporter: "Unterstützer tragen Stripe-Kartengebühr",
    labelWhopAddons: "Optionale Whop-Add-Ons",
    labelStripeAddons: "Optionale Stripe-Add-Ons",

    creemOptNone: "Nur Checkout-Gebühren (3,9 % + $0,40)",
    creemOptBank: "Inkl. Bankauszahlung (+1 %, min. $7)",
    creemOptUsdc: "Inkl. USDC Polygon (+2 %)",
    paypalOptCheckout: "PayPal Checkout (3,49 % + $0,49)",
    paypalOptCard: "Standard Kredit-/Debitkarte (2,99 % + $0,49)",
    paypalOptAdvanced: "Expanded / Advanced Card (2,89 % + $0,29)",
    stanOptCreator: "Creator — $29/Monat + 0 % Gebühr",
    stanOptPro: "Creator Pro — $99/Monat + 0 % Gebühr",
    stanOptMax: "Creator Max — $299/Monat + 0 % Gebühr",
    gumroadOptDirect: "Direkt (10 % + $0,50)",
    gumroadOptDiscover: "Discover (30 % all-in)",
    polarOptStarter: "Starter — $0/Monat (5,0 % + $0,50)",
    polarOptPro: "Pro — $20/Monat (3,8 % + $0,40)",
    polarOptGrowth: "Growth — $100/Monat (3,6 % + $0,35)",
    polarOptScale: "Scale — $400/Monat (3,4 % + $0,30)",
    payhipOptFree: "Free Forever — $0/Monat + 5 %",
    payhipOptPlus: "Plus — $29/Monat + 2 %",
    payhipOptPro: "Pro — $99/Monat + 0 %",
    patreonOptStandard: "Standard (ab Aug. 2025) — 10 %",
    patreonOptLegacyPro: "Legacy Pro — 8 %",
    patreonOptLegacyFounders: "Legacy Founders — 5 %",
    patreonOptLegacyMerch: "Legacy Pro + Merch — 11 %",
    kofiOptStandard: "Standard / Contributor (Standard) — 5 % alle",
    kofiOptFreeTip: "Free Mode (Standard AUS) — 0 % Tipps",
    kofiOptFreeShop: "Free Mode — 5 % Shop / Abos",
    kofiOptGold: "Ko-fi Gold ($12/Monat) — 0 % alle",
    iosOpt15: "Apple Small Business (15 %)",
    iosOpt30: "Standard App Store (30 %)",
    stripeAddonBilling: "Stripe Billing Abos (+0,7 %)",
    stripeAddonTax: "Stripe Tax Basic (+0,5 %)",
    whopAddonFraud: "Radar Betrugsschutz ($0,07) + 3DS ($0,03)",
    whopAddonBilling: "Billing / Abo-Suite (+0,5 %)",
    whopAddonTax: "Steuerberechnung & -abführung (+2,0 %)",
    whopAddonApp: "Optionale/Legacy-Community-App (+3,0 %)",

    morBadgeFull: "Merchant of Record",
    selfTaxBadgeFull: "Direkt / Eigensteuer",
    forwardReversePill: "Netto- & Rückwärts-Preisrechnung",
    paypalSupportedPill: "PayPal unterstützt",
    cardWalletOnlyPill: "Nur Karte & Wallet",
    usBankAchPill: "US-Bank ACH",
    officialScheduleSnap: "Offizielle Tarifübersicht",
    monthlyPlanShort: "Monatspaket",
    globalTaxLabel: "Globale Steuern",
    morHandledShort: "Durch MoR",
    sellerFiledShort: "Eigenverantwortung",
    allComparisonsLink: "Alle Vergleiche →",

    reverseHeading: "Empfohlener Preis für Nettoziel",
    reverseNotePrefix: "Bei einem Preis von",
    reverseNoteMid: "werden",
    reverseNoteEnd: "an Gebühren abgezogen — Sie erhalten",
    perSaleSuffix: "netto pro Verkauf.",
    youKeepSale: "Netto / Order",
    ofWord: "von",
    totalFeesSale: "Gebühr / Order",
    effectiveRate: "Effektivsatz",
    monthlyNetLabel: "Monatsnetto",
    salesUnit: "Orders",
    yrNetSuffix: "/ Jahr netto",
    revenueSplit: "Umsatzaufteilung",
    keepWord: "Netto",
    feesWord: "Gebühren",
    legendKeep: "Ihr Netto",
    legendPlatform: "Plattformgebühr",
    legendOther: "Zahlungsweg / Aufschläge / Plan",
    planTipTitle: "Tarif-Sparhinweis",
    colFeeComp: "Gebührenposition",
    colPerSale: "Pro Order",
    colMonthly: "Monatlich",
    taxTagBadge: "STEUER",
    netTakeHome: "Netto-Auszahlung",
    cheaperAltsTitle: "Günstigere Alternativen bei Ihrem Volumen",
    all15Link: "Alle 15 Plattformen →",
    saveYrPrefix: "Sparen Sie",
    yrSuffix: "/Jahr",
    moSuffix: "/Monat",
    netWordShort: "Netto",
    quickTableTitleSuffix: "Schnellübersicht (US-Karte)",
    quickTableSub:
      "Sofortige Netto-Schätzungen für gängige Preisstufen inklusive exakter Verkaufspreise für vollen Zielertrag.",
    colSalePrice: "Verkaufspreis",
    colTotalFees: "Gesamtgebühren",
    colYouKeep: "Sie behalten",
    colChargeToNet: "Preis für Netto-Ziel",
    howFeesWorkPrefix: "So funktionieren die Gebühren bei",
    howFeesWorkSuffix: "",
    transparentFormulas: "Exakte Formeln",
    hiddenCostsTitle: "Versteckte Kosten & Stolperfallen",
    bestFit: "Ideal für",
    verifyOfficialPrefix: "Offizielle Preise von",
    verifyOfficialSuffix: "prüfen",
    compareSideTitlePrefix: "",
    compareSideTitleSuffix: "im Direktvergleich",
    runComparison: "Vergleich öffnen",
    faqTitlePrefix: "FAQ —",
    faqTitleSuffix: "Gebühren",
    faqTitlePlain: "Häufig gestellte Fragen",
    h2hBadge: "Direktvergleich · Offizielle Tarife",
    sideBySideSnapshot: "Tarif-Schnappschuss",
    salePriceLabel: "Preis (USD)",
    monthlyOrdersLabel: "Bestellungen / Monat",
    paymentMethodLabel: "Zahlungsmethode",
    grossVolumeLabel: "Monatsbrutto:",
    intlCardsShort: "Internationale Käufer (+1,5 %)",
    nonUsdFxShort: "Nicht-USD-Auszahlung / FX",
    liveWinnerAt: "Sieger bei",
    tieLabel: "gleichauf bei diesen Einstellungen",
    savesYou: "spart Ihnen",
    lowestFeesBadge: "Niedrigste Gebühren",
    netPerSaleShort: "Netto / Order",
    effRateShort: "Effektivsatz",
    annualNetTakeHome: "Jährlicher Nettoertrag",
    allVolumeCurvePrefix: "Gesamtvolumen-Trend: ",
    identicalCurvesMsg: "Beide Plattformen haben bei diesen Werten identische Kurven.",
    openFullCalcPrefix: "Kompletter",
    openFullCalcSuffix: "Rechner →",
    bottomLineVerdict: "Fazit",
    colFeeDimension: "Kriterium",
    whenToPick: "Wann wählen:",
    autoOptimizeTier: "Optimalen Bezahltarif automatisch wählen",
    autoOptimizeHint: "Wechselt ab Break-Even automatisch zu Polar Pro, Payhip Plus & Ko-fi Gold",
    onlyPaypalSupported: "Plattformen ohne PayPal ausblenden",
    onlyAchSupported: "Plattformen ohne ACH ausblenden",
    cardOnlyBadge: "Kein PayPal (Karten-Schätzung)",
    cardOnlyMixedBadge: "Nur Karte (100 %)",
    achUnsupportedBadge: "Kein ACH (Karten-Schätzung)",
    achSupportedBadge: "US ACH",
    copyShareLink: "Link teilen",
    copiedLink: "Link kopiert",
    copySummary: "Zusammenfassung kopieren",
    copiedSummary: "Kopiert",
    fixedPlanAmortNote: "Inkl. anteiliger Monatsgebühr über",
    quickTableFixedNote: "Inkl. Monatsgebühr umgelegt auf",
    morBadgeShort: "MoR inkl. Steuer",
    selfTaxBadgeShort: "Eigensteuer",
    morAutoRemitsShort: "MoR führt ab",
    sellerSelfFilesShort: "Eigenanmeldung",

    taxSidebarTitle: "Steuern & Aktuelle Raten",
    taxPanelTitle: "Live-Steuer- & Gebühren-Sync (MwSt / Sales Tax)",
    taxRefreshShort: "Aktualisieren",
    taxUpdatedShort: "Aktualisiert",
    taxRefreshFull: "Steuersätze aktualisieren",
    taxSyncedFull: "Aktuelle Raten synchronisiert",
    taxRefreshTitleAttr: "15 Plattform-Tarife & 12 regionale MwSt./Sales-Tax-Sätze live abgleichen",
    taxSyncingStatus: "Synchronisiere Plattform- & Steuersätze…",
    taxSyncErrorStatus: "Sync fehlgeschlagen — nutze Basiswerte",
    taxFreeShortLabel: "0 % Steuerfrei",
    taxInclShortTag: "inkl.",
    taxPlusShortTag: "+MwSt",
    taxRegionAria: "Steuerregion des Käufers",
    taxCustomRateOpt: "Benutzerdefinierter Steuersatz…",
    taxCustomPctAria: "Benutzerdefinierter Steuersatz in %",
    taxModeExclusiveBtn: "Nettopreis (+MwSt)",
    taxModeInclusiveBtn: "Bruttopreis (inkl. MwSt)",
    taxVerifiedBadge: "Geprüft",
    taxMorCompliance: "MoR Automatische Steuerabwicklung",
    taxSellerFilesCompliance: "Kein MoR · Verkäufer meldet Steuern selbst",
    taxBuyerPaysOrder: "Käufer zahlt / Order",
    taxMonthlyMorRemits: "Monatliche Steuer (MoR führt ab)",
    taxMonthlySelfFile: "Monatliche Steuer (Eigenmeldung)",

    fxLoadingStatus: "Lade Live-Wechselkurs…",
    fxOfflineStatus: "Offline — nutze Basis-Kurs",
    fxBaselineHintStatus: "Basis-Kurs · Klicken für Live-FX",
    fxPanelTitle: "Live-Währungsrechner für Auszahlungen",
    fxSidebarTitle: "Auszahlungswährung",
    fxSelectAria: "Auszahlungswährung wählen",
    fxAllCurrenciesAria: "Alle Auszahlungswährungen",
    fxRefreshBtn: "Live-FX aktualisieren",
    fxUpdatedBtn: "Kurse aktualisiert",
    fxRefreshSidebarBtn: "FX aktualisieren",
    fxUpdatedSidebarBtn: "Aktualisiert",
    fxActiveLabel: "Aktiver Kurs:",
    fxCustomBankBtn: "Eigener Bankkurs",
    fxResetLiveText: "Zurücksetzen",
    fxOkBtn: "OK",
    fxCancelAria: "Abbrechen",
    fxSaveAria: "Eigenen Kurs speichern",
    fxEnableBtnFull: "FX-Gebühr aktivieren",

    csvRank: "Rang",
    csvPlatform: "Plattform",
    csvCategory: "Kategorie",
    csvTaxModel: "Steuermodell",
    csvPlanTier: "Tarif",
    csvEffRate: "Effektivsatz (%)",
    csvFeeOrder: "Gebühr/Order (USD)",
    csvMonthlyNet: "Monatsnetto (USD)",
    csvAnnualNet: "Jahresnetto (USD)",
    csvFxRate: "Wechselkurs (1 USD)",
    csvBuyerTax: "Käufersteuer (%)",
    csvTaxMode: "Steuermodus",
    csvTaxOrder: "Steuer/Order (USD)",
    csvOfficialUrl: "Offizielle Preise-URL",
    csvModeInclusive: "Inkl. Steuer",
    csvModeExclusive: "Zzgl. Steuer",
  },
  fr: {
    brandSub: "Analyse des Frais · 15 Plateformes",
    navAll: "Hub 15 Plateformes",
    navComparisons: "Comparatifs",
    navMethodology: "Formules",
    navCta: "Comparer",
    displayCurrencyAria: "Devise d'affichage",
    langSwitcherAria: "Sélecteur de langue",
    footerDesc:
      "Calculateurs indépendants de frais et revenus nets pour fondateurs SaaS, vendeurs digitaux et créateurs. 100 % côté navigateur — sans inscription ni suivi de vos revenus.",
    footerVerified: "Grilles officielles vérifiées en continu · 15 plateformes",
    footerCalcHead: "Calculateurs par Plateforme",
    footerCompHead: "Comparatifs Face-à-Face",
    footerTrustHead: "Transparence & Docs",
    footerMethodology: "Formules & Audit",
    footerAbout: "À propos",
    footerContact: "Signaler un Changement",
    footerPrivacy: "Confidentialité",
    footerTerms: "Conditions d'Utilisation",
    footerDisclaimer:
      "© CreatorFeeCalc. Estimations à titre indicatif ; confirmez les conditions finales auprès de votre prestataire.",
    footerNotAffiliated:
      "Outil indépendant — aucune affiliation avec les processeurs de paiement ou plateformes listés.",
    footerRankingDisclosure:
      "Classements 100 % calculés par formule ; certains liens partenaires peuvent générer une commission sans surcoût pour vous.",
    footerFeeSuffix: "Frais",
    footerCompareSuffix: "",

    heroBadge: "Grilles Officielles · 15 Plateformes · 100 % Local & Gratuit",
    heroTitle: "Voyez Ce Que Vous Gardez Vraiment — Pas Le Taux Affiché",
    heroSub:
      "Comparez le revenu net réel sur 15 MoR, boutiques créateurs et processeurs directs—en incluant cartes internationales, frais PayPal, abonnements et change.",
    heroPill1: "15 plateformes vérifiées",
    heroPill2: "Prix inversé pour net cible",
    heroPill3: "Alertes de seuil de rentabilité",
    heroStatPlatforms: "Plateformes",
    heroStatMor: "MoR TVA incluse",
    heroStatComps: "Duels Directs",
    heroQuickJump: "Accès rapide",

    hubTitle: "Comparateur en Direct sur 15 Plateformes",
    hubSub:
      "Ajustez le prix, le volume mensuel et le profil d'acheteur à gauche pour classer chaque plateforme selon le gain net réel.",
    scenariosLabel: "Scénarios Rapides",
    resetLabel: "Réinitialiser",
    presetSaas: "SaaS Global (29 $ × 100)",
    presetDigital: "Produit Digital (19 $ × 50)",
    presetCourse: "Formation (199 $ × 20)",
    presetTips: "Dons Créateur (5 $ × 200)",
    monthlyGross: "Brut Mensuel",
    annualGross: "Brut Annuel",
    productPrice: "Prix du Produit (USD)",
    monthlySales: "Commandes / Mois",
    buyerPayment: "Paiement Acheteur",
    card: "Carte / Apple Pay",
    mixed: "Carte + PayPal",
    paypal: "PayPal uniquement",
    ach: "ACH Bancaire US",
    appleIos: "Apple iOS IAP (15%/30%)",
    intlBuyers: "Acheteurs internationaux (+1,5 %)",
    recurringSub: "Abonnement récurrent",
    nonUsdFx: "Retrait hors USD / marge FX",
    morOnly: "MoR taxes incluses uniquement",

    kpiCheapest: "Le Moins Cher",
    kpiBestMor: "Meilleur MoR Fiscal",
    kpiMaxSavings: "Économie Annuelle Max",
    kpiVsHighest: "vs l'option la plus chère",
    kpiRateLabel: "taux effectif",
    catAll: "Tout",
    catMor: "MoR (Taxes Incl.)",
    catStore: "Boutiques Créateurs",
    catSub: "Abonnements & Dons",
    catDirect: "Processeurs Directs",

    colPlatform: "Plateforme",
    colTaxMor: "Modèle Fiscal",
    colFeeSale: "Frais / Vente",
    colEffRate: "Taux Effectif",
    colMonthlyNet: "Net Mensuel",
    colAnnualNet: "Net Annuel",
    colVsBest: "vs #1",
    fullMor: "MoR Inclus",
    selfManaged: "Autogéré",
    bestBadge: "#1 Top",

    scenarioTierRules: "Scénario & Règles de Plan",
    tagIntl: "Intl",
    tagSub: "Abo",
    tagFx: "FX",
    tagAutoTier: "Plan optimal",
    pillIntlCards: "Cartes Intl",
    pillRecurringSub: "Abonnement",
    paypalShareAria: "Part des paiements PayPal",
    quickSplitLabel: "Répartition :",
    fxEditBtn: "Modifier",
    fxResetLiveBtn: "Direct",
    fxRefreshTitle: "Actualiser les taux FX",
    fxSpreadOffMsg: "Marge FX hors USD désactivée",
    fxEnableBtn: "+Activer",
    fxWiseTipMsg: "Évitez 1,5 %–3 % de frais FX avec un compte USD",
    fxWiseLinkText: "Wise USD →",
    kpiCalcLink: "Calculateur →",
    kpiOfficialLink: "Officiel",
    breakEvenPrefix: "Seuil de rentabilité : ",
    filterPlaceholder: "Filtrer plateforme / MoR…",
    sortAria: "Trier les plateformes",
    sortOptAnnualNet: "Net Annuel",
    sortOptEffRate: "Taux Effectif",
    sortOptFeeSale: "Frais / Vente",
    noMatchingPlatforms: "Aucune plateforme correspondante.",
    selfTaxShort: "Taxes propres",
    unsupportedShort: "Non supporté",
    officialShort: "Officiel",
    officialFeeShort: "Officiel",
    perOrderUnit: "/vente",
    naShort: "N/D",
    exportCsvBtn: "Exporter CSV",
    csvExportedBtn: "CSV exporté",

    dedicatedTitle: "15 Calculateurs Dédiés par Plateforme",
    dedicatedSub:
      "Ouvrez n'importe quelle plateforme pour régler les forfaits mensuels, remises sur volume, taux de change et prix inversé.",
    feeCalcSuffix: "Calculateur de Frais",
    calcPayoutCta: "Ouvrir le calculateur",
    officialPricingLabel: "Tarifs officiels",
    h2hTitle: "9 Comparatifs Directs Face-à-Face",
    h2hSub: "Comparez deux plateformes concurrentes sur votre chiffre d'affaires mensuel exact.",
    compareSideBySide: "Comparer côte à côte",

    eduTitle: "Trois Pièges de Frais Qui Grignotent Vos Marges SaaS",
    edu1Title: "1. Surcharges Cumulées au Paiement",
    edu1Body:
      "Un taux de base de 5 % grimpe à 7 %–8,5 % dès que les cartes internationales (+1,5 %), PayPal (+1,5 % à +3 %) et la facturation récurrente (+0,5 % à +0,7 %) s'additionnent.",
    edu2Title: "2. Frais Fixes sur les Petits Paniers",
    edu2Body:
      "Sur un don de 5 $ ou un template à 9 $, 0,30 $ à 0,80 $ de frais fixes prélèvent déjà 6 %–9 % supplémentaires. La facturation annuelle limite la perte.",
    edu3Title: "3. Seuils de Rentabilité Oubliés",
    edu3Body:
      "Les forfaits mensuels comme Ko-fi Gold (12 $), Stan Store (29 $), Payhip Plus (29 $) ou Polar Pro (20 $) sont rentables dès 240 $–1 500 $/mois.",

    homeCrumb: "Accueil",
    backToHub: "← Comparer les 15 Plateformes",
    verifiedBadge: "Grille Officielle",
    modeNetPayout: "Gain Net",
    modeReverse: "Prix Inversé",
    labelForwardPrice: "Prix du Produit / Offre (USD)",
    labelReversePrice: "Net Souhaité / Vente (USD)",
    labelMonthlyVolume: "Ventes / Abonnés Mensuels",
    labelSalesChannel: "Canal de Vente",
    labelPolarTier: "Forfait Polar.sh",
    labelPayhipTier: "Forfait Payhip",
    labelStanTier: "Forfait Stan Store",
    labelPatreonTier: "Forfait Créateur Patreon",
    labelKofiMode: "Mode de Frais Ko-fi",
    labelPaypalMode: "Option PayPal",
    labelCreemPayout: "Méthode de Retrait Creem",
    labelGumroadChannel: "Canal Gumroad",
    labelAppleIosRate: "Commission Apple iOS",
    labelCheckoutMethod: "Moyen de Paiement Acheteur",
    labelIntlCard: "Acheteur international hors US (+1,5 %)",
    labelIntlBmac: "Acheteur hors États-Unis (+1,0 %)",
    labelRecurringSub: "Abonnement récurrent (+0,5 %)",
    labelNonUsdPayout: "Retrait hors USD / marge FX",
    labelBmacSupporter: "Laisser le supporter payer les frais Stripe",
    labelWhopAddons: "Options Whop",
    labelStripeAddons: "Options Stripe",

    creemOptNone: "Frais de checkout seuls (3,9 % + 0,40 $)",
    creemOptBank: "Avec virement bancaire (+1 %, min 7 $)",
    creemOptUsdc: "Avec retrait USDC Polygon (+2 %)",
    paypalOptCheckout: "PayPal Checkout (3,49 % + 0,49 $)",
    paypalOptCard: "Carte Bancaire Standard (2,99 % + 0,49 $)",
    paypalOptAdvanced: "Carte Avancée / Expanded (2,89 % + 0,29 $)",
    stanOptCreator: "Creator — 29 $/mois + 0 % frais",
    stanOptPro: "Creator Pro — 99 $/mois + 0 % frais",
    stanOptMax: "Creator Max — 299 $/mois + 0 % frais",
    gumroadOptDirect: "Direct (10 % + 0,50 $)",
    gumroadOptDiscover: "Discover (30 % tout inclus)",
    polarOptStarter: "Starter — 0 $/mois (5,0 % + 0,50 $)",
    polarOptPro: "Pro — 20 $/mois (3,8 % + 0,40 $)",
    polarOptGrowth: "Growth — 100 $/mois (3,6 % + 0,35 $)",
    polarOptScale: "Scale — 400 $/mois (3,4 % + 0,30 $)",
    payhipOptFree: "Free Forever — 0 $/mois + 5 %",
    payhipOptPlus: "Plus — 29 $/mois + 2 %",
    payhipOptPro: "Pro — 99 $/mois + 0 %",
    patreonOptStandard: "Standard (post-août 2025) — 10 %",
    patreonOptLegacyPro: "Ancien Legacy Pro — 8 %",
    patreonOptLegacyFounders: "Ancien Legacy Founders — 5 %",
    patreonOptLegacyMerch: "Ancien Legacy Pro + Merch — 11 %",
    kofiOptStandard: "Standard / Contributor (Défaut) — 5 % partout",
    kofiOptFreeTip: "Mode Gratuit (Standard OFF) — 0 % sur dons",
    kofiOptFreeShop: "Mode Gratuit — 5 % Boutique / Abos",
    kofiOptGold: "Ko-fi Gold (12 $/mois) — 0 % partout",
    iosOpt15: "Apple Petites Entreprises (15 %)",
    iosOpt30: "App Store Standard (30 %)",
    stripeAddonBilling: "Stripe Billing récurrent (+0,7 %)",
    stripeAddonTax: "Stripe Tax Basic (+0,5 %)",
    whopAddonFraud: "Radar antifraude (0,07 $) + 3DS (0,03 $)",
    whopAddonBilling: "Suite d'abonnements Billing (+0,5 %)",
    whopAddonTax: "Gestion & reversement TVA/taxes (+2,0 %)",
    whopAddonApp: "App communauté optionnelle/héritée (+3,0 %)",

    morBadgeFull: "Merchant of Record",
    selfTaxBadgeFull: "Direct / Taxes Propres",
    forwardReversePill: "Gain Net & Prix Inversé",
    paypalSupportedPill: "PayPal Accepté",
    cardWalletOnlyPill: "Carte & Wallet Uniquement",
    usBankAchPill: "ACH Bancaire US",
    officialScheduleSnap: "Aperçu Tarif Officiel",
    monthlyPlanShort: "Abonnement",
    globalTaxLabel: "Taxes Mondiales",
    morHandledShort: "Géré par MoR",
    sellerFiledShort: "Déclaration Vendeur",
    allComparisonsLink: "Tous les comparatifs →",

    reverseHeading: "Prix à Facturer Pour Conserver",
    reverseNotePrefix: "Un tarif de",
    reverseNoteMid: "absorbe",
    reverseNoteEnd: "de frais et vous laisse",
    perSaleSuffix: "nets par vente.",
    youKeepSale: "Net / Vente",
    ofWord: "sur",
    totalFeesSale: "Frais / Vente",
    effectiveRate: "Taux effectif",
    monthlyNetLabel: "Net Mensuel",
    salesUnit: "ventes",
    yrNetSuffix: "/ an net",
    revenueSplit: "Répartition du Revenu",
    keepWord: "Net",
    feesWord: "Frais",
    legendKeep: "Votre Net",
    legendPlatform: "Commission Plateforme",
    legendOther: "Paiement / Surcharges / Forfait",
    planTipTitle: "Alerte Rentabilité Forfait",
    colFeeComp: "Poste de Frais",
    colPerSale: "Par Vente",
    colMonthly: "Mensuel",
    taxTagBadge: "TAXE",
    netTakeHome: "Revenu Net Final",
    cheaperAltsTitle: "Alternatives Plus Économiques à Votre Volume",
    all15Link: "Les 15 plateformes →",
    saveYrPrefix: "Économisez",
    yrSuffix: "/an",
    moSuffix: "/mois",
    netWordShort: "Net",
    quickTableTitleSuffix: "Tableau de Paiement Rapide (Carte US)",
    quickTableSub:
      "Estimation immédiate par palier de prix et tarif exact à facturer pour encaisser le montant cible.",
    colSalePrice: "Prix de Vente",
    colTotalFees: "Total Frais",
    colYouKeep: "Vous Gardez",
    colChargeToNet: "Prix Pour Net Cible",
    howFeesWorkPrefix: "Comment Fonctionnent les Frais",
    howFeesWorkSuffix: "",
    transparentFormulas: "Formules Exactes",
    hiddenCostsTitle: "Frais Cachés & Points d'Attention",
    bestFit: "Idéal Pour",
    verifyOfficialPrefix: "Vérifier les tarifs officiels",
    verifyOfficialSuffix: "",
    compareSideTitlePrefix: "Comparer",
    compareSideTitleSuffix: "Face à Face",
    runComparison: "Ouvrir le comparatif",
    faqTitlePrefix: "FAQ — Frais",
    faqTitleSuffix: "",
    faqTitlePlain: "Questions Fréquentes",
    h2hBadge: "Comparatif Face-à-Face · Grilles Officielles",
    sideBySideSnapshot: "Aperçu Côte à Côte",
    salePriceLabel: "Prix (USD)",
    monthlyOrdersLabel: "Ventes Mensuelles",
    paymentMethodLabel: "Paiement",
    grossVolumeLabel: "Brut Mensuel :",
    intlCardsShort: "Acheteurs internationaux (+1,5 %)",
    nonUsdFxShort: "Retrait hors USD / FX",
    liveWinnerAt: "Gagnant à",
    tieLabel: "à égalité avec ces réglages",
    savesYou: "vous fait économiser",
    lowestFeesBadge: "Frais Les Plus Bas",
    netPerSaleShort: "Net / Vente",
    effRateShort: "Taux Effectif",
    annualNetTakeHome: "Net Annuel Estimé",
    allVolumeCurvePrefix: "Sur tout volume : ",
    identicalCurvesMsg: "Courbes identiques avec les réglages actuels.",
    openFullCalcPrefix: "Calculateur",
    openFullCalcSuffix: "complet →",
    bottomLineVerdict: "Verdict Final",
    colFeeDimension: "Critère",
    whenToPick: "Choisir",
    autoOptimizeTier: "Sélection auto du forfait optimal",
    autoOptimizeHint: "Passe automatiquement à Polar Pro, Payhip Plus et Ko-fi Gold au seuil",
    onlyPaypalSupported: "Masquer sans PayPal",
    onlyAchSupported: "Masquer sans ACH",
    cardOnlyBadge: "Pas de PayPal (est. carte)",
    cardOnlyMixedBadge: "Carte seule (100 %)",
    achUnsupportedBadge: "Pas d'ACH (est. carte)",
    achSupportedBadge: "ACH US",
    copyShareLink: "Partager le lien",
    copiedLink: "Lien copié",
    copySummary: "Copier le résumé",
    copiedSummary: "Résumé copié",
    fixedPlanAmortNote: "Inclut l'abonnement mensuel amorti sur",
    quickTableFixedNote: "Inclut le forfait mensuel réparti sur",
    morBadgeShort: "MoR Taxes Incl.",
    selfTaxBadgeShort: "Taxes Propres",
    morAutoRemitsShort: "MoR reverse la taxe",
    sellerSelfFilesShort: "Déclaration vendeur",

    taxSidebarTitle: "Taxes & Tarifs Actuels",
    taxPanelTitle: "Synchronisation Taxes & Tarifs (TVA / Sales Tax)",
    taxRefreshShort: "Actualiser",
    taxUpdatedShort: "À jour",
    taxRefreshFull: "Actualiser les Taxes",
    taxSyncedFull: "Tarifs Synchronisés",
    taxRefreshTitleAttr:
      "Synchroniser les tarifs de 15 plateformes et la TVA de 12 régions en direct",
    taxSyncingStatus: "Synchronisation des tarifs et taxes…",
    taxSyncErrorStatus: "Échec de sync — base locale utilisée",
    taxFreeShortLabel: "0 % Exonéré",
    taxInclShortTag: "TTC",
    taxPlusShortTag: "+HT",
    taxRegionAria: "Région fiscale de l'acheteur",
    taxCustomRateOpt: "Taux de taxe personnalisé…",
    taxCustomPctAria: "Pourcentage de taxe personnalisé",
    taxModeExclusiveBtn: "Prix HT (+taxe)",
    taxModeInclusiveBtn: "Prix TTC (incluse)",
    taxVerifiedBadge: "Vérifié",
    taxMorCompliance: "MoR Conformité Fiscale Automatique",
    taxSellerFilesCompliance: "Hors MoR · Vendeur Déclare les Taxes",
    taxBuyerPaysOrder: "Payé par l'Acheteur / Vente",
    taxMonthlyMorRemits: "Taxe Mensuelle (Reversée par MoR)",
    taxMonthlySelfFile: "Taxe Mensuelle (À Déclarer)",

    fxLoadingStatus: "Chargement du taux…",
    fxOfflineStatus: "Hors ligne — taux de base",
    fxBaselineHintStatus: "Taux de base · actualiser pour le direct",
    fxPanelTitle: "Convertisseur de Devise en Direct",
    fxSidebarTitle: "Devise de Retrait",
    fxSelectAria: "Choisir la devise de retrait",
    fxAllCurrenciesAria: "Toutes les devises",
    fxRefreshBtn: "Actualiser le FX",
    fxUpdatedBtn: "Taux à jour",
    fxRefreshSidebarBtn: "Actualiser FX",
    fxUpdatedSidebarBtn: "À jour",
    fxActiveLabel: "FX Actif :",
    fxCustomBankBtn: "Taux bancaire perso",
    fxResetLiveText: "Réinitialiser",
    fxOkBtn: "OK",
    fxCancelAria: "Annuler",
    fxSaveAria: "Enregistrer le taux",
    fxEnableBtnFull: "Activer la marge FX",

    csvRank: "Rang",
    csvPlatform: "Plateforme",
    csvCategory: "Catégorie",
    csvTaxModel: "Modèle Fiscal",
    csvPlanTier: "Forfait",
    csvEffRate: "Taux Effectif (%)",
    csvFeeOrder: "Frais/Vente (USD)",
    csvMonthlyNet: "Net Mensuel (USD)",
    csvAnnualNet: "Net Annuel (USD)",
    csvFxRate: "Taux FX (1 USD)",
    csvBuyerTax: "Taxe Acheteur (%)",
    csvTaxMode: "Mode Fiscal",
    csvTaxOrder: "Taxe/Vente (USD)",
    csvOfficialUrl: "URL Tarifs Officiels",
    csvModeInclusive: "TTC",
    csvModeExclusive: "HT + Taxe",
  },
  pt: {
    brandSub: "Inteligência de Taxas · 15 Plataformas",
    navAll: "Hub 15 Plataformas",
    navComparisons: "Comparativos",
    navMethodology: "Fórmulas",
    navCta: "Comparar agora",
    displayCurrencyAria: "Moeda de exibição",
    langSwitcherAria: "Seletor de idioma",
    footerDesc:
      "Calculadoras independentes de taxas e repasse líquido para fundadores de SaaS, vendedores digitais e criadores. 100% no navegador — sem cadastro e sem rastreamento da sua receita.",
    footerVerified: "Tabelas oficiais verificadas continuamente · 15 plataformas",
    footerCalcHead: "Calculadoras por Plataforma",
    footerCompHead: "Comparativos Lado a Lado",
    footerTrustHead: "Transparência & Docs",
    footerMethodology: "Fórmulas e Auditoria",
    footerAbout: "Sobre o CreatorFeeCalc",
    footerContact: "Reportar Alteração de Taxa",
    footerPrivacy: "Política de Privacidade",
    footerTerms: "Termos de Uso",
    footerDisclaimer:
      "© CreatorFeeCalc. Valores estimados para planejamento; confirme as condições finais diretamente com seu provedor.",
    footerNotAffiliated:
      "Ferramenta independente — sem vínculo com nenhuma plataforma ou processador listado.",
    footerRankingDisclosure:
      "Rankings são 100% baseados em fórmulas públicas; links de parceiros podem gerar comissão sem custo extra para você.",
    footerFeeSuffix: "Taxas",
    footerCompareSuffix: "",

    heroBadge: "Tabelas Oficiais · 15 Plataformas · 100% Local e Grátis",
    heroTitle: "Veja Quanto Você Realmente Recebe — Não Só a Taxa Anunciada",
    heroSub:
      "Compare repasses líquidos reais em 15 MoRs, lojas de criadores e gateways diretos—incluindo cartão internacional, PayPal, assinaturas e conversão cambial.",
    heroPill1: "15 plataformas verificadas",
    heroPill2: "Preço reverso por líquido alvo",
    heroPill3: "Alertas de ponto de equilíbrio",
    heroStatPlatforms: "Plataformas",
    heroStatMor: "MoRs com Impostos",
    heroStatComps: "Duelos Diretos",
    heroQuickJump: "Ir por categoria",

    hubTitle: "Painel ao Vivo de Repasses (15 Plataformas)",
    hubSub:
      "Ajuste preço, pedidos mensais e perfil do comprador à esquerda para classificar cada plataforma pelo lucro líquido real.",
    scenariosLabel: "Cenários Rápidos",
    resetLabel: "Redefinir",
    presetSaas: "SaaS Global ($29 × 100)",
    presetDigital: "Produto Digital ($19 × 50)",
    presetCourse: "Curso High-Ticket ($199 × 20)",
    presetTips: "Gorjetas ($5 × 200)",
    monthlyGross: "Bruto Mensal",
    annualGross: "Bruto Anual",
    productPrice: "Preço do Produto (USD)",
    monthlySales: "Pedidos / Mês",
    buyerPayment: "Forma de Pagamento",
    card: "Cartão / Apple Pay",
    mixed: "Cartão + PayPal",
    paypal: "Apenas PayPal",
    ach: "ACH Bancário EUA",
    appleIos: "Apple iOS IAP (15%/30%)",
    intlBuyers: "Compradores internacionais (+1,5%)",
    recurringSub: "Assinatura recorrente",
    nonUsdFx: "Saque fora de USD / spread FX",
    morOnly: "Apenas MoR com impostos",

    kpiCheapest: "Menor Taxa",
    kpiBestMor: "Melhor MoR Fiscal",
    kpiMaxSavings: "Economia Anual Máxima",
    kpiVsHighest: "vs. opção mais cara",
    kpiRateLabel: "taxa efetiva",
    catAll: "Todas",
    catMor: "MoR (Impostos Incl.)",
    catStore: "Lojas de Criadores",
    catSub: "Membros & Gorjetas",
    catDirect: "Gateways Diretos",

    colPlatform: "Plataforma",
    colTaxMor: "Modelo Fiscal",
    colFeeSale: "Taxa / Pedido",
    colEffRate: "Taxa Efetiva",
    colMonthlyNet: "Líquido Mensal",
    colAnnualNet: "Líquido Anual",
    colVsBest: "vs. #1",
    fullMor: "MoR Incluso",
    selfManaged: "Autogerido",
    bestBadge: "#1 Melhor",

    scenarioTierRules: "Cenário e Regras de Plano",
    tagIntl: "Intl",
    tagSub: "Assin.",
    tagFx: "FX",
    tagAutoTier: "Plano ideal",
    pillIntlCards: "Cartões Intl",
    pillRecurringSub: "Assinatura",
    paypalShareAria: "Participação do PayPal no checkout",
    quickSplitLabel: "Divisão rápida:",
    fxEditBtn: "Editar",
    fxResetLiveBtn: "Ao vivo",
    fxRefreshTitle: "Atualizar FX ao vivo",
    fxSpreadOffMsg: "Spread FX fora de USD desativado",
    fxEnableBtn: "+Ativar",
    fxWiseTipMsg: "Evite 1,5%–3% de câmbio com conta USD",
    fxWiseLinkText: "Wise USD →",
    kpiCalcLink: "Calculadora →",
    kpiOfficialLink: "Oficial",
    breakEvenPrefix: "Ponto de equilíbrio: ",
    filterPlaceholder: "Filtrar plataforma / MoR…",
    sortAria: "Ordenar plataformas",
    sortOptAnnualNet: "Líquido Anual",
    sortOptEffRate: "Taxa Efetiva",
    sortOptFeeSale: "Taxa / Pedido",
    noMatchingPlatforms: "Nenhuma plataforma encontrada.",
    selfTaxShort: "Imposto próprio",
    unsupportedShort: "Não suportado",
    officialShort: "Oficial",
    officialFeeShort: "Oficial",
    perOrderUnit: "/pedido",
    naShort: "N/D",
    exportCsvBtn: "Exportar CSV",
    csvExportedBtn: "CSV exportado",

    dedicatedTitle: "15 Calculadoras Dedicadas por Plataforma",
    dedicatedSub:
      "Abra qualquer plataforma para simular planos mensais, faixas de volume, taxas de câmbio e preço reverso.",
    feeCalcSuffix: "Calculadora de Taxas",
    calcPayoutCta: "Abrir calculadora",
    officialPricingLabel: "Preços oficiais",
    h2hTitle: "9 Comparativos Diretos de Taxas",
    h2hSub: "Coloque duas plataformas concorrentes lado a lado com sua receita mensal exata.",
    compareSideBySide: "Comparar lado a lado",

    eduTitle: "Três Armadilhas de Taxas que Corroem Margens de SaaS e Criadores",
    edu1Title: "1. Sobretaxas Empilhadas no Checkout",
    edu1Body:
      "Uma taxa base de 5% vira 7%–8,5% quando cartões internacionais (+1,5%), PayPal (+1,5% a +3%) e recorrência (+0,5% a +0,7%) se somam.",
    edu2Title: "2. Peso da Tarifa Fixa por Pedido",
    edu2Body:
      "Em uma gorjeta de $5 ou template de $9, $0,30–$0,80 fixos consomem 6%–9% extras. Planos anuais ou preço reverso estancam essa perda.",
    edu3Title: "3. Pontos de Equilíbrio Ignorados",
    edu3Body:
      "Planos mensais fixos como Ko-fi Gold ($12), Stan Store ($29), Payhip Plus ($29) ou Polar Pro ($20) já compensam a partir de $240–$1.500/mês.",

    homeCrumb: "Início",
    backToHub: "← Comparar Todas as 15 Plataformas",
    verifiedBadge: "Tabela Oficial",
    modeNetPayout: "Valor Líquido",
    modeReverse: "Preço Reverso",
    labelForwardPrice: "Preço do Produto / Plano (USD)",
    labelReversePrice: "Líquido Desejado / Venda (USD)",
    labelMonthlyVolume: "Pedidos / Assinantes por Mês",
    labelSalesChannel: "Canal de Venda",
    labelPolarTier: "Plano Polar.sh",
    labelPayhipTier: "Plano Payhip",
    labelStanTier: "Plano Stan Store",
    labelPatreonTier: "Plano Criador Patreon",
    labelKofiMode: "Modo de Taxa Ko-fi",
    labelPaypalMode: "Modalidade PayPal",
    labelCreemPayout: "Método de Saque Creem",
    labelGumroadChannel: "Canal Gumroad",
    labelAppleIosRate: "Comissão Apple iOS",
    labelCheckoutMethod: "Forma de Pagamento",
    labelIntlCard: "Comprador internacional fora EUA (+1,5%)",
    labelIntlBmac: "Comprador fora dos EUA (+1,0%)",
    labelRecurringSub: "Assinatura recorrente (+0,5%)",
    labelNonUsdPayout: "Saque fora de USD / spread FX",
    labelBmacSupporter: "Apoiadores pagam a taxa do cartão Stripe",
    labelWhopAddons: "Adicionais Opcionais Whop",
    labelStripeAddons: "Adicionais Opcionais Stripe",

    creemOptNone: "Apenas checkout (3,9% + $0,40)",
    creemOptBank: "Com saque bancário (+1%, mín. $7)",
    creemOptUsdc: "Com saque USDC Polygon (+2%)",
    paypalOptCheckout: "PayPal Checkout (3,49% + $0,49)",
    paypalOptCard: "Cartão Padrão (2,99% + $0,49)",
    paypalOptAdvanced: "Cartão Avançado / Expanded (2,89% + $0,29)",
    stanOptCreator: "Creator — $29/mês + 0% taxa",
    stanOptPro: "Creator Pro — $99/mês + 0% taxa",
    stanOptMax: "Creator Max — $299/mês + 0% taxa",
    gumroadOptDirect: "Direto (10% + $0,50)",
    gumroadOptDiscover: "Discover (30% tudo incluso)",
    polarOptStarter: "Starter — $0/mês (5,0% + $0,50)",
    polarOptPro: "Pro — $20/mês (3,8% + $0,40)",
    polarOptGrowth: "Growth — $100/mês (3,6% + $0,35)",
    polarOptScale: "Scale — $400/mês (3,4% + $0,30)",
    payhipOptFree: "Free Forever — $0/mês + 5%",
    payhipOptPlus: "Plus — $29/mês + 2%",
    payhipOptPro: "Pro — $99/mês + 0%",
    patreonOptStandard: "Standard (pós-ago 2025) — 10%",
    patreonOptLegacyPro: "Legacy Pro — 8%",
    patreonOptLegacyFounders: "Legacy Founders — 5%",
    patreonOptLegacyMerch: "Legacy Pro + Merch — 11%",
    kofiOptStandard: "Standard / Contributor (Padrão) — 5% geral",
    kofiOptFreeTip: "Modo Grátis (Standard OFF) — 0% gorjetas",
    kofiOptFreeShop: "Modo Grátis — 5% Loja / Membros",
    kofiOptGold: "Ko-fi Gold ($12/mês) — 0% geral",
    iosOpt15: "Apple Pequenas Empresas (15%)",
    iosOpt30: "App Store Padrão (30%)",
    stripeAddonBilling: "Stripe Billing recorrente (+0,7%)",
    stripeAddonTax: "Stripe Tax Basic (+0,5%)",
    whopAddonFraud: "Radar antifraude ($0,07) + 3DS ($0,03)",
    whopAddonBilling: "Pacote de assinaturas Billing (+0,5%)",
    whopAddonTax: "Cálculo e repasse de impostos (+2,0%)",
    whopAddonApp: "App de comunidade legado/opcional (+3,0%)",

    morBadgeFull: "Merchant of Record",
    selfTaxBadgeFull: "Direto / Imposto Próprio",
    forwardReversePill: "Líquido Direto e Preço Reverso",
    paypalSupportedPill: "Aceita PayPal",
    cardWalletOnlyPill: "Apenas Cartão & Carteira",
    usBankAchPill: "ACH Bancário EUA",
    officialScheduleSnap: "Resumo da Tabela Oficial",
    monthlyPlanShort: "Plano Mensal",
    globalTaxLabel: "Impostos Globais",
    morHandledShort: "Via MoR",
    sellerFiledShort: "Declaração Própria",
    allComparisonsLink: "Todos os comparativos →",

    reverseHeading: "Preço a Cobrar Para Receber Líquido",
    reverseNotePrefix: "Ao cobrar",
    reverseNoteMid: "descontam-se",
    reverseNoteEnd: "em taxas e você fica com",
    perSaleSuffix: "por venda.",
    youKeepSale: "Líquido / Venda",
    ofWord: "de",
    totalFeesSale: "Taxa / Venda",
    effectiveRate: "Taxa efetiva",
    monthlyNetLabel: "Líquido Mensal",
    salesUnit: "vendas",
    yrNetSuffix: "/ ano líquido",
    revenueSplit: "Divisão da Receita",
    keepWord: "Líquido",
    feesWord: "Taxas",
    legendKeep: "Seu Líquido",
    legendPlatform: "Taxa Plataforma",
    legendOther: "Processamento / Adicionais / Plano",
    planTipTitle: "Alerta de Economia por Plano",
    colFeeComp: "Item de Taxa",
    colPerSale: "Por Venda",
    colMonthly: "Mensal",
    taxTagBadge: "IMP.",
    netTakeHome: "Líquido Recebido",
    cheaperAltsTitle: "Alternativas Mais Baratas no Seu Volume",
    all15Link: "Todas as 15 plataformas →",
    saveYrPrefix: "Economize",
    yrSuffix: "/ano",
    moSuffix: "/mês",
    netWordShort: "Líquido",
    quickTableTitleSuffix: "Tabela Rápida de Repasses (Cartão EUA)",
    quickTableSub:
      "Estimativa imediata por faixa de preço e o preço exato para receber cada valor líquido integral.",
    colSalePrice: "Preço de Venda",
    colTotalFees: "Total de Taxas",
    colYouKeep: "Você Recebe",
    colChargeToNet: "Cobrar para Líquido Alvo",
    howFeesWorkPrefix: "Como Funcionam as Taxas da",
    howFeesWorkSuffix: "",
    transparentFormulas: "Fórmulas Exatas",
    hiddenCostsTitle: "Custos Ocultos e Cuidados",
    bestFit: "Mais Indicado Para",
    verifyOfficialPrefix: "Conferir preços oficiais da",
    verifyOfficialSuffix: "",
    compareSideTitlePrefix: "Comparar",
    compareSideTitleSuffix: "Lado a Lado",
    runComparison: "Abrir comparativo",
    faqTitlePrefix: "Perguntas Frequentes —",
    faqTitleSuffix: "",
    faqTitlePlain: "Perguntas Frequentes",
    h2hBadge: "Comparativo Lado a Lado · Tabelas Oficiais",
    sideBySideSnapshot: "Resumo Comparativo",
    salePriceLabel: "Preço (USD)",
    monthlyOrdersLabel: "Vendas Mensais",
    paymentMethodLabel: "Meio de Pagamento",
    grossVolumeLabel: "Bruto Mensal:",
    intlCardsShort: "Compradores internacionais (+1,5%)",
    nonUsdFxShort: "Saque fora de USD / FX",
    liveWinnerAt: "Vencedor em",
    tieLabel: "empatam nestas condições",
    savesYou: "economiza",
    lowestFeesBadge: "Menores Taxas",
    netPerSaleShort: "Líquido / Venda",
    effRateShort: "Taxa Efetiva",
    annualNetTakeHome: "Líquido Anual Estimado",
    allVolumeCurvePrefix: "Em qualquer volume: ",
    identicalCurvesMsg: "As duas plataformas têm curvas idênticas neste cenário.",
    openFullCalcPrefix: "Calculadora",
    openFullCalcSuffix: "completa →",
    bottomLineVerdict: "Veredito Final",
    colFeeDimension: "Critério",
    whenToPick: "Quando escolher",
    autoOptimizeTier: "Escolher melhor plano pago automaticamente",
    autoOptimizeHint: "Migra automaticamente para Polar Pro, Payhip Plus e Ko-fi Gold no equilíbrio",
    onlyPaypalSupported: "Ocultar sem suporte a PayPal",
    onlyAchSupported: "Ocultar sem suporte a ACH",
    cardOnlyBadge: "Sem PayPal (est. cartão)",
    cardOnlyMixedBadge: "Só cartão (100%)",
    achUnsupportedBadge: "Sem ACH (est. cartão)",
    achSupportedBadge: "ACH EUA",
    copyShareLink: "Copiar link",
    copiedLink: "Link copiado",
    copySummary: "Copiar resumo",
    copiedSummary: "Resumo copiado",
    fixedPlanAmortNote: "Inclui mensalidade diluída em",
    quickTableFixedNote: "Inclui plano mensal diluído em",
    morBadgeShort: "MoR Impostos Incl.",
    selfTaxBadgeShort: "Imposto Próprio",
    morAutoRemitsShort: "MoR recolhe imposto",
    sellerSelfFilesShort: "Declaração própria",

    taxSidebarTitle: "Impostos & Taxas Atuais",
    taxPanelTitle: "Sincronização de Taxas e Impostos (IVA / Sales Tax)",
    taxRefreshShort: "Atualizar",
    taxUpdatedShort: "Atualizado",
    taxRefreshFull: "Atualizar Impostos",
    taxSyncedFull: "Taxas Atualizadas",
    taxRefreshTitleAttr:
      "Sincronizar tarifas de 15 plataformas e impostos regionais de 12 países ao vivo",
    taxSyncingStatus: "Sincronizando taxas e impostos…",
    taxSyncErrorStatus: "Falha ao sincronizar — usando base local",
    taxFreeShortLabel: "0% Isento",
    taxInclShortTag: "incl.",
    taxPlusShortTag: "+imp.",
    taxRegionAria: "Região fiscal do comprador",
    taxCustomRateOpt: "Alíquota personalizada…",
    taxCustomPctAria: "Percentual de imposto personalizado",
    taxModeExclusiveBtn: "Preço sem imp. (+imp.)",
    taxModeInclusiveBtn: "Preço com imp. incluso",
    taxVerifiedBadge: "Verificado",
    taxMorCompliance: "MoR Conformidade Fiscal Automática",
    taxSellerFilesCompliance: "Sem MoR · Vendedor Declara Impostos",
    taxBuyerPaysOrder: "Comprador Paga / Pedido",
    taxMonthlyMorRemits: "Imposto Mensal (MoR Recolhe)",
    taxMonthlySelfFile: "Imposto Mensal (Autodeclaração)",

    fxLoadingStatus: "Buscando câmbio ao vivo…",
    fxOfflineStatus: "Offline — usando taxa base",
    fxBaselineHintStatus: "Taxa base · clique para FX ao vivo",
    fxPanelTitle: "Conversor de Câmbio para Saque",
    fxSidebarTitle: "Moeda de Saque",
    fxSelectAria: "Selecionar moeda de saque",
    fxAllCurrenciesAria: "Todas as moedas de saque",
    fxRefreshBtn: "Atualizar FX ao vivo",
    fxUpdatedBtn: "Taxas atualizadas",
    fxRefreshSidebarBtn: "Atualizar FX",
    fxUpdatedSidebarBtn: "Atualizado",
    fxActiveLabel: "FX Ativo:",
    fxCustomBankBtn: "Taxa bancária personalizada",
    fxResetLiveText: "Restaurar ao vivo",
    fxOkBtn: "OK",
    fxCancelAria: "Cancelar",
    fxSaveAria: "Salvar taxa",
    fxEnableBtnFull: "Ativar spread FX",

    csvRank: "Posição",
    csvPlatform: "Plataforma",
    csvCategory: "Categoria",
    csvTaxModel: "Modelo Fiscal",
    csvPlanTier: "Plano",
    csvEffRate: "Taxa Efetiva (%)",
    csvFeeOrder: "Taxa/Pedido (USD)",
    csvMonthlyNet: "Líquido Mensal (USD)",
    csvAnnualNet: "Líquido Anual (USD)",
    csvFxRate: "Taxa FX (1 USD)",
    csvBuyerTax: "Imposto Comprador (%)",
    csvTaxMode: "Modo Fiscal",
    csvTaxOrder: "Imposto/Pedido (USD)",
    csvOfficialUrl: "URL Oficial de Preços",
    csvModeInclusive: "Imposto Incluso",
    csvModeExclusive: "Mais Imposto",
  },
};

export const HOME_SEO: Record<Locale, { title: string; description: string }> = {
  en: {
    title: "CreatorFeeCalc — Creator & SaaS Payment Fee Calculator (15 Platforms)",
    description:
      "Calculate real take-home pay, hidden surcharges, reverse list prices, and annual savings across Creem, Dodo Payments, Paddle, Polar.sh, Lemon Squeezy, Stripe, PayPal, Gumroad, Stan Store, Payhip, Whop, Buy Me a Coffee, Ko-fi, Patreon, and Substack.",
  },
  zh: {
    title: "CreatorFeeCalc — 15 大创作者与 SaaS 收款平台费率对比计算器",
    description:
      "一键测算 Creem、Dodo Payments、Paddle、Polar.sh、Lemon Squeezy、Stripe、PayPal、Gumroad、Stan Store、Payhip、Whop 等 15 大收款平台真实净到手收入、隐形附加费、VAT 税务与反向定价。",
  },
  es: {
    title: "CreatorFeeCalc — Calculadora de Comisiones SaaS y Creadores (15 Plataformas)",
    description:
      "Calcula ganancias netas reales, recargos internacionales, PayPal, precios inversos y ahorro anual en Creem, Paddle, Lemon Squeezy, Stripe, PayPal, Gumroad, Stan Store, Payhip y 7 plataformas más.",
  },
  ja: {
    title: "CreatorFeeCalc — クリエイター・SaaS決済手数料比較計算機（15プラットフォーム）",
    description:
      "Creem、Dodo Payments、Paddle、Polar.sh、Lemon Squeezy、Stripe、PayPal、Gumroad、Stan Store、Payhip、Patreon、Substackなど15社の実質手取り・海外手数料・価格逆算を一括比較。",
  },
  de: {
    title: "CreatorFeeCalc — Zahlungsgebühren-Rechner für SaaS & Creator (15 Plattformen)",
    description:
      "Berechnen Sie echte Nettoauszahlungen, Auslandszuschläge, PayPal-Kosten, Rückwärtspreise und jährliche Ersparnisse über 15 MoR- und Creator-Plattformen wie Paddle, Creem, Lemon Squeezy, Stripe und Gumroad.",
  },
  fr: {
    title: "CreatorFeeCalc — Calculateur de Frais SaaS & Créateurs (15 Plateformes)",
    description:
      "Calculez vos revenus nets réels, surcharges internationales, frais PayPal, prix inversés et économies annuelles sur Creem, Paddle, Lemon Squeezy, Stripe, Gumroad, Stan Store, Payhip et Patreon.",
  },
  pt: {
    title: "CreatorFeeCalc — Calculadora de Taxas para SaaS e Criadores (15 Plataformas)",
    description:
      "Calcule ganhos líquidos reais, sobretaxas internacionais, PayPal, preço reverso e economia anual em Creem, Paddle, Lemon Squeezy, Stripe, PayPal, Gumroad, Stan Store, Payhip e mais.",
  },
};

export const CURRENCY_NAMES: Record<string, Record<Locale, string>> = {
  USD: { en: "US Dollar", zh: "美元", es: "Dólar estadounidense", ja: "米ドル", de: "US-Dollar", fr: "Dollar américain", pt: "Dólar americano" },
  EUR: { en: "Euro", zh: "欧元", es: "Euro", ja: "ユーロ", de: "Euro", fr: "Euro", pt: "Euro" },
  GBP: { en: "British Pound", zh: "英镑", es: "Libra esterlina", ja: "英ポンド", de: "Britisches Pfund", fr: "Livre sterling", pt: "Libra esterlina" },
  CAD: { en: "Canadian Dollar", zh: "加元", es: "Dólar canadiense", ja: "カナダドル", de: "Kanadischer Dollar", fr: "Dollar canadien", pt: "Dólar canadense" },
  AUD: { en: "Australian Dollar", zh: "澳元", es: "Dólar australiano", ja: "豪ドル", de: "Australischer Dollar", fr: "Dollar australien", pt: "Dólar australiano" },
  JPY: { en: "Japanese Yen", zh: "日元", es: "Yen japonés", ja: "日本円", de: "Japanischer Yen", fr: "Yen japonais", pt: "Iene japonês" },
  SGD: { en: "Singapore Dollar", zh: "新加坡元", es: "Dólar singapurense", ja: "シンガポールドル", de: "Singapur-Dollar", fr: "Dollar de Singapour", pt: "Dólar de Singapura" },
  HKD: { en: "Hong Kong Dollar", zh: "港币", es: "Dólar hongkonés", ja: "香港ドル", de: "Hongkong-Dollar", fr: "Dollar de Hong Kong", pt: "Dólar de Hong Kong" },
  CNY: { en: "Chinese Yuan", zh: "人民币", es: "Yuan chino", ja: "中国人民元", de: "Chinesischer Yuan", fr: "Yuan chinois", pt: "Yuan chinês" },
};

// Dynamic sentence helpers so zero components need `isZh ? ... : ...`
export function formatMixedSplitText(paypalSharePct: number, locale: Locale): string {
  const cardPct = 100 - paypalSharePct;
  switch (locale) {
    case "zh": return `刷卡 / Apple Pay ${cardPct}%`;
    case "es": return `Tarjeta / Apple Pay ${cardPct}%`;
    case "ja": return `カード / Apple Pay ${cardPct}%`;
    case "de": return `Karte / Apple Pay ${cardPct} %`;
    case "fr": return `Carte / Apple Pay ${cardPct} %`;
    case "pt": return `Cartão / Apple Pay ${cardPct}%`;
    default: return `Card / Apple Pay ${cardPct}%`;
  }
}

export function formatCompareMixedSplitText(paypalSharePct: number, locale: Locale): string {
  const cardPct = 100 - paypalSharePct;
  switch (locale) {
    case "zh": return `混合付款占比：刷卡 / Apple Pay ${cardPct}% · PayPal ${paypalSharePct}%`;
    case "es": return `División mixta: Tarjeta / Apple Pay ${cardPct}% · PayPal ${paypalSharePct}%`;
    case "ja": return `併用比率：カード / Apple Pay ${cardPct}% · PayPal ${paypalSharePct}%`;
    case "de": return `Gemischte Zahlung: Karte / Apple Pay ${cardPct} % · PayPal ${paypalSharePct} %`;
    case "fr": return `Répartition mixte : Carte / Apple Pay ${cardPct} % · PayPal ${paypalSharePct} %`;
    case "pt": return `Divisão mista: Cartão / Apple Pay ${cardPct}% · PayPal ${paypalSharePct}%`;
    default: return `Mixed Split: Card / Apple Pay ${cardPct}% · PayPal ${paypalSharePct}%`;
  }
}

export function formatHubBreakEvenText(
  locale: Locale,
  price: number,
  crossoverSales: number,
  crossoverMonthlyGrossFormatted: string,
  highWinnerName: string,
  lowWinnerName: string
): string {
  switch (locale) {
    case "zh":
      return `在 $${price} 客单价下，月销满 ${crossoverSales} 单（${crossoverMonthlyGrossFormatted}/月）起，${highWinnerName} 净到手将反超 ${lowWinnerName}。`;
    case "es":
      return `Con $${price}/pedido, ${highWinnerName} supera a ${lowWinnerName} desde ${crossoverSales} pedidos/mes (${crossoverMonthlyGrossFormatted}/mes).`;
    case "ja":
      return `単価 $${price} の場合、月 ${crossoverSales} 件（${crossoverMonthlyGrossFormatted}/月）以上で ${highWinnerName} の手取りが ${lowWinnerName} を上回ります。`;
    case "de":
      return `Bei $${price}/Order überholt ${highWinnerName} ab ${crossoverSales} Orders/Monat (${crossoverMonthlyGrossFormatted}/Monat) den Anbieter ${lowWinnerName}.`;
    case "fr":
      return `À $${price}/vente, ${highWinnerName} dépasse ${lowWinnerName} à partir de ${crossoverSales} ventes/mois (${crossoverMonthlyGrossFormatted}/mois).`;
    case "pt":
      return `A $${price}/venda, ${highWinnerName} supera ${lowWinnerName} a partir de ${crossoverSales} vendas/mês (${crossoverMonthlyGrossFormatted}/mês).`;
    default:
      return `At $${price}/order, ${highWinnerName} overtakes ${lowWinnerName} starting at ${crossoverSales} orders/mo (${crossoverMonthlyGrossFormatted}/mo gross).`;
  }
}

export function formatTestOrdersBtn(locale: Locale, salesCount: number): string {
  switch (locale) {
    case "zh": return `跳至 ${salesCount} 单验证`;
    case "es": return `Probar ${salesCount} pedidos`;
    case "ja": return `${salesCount} 件で確認`;
    case "de": return `${salesCount} Orders testen`;
    case "fr": return `Tester ${salesCount} ventes`;
    case "pt": return `Testar ${salesCount} vendas`;
    default: return `Test ${salesCount} orders`;
  }
}

export function formatJumpOrdersBtn(locale: Locale, salesCount: number): string {
  switch (locale) {
    case "zh": return `设为拐点 ${salesCount} 单`;
    case "es": return `Ir a ${salesCount} pedidos`;
    case "ja": return `分岐点 ${salesCount} 件へ`;
    case "de": return `Zu ${salesCount} Orders springen`;
    case "fr": return `Aller à ${salesCount} ventes`;
    case "pt": return `Ir para ${salesCount} vendas`;
    default: return `Jump to ${salesCount} orders`;
  }
}

export function formatCompareCrossoverText(
  locale: Locale,
  price: number,
  crossoverSales: number,
  crossoverGrossFormatted: string,
  lowWinnerName: string,
  highWinnerName: string
): string {
  switch (locale) {
    case "zh":
      return `客单价 $${price} 时，月销低于 ${crossoverSales} 单选 ${lowWinnerName} 更省；满 ${crossoverSales} 单（${crossoverGrossFormatted}/月）起 ${highWinnerName} 反超。`;
    case "es":
      return `A $${price}/pedido, ${lowWinnerName} gana por debajo de ${crossoverSales} pedidos/mes; ${highWinnerName} gana desde ${crossoverSales} pedidos/mes (${crossoverGrossFormatted}/mes).`;
    case "ja":
      return `単価 $${price} では月 ${crossoverSales} 件未満は ${lowWinnerName} がお得、${crossoverSales} 件（${crossoverGrossFormatted}/月）以上は ${highWinnerName} が逆転します。`;
    case "de":
      return `Bei $${price}/Order führt unter ${crossoverSales} Orders/Monat ${lowWinnerName}; ab ${crossoverSales} Orders/Monat (${crossoverGrossFormatted}/Monat) liegt ${highWinnerName} vorn.`;
    case "fr":
      return `À $${price}/vente, ${lowWinnerName} gagne sous ${crossoverSales} ventes/mois ; ${highWinnerName} prend l'avantage dès ${crossoverSales} ventes/mois (${crossoverGrossFormatted}/mois).`;
    case "pt":
      return `A $${price}/venda, ${lowWinnerName} vence abaixo de ${crossoverSales} vendas/mês; ${highWinnerName} vence a partir de ${crossoverSales} vendas/mês (${crossoverGrossFormatted}/mês).`;
    default:
      return `At $${price}/order, ${lowWinnerName} wins under ${crossoverSales} orders/mo; ${highWinnerName} wins from ${crossoverSales} orders/mo (${crossoverGrossFormatted}/mo) up.`;
  }
}

export function formatCompareNoCrossoverText(
  locale: Locale,
  price: number,
  winnerName: string
): string {
  switch (locale) {
    case "zh":
      return `在当前 $${price} 客单价与附加项设置下，无论低单量还是高单量均由 ${winnerName} 保持净到手领先（无交叉拐点）。`;
    case "es":
      return `Con $${price} y esta configuración, ${winnerName} lidera en cualquier volumen mensual (sin punto de cruce).`;
    case "ja":
      return `現在の単価 $${price} とオプション設定では、数量を問わず常に ${winnerName} が有利です（分岐点なし）。`;
    case "de":
      return `Bei $${price} und den gewählten Optionen führt ${winnerName} bei jedem Monatsvolumen (kein Schnittpunkt).`;
    case "fr":
      return `Avec ces réglages à $${price}, ${winnerName} reste devant quel que soit le volume mensuel (aucun croisement).`;
    case "pt":
      return `Com estes ajustes a $${price}, ${winnerName} lidera em qualquer volume mensal (sem cruzamento).`;
    default:
      return `Under current $${price} settings, ${winnerName} leads across every monthly order volume (no crossover).`;
  }
}

export function formatAltBreakEvenText(
  locale: Locale,
  crossoverSales: number,
  crossoverGrossFormatted: string
): string {
  switch (locale) {
    case "zh":
      return `盈亏拐点：满 ${crossoverSales} 单/月（${crossoverGrossFormatted}/月）起更省`;
    case "es":
      return `Equilibrio: más barato desde ${crossoverSales} pedidos/mes (${crossoverGrossFormatted}/mes)`;
    case "ja":
      return `損益分岐点：月 ${crossoverSales} 件（${crossoverGrossFormatted}/月）以上でお得`;
    case "de":
      return `Break-Even: günstiger ab ${crossoverSales} Orders/Monat (${crossoverGrossFormatted}/Monat)`;
    case "fr":
      return `Rentable à partir de ${crossoverSales} ventes/mois (${crossoverGrossFormatted}/mois)`;
    case "pt":
      return `Equilíbrio: mais barato a partir de ${crossoverSales} vendas/mês (${crossoverGrossFormatted}/mês)`;
    default:
      return `Break-even: cheaper from ${crossoverSales} orders/mo (${crossoverGrossFormatted}/mo)`;
  }
}

export function formatOpenOfficialPlatformPage(locale: Locale, platformName: string): string {
  switch (locale) {
    case "zh": return `查看 ${platformName} 官方定价页`;
    case "es": return `Ver tarifas oficiales de ${platformName}`;
    case "ja": return `${platformName} 公式料金ページへ`;
    case "de": return `Offizielle ${platformName}-Preise öffnen`;
    case "fr": return `Tarifs officiels de ${platformName}`;
    case "pt": return `Ver preços oficiais da ${platformName}`;
    default: return `Open Official ${platformName} Pricing`;
  }
}

export function formatTaxBannerText(
  locale: Locale,
  taxRatePct: number,
  taxPricingMode: "inclusive" | "exclusive",
  buyerPaysStr: string,
  taxPerSaleStr: string
): string {
  const t = UI_COPY[locale];
  const modeLabel = taxPricingMode === "inclusive" ? t.csvModeInclusive : t.csvModeExclusive;
  switch (locale) {
    case "zh":
      return `买家税率 ${taxRatePct}%（${modeLabel}）· 买家实付 ${buyerPaysStr}/单 · 税额 ${taxPerSaleStr}/单`;
    case "es":
      return `Impuesto comprador ${taxRatePct}% (${modeLabel}) · Paga ${buyerPaysStr} · Imp. ${taxPerSaleStr}/pedido`;
    case "ja":
      return `適用税率 ${taxRatePct}%（${modeLabel}）· 支払総額 ${buyerPaysStr}/件 · 税額 ${taxPerSaleStr}/件`;
    case "de":
      return `Steuer ${taxRatePct}% (${modeLabel}) · Käufer zahlt ${buyerPaysStr} · Steuer ${taxPerSaleStr}/Order`;
    case "fr":
      return `Taxe acheteur ${taxRatePct}% (${modeLabel}) · Payé ${buyerPaysStr} · Taxe ${taxPerSaleStr}/vente`;
    case "pt":
      return `Imposto ${taxRatePct}% (${modeLabel}) · Comprador paga ${buyerPaysStr} · Imp. ${taxPerSaleStr}/venda`;
    default:
      return `Buyer Tax ${taxRatePct}% (${taxPricingMode}) · Buyer pays ${buyerPaysStr} · Tax ${taxPerSaleStr}/order`;
  }
}

export function formatTaxModeNotice(
  locale: Locale,
  taxRatePct: number,
  mode: "inclusive" | "exclusive"
): string {
  if (mode === "inclusive") {
    switch (locale) {
      case "zh": return `标价内含 ${taxRatePct}% 买家税：税额先行扣缴，右侧净到手已扣除税额与手续费。`;
      case "es": return `${taxRatePct}% impuesto incluido: el IVA/impuesto se deduce antes del neto.`;
      case "ja": return `${taxRatePct}% 内税：価格から税額を差し引いた後に手取りと手数料を計算します。`;
      case "de": return `${taxRatePct} % inklusive Steuer: MwSt./Steuer wird vor Auszahlung abgezogen.`;
      case "fr": return `${taxRatePct} % TTC : la taxe est déduite avant calcul de votre net.`;
      case "pt": return `${taxRatePct}% com imposto incluso: o tributo é deduzido antes do repasse líquido.`;
      default: return `${taxRatePct}% tax-inclusive: VAT/sales tax deducted before net take-home.`;
    }
  }
  switch (locale) {
    case "zh": return `结账另加 ${taxRatePct}% 买家税：通道/MoR 按含税总额计费；MoR 自动代报，非 MoR 需自行申报。`;
    case "es": return `+${taxRatePct}% añadido al pago: las comisiones % se aplican al total con impuestos.`;
    case "ja": return `決済時に +${taxRatePct}% を外税加算：手数料は税込み決済総額に対して発生します。`;
    case "de": return `+${taxRatePct} % beim Checkout addiert: Prozentgebühren gelten auf den Bruttobetrag.`;
    case "fr": return `+${taxRatePct} % ajouté au paiement : les frais % s'appliquent sur le total TTC.`;
    case "pt": return `+${taxRatePct}% adicionado no checkout: taxas % incidem sobre o total com imposto.`;
    default: return `+${taxRatePct}% added at checkout: percentage fees apply on tax-inclusive total.`;
  }
}

export function formatCompareMorComplianceNote(
  locale: Locale,
  leftName: string,
  leftIsMoR: boolean,
  rightName: string,
  rightIsMoR: boolean,
  taxRatePct: number
): { prefix?: string; text: string } {
  if (leftIsMoR !== rightIsMoR) {
    const morName = leftIsMoR ? leftName : rightName;
    const nonMorName = leftIsMoR ? rightName : leftName;
    switch (locale) {
      case "zh":
        return {
          prefix: "税务合规差异提示：",
          text: `${morName} 为 MoR 平台会自动代收代缴 ${taxRatePct}% 买家税；而 ${nonMorName} 为非 MoR 平台，这笔税款需由卖家自行注册税号并申报缴纳。`,
        };
      case "es":
        return {
          prefix: "Diferencia fiscal: ",
          text: `${morName} actúa como MoR y declara el ${taxRatePct}% de impuesto automáticamente, mientras que ${nonMorName} deja el registro y declaración fiscal bajo tu responsabilidad.`,
        };
      case "ja":
        return {
          prefix: "税務対応の違い：",
          text: `${morName} は MoR のため ${taxRatePct}% の税金を自動納付しますが、${nonMorName} は非MoRのため販売者自身で申告・納税が必要です。`,
        };
      case "de":
        return {
          prefix: "Steuer-Hinweis: ",
          text: `${morName} agiert als MoR und führt die ${taxRatePct}% Steuer automatisch ab; bei ${nonMorName} müssen Sie Steuern selbst registrieren und melden.`,
        };
      case "fr":
        return {
          prefix: "Différence fiscale : ",
          text: `${morName} agit comme MoR et déclare automatiquement la taxe de ${taxRatePct}%, alors que ${nonMorName} vous laisse gérer la conformité fiscale.`,
        };
      case "pt":
        return {
          prefix: "Diferença fiscal: ",
          text: `${morName} atua como MoR e recolhe automaticamente os ${taxRatePct}% de imposto, enquanto na ${nonMorName} a declaração fica por sua conta.`,
        };
      default:
        return {
          prefix: "Tax Compliance Note: ",
          text: `${morName} acts as MoR and remits the ${taxRatePct}% buyer tax automatically, whereas ${nonMorName} leaves tax registration and filing to you.`,
        };
    }
  }
  if (leftIsMoR) {
    switch (locale) {
      case "zh": return { text: `两家均为 MoR 包税平台：${taxRatePct}% 买家税均由平台自动代收代缴，差异仅来自交易费与附加费。` };
      case "es": return { text: `Ambas son plataformas MoR: los dos declaran automáticamente el ${taxRatePct}% de impuestos.` };
      case "ja": return { text: `両社とも MoR プラットフォームです：${taxRatePct}% の税務処理はどちらも自動代行されます。` };
      case "de": return { text: `Beide Plattformen sind vollständige MoRs und führen die ${taxRatePct}% Käufersteuer automatisch ab.` };
      case "fr": return { text: `Les deux plateformes sont des MoR complets et déclarent automatiquement la taxe de ${taxRatePct}%.` };
      case "pt": return { text: `Ambas são MoRs completas e recolhem automaticamente o imposto de ${taxRatePct}%.` };
      default: return { text: `Both platforms are full MoRs and automatically remit the ${taxRatePct}% buyer tax.` };
    }
  }
  switch (locale) {
    case "zh": return { text: `两家均非 MoR 包税平台：${taxRatePct}% 买家税均需卖家自行申报缴纳。` };
    case "es": return { text: `Ninguna es MoR — eres responsable de declarar el ${taxRatePct}% de impuesto en ambas.` };
    case "ja": return { text: `両社とも非MoRです：${taxRatePct}% の税金はどちらも販売者による自己申告が必要です。` };
    case "de": return { text: `Keine der beiden Plattformen ist MoR — Sie müssen die ${taxRatePct}% Käufersteuer selbst abführen.` };
    case "fr": return { text: `Aucune n'est Merchant of Record — vous devez déclarer vous-même la taxe de ${taxRatePct}%.` };
    case "pt": return { text: `Nenhuma é Merchant of Record — você é responsável por declarar os ${taxRatePct}% em ambas.` };
    default: return { text: `Neither platform is a Merchant of Record — you are responsible for filing the ${taxRatePct}% buyer tax on both.` };
  }
}
