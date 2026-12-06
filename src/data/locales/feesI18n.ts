import type { FeeResult } from "../../lib/fees.ts";
import type { Locale } from "../../lib/locales.ts";
import {
  localizeBreakdownLabel as localizeBreakdownLabelZh,
  localizeNote as localizeNoteZh,
  localizeTierLabel as localizeTierLabelZh,
  localizeUpgradeTip as localizeUpgradeTipZh,
} from "../zhContent.ts";

export type NonDefaultI18nLocale = "es" | "ja" | "de" | "fr" | "pt";

interface LocalizedTaxLabels {
  name: string;
  short: string;
}

export const TAX_REGION_LOCALE: Record<string, Record<Locale, LocalizedTaxLabels>> = {
  NONE: {
    en: { name: "No Tax / B2B Reverse Charge", short: "0% Tax-Free" },
    zh: { name: "免税 / B2B 反向征税", short: "免税 0%" },
    es: { name: "Sin impuestos / Inversión sujeto pasivo B2B", short: "0 % Exento" },
    ja: { name: "非課税 / B2B リバースチャージ", short: "非課税 0%" },
    de: { name: "Steuerfrei / B2B Reverse Charge", short: "0 % Steuerfrei" },
    fr: { name: "Hors taxe / Autoliquidation B2B", short: "0 % Exonéré" },
    pt: { name: "Isento / Reverse Charge B2B", short: "0% Isento" },
  },
  US_AVG: {
    en: { name: "United States (Avg Sales Tax)", short: "US 7.5%" },
    zh: { name: "美国（平均销售税）", short: "美国 7.5%" },
    es: { name: "Estados Unidos (Sales Tax prom.)", short: "EE. UU. 7,5 %" },
    ja: { name: "アメリカ（平均売上税）", short: "米国 7.5%" },
    de: { name: "USA (Durchschnittliche Sales Tax)", short: "US 7,5 %" },
    fr: { name: "États-Unis (Sales Tax moy.)", short: "US 7,5 %" },
    pt: { name: "Estados Unidos (Sales Tax méd.)", short: "EUA 7,5%" },
  },
  EU_AVG: {
    en: { name: "European Union (Avg VAT)", short: "EU 21%" },
    zh: { name: "欧盟（平均 VAT）", short: "欧盟 21%" },
    es: { name: "Unión Europea (IVA prom.)", short: "UE 21 %" },
    ja: { name: "欧州連合（平均 VAT）", short: "EU 21%" },
    de: { name: "Europäische Union (MwSt.-Schnitt)", short: "EU 21 %" },
    fr: { name: "Union européenne (TVA moy.)", short: "UE 21 %" },
    pt: { name: "União Europeia (IVA méd.)", short: "UE 21%" },
  },
  UK: {
    en: { name: "United Kingdom (VAT)", short: "UK 20%" },
    zh: { name: "英国（标准 VAT）", short: "英国 20%" },
    es: { name: "Reino Unido (IVA)", short: "UK 20 %" },
    ja: { name: "イギリス（標準 VAT）", short: "英国 20%" },
    de: { name: "Vereinigtes Königreich (VAT)", short: "UK 20 %" },
    fr: { name: "Royaume-Uni (TVA)", short: "UK 20 %" },
    pt: { name: "Reino Unido (VAT)", short: "UK 20%" },
  },
  DE: {
    en: { name: "Germany (MwSt / VAT)", short: "DE 19%" },
    zh: { name: "德国（标准 VAT）", short: "德国 19%" },
    es: { name: "Alemania (MwSt / IVA)", short: "DE 19 %" },
    ja: { name: "ドイツ（標準 VAT）", short: "ドイツ 19%" },
    de: { name: "Deutschland (MwSt.)", short: "DE 19 %" },
    fr: { name: "Allemagne (TVA / MwSt.)", short: "DE 19 %" },
    pt: { name: "Alemanha (MwSt. / IVA)", short: "DE 19%" },
  },
  FR: {
    en: { name: "France (TVA / VAT)", short: "FR 20%" },
    zh: { name: "法国（标准 VAT）", short: "法国 20%" },
    es: { name: "Francia (TVA / IVA)", short: "FR 20 %" },
    ja: { name: "フランス（標準 TVA）", short: "仏 20%" },
    de: { name: "Frankreich (TVA / MwSt.)", short: "FR 20 %" },
    fr: { name: "France (TVA standard)", short: "FR 20 %" },
    pt: { name: "França (TVA / IVA)", short: "FR 20%" },
  },
  SE: {
    en: { name: "Sweden (Moms / VAT)", short: "SE 25%" },
    zh: { name: "瑞典（标准 VAT）", short: "瑞典 25%" },
    es: { name: "Suecia (Moms / IVA)", short: "SE 25 %" },
    ja: { name: "スウェーデン（標準 Moms / VAT）", short: "SE 25%" },
    de: { name: "Schweden (Moms / MwSt.)", short: "SE 25 %" },
    fr: { name: "Suède (Moms / TVA)", short: "SE 25 %" },
    pt: { name: "Suécia (Moms / IVA)", short: "SE 25%" },
  },
  CA: {
    en: { name: "Canada (Federal GST)", short: "CA 5%" },
    zh: { name: "加拿大（联邦 GST）", short: "加拿大 5%" },
    es: { name: "Canadá (GST federal)", short: "CA 5 %" },
    ja: { name: "カナダ（連邦 GST）", short: "カナダ 5%" },
    de: { name: "Kanada (Bundes-GST)", short: "CA 5 %" },
    fr: { name: "Canada (TPS fédérale)", short: "CA 5 %" },
    pt: { name: "Canadá (GST federal)", short: "CA 5%" },
  },
  AU: {
    en: { name: "Australia (GST)", short: "AU 10%" },
    zh: { name: "澳大利亚（GST）", short: "澳洲 10%" },
    es: { name: "Australia (GST)", short: "AU 10 %" },
    ja: { name: "オーストラリア（GST）", short: "豪州 10%" },
    de: { name: "Australien (GST)", short: "AU 10 %" },
    fr: { name: "Australie (GST)", short: "AU 10 %" },
    pt: { name: "Austrália (GST)", short: "AU 10%" },
  },
  JP: {
    en: { name: "Japan (Consumption Tax)", short: "JP 10%" },
    zh: { name: "日本（消费税 JCT）", short: "日本 10%" },
    es: { name: "Japón (Impuesto al consumo JCT)", short: "JP 10 %" },
    ja: { name: "日本（消費税 JCT）", short: "日本 10%" },
    de: { name: "Japan (Verbrauchssteuer JCT)", short: "JP 10 %" },
    fr: { name: "Japon (Taxe à la consommation JCT)", short: "JP 10 %" },
    pt: { name: "Japão (Imposto de consumo JCT)", short: "JP 10%" },
  },
  SG: {
    en: { name: "Singapore (GST)", short: "SG 9%" },
    zh: { name: "新加坡（GST）", short: "新加坡 9%" },
    es: { name: "Singapur (GST)", short: "SG 9 %" },
    ja: { name: "シンガポール（GST）", short: "SG 9%" },
    de: { name: "Singapur (GST)", short: "SG 9 %" },
    fr: { name: "Singapour (GST)", short: "SG 9 %" },
    pt: { name: "Singapura (GST)", short: "SG 9%" },
  },
  CH: {
    en: { name: "Switzerland (VAT)", short: "CH 8.1%" },
    zh: { name: "瑞士（标准 VAT）", short: "瑞士 8.1%" },
    es: { name: "Suiza (IVA)", short: "CH 8,1 %" },
    ja: { name: "スイス（標準 VAT）", short: "スイス 8.1%" },
    de: { name: "Schweiz (MwSt.)", short: "CH 8,1 %" },
    fr: { name: "Suisse (TVA)", short: "CH 8,1 %" },
    pt: { name: "Suíça (IVA)", short: "CH 8,1%" },
  },
};

export function getLocalizedTaxRegion(
  item: { code: string; nameEn: string; nameZh: string; shortEn: string; shortZh: string },
  locale: Locale
): LocalizedTaxLabels {
  if (locale === "en") return { name: item.nameEn, short: item.shortEn };
  if (locale === "zh") return { name: item.nameZh, short: item.shortZh };
  const entry = TAX_REGION_LOCALE[item.code]?.[locale];
  return entry ?? { name: item.nameEn, short: item.shortEn };
}

type LabelDict = {
  creemMorAllIn: (rate: string) => string;
  creemBankPayout: string;
  creemBankEstimate: string;
  creemUsdcPayout: string;
  dodoBaseMor: (rate: string) => string;
  intlPaymentSurcharge: (pct: string) => string;
  subUsageSurcharge: (pct: string) => string;
  paypalBnplSurcharge: (pct: string) => string;
  paddleMorAllIn: (rate: string) => string;
  paddleFxMargin: string;
  lsBaseMor: (rate: string) => string;
  intlCardSurcharge: string;
  paypalCheckoutSurcharge: string;
  subRenewalSurcharge: string;
  intlPayoutFx: string;
  polarPlan: (tier: string) => string;
  polarMorFee: (tier: string, rate: string) => string;
  gumroadDiscover: string;
  gumroadDirect: (rate: string) => string;
  gumroadTiered: string;
  stanPlan: (tier: string) => string;
  bmacFee: (rate: string) => string;
  stripePayout: string;
  intlBuyer: string;
  recurringMember: string;
  paypalProc: string;
  cardProc: string;
  intlCardEst: string;
  appleIosInApp: (pct: string) => string;
  substackFee: (rate: string) => string;
  stripeCardProc: string;
  stripeBilling07: string;
  stripeIntlCard: string;
  patreonFee: (tier: string, pct: string) => string;
  microProc: string;
  payProc: string;
  crossBorderEst: string;
  payhipPlan: (tier: string) => string;
  payhipTxFee: (tier: string, pct: string) => string;
  whopBaseCard: (rate: string) => string;
  radar3ds: string;
  currencyConv: string;
  whopBilling: string;
  whopTax: string;
  whopApp: string;
  kofiGoldPlan: (mo: string) => string;
  kofiStandard: string;
  kofiShop: string;
  stripeDomestic: (rate: string) => string;
  stripeBillingAdd: string;
  stripeTaxBasic: string;
  paypalAdvanced: string;
  paypalStandard: string;
  paypalCheckout: (rate: string) => string;
  paypalCrossBorder: string;
  paypalFxSpread: string;
  paypalFxEst: string;
  nonUsdFxEst: string;
  stripeAch: string;
  whopAch: string;
  cardShareSuffix: (pct: string) => string;
  paypalShareSuffix: (pct: string) => string;
  taxInclMor: (pct: string) => string;
  taxInclSelf: (pct: string) => string;
};

const LABEL_DICTS: Record<NonDefaultI18nLocale, LabelDict> = {
  es: {
    creemMorAllIn: (r) => `Tarifa todo incluido MoR de Creem (${r})`,
    creemBankPayout: "Comisión de retiro bancario Creem (1 %, mín. $7)",
    creemBankEstimate: "Estimación de retiro bancario Creem (1 %, mín. $7)",
    creemUsdcPayout: "Comisión de retiro USDC Polygon en Creem (2,0 %)",
    dodoBaseMor: (r) => `Tarifa base MoR de Dodo Payments (${r})`,
    intlPaymentSurcharge: (p) => `Recargo por pago internacional (${p})`,
    subUsageSurcharge: (p) => `Recargo por suscripción y uso (${p})`,
    paypalBnplSurcharge: (p) => `Recargo PayPal / BNPL (${p})`,
    paddleMorAllIn: (r) => `Tarifa todo incluido MoR de Paddle (${r})`,
    paddleFxMargin: "Margen estimado de cambio no-USD (~2,0 %)",
    lsBaseMor: (r) => `Tarifa base MoR de Lemon Squeezy (${r})`,
    intlCardSurcharge: "Recargo por tarjeta internacional (+1,5 %)",
    paypalCheckoutSurcharge: "Recargo por pago con PayPal (+1,5 %)",
    subRenewalSurcharge: "Recargo por renovación de suscripción (+0,5 %)",
    intlPayoutFx: "Estimación de cambio / retiro internacional (~1,5 %)",
    polarPlan: (t) => `Plan mensual Polar ${t}`,
    polarMorFee: (t, r) => `Tarifa MoR Polar ${t} ${r}`,
    gumroadDiscover: "Comisión marketplace Gumroad Discover (30 % todo incluido)",
    gumroadDirect: (r) => `Comisión directa Gumroad (${r})`,
    gumroadTiered: "Comisión escalonada Gumroad (10 % primeros $20k, 5 % resto + $0,50)",
    stanPlan: (t) => `Plan mensual Stan Store ${t}`,
    bmacFee: (r) => `Comisión plataforma Buy Me a Coffee (${r})`,
    stripePayout: "Comisión de retiro Stripe (+0,5 %)",
    intlBuyer: "Recargo por comprador internacional (+1,0 %)",
    recurringMember: "Recargo por membresía recurrente (+0,5 %)",
    paypalProc: "Procesamiento PayPal (3,49 % + $0,49)",
    cardProc: "Procesamiento con tarjeta (2,9 % + $0,30)",
    intlCardEst: "Estimación de recargo tarjeta internacional (+1,5 %)",
    appleIosInApp: (p) => `Comisión compra integrada Apple iOS ${p}`,
    substackFee: (r) => `Comisión plataforma Substack (${r})`,
    stripeCardProc: "Procesamiento tarjeta Stripe (2,9 % + $0,30)",
    stripeBilling07: "Tarifa recurrente Stripe Billing (0,7 %)",
    stripeIntlCard: "Recargo tarjeta internacional Stripe (+1,5 %)",
    patreonFee: (t, p) => `Comisión Patreon ${t} ${p}`,
    microProc: "Micropago Legacy (5 % + $0,10 si ≤ $3)",
    payProc: "Procesamiento de pago (2,9 % + $0,30)",
    crossBorderEst: "Estimación recargo transfronterizo / divisa (+1,5 %)",
    payhipPlan: (t) => `Plan mensual Payhip ${t}`,
    payhipTxFee: (t, p) => `Comisión de transacción Payhip ${t} ${p}`,
    whopBaseCard: (r) => `Procesamiento base con tarjeta Whop (${r})`,
    radar3ds: "Antifraude Radar ($0,07) + 3DS ($0,03)",
    currencyConv: "Comisión por conversión de divisa (+1,0 %)",
    whopBilling: "Suite de suscripción Whop Billing (+0,5 %)",
    whopTax: "Extra de cálculo y remisión fiscal (+2,0 %)",
    whopApp: "Comisión por app comunitaria cerrada (+3,0 %)",
    kofiGoldPlan: (m) => `Plan mensual Ko-fi Gold ($${m}/mes)`,
    kofiStandard: "Comisión Standard/Contributor Ko-fi (5 % en todo)",
    kofiShop: "Comisión Tienda / Membresías Ko-fi (5 %)",
    stripeDomestic: (r) => `Tarifa tarjeta local EE. UU. Stripe (${r})`,
    stripeBillingAdd: "Tarifa recurrente Stripe Billing (+0,7 %)",
    stripeTaxBasic: "Stripe Tax Basic (+0,5 %)",
    paypalAdvanced: "PayPal Advanced Card Checkout (2,89 % + $0,29)",
    paypalStandard: "Procesamiento estándar de tarjeta PayPal (2,99 % + $0,49)",
    paypalCheckout: (r) => `Tarifa comercial PayPal Checkout (${r})`,
    paypalCrossBorder: "Recargo transfronterizo PayPal (+1,5 %)",
    paypalFxSpread: "Margen de conversión de divisa PayPal (~3,5 %)",
    paypalFxEst: "Estimación cambio de divisa PayPal (~3,0 %)",
    nonUsdFxEst: "Estimación FX por retiro no-USD (+1,0 %)",
    stripeAch: "Débito directo ACH EE. UU. Stripe (0,8 %, tope $5)",
    whopAch: "Débito directo ACH EE. UU. Whop (0,8 %, tope $5)",
    cardShareSuffix: (p) => ` [${p} % tarjeta]`,
    paypalShareSuffix: (p) => ` [${p} % PayPal]`,
    taxInclMor: (p) => `IVA / Impuesto comprador (${p} % incl., remitido por MoR)`,
    taxInclSelf: (p) => `IVA / Impuesto comprador (${p} % incl., autogestionado)`,
  },

  ja: {
    creemMorAllIn: (r) => `Creem MoR オールイン手数料 (${r})`,
    creemBankPayout: "Creem 銀行出金手数料 (1%、最低 $7)",
    creemBankEstimate: "Creem 銀行出金手数料の試算 (1%、最低 $7)",
    creemUsdcPayout: "Creem USDC Polygon 出金手数料 (2.0%)",
    dodoBaseMor: (r) => `Dodo Payments 基本 MoR 手数料 (${r})`,
    intlPaymentSurcharge: (p) => `海外決済追加手数料 (${p})`,
    subUsageSurcharge: (p) => `サブスク・従量課金追加料 (${p})`,
    paypalBnplSurcharge: (p) => `PayPal / 後払い (BNPL) 追加料 (${p})`,
    paddleMorAllIn: (r) => `Paddle MoR オールイン手数料 (${r})`,
    paddleFxMargin: "非USD出金の為替スプレッド試算 (約 2.0%)",
    lsBaseMor: (r) => `Lemon Squeezy 基本 MoR 手数料 (${r})`,
    intlCardSurcharge: "海外カード追加手数料 (+1.5%)",
    paypalCheckoutSurcharge: "PayPal 決済追加手数料 (+1.5%)",
    subRenewalSurcharge: "サブスク更新追加手数料 (+0.5%)",
    intlPayoutFx: "国際出金 / 為替コスト試算 (約 1.5%)",
    polarPlan: (t) => `Polar ${t} 月額プラン`,
    polarMorFee: (t, r) => `Polar ${t} MoR 手数料 ${r}`,
    gumroadDiscover: "Gumroad Discover マーケット手数料 (30% 一律)",
    gumroadDirect: (r) => `Gumroad 直販プラットフォーム手数料 (${r})`,
    gumroadTiered: "Gumroad 段階手数料 ($20kまで10%、超過分5% + $0.50)",
    stanPlan: (t) => `Stan Store ${t} 月額プラン`,
    bmacFee: (r) => `Buy Me a Coffee プラットフォーム手数料 (${r})`,
    stripePayout: "Stripe 出金処理手数料 (+0.5%)",
    intlBuyer: "海外購入者追加手数料 (+1.0%)",
    recurringMember: "継続メンバーシップ手数料 (+0.5%)",
    paypalProc: "PayPal 決済手数料 (3.49% + $0.49)",
    cardProc: "カード決済手数料 (2.9% + $0.30)",
    intlCardEst: "海外カード追加料試算 (+1.5%)",
    appleIosInApp: (p) => `Apple iOS アプリ内課金手数料 ${p}`,
    substackFee: (r) => `Substack プラットフォーム手数料 (${r})`,
    stripeCardProc: "Stripe カード決済手数料 (2.9% + $0.30)",
    stripeBilling07: "Stripe Billing 継続課金手数料 (0.7%)",
    stripeIntlCard: "Stripe 海外カード追加手数料 (+1.5%)",
    patreonFee: (t, p) => `Patreon ${t} 手数料 ${p}`,
    microProc: "旧プラン少額決済手数料 ($3以下は 5% + $0.10)",
    payProc: "決済処理手数料 (2.9% + $0.30)",
    crossBorderEst: "越境・通貨追加手数料の試算 (+1.5%)",
    payhipPlan: (t) => `Payhip ${t} 月額プラン`,
    payhipTxFee: (t, p) => `Payhip ${t} 取引手数料 ${p}`,
    whopBaseCard: (r) => `Whop 基本カード処理手数料 (${r})`,
    radar3ds: "Radar 不正対策 ($0.07) + 3DS ($0.03)",
    currencyConv: "通貨換算手数料 (+1.0%)",
    whopBilling: "Whop サブスク課金スイート (+0.5%)",
    whopTax: "税計算・納付代行アドオン (+2.0%)",
    whopApp: "限定コミュニティアプリ手数料 (+3.0%)",
    kofiGoldPlan: (m) => `Ko-fi Gold 月額プラン ($${m}/月)`,
    kofiStandard: "Ko-fi Standard/Contributor 手数料 (全額 5%)",
    kofiShop: "Ko-fi ショップ / メンバーシップ手数料 (5%)",
    stripeDomestic: (r) => `Stripe 米国内カード手数料 (${r})`,
    stripeBillingAdd: "Stripe Billing 継続課金手数料 (+0.7%)",
    stripeTaxBasic: "Stripe Tax Basic (+0.5%)",
    paypalAdvanced: "PayPal Advanced カード決済 (2.89% + $0.29)",
    paypalStandard: "PayPal 標準カード処理 (2.99% + $0.49)",
    paypalCheckout: (r) => `PayPal Checkout 商用手数料 (${r})`,
    paypalCrossBorder: "PayPal 越境取引追加手数料 (+1.5%)",
    paypalFxSpread: "PayPal 通貨換算スプレッド (約 3.5%)",
    paypalFxEst: "PayPal 通貨換算試算 (約 3.0%)",
    nonUsdFxEst: "非USD出金の為替スプレッド試算 (+1.0%)",
    stripeAch: "Stripe 米国 ACH 口座振替 (0.8%、上限 $5)",
    whopAch: "Whop 米国 ACH 口座振替 (0.8%、上限 $5)",
    cardShareSuffix: (p) => ` [カード ${p}%]`,
    paypalShareSuffix: (p) => ` [PayPal ${p}%]`,
    taxInclMor: (p) => `購入者 VAT / 消費税 (税込 ${p}%、MoR 自動納付)`,
    taxInclSelf: (p) => `購入者 VAT / 消費税 (税込 ${p}%、自己申告)`,
  },

  de: {
    creemMorAllIn: (r) => `Creem MoR All-in-Gebühr (${r})`,
    creemBankPayout: "Creem Bankauszahlungsgebühr (1 %, min. $7)",
    creemBankEstimate: "Creem Bankauszahlung geschätzt (1 %, min. $7)",
    creemUsdcPayout: "Creem USDC Polygon Auszahlung (2,0 %)",
    dodoBaseMor: (r) => `Dodo Payments Basis-MoR-Gebühr (${r})`,
    intlPaymentSurcharge: (p) => `Auslandszahlungs-Aufschlag (${p})`,
    subUsageSurcharge: (p) => `Abo- & Nutzungs-Aufschlag (${p})`,
    paypalBnplSurcharge: (p) => `PayPal / BNPL Aufschlag (${p})`,
    paddleMorAllIn: (r) => `Paddle MoR All-in-Gebühr (${r})`,
    paddleFxMargin: "Geschätzte Nicht-USD-FX-Spanne (~2,0 %)",
    lsBaseMor: (r) => `Lemon Squeezy Basis-MoR-Gebühr (${r})`,
    intlCardSurcharge: "Auslandskarten-Aufschlag (+1,5 %)",
    paypalCheckoutSurcharge: "PayPal-Checkout-Aufschlag (+1,5 %)",
    subRenewalSurcharge: "Abo-Verlängerungsaufschlag (+0,5 %)",
    intlPayoutFx: "Auslandsauszahlung / FX geschätzt (~1,5 %)",
    polarPlan: (t) => `Polar ${t} Monatspaket`,
    polarMorFee: (t, r) => `Polar ${t} MoR-Gebühr ${r}`,
    gumroadDiscover: "Gumroad Discover Marktplatzgebühr (30 % all-in)",
    gumroadDirect: (r) => `Gumroad Direkt-Plattformgebühr (${r})`,
    gumroadTiered: "Gumroad Staffelgebühr (10 % bis $20k, darüber 5 % + $0,50)",
    stanPlan: (t) => `Stan Store ${t} Monatspaket`,
    bmacFee: (r) => `Buy Me a Coffee Plattformgebühr (${r})`,
    stripePayout: "Stripe Auszahlungsgebühr (+0,5 %)",
    intlBuyer: "Ausländische Käufergebühr (+1,0 %)",
    recurringMember: "Wiederkehrende Mitgliedschaft (+0,5 %)",
    paypalProc: "PayPal-Abwicklung (3,49 % + $0,49)",
    cardProc: "Kartenabwicklung (2,9 % + $0,30)",
    intlCardEst: "Auslandskarten-Schätzung (+1,5 %)",
    appleIosInApp: (p) => `Apple iOS In-App-Kaufgebühr ${p}`,
    substackFee: (r) => `Substack Plattformgebühr (${r})`,
    stripeCardProc: "Stripe Kartenabwicklung (2,9 % + $0,30)",
    stripeBilling07: "Stripe Billing Abo-Gebühr (0,7 %)",
    stripeIntlCard: "Stripe Auslandskarten-Aufschlag (+1,5 %)",
    patreonFee: (t, p) => `Patreon ${t} Gebühr ${p}`,
    microProc: "Legacy-Mikrozahlung (5 % + $0,10 bei ≤ $3)",
    payProc: "Zahlungsabwicklung (2,9 % + $0,30)",
    crossBorderEst: "Grenzüberschreitender Aufschlag (~1,5 %)",
    payhipPlan: (t) => `Payhip ${t} Monatspaket`,
    payhipTxFee: (t, p) => `Payhip ${t} Transaktionsgebühr ${p}`,
    whopBaseCard: (r) => `Whop Basis-Kartengebühr (${r})`,
    radar3ds: "Radar Betrugsschutz ($0,07) + 3DS ($0,03)",
    currencyConv: "Währungsumrechnung (+1,0 %)",
    whopBilling: "Whop Billing / Abo-Suite (+0,5 %)",
    whopTax: "Steuer- & Abführungs-Add-on (+2,0 %)",
    whopApp: "Community-App-Gebühr (+3,0 %)",
    kofiGoldPlan: (m) => `Ko-fi Gold Monatspaket ($${m}/Monat)`,
    kofiStandard: "Ko-fi Standard/Contributor-Gebühr (5 % auf alles)",
    kofiShop: "Ko-fi Shop- / Abo-Gebühr (5 %)",
    stripeDomestic: (r) => `Stripe US-Inlandskarte (${r})`,
    stripeBillingAdd: "Stripe Billing Abo-Gebühr (+0,7 %)",
    stripeTaxBasic: "Stripe Tax Basic (+0,5 %)",
    paypalAdvanced: "PayPal Advanced Kartenzahlung (2,89 % + $0,29)",
    paypalStandard: "PayPal Standard-Kartenabwicklung (2,99 % + $0,49)",
    paypalCheckout: (r) => `PayPal Checkout Händlergebühr (${r})`,
    paypalCrossBorder: "PayPal Grenzüberschreitend (+1,5 %)",
    paypalFxSpread: "PayPal Währungsspanne (~3,5 %)",
    paypalFxEst: "PayPal Währungsschätzung (~3,0 %)",
    nonUsdFxEst: "Nicht-USD-Auszahlung FX geschätzt (+1,0 %)",
    stripeAch: "Stripe US ACH Lastschrift (0,8 %, max. $5)",
    whopAch: "Whop US ACH Lastschrift (0,8 %, max. $5)",
    cardShareSuffix: (p) => ` [${p} % Karte]`,
    paypalShareSuffix: (p) => ` [${p} % PayPal]`,
    taxInclMor: (p) => `Käufer-MwSt. (${p} % inkl., durch MoR abgeführt)`,
    taxInclSelf: (p) => `Käufer-MwSt. (${p} % inkl., Eigenabführung)`,
  },

  fr: {
    creemMorAllIn: (r) => `Frais tout compris MoR Creem (${r})`,
    creemBankPayout: "Frais de virement bancaire Creem (1 %, min. 7 $)",
    creemBankEstimate: "Estimation virement bancaire Creem (1 %, min. 7 $)",
    creemUsdcPayout: "Frais de retrait USDC Polygon Creem (2,0 %)",
    dodoBaseMor: (r) => `Frais de base MoR Dodo Payments (${r})`,
    intlPaymentSurcharge: (p) => `Supplément paiement international (${p})`,
    subUsageSurcharge: (p) => `Supplément abonnement & usage (${p})`,
    paypalBnplSurcharge: (p) => `Supplément PayPal / BNPL (${p})`,
    paddleMorAllIn: (r) => `Frais tout compris MoR Paddle (${r})`,
    paddleFxMargin: "Marge estimée de change hors USD (~2,0 %)",
    lsBaseMor: (r) => `Frais de base MoR Lemon Squeezy (${r})`,
    intlCardSurcharge: "Supplément carte internationale (+1,5 %)",
    paypalCheckoutSurcharge: "Supplément paiement PayPal (+1,5 %)",
    subRenewalSurcharge: "Supplément renouvellement abonnement (+0,5 %)",
    intlPayoutFx: "Estimation retrait / change international (~1,5 %)",
    polarPlan: (t) => `Forfait mensuel Polar ${t}`,
    polarMorFee: (t, r) => `Frais MoR Polar ${t} ${r}`,
    gumroadDiscover: "Commission marketplace Gumroad Discover (30 % tout inclus)",
    gumroadDirect: (r) => `Commission directe Gumroad (${r})`,
    gumroadTiered: "Commission dégressive Gumroad (10 % jusqu'à 20 k$, 5 % au-delà + 0,50 $)",
    stanPlan: (t) => `Forfait mensuel Stan Store ${t}`,
    bmacFee: (r) => `Commission plateforme Buy Me a Coffee (${r})`,
    stripePayout: "Frais de virement Stripe (+0,5 %)",
    intlBuyer: "Frais acheteur international (+1,0 %)",
    recurringMember: "Frais d'adhésion récurrente (+0,5 %)",
    paypalProc: "Traitement PayPal (3,49 % + 0,49 $)",
    cardProc: "Traitement carte (2,9 % + 0,30 $)",
    intlCardEst: "Estimation carte internationale (+1,5 %)",
    appleIosInApp: (p) => `Commission achat intégré Apple iOS ${p}`,
    substackFee: (r) => `Commission plateforme Substack (${r})`,
    stripeCardProc: "Traitement carte Stripe (2,9 % + 0,30 $)",
    stripeBilling07: "Frais récurrents Stripe Billing (0,7 %)",
    stripeIntlCard: "Supplément carte internationale Stripe (+1,5 %)",
    patreonFee: (t, p) => `Commission Patreon ${t} ${p}`,
    microProc: "Micropaiement Legacy (5 % + 0,10 $ si ≤ 3 $)",
    payProc: "Traitement paiement (2,9 % + 0,30 $)",
    crossBorderEst: "Estimation supplément transfrontalier / devise (+1,5 %)",
    payhipPlan: (t) => `Forfait mensuel Payhip ${t}`,
    payhipTxFee: (t, p) => `Commission de transaction Payhip ${t} ${p}`,
    whopBaseCard: (r) => `Traitement carte de base Whop (${r})`,
    radar3ds: "Antifraude Radar (0,07 $) + 3DS (0,03 $)",
    currencyConv: "Frais de conversion de devise (+1,0 %)",
    whopBilling: "Suite abonnement Whop Billing (+0,5 %)",
    whopTax: "Option calcul & remise TVA (+2,0 %)",
    whopApp: "Frais d'app communautaire fermée (+3,0 %)",
    kofiGoldPlan: (m) => `Forfait mensuel Ko-fi Gold (${m} $/mois)`,
    kofiStandard: "Commission Ko-fi Standard/Contributor (5 % sur tout)",
    kofiShop: "Commission Boutique / Abonnements Ko-fi (5 %)",
    stripeDomestic: (r) => `Frais carte nationale US Stripe (${r})`,
    stripeBillingAdd: "Frais récurrents Stripe Billing (+0,7 %)",
    stripeTaxBasic: "Stripe Tax Basic (+0,5 %)",
    paypalAdvanced: "PayPal Advanced Card Checkout (2,89 % + 0,29 $)",
    paypalStandard: "Traitement carte standard PayPal (2,99 % + 0,49 $)",
    paypalCheckout: (r) => `Tarif commercial PayPal Checkout (${r})`,
    paypalCrossBorder: "Supplément transfrontalier PayPal (+1,5 %)",
    paypalFxSpread: "Marge de conversion de devise PayPal (~3,5 %)",
    paypalFxEst: "Estimation change PayPal (~3,0 %)",
    nonUsdFxEst: "Estimation change FX hors USD (+1,0 %)",
    stripeAch: "Prélèvement ACH US Stripe (0,8 %, plafond 5 $)",
    whopAch: "Prélèvement ACH US Whop (0,8 %, plafond 5 $)",
    cardShareSuffix: (p) => ` [${p} % carte]`,
    paypalShareSuffix: (p) => ` [${p} % PayPal]`,
    taxInclMor: (p) => `TVA acheteur (${p} % TTC, reversée par MoR)`,
    taxInclSelf: (p) => `TVA acheteur (${p} % TTC, auto-déclarée)`,
  },

  pt: {
    creemMorAllIn: (r) => `Taxa tudo-incluso MoR Creem (${r})`,
    creemBankPayout: "Taxa de saque bancário Creem (1%, mín. $7)",
    creemBankEstimate: "Estimativa de saque bancário Creem (1%, mín. $7)",
    creemUsdcPayout: "Taxa de saque USDC Polygon Creem (2,0%)",
    dodoBaseMor: (r) => `Taxa base MoR Dodo Payments (${r})`,
    intlPaymentSurcharge: (p) => `Adicional pagamento internacional (${p})`,
    subUsageSurcharge: (p) => `Adicional assinatura e uso (${p})`,
    paypalBnplSurcharge: (p) => `Adicional PayPal / BNPL (${p})`,
    paddleMorAllIn: (r) => `Taxa tudo-incluso MoR Paddle (${r})`,
    paddleFxMargin: "Spread cambial estimado não-USD (~2,0%)",
    lsBaseMor: (r) => `Taxa base MoR Lemon Squeezy (${r})`,
    intlCardSurcharge: "Adicional cartão internacional (+1,5%)",
    paypalCheckoutSurcharge: "Adicional checkout PayPal (+1,5%)",
    subRenewalSurcharge: "Adicional renovação de assinatura (+0,5%)",
    intlPayoutFx: "Estimativa câmbio / saque internacional (~1,5%)",
    polarPlan: (t) => `Plano mensal Polar ${t}`,
    polarMorFee: (t, r) => `Taxa MoR Polar ${t} ${r}`,
    gumroadDiscover: "Taxa marketplace Gumroad Discover (30% tudo incluso)",
    gumroadDirect: (r) => `Taxa direta da plataforma Gumroad (${r})`,
    gumroadTiered: "Taxa escalonada Gumroad (10% até $20k, 5% acima + $0,50)",
    stanPlan: (t) => `Plano mensal Stan Store ${t}`,
    bmacFee: (r) => `Taxa da plataforma Buy Me a Coffee (${r})`,
    stripePayout: "Taxa de repasse Stripe (+0,5%)",
    intlBuyer: "Adicional comprador internacional (+1,0%)",
    recurringMember: "Taxa de assinatura recorrente (+0,5%)",
    paypalProc: "Processamento PayPal (3,49% + $0,49)",
    cardProc: "Processamento cartão (2,9% + $0,30)",
    intlCardEst: "Estimativa cartão internacional (+1,5%)",
    appleIosInApp: (p) => `Taxa compra no app Apple iOS ${p}`,
    substackFee: (r) => `Taxa da plataforma Substack (${r})`,
    stripeCardProc: "Processamento cartão Stripe (2,9% + $0,30)",
    stripeBilling07: "Taxa recorrente Stripe Billing (0,7%)",
    stripeIntlCard: "Adicional cartão internacional Stripe (+1,5%)",
    patreonFee: (t, p) => `Taxa Patreon ${t} ${p}`,
    microProc: "Micropagamento Legacy (5% + $0,10 se ≤ $3)",
    payProc: "Processamento de pagamento (2,9% + $0,30)",
    crossBorderEst: "Estimativa adicional internacional / moeda (+1,5%)",
    payhipPlan: (t) => `Plano mensal Payhip ${t}`,
    payhipTxFee: (t, p) => `Taxa de transação Payhip ${t} ${p}`,
    whopBaseCard: (r) => `Processamento base de cartão Whop (${r})`,
    radar3ds: "Antifraude Radar ($0,07) + 3DS ($0,03)",
    currencyConv: "Taxa de conversão de moeda (+1,0%)",
    whopBilling: "Suíte de assinatura Whop Billing (+0,5%)",
    whopTax: "Adicional de cálculo e repasse fiscal (+2,0%)",
    whopApp: "Taxa de app de comunidade (+3,0%)",
    kofiGoldPlan: (m) => `Plano mensal Ko-fi Gold ($${m}/mês)`,
    kofiStandard: "Taxa Ko-fi Standard/Contributor (5% em tudo)",
    kofiShop: "Taxa Loja / Assinaturas Ko-fi (5%)",
    stripeDomestic: (r) => `Taxa cartão local EUA Stripe (${r})`,
    stripeBillingAdd: "Taxa recorrente Stripe Billing (+0,7%)",
    stripeTaxBasic: "Stripe Tax Basic (+0,5%)",
    paypalAdvanced: "PayPal Advanced Card Checkout (2,89% + $0,29)",
    paypalStandard: "Processamento padrão de cartão PayPal (2,99% + $0,49)",
    paypalCheckout: (r) => `Tarifa comercial PayPal Checkout (${r})`,
    paypalCrossBorder: "Adicional internacional PayPal (+1,5%)",
    paypalFxSpread: "Spread cambial PayPal (~3,5%)",
    paypalFxEst: "Estimativa câmbio PayPal (~3,0%)",
    nonUsdFxEst: "Estimativa FX saque não-USD (+1,0%)",
    stripeAch: "Débito direto ACH EUA Stripe (0,8%, teto $5)",
    whopAch: "Débito direto ACH EUA Whop (0,8%, teto $5)",
    cardShareSuffix: (p) => ` [${p}% cartão]`,
    paypalShareSuffix: (p) => ` [${p}% PayPal]`,
    taxInclMor: (p) => `Imposto / IVA comprador (${p}% incl., recolhido pelo MoR)`,
    taxInclSelf: (p) => `Imposto / IVA comprador (${p}% incl., autogerido)`,
  },
};

export function localizeBreakdownLabel(label: string, locale: Locale): string {
  if (locale === "en") return label;
  if (locale === "zh") {
    return localizeBreakdownLabelZh(
      label.replace(/^Ko-fi Gold monthly plan \(\$(\d+)\/mo\)$/, "Ko-fi Gold 套餐月费 ($$$1/月)"),
      "zh"
    );
  }
  const d = LABEL_DICTS[locale];

  // Extract mixed suffix first if present
  let core = label;
  let suffix = "";
  const cardMix = core.match(/^(.*?) \[(\d+)% card\]$/);
  if (cardMix) {
    core = cardMix[1];
    suffix = d.cardShareSuffix(cardMix[2]);
  } else {
    const ppMix = core.match(/^(.*?) \[(\d+)% PayPal\]$/);
    if (ppMix) {
      core = ppMix[1];
      suffix = d.paypalShareSuffix(ppMix[2]);
    }
  }

  let translated = core;
  let m: RegExpMatchArray | null = null;

  if ((m = core.match(/^Creem MoR all-in fee \((.+)\)$/))) translated = d.creemMorAllIn(m[1]);
  else if (core === "Creem bank payout fee (1%, $7 min)") translated = d.creemBankPayout;
  else if (core === "Creem bank payout estimate (1%, $7 min)") translated = d.creemBankEstimate;
  else if (core === "Creem USDC Polygon payout fee (2.0%)") translated = d.creemUsdcPayout;
  else if ((m = core.match(/^Dodo Payments base MoR fee \((.+)\)$/))) translated = d.dodoBaseMor(m[1]);
  else if ((m = core.match(/^International payment surcharge \((.+)\)$/))) translated = d.intlPaymentSurcharge(m[1]);
  else if ((m = core.match(/^Subscription & usage billing surcharge \((.+)\)$/))) translated = d.subUsageSurcharge(m[1]);
  else if ((m = core.match(/^PayPal \/ BNPL surcharge \((.+)\)$/))) translated = d.paypalBnplSurcharge(m[1]);
  else if ((m = core.match(/^Paddle MoR all-in fee \((.+)\)$/))) translated = d.paddleMorAllIn(m[1]);
  else if (core === "Estimated non-USD FX payout margin (~2.0%)") translated = d.paddleFxMargin;
  else if ((m = core.match(/^Lemon Squeezy base MoR fee \((.+)\)$/))) translated = d.lsBaseMor(m[1]);
  else if (core === "International card surcharge (+1.5%)") translated = d.intlCardSurcharge;
  else if (core === "PayPal checkout surcharge (+1.5%)") translated = d.paypalCheckoutSurcharge;
  else if (core === "Subscription renewal surcharge (+0.5%)") translated = d.subRenewalSurcharge;
  else if (core === "International payout / FX estimate (~1.5%)") translated = d.intlPayoutFx;
  else if ((m = core.match(/^Polar (\w+) monthly plan$/))) translated = d.polarPlan(m[1]);
  else if ((m = core.match(/^Polar (\w+) MoR fee (.+)$/))) translated = d.polarMorFee(m[1], m[2]);
  else if (core === "Gumroad Discover marketplace fee (30% all-in)") translated = d.gumroadDiscover;
  else if ((m = core.match(/^Gumroad direct platform fee \((.+)\)$/))) translated = d.gumroadDirect(m[1]);
  else if (core === "Gumroad direct tiered fee (10% first $20k, 5% above + $0.50)") translated = d.gumroadTiered;
  else if ((m = core.match(/^Stan Store (.+) monthly plan$/))) translated = d.stanPlan(m[1]);
  else if ((m = core.match(/^Buy Me a Coffee platform fee \((.+)\)$/))) translated = d.bmacFee(m[1]);
  else if (core === "Stripe payout processing (+0.5%)") translated = d.stripePayout;
  else if (core === "International buyer fee (+1.0%)") translated = d.intlBuyer;
  else if (core === "Recurring membership fee (+0.5%)") translated = d.recurringMember;
  else if (core === "PayPal processing (3.49% + $0.49)") translated = d.paypalProc;
  else if (core === "Card processing (2.9% + $0.30)") translated = d.cardProc;
  else if (core === "International card fee estimate (+1.5%)") translated = d.intlCardEst;
  else if ((m = core.match(/^Apple iOS in-app purchase fee (.+)$/))) translated = d.appleIosInApp(m[1]);
  else if ((m = core.match(/^Apple iOS in-app fee (.+)$/))) translated = d.appleIosInApp(m[1]);
  else if ((m = core.match(/^Substack platform fee \((.+)\)$/))) translated = d.substackFee(m[1]);
  else if (core === "Stripe card processing (2.9% + $0.30)") translated = d.stripeCardProc;
  else if (core === "Stripe Billing recurring fee (0.7%)") translated = d.stripeBilling07;
  else if (core === "Stripe international card surcharge (+1.5%)") translated = d.stripeIntlCard;
  else if ((m = core.match(/^Patreon (.+) fee (.+)$/))) translated = d.patreonFee(m[1], m[2]);
  else if (core === "Legacy micropayment processing (5% + $0.10 for pledges ≤ $3)") translated = d.microProc;
  else if (core === "Payment processing (2.9% + $0.30)") translated = d.payProc;
  else if (core === "Cross-border / currency surcharge estimate (+1.5%)") translated = d.crossBorderEst;
  else if ((m = core.match(/^Payhip (\w+) monthly plan$/))) translated = d.payhipPlan(m[1]);
  else if ((m = core.match(/^Payhip (.+) transaction fee (.+)$/))) translated = d.payhipTxFee(m[1], m[2]);
  else if ((m = core.match(/^Whop base card processing \((.+)\)$/))) translated = d.whopBaseCard(m[1]);
  else if (core === "Radar fraud ($0.07) + 3DS ($0.03)") translated = d.radar3ds;
  else if (core === "Currency conversion fee (+1.0%)") translated = d.currencyConv;
  else if (core === "Whop Billing / subscription suite (+0.5%)") translated = d.whopBilling;
  else if (core === "Tax & remittance add-on (+2.0%)") translated = d.whopTax;
  else if (core === "Gated community app fee (+3.0%)") translated = d.whopApp;
  else if ((m = core.match(/^Ko-fi Gold monthly plan \(\$(\d+)\/mo\)$/))) translated = d.kofiGoldPlan(m[1]);
  else if (core === "Ko-fi Standard/Contributor fee (5% on all)") translated = d.kofiStandard;
  else if (core === "Ko-fi Shop / Membership fee (5%)") translated = d.kofiShop;
  else if ((m = core.match(/^Stripe domestic card fee \((.+)\)$/))) translated = d.stripeDomestic(m[1]);
  else if (core === "Stripe Billing recurring fee (+0.7%)") translated = d.stripeBillingAdd;
  else if (core === "Stripe Tax Basic (+0.5%)") translated = d.stripeTaxBasic;
  else if (core === "PayPal Advanced Card Checkout (2.89% + $0.29)") translated = d.paypalAdvanced;
  else if (core === "PayPal Standard Card Processing (2.99% + $0.49)") translated = d.paypalStandard;
  else if ((m = core.match(/^PayPal Checkout commercial fee \((.+)\)$/))) translated = d.paypalCheckout(m[1]);
  else if (core === "PayPal cross-border surcharge (+1.5%)") translated = d.paypalCrossBorder;
  else if (core === "PayPal currency conversion spread (~3.5%)") translated = d.paypalFxSpread;
  else if (core === "PayPal currency conversion estimate (~3.0%)") translated = d.paypalFxEst;
  else if (core === "Non-USD payout FX estimate (+1.0%)") translated = d.nonUsdFxEst;
  else if (core === "Stripe US ACH Direct Debit (0.8%, $5 cap)") translated = d.stripeAch;
  else if (core === "Whop US ACH Direct Debit (0.8%, $5 cap)") translated = d.whopAch;
  else if ((m = core.match(/^Buyer VAT \/ Sales Tax \(([\d.]+)% incl\., MoR auto-remitted\)$/)))
    translated = d.taxInclMor(m[1]);
  else if ((m = core.match(/^Buyer VAT \/ Sales Tax \(([\d.]+)% incl\., self-remitted\)$/)))
    translated = d.taxInclSelf(m[1]);

  return `${translated}${suffix}`;
}

const STATIC_NOTES_MAP: Record<NonDefaultI18nLocale, Record<string, string>> = {
  es: {
    "Merchant of Record: 3.9% + $0.40 flat covers global VAT/sales tax, international cards, and subscriptions.":
      "Merchant of Record: tarifa fija de 3,9 % + $0,40 incluye IVA/impuestos globales, tarjetas internacionales y suscripciones.",
    "Note: Payouts incur 1% ($7 min) via bank transfer or 2% via USDC (Polygon). Optional add-ons: Affiliate +2%, Cart Recovery +5%.":
      "Nota: los retiros tienen 1 % (mín. $7) por banco o 2 % en USDC (Polygon). Extras opcionales: Afiliados +2 %, Carritos +5 %.",
    "Merchant of Record: $0/mo fixed fee; global VAT, GST & sales tax compliance included.":
      "Merchant of Record: $0/mes fijo; cumplimiento global de IVA, GST e impuestos incluido.",
    "Standard payouts ≥ $1,000 are free ($5 under $1,000; $25 for non-US USD SWIFT wires).":
      "Retiros estándar ≥ $1.000 gratis ($5 por debajo de $1.000; $25 por SWIFT USD fuera de EE. UU.).",
    "Merchant of Record: global VAT, GST & US sales tax handled automatically.":
      "Merchant of Record: IVA, GST e impuestos de EE. UU. gestionados automáticamente.",
    "No extra checkout surcharge for international cards, PayPal, or subscriptions.":
      "Sin recargo extra al pagar por tarjetas internacionales, PayPal o suscripciones.",
    "Merchant of Record: global sales tax & VAT handled by Lemon Squeezy.":
      "Merchant of Record: Lemon Squeezy gestiona automáticamente impuestos globales e IVA.",
    "Note: Surcharges stack up to 8.5% + $0.50 on international PayPal subscriptions.":
      "Nota: los recargos se acumulan hasta 8,5 % + $0,50 en suscripciones internacionales con PayPal.",
    "Tiered pricing: 0% extra subscription surcharge across all plans.":
      "Precios por volumen: 0 % de recargo adicional por suscripción en todos los planes.",
    "Full Merchant of Record; Stripe payout transfer fees ($2/mo active + 0.25% + $0.25) apply on withdrawal.":
      "MoR completo; al retirar se aplican comisiones de transferencia de Stripe ($2/mes activo + 0,25 % + $0,25).",
    "Discover sales take a flat 30% cut (card processing included).":
      "Las ventas de Gumroad Discover aplican un 30 % fijo todo incluido.",
    "Volume discount applied: direct sales above $20,000/mo drop from 10% to 5%.":
      "Descuento por volumen aplicado: ventas directas sobre $20.000/mes bajan del 10 % al 5 %.",
    "Gumroad acts as Merchant of Record for global sales tax and VAT.":
      "Gumroad actúa como Merchant of Record para impuestos globales e IVA.",
    "Stan Store takes 0% platform commission across all plans — only Stripe/PayPal processing and your monthly plan apply.":
      "Stan Store cobra 0 % de comisión en todos sus planes; solo aplican el plan mensual y Stripe/PayPal.",
    "Stripe bank cashouts add a small payout fee (0.25% + $0.25, $1.00 min); seller handles own tax compliance.":
      "Los retiros bancarios con Stripe añaden 0,25 % + $0,25 (mín. $1,00); el vendedor gestiona sus impuestos.",
    "Supporter-paid fees enabled: buyers cover Stripe card processing at checkout so you only pay the 5% platform fee.":
      "Opción activada: el comprador cubre Stripe al pagar y tú solo abonas el 5 % de plataforma.",
    "Important: Buy Me a Coffee discontinued PayPal payouts — all payments process via Stripe (cards, Apple Pay, Google Pay).":
      "Importante: Buy Me a Coffee ya no admite retiros por PayPal; todo pasa por Stripe.",
    "Official rates: 5% platform + Stripe (2.9% + $0.30) + 0.5% payout = 8.4% + $0.30 domestic US.":
      "Tarifas oficiales: 5 % plataforma + Stripe (2,9 % + $0,30) + 0,5 % retiro = 8,4 % + $0,30 en EE. UU.",
    "iOS in-app subscriptions incur Apple's 15% (Small Business) or 30% cut unless billed on the web.":
      "Las suscripciones en la app de iOS pagan la comisión de Apple del 15 % o 30 % salvo que se facturen en la web.",
    "Web paid subscriptions total 13.6% + $0.30 before international card fees.":
      "Las suscripciones de pago en web suman 13,6 % + $0,30 antes de tarjetas internacionales.",
    "Tip: Annual subscriptions dramatically cut the $0.30 per-charge flat fee compared to monthly billing.":
      "Consejo: los planes anuales reducen drásticamente el impacto de los $0,30 fijos por cobro frente al pago mensual.",
    "Creators launching after August 4, 2025 are on Patreon's 10% Standard plan.":
      "Quienes publiquen tras el 4 de agosto de 2025 usan el plan estándar del 10 % de Patreon.",
    "Patreon's 10% Standard plan applies standard processing (2.9% + $0.30 or PayPal) on ≤ $3 pledges; 5% + $0.10 micropayment rates only apply to Legacy plans.":
      "El plan Standard del 10 % aplica el procesamiento estándar (2,9 % + $0,30 o PayPal) en pagos ≤ $3; el 5 % + $0,10 solo aplica a planes Legacy.",
    "Status notice: Lemon Squeezy closed new sign-ups (Nov 16, 2026) and winds down processing on March 31, 2027 — benchmark migration costs against Paddle, Creem, Dodo, or Polar.":
      "Aviso: Lemon Squeezy cerró registros (16 nov 2026) y cesará pagos el 31 mar 2027 — compara migración hacia Paddle, Creem, Dodo o Polar.",
    "Break-even thresholds: Plus ($29/mo) beats Free past ~$967/mo; Pro ($99/mo) beats Plus past $3,500/mo.":
      "Puntos de equilibrio: Plus ($29/mes) supera a Free desde ~$967/mes; Pro ($99/mes) supera a Plus desde $3.500/mes.",
    "Whop starts at 2.7% + $0.30, but optional billing, tax remittance, and community app fees stack quickly.":
      "Whop parte de 2,7 % + $0,30, pero facturación, gestión fiscal y apps comunitarias se acumulan rápido.",
    "Free mode (Standard turned OFF): 0% Ko-fi fee on one-time tips.":
      "Modo gratuito (Standard desactivado): 0 % de comisión Ko-fi en propinas puntuales.",
    "Account tip: New accounts default to 5% Standard mode; switch it off in payment settings for 0% one-time tips.":
      "Consejo: las cuentas nuevas activan Standard (5 %) por defecto; desactívalo en ajustes para 0 % en propinas.",
    "Direct Stripe is not a Merchant of Record — you remain responsible for sales tax/VAT registration and filing.":
      "Stripe directo no es MoR; sigues siendo responsable del registro y declaración de IVA/impuestos.",
    "Direct PayPal is not a Merchant of Record; US merchant schedule adds +1.5% cross-border and ~3%–4% FX spread.":
      "PayPal directo no es MoR; añade +1,5 % transfronterizo y ~3 %–4 % de diferencial cambiario.",
    "Tip: Qualifying merchants can enable PayPal Expanded/Advanced Checkout (2.89% + $0.29) to beat standard 3.49% + $0.49.":
      "Consejo: comercios elegibles pueden activar PayPal Advanced Checkout (2,89 % + $0,29) frente al 3,49 % + $0,49 estándar.",
    "US ACH Direct Debit caps at $5.00 per payment — ideal for $199+ courses, B2B invoices, and annual plans.":
      "El débito ACH EE. UU. tiene un tope de $5,00 por pago: ideal para cursos de $199+, facturas B2B y planes anuales.",
    "Paddle B2B wire / ACH invoicing is included in the flat 5% + $0.50 MoR fee (invoices ≥ $100).":
      "La facturación B2B por transferencia / ACH en Paddle está incluida en la tarifa fija de 5 % + $0,50 (facturas ≥ $100).",
    "Mixed checkout note: this platform does not support PayPal — 100% modeled on card / Apple Pay.":
      "Nota de pago mixto: esta plataforma no admite PayPal; se modela 100 % con tarjeta / Apple Pay.",
  },
  ja: {
    "Merchant of Record: 3.9% + $0.40 flat covers global VAT/sales tax, international cards, and subscriptions.":
      "MoR 対応：一律 3.9% + $0.40 に世界の VAT・売上税代行、海外カード、サブスク課金がすべて含まれます。",
    "Note: Payouts incur 1% ($7 min) via bank transfer or 2% via USDC (Polygon). Optional add-ons: Affiliate +2%, Cart Recovery +5%.":
      "注記：銀行出金は 1%（最低 $7）、USDC (Polygon) は 2%。任意オプション：アフィリエイト +2%、カゴ落ち回収 +5%。",
    "Merchant of Record: $0/mo fixed fee; global VAT, GST & sales tax compliance included.":
      "MoR 対応：月額固定費 $0、世界の VAT・GST・売上税対応を含みます。",
    "Standard payouts ≥ $1,000 are free ($5 under $1,000; $25 for non-US USD SWIFT wires).":
      "$1,000以上の通常出金は無料（$1,000未満は $5、米国外へのUSD SWIFT送金は $25）。",
    "Merchant of Record: global VAT, GST & US sales tax handled automatically.":
      "MoR 対応：世界の VAT・GST・米国売上税を自動処理します。",
    "No extra checkout surcharge for international cards, PayPal, or subscriptions.":
      "海外カード、PayPal、サブスクリプションに対する追加決済手数料はありません。",
    "Merchant of Record: global sales tax & VAT handled by Lemon Squeezy.":
      "MoR 対応：世界の売上税と VAT は Lemon Squeezy が自動処理します。",
    "Note: Surcharges stack up to 8.5% + $0.50 on international PayPal subscriptions.":
      "注記：海外カード + PayPal + サブスクを併用すると最大 8.5% + $0.50 まで加算されます。",
    "Tiered pricing: 0% extra subscription surcharge across all plans.":
      "段階料金プラン：全プランでサブスク追加手数料は 0% です。",
    "Full Merchant of Record; Stripe payout transfer fees ($2/mo active + 0.25% + $0.25) apply on withdrawal.":
      "完全 MoR 対応。出金時に Stripe の送金手数料（稼働月 $2 + 0.25% + $0.25）が別途かかります。",
    "Discover sales take a flat 30% cut (card processing included).":
      "Discover 経由の売上はカード手数料込みで一律 30% が差し引かれます。",
    "Volume discount applied: direct sales above $20,000/mo drop from 10% to 5%.":
      "ボリューム割引適用中：月間直販売上 $20,000 超過分は 10% から 5% へ下がります。",
    "Gumroad acts as Merchant of Record for global sales tax and VAT.":
      "Gumroad は MoR として世界の売上税と VAT の徴収・納付を代行します。",
    "Stan Store takes 0% platform commission across all plans — only Stripe/PayPal processing and your monthly plan apply.":
      "Stan Store は全プランでプラットフォーム手数料 0%（月額プラン＋Stripe/PayPal 手数料のみ）。",
    "Stripe bank cashouts add a small payout fee (0.25% + $0.25, $1.00 min); seller handles own tax compliance.":
      "Stripe の銀行出金には少額の送金手数料（0.25% + $0.25、最低 $1.00）がかかり、税務管理は販売者自身で行います。",
    "Supporter-paid fees enabled: buyers cover Stripe card processing at checkout so you only pay the 5% platform fee.":
      "サポーター手数料負担 ON：Stripe カード手数料を支援者が負担するため、クリエイター側の負担は 5% のみです。",
    "Important: Buy Me a Coffee discontinued PayPal payouts — all payments process via Stripe (cards, Apple Pay, Google Pay).":
      "重要：Buy Me a Coffee は PayPal 出金を終了しており、すべて Stripe 経由で処理されます。",
    "Official rates: 5% platform + Stripe (2.9% + $0.30) + 0.5% payout = 8.4% + $0.30 domestic US.":
      "公式料率：プラットフォーム 5% + Stripe (2.9% + $0.30) + 出金 0.5% = 米国内合計 8.4% + $0.30。",
    "iOS in-app subscriptions incur Apple's 15% (Small Business) or 30% cut unless billed on the web.":
      "iOS アプリ内課金は Web 決済へ誘導しない限り、Apple の手数料 15%（小規模事業者）または 30% がかかります。",
    "Web paid subscriptions total 13.6% + $0.30 before international card fees.":
      "Web 経由の有料サブスク合計は海外カード加算前で 13.6% + $0.30 です。",
    "Tip: Annual subscriptions dramatically cut the $0.30 per-charge flat fee compared to monthly billing.":
      "ヒント：年額プランにすることで、月額課金と比べて1回あたりの固定費 $0.30 の負担を大幅に減らせます。",
    "Creators launching after August 4, 2025 are on Patreon's 10% Standard plan.":
      "2025年8月4日以降に開始したクリエイターは 10% の Standard プランが適用されます。",
    "Patreon's 10% Standard plan applies standard processing (2.9% + $0.30 or PayPal) on ≤ $3 pledges; 5% + $0.10 micropayment rates only apply to Legacy plans.":
      "10% Standard プランでは $3 以下の支援にも通常決済料 (2.9% + $0.30 または PayPal) が適用されます（5% + $0.10 は旧 Legacy プラン限定）。",
    "Status notice: Lemon Squeezy closed new sign-ups (Nov 16, 2026) and winds down processing on March 31, 2027 — benchmark migration costs against Paddle, Creem, Dodo, or Polar.":
      "重要なお知らせ：Lemon Squeezy は 2026年11月16日に新規登録を終了し、2027年3月31日に提供を終了します。Paddle・Creem・Dodo・Polar への移行比較にご利用ください。",
    "Break-even thresholds: Plus ($29/mo) beats Free past ~$967/mo; Pro ($99/mo) beats Plus past $3,500/mo.":
      "損益分岐点：月商約 $967 超で Plus ($29/月)、$3,500 超で Pro ($99/月) が最安になります。",
    "Whop starts at 2.7% + $0.30, but optional billing, tax remittance, and community app fees stack quickly.":
      "Whop は 2.7% + $0.30 からですが、継続課金・税務代行・コミュニティアプリのオプションで手数料が積み上がります。",
    "Free mode (Standard turned OFF): 0% Ko-fi fee on one-time tips.":
      "フリーモード（Standard OFF）：単発チップのプラットフォーム手数料は 0% です。",
    "Account tip: New accounts default to 5% Standard mode; switch it off in payment settings for 0% one-time tips.":
      "設定のヒント：新規アカウントは標準で 5% の Standard モードが有効です。設定でオフにすると単発チップが 0% になります。",
    "Direct Stripe is not a Merchant of Record — you remain responsible for sales tax/VAT registration and filing.":
      "Stripe 直接契約は MoR ではないため、各国の VAT・売上税の登録と申告は販売者自身が行う必要があります。",
    "Direct PayPal is not a Merchant of Record; US merchant schedule adds +1.5% cross-border and ~3%–4% FX spread.":
      "PayPal 直接契約は MoR ではなく、越境手数料 +1.5% と約 3%〜4% の為替スプレッドが加算されます。",
    "Tip: Qualifying merchants can enable PayPal Expanded/Advanced Checkout (2.89% + $0.29) to beat standard 3.49% + $0.49.":
      "ヒント：条件を満たす加盟店は PayPal Advanced Checkout (2.89% + $0.29) を有効化すると標準 3.49% + $0.49 より安くなります。",
    "US ACH Direct Debit caps at $5.00 per payment — ideal for $199+ courses, B2B invoices, and annual plans.":
      "米国 ACH 口座振替は1件あたり上限 $5.00 のため、$199以上の講座や B2B 請求、年額プランに最適です。",
    "Paddle B2B wire / ACH invoicing is included in the flat 5% + $0.50 MoR fee (invoices ≥ $100).":
      "Paddle の B2B 請求書（電信送金 / ACH、$100以上）は一律 5% + $0.50 の MoR 手数料に含まれます。",
    "Mixed checkout note: this platform does not support PayPal — 100% modeled on card / Apple Pay.":
      "混合決済の注記：このプラットフォームは PayPal 非対応のため、カード / Apple Pay 100% で試算しています。",
  },
  de: {
    "Merchant of Record: 3.9% + $0.40 flat covers global VAT/sales tax, international cards, and subscriptions.":
      "Merchant of Record: 3,9 % + $0,40 pauschal deckt globale MwSt./Sales Tax, Auslandskarten und Abos ab.",
    "Note: Payouts incur 1% ($7 min) via bank transfer or 2% via USDC (Polygon). Optional add-ons: Affiliate +2%, Cart Recovery +5%.":
      "Hinweis: Auszahlungen kosten 1 % (min. $7) per Bank oder 2 % via USDC (Polygon). Optional: Affiliate +2 %, Warenkorb +5 %.",
    "Merchant of Record: $0/mo fixed fee; global VAT, GST & sales tax compliance included.":
      "Merchant of Record: $0/Monat Grundgebühr; globale MwSt., GST & Sales Tax inklusive.",
    "Standard payouts ≥ $1,000 are free ($5 under $1,000; $25 for non-US USD SWIFT wires).":
      "Standardauszahlungen ab $1.000 kostenlos ($5 unter $1.000; $25 für Nicht-US-USD-SWIFT).",
    "Merchant of Record: global VAT, GST & US sales tax handled automatically.":
      "Merchant of Record: globale MwSt., GST & US-Sales-Tax werden automatisch abgewickelt.",
    "No extra checkout surcharge for international cards, PayPal, or subscriptions.":
      "Kein Checkout-Aufschlag für Auslandskarten, PayPal oder Abonnements.",
    "Merchant of Record: global sales tax & VAT handled by Lemon Squeezy.":
      "Merchant of Record: globale Umsatzsteuer & MwSt. übernimmt Lemon Squeezy.",
    "Note: Surcharges stack up to 8.5% + $0.50 on international PayPal subscriptions.":
      "Hinweis: Bei internationalen PayPal-Abos summieren sich Aufschläge auf bis zu 8,5 % + $0,50.",
    "Tiered pricing: 0% extra subscription surcharge across all plans.":
      "Staffeltarife: 0 % Abo-Aufschlag über alle Pakete hinweg.",
    "Full Merchant of Record; Stripe payout transfer fees ($2/mo active + 0.25% + $0.25) apply on withdrawal.":
      "Voller MoR; bei Auszahlung fallen Stripe-Transfergebühren an ($2/Monat aktiv + 0,25 % + $0,25).",
    "Discover sales take a flat 30% cut (card processing included).":
      "Discover-Marktplatzkäufe kosten pauschal 30 % inkl. Kartenabwicklung.",
    "Volume discount applied: direct sales above $20,000/mo drop from 10% to 5%.":
      "Volumenrabatt aktiv: Direktumsätze über $20.000/Monat sinken von 10 % auf 5 %.",
    "Gumroad acts as Merchant of Record for global sales tax and VAT.":
      "Gumroad übernimmt als Merchant of Record globale Umsatzsteuer und MwSt.",
    "Stan Store takes 0% platform commission across all plans — only Stripe/PayPal processing and your monthly plan apply.":
      "Stan Store nimmt 0 % Provision in allen Tarifen – nur Monatspaket plus Stripe/PayPal.",
    "Stripe bank cashouts add a small payout fee (0.25% + $0.25, $1.00 min); seller handles own tax compliance.":
      "Stripe-Bankauszahlungen kosten zusätzlich 0,25 % + $0,25 (min. $1,00); Steuerabwicklung in Eigenregie.",
    "Supporter-paid fees enabled: buyers cover Stripe card processing at checkout so you only pay the 5% platform fee.":
      "Unterstützer-Übernahme aktiv: Käufer zahlen Stripe-Gebühren, Sie zahlen nur 5 % Plattformgebühr.",
    "Important: Buy Me a Coffee discontinued PayPal payouts — all payments process via Stripe (cards, Apple Pay, Google Pay).":
      "Wichtig: Buy Me a Coffee hat PayPal-Auszahlungen beendet – Abwicklung ausschließlich über Stripe.",
    "Official rates: 5% platform + Stripe (2.9% + $0.30) + 0.5% payout = 8.4% + $0.30 domestic US.":
      "Offizielle Sätze: 5 % Plattform + Stripe (2,9 % + $0,30) + 0,5 % Auszahlung = 8,4 % + $0,30 US.",
    "iOS in-app subscriptions incur Apple's 15% (Small Business) or 30% cut unless billed on the web.":
      "iOS-In-App-Abos unterliegen Apples 15 %- oder 30 %-Provision, sofern nicht im Web abgerechnet wird.",
    "Web paid subscriptions total 13.6% + $0.30 before international card fees.":
      "Web-Abos liegen bei 13,6 % + $0,30 vor Auslandskarten-Aufschlag.",
    "Tip: Annual subscriptions dramatically cut the $0.30 per-charge flat fee compared to monthly billing.":
      "Tipp: Jahresabos reduzieren die Fixgebühr von $0,30 pro Zahlung erheblich.",
    "Creators launching after August 4, 2025 are on Patreon's 10% Standard plan.":
      "Seit 4. August 2025 gilt für neue Creator automatisch der 10-%-Standardtarif.",
    "Patreon's 10% Standard plan applies standard processing (2.9% + $0.30 or PayPal) on ≤ $3 pledges; 5% + $0.10 micropayment rates only apply to Legacy plans.":
      "Im 10-%-Standardtarif gilt auch bei Beiträgen ≤ $3 die Standardgebühr (2,9 % + $0,30 oder PayPal); 5 % + $0,10 gilt nur für Legacy-Tarife.",
    "Status notice: Lemon Squeezy closed new sign-ups (Nov 16, 2026) and winds down processing on March 31, 2027 — benchmark migration costs against Paddle, Creem, Dodo, or Polar.":
      "Statushinweis: Lemon Squeezy hat Neuregistrierungen geschlossen (16.11.2026) und stellt den Betrieb am 31.03.2027 ein – Migrationskosten zu Paddle, Creem, Dodo oder Polar vergleichen.",
    "Break-even thresholds: Plus ($29/mo) beats Free past ~$967/mo; Pro ($99/mo) beats Plus past $3,500/mo.":
      "Break-Even: Plus ($29/Monat) lohnt sich ab ~$967/Monat; Pro ($99/Monat) ab $3.500/Monat.",
    "Whop starts at 2.7% + $0.30, but optional billing, tax remittance, and community app fees stack quickly.":
      "Whop startet bei 2,7 % + $0,30, aber Billing, Steuer-Service und Community-Apps addieren sich schnell.",
    "Free mode (Standard turned OFF): 0% Ko-fi fee on one-time tips.":
      "Free-Modus (Standard AUS): 0 % Ko-fi-Gebühr auf einmalige Trinkgelder.",
    "Account tip: New accounts default to 5% Standard mode; switch it off in payment settings for 0% one-time tips.":
      "Konto-Tipp: Neue Konten nutzen standardmäßig 5 % Standard – in den Zahlungseinstellungen deaktivierbar.",
    "Direct Stripe is not a Merchant of Record — you remain responsible for sales tax/VAT registration and filing.":
      "Direktes Stripe ist kein MoR – Sie bleiben für Steuerregistrierung und -meldungen verantwortlich.",
    "Direct PayPal is not a Merchant of Record; US merchant schedule adds +1.5% cross-border and ~3%–4% FX spread.":
      "Direktes PayPal ist kein MoR; US-Händlertarif berechnet +1,5 % Auslandszuschlag und ca. 3 %–4 % FX-Spanne.",
    "Tip: Qualifying merchants can enable PayPal Expanded/Advanced Checkout (2.89% + $0.29) to beat standard 3.49% + $0.49.":
      "Tipp: Berechtigte Händler zahlen mit PayPal Advanced Checkout nur 2,89 % + $0,29 statt 3,49 % + $0,49.",
    "US ACH Direct Debit caps at $5.00 per payment — ideal for $199+ courses, B2B invoices, and annual plans.":
      "US-ACH-Lastschrift ist bei $5,00 gedeckelt – ideal für Kurse ab $199, B2B-Rechnungen und Jahresabos.",
    "Paddle B2B wire / ACH invoicing is included in the flat 5% + $0.50 MoR fee (invoices ≥ $100).":
      "Paddle B2B-Überweisungs-/ACH-Rechnungen ab $100 sind im 5-%-+$0,50-MoR-Tarif enthalten.",
    "Mixed checkout note: this platform does not support PayPal — 100% modeled on card / Apple Pay.":
      "Misch-Hinweis: Diese Plattform unterstützt kein PayPal – 100 % über Karte / Apple Pay berechnet.",
  },
  fr: {
    "Merchant of Record: 3.9% + $0.40 flat covers global VAT/sales tax, international cards, and subscriptions.":
      "Merchant of Record : le tarif fixe 3,9 % + 0,40 $ couvre TVA mondiale, cartes internationales et abonnements.",
    "Note: Payouts incur 1% ($7 min) via bank transfer or 2% via USDC (Polygon). Optional add-ons: Affiliate +2%, Cart Recovery +5%.":
      "Remarque : virements bancaires à 1 % (min. 7 $) ou USDC (Polygon) à 2 %. Options : Affiliation +2 %, Panier abandonné +5 %.",
    "Merchant of Record: $0/mo fixed fee; global VAT, GST & sales tax compliance included.":
      "Merchant of Record : 0 $/mois fixe ; conformité TVA, GST et taxes mondiales incluse.",
    "Standard payouts ≥ $1,000 are free ($5 under $1,000; $25 for non-US USD SWIFT wires).":
      "Virements ≥ 1 000 $ gratuits (5 $ en dessous ; 25 $ pour virement SWIFT USD hors US).",
    "Merchant of Record: global VAT, GST & US sales tax handled automatically.":
      "Merchant of Record : TVA mondiale, GST et taxes US gérées automatiquement.",
    "No extra checkout surcharge for international cards, PayPal, or subscriptions.":
      "Aucun supplément au paiement pour cartes internationales, PayPal ou abonnements.",
    "Merchant of Record: global sales tax & VAT handled by Lemon Squeezy.":
      "Merchant of Record : Lemon Squeezy gère automatiquement la TVA et les taxes mondiales.",
    "Note: Surcharges stack up to 8.5% + $0.50 on international PayPal subscriptions.":
      "Remarque : les suppléments se cumulent jusqu'à 8,5 % + 0,50 $ sur les abonnements internationaux PayPal.",
    "Tiered pricing: 0% extra subscription surcharge across all plans.":
      "Tarifs dégressifs : 0 % de supplément abonnement sur tous les forfaits.",
    "Full Merchant of Record; Stripe payout transfer fees ($2/mo active + 0.25% + $0.25) apply on withdrawal.":
      "MoR complet ; des frais de transfert Stripe (2 $/mois actif + 0,25 % + 0,25 $) s'appliquent au retrait.",
    "Discover sales take a flat 30% cut (card processing included).":
      "Les ventes via Gumroad Discover appliquent un taux fixe de 30 % tout inclus.",
    "Volume discount applied: direct sales above $20,000/mo drop from 10% to 5%.":
      "Remise volume appliquée : les ventes directes dépassant 20 000 $/mois passent de 10 % à 5 %.",
    "Gumroad acts as Merchant of Record for global sales tax and VAT.":
      "Gumroad agit comme Merchant of Record pour la TVA et les taxes mondiales.",
    "Stan Store takes 0% platform commission across all plans — only Stripe/PayPal processing and your monthly plan apply.":
      "Stan Store prélève 0 % de commission sur tous ses forfaits ; seuls l'abonnement et Stripe/PayPal s'appliquent.",
    "Stripe bank cashouts add a small payout fee (0.25% + $0.25, $1.00 min); seller handles own tax compliance.":
      "Les virements Stripe ajoutent 0,25 % + 0,25 $ (min. 1,00 $) ; conformité fiscale à la charge du vendeur.",
    "Supporter-paid fees enabled: buyers cover Stripe card processing at checkout so you only pay the 5% platform fee.":
      "Option activée : vos soutiens paient les frais Stripe au paiement et vous ne payez que 5 %.",
    "Important: Buy Me a Coffee discontinued PayPal payouts — all payments process via Stripe (cards, Apple Pay, Google Pay).":
      "Important : Buy Me a Coffee a arrêté les paiements PayPal ; tout passe par Stripe.",
    "Official rates: 5% platform + Stripe (2.9% + $0.30) + 0.5% payout = 8.4% + $0.30 domestic US.":
      "Tarifs officiels : 5 % plateforme + Stripe (2,9 % + 0,30 $) + 0,5 % virement = 8,4 % + 0,30 $ US.",
    "iOS in-app subscriptions incur Apple's 15% (Small Business) or 30% cut unless billed on the web.":
      "Les abonnements intégrés iOS subissent la commission Apple de 15 % ou 30 % sauf facturation web.",
    "Web paid subscriptions total 13.6% + $0.30 before international card fees.":
      "Les abonnements web totalisent 13,6 % + 0,30 $ hors frais de carte internationale.",
    "Tip: Annual subscriptions dramatically cut the $0.30 per-charge flat fee compared to monthly billing.":
      "Astuce : les abonnements annuels réduisent fortement le poids des 0,30 $ fixes par transaction.",
    "Creators launching after August 4, 2025 are on Patreon's 10% Standard plan.":
      "Les créateurs lancés après le 4 août 2025 relèvent du forfait Standard à 10 %.",
    "Patreon's 10% Standard plan applies standard processing (2.9% + $0.30 or PayPal) on ≤ $3 pledges; 5% + $0.10 micropayment rates only apply to Legacy plans.":
      "Le forfait Standard 10 % applique les frais standard (2,9 % + 0,30 $ ou PayPal) même ≤ 3 $ ; le tarif 5 % + 0,10 $ reste réservé aux plans Legacy.",
    "Status notice: Lemon Squeezy closed new sign-ups (Nov 16, 2026) and winds down processing on March 31, 2027 — benchmark migration costs against Paddle, Creem, Dodo, or Polar.":
      "Statut : Lemon Squeezy a fermé les inscriptions (16 nov. 2026) et fermera le 31 mars 2027 — comparez la migration vers Paddle, Creem, Dodo ou Polar.",
    "Break-even thresholds: Plus ($29/mo) beats Free past ~$967/mo; Pro ($99/mo) beats Plus past $3,500/mo.":
      "Seuils de rentabilité : Plus (29 $/mois) dépasse Free dès ~967 $/mois ; Pro (99 $/mois) dépasse Plus dès 3 500 $/mois.",
    "Whop starts at 2.7% + $0.30, but optional billing, tax remittance, and community app fees stack quickly.":
      "Whop démarre à 2,7 % + 0,30 $, mais facturation, gestion TVA et apps communautaires s'additionnent vite.",
    "Free mode (Standard turned OFF): 0% Ko-fi fee on one-time tips.":
      "Mode gratuit (Standard désactivé) : 0 % de frais Ko-fi sur les dons ponctuels.",
    "Account tip: New accounts default to 5% Standard mode; switch it off in payment settings for 0% one-time tips.":
      "Astuce : les nouveaux comptes activent Standard (5 %) par défaut ; désactivez-le pour 0 % sur les dons.",
    "Direct Stripe is not a Merchant of Record — you remain responsible for sales tax/VAT registration and filing.":
      "Stripe en direct n'est pas MoR ; vous restez responsable de la déclaration de TVA.",
    "Direct PayPal is not a Merchant of Record; US merchant schedule adds +1.5% cross-border and ~3%–4% FX spread.":
      "PayPal direct n'est pas MoR ; ajoute +1,5 % transfrontalier et ~3 %–4 % de marge de change.",
    "Tip: Qualifying merchants can enable PayPal Expanded/Advanced Checkout (2.89% + $0.29) to beat standard 3.49% + $0.49.":
      "Astuce : les marchands éligibles peuvent activer PayPal Advanced Checkout (2,89 % + 0,29 $) au lieu de 3,49 % + 0,49 $.",
    "US ACH Direct Debit caps at $5.00 per payment — ideal for $199+ courses, B2B invoices, and annual plans.":
      "Le prélèvement ACH US est plafonné à 5,00 $ par paiement — idéal pour cours ≥ 199 $, factures B2B et plans annuels.",
    "Paddle B2B wire / ACH invoicing is included in the flat 5% + $0.50 MoR fee (invoices ≥ $100).":
      "La facturation B2B par virement / ACH Paddle (factures ≥ 100 $) est incluse dans le tarif fixe 5 % + 0,50 $.",
    "Mixed checkout note: this platform does not support PayPal — 100% modeled on card / Apple Pay.":
      "Note paiement mixte : cette plateforme ne prend pas PayPal — 100 % modélisé par carte / Apple Pay.",
  },
  pt: {
    "Merchant of Record: 3.9% + $0.40 flat covers global VAT/sales tax, international cards, and subscriptions.":
      "Merchant of Record: taxa fixa de 3,9% + $0,40 cobre IVA/impostos globais, cartões internacionais e assinaturas.",
    "Note: Payouts incur 1% ($7 min) via bank transfer or 2% via USDC (Polygon). Optional add-ons: Affiliate +2%, Cart Recovery +5%.":
      "Nota: saques custam 1% (mín. $7) via banco ou 2% em USDC (Polygon). Opcionais: Afiliados +2%, Carrinho +5%.",
    "Merchant of Record: $0/mo fixed fee; global VAT, GST & sales tax compliance included.":
      "Merchant of Record: $0/mês fixo; conformidade global de IVA, GST e impostos inclusa.",
    "Standard payouts ≥ $1,000 are free ($5 under $1,000; $25 for non-US USD SWIFT wires).":
      "Saques padrão ≥ $1.000 são grátis ($5 abaixo de $1.000; $25 para remessa SWIFT USD fora dos EUA).",
    "Merchant of Record: global VAT, GST & US sales tax handled automatically.":
      "Merchant of Record: IVA global, GST e Sales Tax dos EUA tratados automaticamente.",
    "No extra checkout surcharge for international cards, PayPal, or subscriptions.":
      "Sem adicional no checkout para cartões internacionais, PayPal ou assinaturas.",
    "Merchant of Record: global sales tax & VAT handled by Lemon Squeezy.":
      "Merchant of Record: impostos globais e IVA gerenciados pela Lemon Squeezy.",
    "Note: Surcharges stack up to 8.5% + $0.50 on international PayPal subscriptions.":
      "Nota: os adicionais se somam até 8,5% + $0,50 em assinaturas internacionais via PayPal.",
    "Tiered pricing: 0% extra subscription surcharge across all plans.":
      "Preços escalonados: 0% de taxa extra de assinatura em todos os planos.",
    "Full Merchant of Record; Stripe payout transfer fees ($2/mo active + 0.25% + $0.25) apply on withdrawal.":
      "MoR completo; taxas de transferência da Stripe ($2/mês ativo + 0,25% + $0,25) aplicam-se no saque.",
    "Discover sales take a flat 30% cut (card processing included).":
      "Vendas pelo Gumroad Discover têm taxa fixa de 30% tudo incluso.",
    "Volume discount applied: direct sales above $20,000/mo drop from 10% to 5%.":
      "Desconto por volume ativo: vendas diretas acima de $20.000/mês caem de 10% para 5%.",
    "Gumroad acts as Merchant of Record for global sales tax and VAT.":
      "A Gumroad atua como Merchant of Record para impostos globais e IVA.",
    "Stan Store takes 0% platform commission across all plans — only Stripe/PayPal processing and your monthly plan apply.":
      "A Stan Store cobra 0% de comissão em todos os planos — aplicam-se apenas a mensalidade e Stripe/PayPal.",
    "Stripe bank cashouts add a small payout fee (0.25% + $0.25, $1.00 min); seller handles own tax compliance.":
      "Saques bancários pela Stripe cobram 0,25% + $0,25 (mín. $1,00); impostos ficam por conta do vendedor.",
    "Supporter-paid fees enabled: buyers cover Stripe card processing at checkout so you only pay the 5% platform fee.":
      "Modo ativado: o apoiador cobre a taxa da Stripe no checkout e você paga só os 5% da plataforma.",
    "Important: Buy Me a Coffee discontinued PayPal payouts — all payments process via Stripe (cards, Apple Pay, Google Pay).":
      "Importante: o Buy Me a Coffee encerrou repasses via PayPal — tudo é processado pela Stripe.",
    "Official rates: 5% platform + Stripe (2.9% + $0.30) + 0.5% payout = 8.4% + $0.30 domestic US.":
      "Taxas oficiais: 5% plataforma + Stripe (2,9% + $0,30) + 0,5% saque = 8,4% + $0,30 nos EUA.",
    "iOS in-app subscriptions incur Apple's 15% (Small Business) or 30% cut unless billed on the web.":
      "Assinaturas no app iOS pagam 15% ou 30% à Apple, salvo se cobradas na web.",
    "Web paid subscriptions total 13.6% + $0.30 before international card fees.":
      "Assinaturas pagas na web somam 13,6% + $0,30 antes de taxas internacionais.",
    "Tip: Annual subscriptions dramatically cut the $0.30 per-charge flat fee compared to monthly billing.":
      "Dica: planos anuais reduzem drasticamente o peso da taxa fixa de $0,30 por cobrança.",
    "Creators launching after August 4, 2025 are on Patreon's 10% Standard plan.":
      "Criadores lançados após 4 de agosto de 2025 entram no plano Standard de 10% do Patreon.",
    "Patreon's 10% Standard plan applies standard processing (2.9% + $0.30 or PayPal) on ≤ $3 pledges; 5% + $0.10 micropayment rates only apply to Legacy plans.":
      "O plano Standard de 10% aplica processamento padrão (2,9% + $0,30 ou PayPal) mesmo em apoios ≤ $3; 5% + $0,10 vale apenas para planos Legacy.",
    "Status notice: Lemon Squeezy closed new sign-ups (Nov 16, 2026) and winds down processing on March 31, 2027 — benchmark migration costs against Paddle, Creem, Dodo, or Polar.":
      "Aviso: a Lemon Squeezy encerrou cadastros (16 nov 2026) e fecha em 31 mar 2027 — compare a migração para Paddle, Creem, Dodo ou Polar.",
    "Break-even thresholds: Plus ($29/mo) beats Free past ~$967/mo; Pro ($99/mo) beats Plus past $3,500/mo.":
      "Pontos de equilíbrio: Plus ($29/mês) supera Free acima de ~$967/mês; Pro ($99/mês) supera Plus acima de $3.500/mês.",
    "Whop starts at 2.7% + $0.30, but optional billing, tax remittance, and community app fees stack quickly.":
      "O Whop começa em 2,7% + $0,30, mas cobrança recorrente, gestão fiscal e apps de comunidade somam rápido.",
    "Free mode (Standard turned OFF): 0% Ko-fi fee on one-time tips.":
      "Modo gratuito (Standard desligado): 0% de taxa Ko-fi em gorjetas avulsas.",
    "Account tip: New accounts default to 5% Standard mode; switch it off in payment settings for 0% one-time tips.":
      "Dica: contas novas ativam o modo Standard (5%) por padrão; desligue nas configurações para 0% em doações.",
    "Direct Stripe is not a Merchant of Record — you remain responsible for sales tax/VAT registration and filing.":
      "A Stripe direta não é MoR — você segue responsável pelo registro e declaração de impostos/IVA.",
    "Direct PayPal is not a Merchant of Record; US merchant schedule adds +1.5% cross-border and ~3%–4% FX spread.":
      "O PayPal direto não é MoR; cobra +1,5% internacional e ~3%–4% de spread cambial.",
    "Tip: Qualifying merchants can enable PayPal Expanded/Advanced Checkout (2.89% + $0.29) to beat standard 3.49% + $0.49.":
      "Dica: lojistas elegíveis podem ativar o PayPal Advanced Checkout (2,89% + $0,29) contra 3,49% + $0,49 padrão.",
    "US ACH Direct Debit caps at $5.00 per payment — ideal for $199+ courses, B2B invoices, and annual plans.":
      "Débito ACH nos EUA tem teto de $5,00 por pagamento — ideal para cursos ≥ $199, faturas B2B e planos anuais.",
    "Paddle B2B wire / ACH invoicing is included in the flat 5% + $0.50 MoR fee (invoices ≥ $100).":
      "Faturas B2B via transferência / ACH na Paddle (≥ $100) estão incluídas na taxa fixa de 5% + $0,50.",
    "Mixed checkout note: this platform does not support PayPal — 100% modeled on card / Apple Pay.":
      "Nota de checkout misto: esta plataforma não aceita PayPal — 100% simulado via cartão / Apple Pay.",
  },
};

export function localizeNote(note: string, locale: Locale): string {
  if (locale === "en") return note;
  if (locale === "zh") return localizeNoteZh(note, "zh");

  const map = STATIC_NOTES_MAP[locale];
  if (map[note]) return map[note];

  const mixedMatch = note.match(
    /^Mixed checkout split: (\d+)% Card \/ Apple Pay \+ (\d+)% PayPal weighted average\.$/
  );
  if (mixedMatch) {
    const [, c, p] = mixedMatch;
    if (locale === "es") return `Media ponderada mixta: ${c} % Tarjeta / Apple Pay + ${p} % PayPal.`;
    if (locale === "ja") return `混合決済の加重平均：カード / Apple Pay ${c}% + PayPal ${p}%。`;
    if (locale === "de") return `Gewichteter Mix: ${c} % Karte / Apple Pay + ${p} % PayPal.`;
    if (locale === "fr") return `Moyenne pondérée mixte : ${c} % Carte / Apple Pay + ${p} % PayPal.`;
    return `Média ponderada mista: ${c}% Cartão / Apple Pay + ${p}% PayPal.`;
  }

  const morTax = note.match(
    /^Tax-exclusive checkout: buyer pays (\$[\d,.]+) \(incl\. (\$[\d,.]+) tax at ([\d.]+)%\)\. MoR remits tax automatically; percentage fees apply on the tax-inclusive total\.$/
  );
  if (morTax) {
    const [, total, tax, pct] = morTax;
    if (locale === "es")
      return `Pago sin impuestos incluidos: el cliente paga ${total} (incl. ${tax} de impuesto al ${pct} %). El MoR lo remite automáticamente; la comisión % aplica sobre el total con impuesto.`;
    if (locale === "ja")
      return `税抜価格での決済：購入者支払額 ${total}（税率 ${pct}% の税額 ${tax} を含む）。MoR が自動納付し、% 手数料は税込総額に対して課されます。`;
    if (locale === "de")
      return `Nettopreis-Checkout: Käufer zahlt ${total} (inkl. ${tax} Steuer bei ${pct} %). MoR führt die Steuer automatisch ab; Prozentgebühren gelten auf den Bruttobetrag.`;
    if (locale === "fr")
      return `Paiement HT : l'acheteur paie ${total} (dont ${tax} de taxe à ${pct} %). Le MoR reverse la taxe ; le % de frais s'applique au total TTC.`;
    return `Checkout sem imposto incluso: cliente paga ${total} (incl. ${tax} de imposto a ${pct}%). O MoR recolhe automaticamente; a taxa % incide sobre o total.`;
  }

  const selfTax = note.match(
    /^Tax-exclusive checkout: buyer pays (\$[\d,.]+) \(incl\. (\$[\d,.]+) tax at ([\d.]+)%\)\. You must file and remit this tax yourself; processing fees apply on the total\.$/
  );
  if (selfTax) {
    const [, total, tax, pct] = selfTax;
    if (locale === "es")
      return `Pago sin impuestos incluidos: el cliente paga ${total} (incl. ${tax} de impuesto al ${pct} %). Debes declarar e ingresar este impuesto; la comisión aplica sobre el total.`;
    if (locale === "ja")
      return `税抜価格での決済：購入者支払額 ${total}（税率 ${pct}% の税額 ${tax} を含む）。この税金は自己申告・納付が必要で、決済手数料は総額にかかります。`;
    if (locale === "de")
      return `Nettopreis-Checkout: Käufer zahlt ${total} (inkl. ${tax} Steuer bei ${pct} %). Sie müssen diese Steuer selbst abführen; Gebühren gelten auf den Gesamtbetrag.`;
    if (locale === "fr")
      return `Paiement HT : l'acheteur paie ${total} (dont ${tax} de taxe à ${pct} %). Vous devez déclarer cette taxe ; les frais s'appliquent sur le total TTC.`;
    return `Checkout sem imposto incluso: cliente paga ${total} (incl. ${tax} de imposto a ${pct}%). Você deve declarar esse imposto; a taxa incide sobre o total.`;
  }

  return note;
}

export function localizeUpgradeTip(tip: string | undefined, locale: Locale): string | undefined {
  if (!tip || locale === "en") return tip;
  if (locale === "zh") return localizeUpgradeTipZh(tip, "zh");

  let m = tip.match(/^Switching to Polar (\w+) \(\$(\d+)\/mo\) saves (\$[\d,.]+)\/mo at your volume\.$/);
  if (m) {
    const [, tier, fee, save] = m;
    if (locale === "es") return `Cambiar a Polar ${tier} ($${fee}/mes) te ahorra ${save}/mes con tu volumen actual.`;
    if (locale === "ja") return `現在の売上規模なら Polar ${tier}（$${fee}/月）へ切り替えると毎月 ${save} 節約できます。`;
    if (locale === "de") return `Ein Wechsel zu Polar ${tier} ($${fee}/Monat) spart bei Ihrem Volumen ${save}/Monat.`;
    if (locale === "fr") return `Passer à Polar ${tier} (${fee} $/mois) économise ${save}/mois à votre volume actuel.`;
    return `Mudar para Polar ${tier} ($${fee}/mês) economiza ${save}/mês no seu volume atual.`;
  }

  m = tip.match(/^Payhip (\w+) \(\$(\d+)\/mo\) saves (\$[\d,.]+)\/mo at (\$[\d,]+)\/mo volume\.$/);
  if (m) {
    const [, tier, fee, save, vol] = m;
    if (locale === "es") return `Payhip ${tier} ($${fee}/mes) ahorra ${save}/mes con un volumen de ${vol}/mes.`;
    if (locale === "ja") return `月商 ${vol} では Payhip ${tier}（$${fee}/月）の方が毎月 ${save} お得です。`;
    if (locale === "de") return `Payhip ${tier} ($${fee}/Monat) spart ${save}/Monat bei ${vol}/Monat Umsatz.`;
    if (locale === "fr") return `Payhip ${tier} (${fee} $/mois) économise ${save}/mois avec ${vol}/mois de ventes.`;
    return `Payhip ${tier} ($${fee}/mês) economiza ${save}/mês no faturamento de ${vol}/mês.`;
  }

  m = tip.match(/^Ko-fi Gold \(\$12\/mo, 0% platform fee\) saves (\$[\d,.]+)\/mo once sales pass \$240\/mo\.$/);
  if (m) {
    const [, save] = m;
    if (locale === "es") return `Ko-fi Gold ($12/mes, 0 % de comisión) te ahorra ${save}/mes al superar $240/mes.`;
    if (locale === "ja") return `月間売上が $240 を超えると、Ko-fi Gold（$12/月・手数料0%）で毎月 ${save} 節約できます。`;
    if (locale === "de") return `Ko-fi Gold ($12/Monat, 0 % Gebühr) spart ${save}/Monat ab $240 Monatsumsatz.`;
    if (locale === "fr") return `Ko-fi Gold (12 $/mois, 0 % de frais) économise ${save}/mois au-dessus de 240 $/mois.`;
    return `Ko-fi Gold ($12/mês, 0% de taxa) economiza ${save}/mês acima de $240/mês.`;
  }

  if (tip.startsWith("Below $240/mo")) {
    if (locale === "es") return "Por debajo de $240/mes, el plan gratuito del 5 % cuesta menos que Ko-fi Gold ($12/mes).";
    if (locale === "ja") return "月商 $240 未満では、月額 $12 の Gold より無料プラン（5%）の方が安く済みます。";
    if (locale === "de") return "Unter $240/Monat ist der 5-%-Gratis-Tarif günstiger als Ko-fi Gold ($12/Monat).";
    if (locale === "fr") return "Sous 240 $/mois, l'offre gratuite à 5 % coûte moins cher que Ko-fi Gold (12 $/mois).";
    return "Abaixo de $240/mês, o plano gratuito de 5% custa menos que o Ko-fi Gold ($12/mês).";
  }

  if (tip.startsWith("Below $290/mo")) {
    if (locale === "es") return "Por debajo de $290/mes, una plataforma sin cuota fija (Payhip Free o Gumroad) cuesta menos que Stan ($29/mes).";
    if (locale === "ja") return "月商 $290 未満では、Payhip Free や Gumroad などの月額無料サービスの方が Stan（$29/月）より安くなります。";
    if (locale === "de") return "Unter $290/Monat ist eine kostenlose Plattform (Payhip Free oder Gumroad) günstiger als Stan ($29/Monat).";
    if (locale === "fr") return "Sous 290 $/mois, une plateforme sans abonnement (Payhip Free ou Gumroad) coûte moins cher que Stan (29 $/mois).";
    return "Abaixo de $290/mês, uma plataforma sem mensalidade (Payhip Free ou Gumroad) custa menos que o Stan ($29/mês).";
  }

  return tip;
}

export function localizeTierLabel(label: string | undefined, locale: Locale): string | undefined {
  if (!label || locale === "en") return label;
  if (locale === "zh") return localizeTierLabelZh(label, "zh");

  const autoMatch = label.match(/^Auto: (.+) \(\$(\d+)\/mo\)$/);
  if (autoMatch) {
    const [, tier, fee] = autoMatch;
    if (locale === "es") return `Auto: ${tier} ($${fee}/mes)`;
    if (locale === "ja") return `自動選択: ${tier} ($${fee}/月)`;
    if (locale === "de") return `Auto: ${tier} ($${fee}/Monat)`;
    if (locale === "fr") return `Auto : ${tier} (${fee} $/mois)`;
    return `Auto: ${tier} ($${fee}/mês)`;
  }

  if (label === "Incl. 1% bank payout") {
    if (locale === "es") return "Incl. 1 % retiro bancario";
    if (locale === "ja") return "銀行出金 1% 込み";
    if (locale === "de") return "Inkl. 1 % Bankauszahlung";
    if (locale === "fr") return "Incl. 1 % virement";
    return "Incl. 1% saque bancário";
  }

  if (label === "Incl. 2% USDC payout") {
    if (locale === "es") return "Incl. 2 % retiro USDC";
    if (locale === "ja") return "USDC 出金 2% 込み";
    if (locale === "de") return "Inkl. 2 % USDC-Auszahlung";
    if (locale === "fr") return "Incl. 2 % retrait USDC";
    return "Incl. 2% saque USDC";
  }

  if (label === "Incl. $0.10 Radar/3DS") {
    if (locale === "es") return "Incl. $0.10 Radar/3DS";
    if (locale === "ja") return "$0.10 Radar/3DS 込み";
    if (locale === "de") return "Inkl. $0,10 Radar/3DS";
    if (locale === "fr") return "Incl. 0,10 $ Radar/3DS";
    return "Incl. $0.10 Radar/3DS";
  }

  return label;
}

export function localizeFeeResult(res: FeeResult, locale: Locale): FeeResult {
  if (locale === "en") return res;
  return {
    ...res,
    breakdown: res.breakdown.map((b) => ({
      ...b,
      label: localizeBreakdownLabel(b.label, locale),
    })),
    notes: res.notes.map((n) => localizeNote(n, locale)),
    recommendedUpgrade: localizeUpgradeTip(res.recommendedUpgrade, locale),
    appliedTierLabel: localizeTierLabel(res.appliedTierLabel, locale),
  };
}
