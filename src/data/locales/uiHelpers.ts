import type { Locale } from "../../lib/locales.ts";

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

function taxModeWord(locale: Locale, mode: "inclusive" | "exclusive"): string {
  if (mode === "inclusive") {
    switch (locale) {
      case "zh": return "含税";
      case "es": return "incluido";
      case "ja": return "内税";
      case "de": return "inklusive";
      case "fr": return "TTC";
      case "pt": return "incluso";
      default: return "inclusive";
    }
  }
  switch (locale) {
    case "zh": return "不含税";
    case "es": return "añadido";
    case "ja": return "外税";
    case "de": return "zzgl.";
    case "fr": return "HT";
    case "pt": return "adicionado";
    default: return "exclusive";
  }
}

export function formatTaxBannerText(
  locale: Locale,
  taxRatePct: number,
  taxPricingMode: "inclusive" | "exclusive",
  buyerPaysStr: string,
  taxPerSaleStr: string
): string {
  const modeLabel = taxModeWord(locale, taxPricingMode);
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
