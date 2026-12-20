import type { Locale } from "../../lib/locales.ts";
import type {
  PriceValidationIssue,
  SalesValidationIssue,
} from "../../lib/inputValidation.ts";

const TAX_MODE_LABELS: Record<Locale, { inclusive: string; exclusive: string }> = {
  en: { inclusive: "Tax-Inclusive", exclusive: "Tax-Exclusive" },
  zh: { inclusive: "标价含税", exclusive: "结账另加税" },
  es: { inclusive: "Impuestos Incluidos", exclusive: "Más Impuestos" },
  ja: { inclusive: "内税", exclusive: "外税" },
  de: { inclusive: "Inkl. Steuer", exclusive: "Zzgl. Steuer" },
  fr: { inclusive: "TTC", exclusive: "HT + Taxe" },
  pt: { inclusive: "Imposto Incluso", exclusive: "Mais Imposto" },
};

export function formatRatesSyncedStatus(
  locale: Locale,
  registryVersion: string,
  formattedSyncTime: string | null
): string {
  const timeSuffix = formattedSyncTime ? ` · ${formattedSyncTime}` : "";
  switch (locale) {
    case "zh": return `费率引擎已同步 (${registryVersion})${timeSuffix}`;
    case "es": return `Cálculo sincronizado (${registryVersion})${timeSuffix}`;
    case "ja": return `料率同期済み (${registryVersion})${timeSuffix}`;
    case "de": return `Tarife synchronisiert (${registryVersion})${timeSuffix}`;
    case "fr": return `Barèmes synchronisés (${registryVersion})${timeSuffix}`;
    case "pt": return `Taxas sincronizadas (${registryVersion})${timeSuffix}`;
    default: return `Live math synced (${registryVersion})${timeSuffix}`;
  }
}

export function formatRatesBaselineStatus(locale: Locale, registryVersion: string): string {
  switch (locale) {
    case "zh": return `基准费率 (${registryVersion}) · 点击刷新校验`;
    case "es": return `Tarifas base (${registryVersion}) · Pulsa actualizar`;
    case "ja": return `基準料率 (${registryVersion}) · 更新で最新化`;
    case "de": return `Basis-Tarife (${registryVersion}) · Klick zum Prüfen`;
    case "fr": return `Barème de base (${registryVersion}) · Cliquer pour actualiser`;
    case "pt": return `Taxas-base (${registryVersion}) · Clique para atualizar`;
    default: return `Baseline (${registryVersion})`;
  }
}

export function formatAllSchedulesBtn(locale: Locale, count: number): string {
  switch (locale) {
    case "zh": return `查看 ${count} 家平台最新官方费率与税率直达 (${count})`;
    case "es": return `Ver las ${count} tarifas e impuestos oficiales (${count})`;
    case "ja": return `全 ${count} プラットフォームの公式料率・税率一覧 (${count})`;
    case "de": return `Alle ${count} offiziellen Gebühren & Steuern ansehen (${count})`;
    case "fr": return `Voir les ${count} grilles tarifaires & taxes officielles (${count})`;
    case "pt": return `Ver todas as ${count} tabelas oficiais e impostos (${count})`;
    default: return `All ${count} Official Fee & Tax Schedules (${count})`;
  }
}

export function formatTaxPerOrderLabel(locale: Locale, taxRatePct: number): string {
  switch (locale) {
    case "zh": return `每单税额 (${taxRatePct}%)`;
    case "es": return `Impuesto / pedido (${taxRatePct}%)`;
    case "ja": return `1件あたり税額 (${taxRatePct}%)`;
    case "de": return `Steuer / Order (${taxRatePct}%)`;
    case "fr": return `Taxe / vente (${taxRatePct}%)`;
    case "pt": return `Imposto / venda (${taxRatePct}%)`;
    default: return `Tax / Order (${taxRatePct}%)`;
  }
}

export function formatOpenPlatformOfficialBtn(locale: Locale, shortName: string): string {
  switch (locale) {
    case "zh": return `直达 ${shortName} 官方费率页`;
    case "es": return `Tarifas oficiales de ${shortName}`;
    case "ja": return `${shortName} 公式料金ページへ`;
    case "de": return `Offizielle ${shortName}-Preise`;
    case "fr": return `Tarifs officiels ${shortName}`;
    case "pt": return `Preços oficiais ${shortName}`;
    default: return `Open ${shortName} Pricing`;
  }
}

export function formatOpenPlatformOfficialPageBtn(locale: Locale, name: string): string {
  switch (locale) {
    case "zh": return `直达 ${name} 官方费率/税率页`;
    case "es": return `Página oficial de tarifas de ${name}`;
    case "ja": return `${name} 公式料金・税率ページ`;
    case "de": return `${name} offizielle Gebühren & Steuern`;
    case "fr": return `Tarifs et taxes officiels de ${name}`;
    case "pt": return `Taxas e impostos oficiais da ${name}`;
    default: return `${name} Official Fee & Tax Page`;
  }
}

export function formatFxUpdatedStatus(
  locale: Locale,
  formattedTime: string,
  source: string
): string {
  switch (locale) {
    case "zh": return `已更新 ${formattedTime} · ${source}`;
    case "es": return `Actualizado ${formattedTime} · ${source}`;
    case "ja": return `更新 ${formattedTime} · ${source}`;
    case "de": return `Aktualisiert ${formattedTime} · ${source}`;
    case "fr": return `Mis à jour ${formattedTime} · ${source}`;
    case "pt": return `Atualizado ${formattedTime} · ${source}`;
    default: return `Updated ${formattedTime} · ${source}`;
  }
}

export function formatFxCustomStatus(locale: Locale, marketRateStr: string): string {
  switch (locale) {
    case "zh": return `自定义结汇汇率（市场价 ${marketRateStr}）`;
    case "es": return `Tasa personalizada (mercado ${marketRateStr})`;
    case "ja": return `カスタム為替レート（市場 ${marketRateStr}）`;
    case "de": return `Eigener Kurs (Markt ${marketRateStr})`;
    case "fr": return `Taux personnalisé (marché ${marketRateStr})`;
    case "pt": return `Taxa personalizada (mercado ${marketRateStr})`;
    default: return `Custom rate (live ${marketRateStr})`;
  }
}

export function formatFxHintPanelMsg(locale: Locale, currency: string): string {
  switch (locale) {
    case "zh": return `当前已选 ${currency} 结算展示，建议同步开启「非美元提现/汇损」更贴近真实到手。`;
    case "es": return `Viendo en ${currency}. Activa el diferencial FX para incluir comisiones por cambio de divisa.`;
    case "ja": return `${currency} 表示中です。実手取りに近づけるため「米ドル以外の手数料（為替差損）」の有効化をおすすめします。`;
    case "de": return `Anzeige in ${currency}. Aktivieren Sie den FX-Aufschlag für realistische Auszahlungsgebühren.`;
    case "fr": return `Affichage en ${currency}. Activez la marge de change pour inclure les frais de conversion.`;
    case "pt": return `Exibindo em ${currency}. Ative a taxa de câmbio para incluir custos de conversão.`;
    default: return `Viewing in ${currency}. Turn on Non-USD payout FX spread to include conversion fees.`;
  }
}

export function formatFxHintSidebarMsg(locale: Locale, currency: string): string {
  switch (locale) {
    case "zh": return `已选 ${currency}，点此同时勾选「非美元汇损」`;
    case "es": return `Viendo ${currency} — clic para incluir diferencial FX`;
    case "ja": return `${currency} 表示中 — クリックで為替手数料も加算`;
    case "de": return `${currency} aktiv — Klick für FX-Aufschlag`;
    case "fr": return `En ${currency} — cliquer pour inclure les frais FX`;
    case "pt": return `Em ${currency} — clique para incluir câmbio FX`;
    default: return `Viewing ${currency} — click to include FX spread`;
  }
}

export function formatFxResetLiveTitle(
  locale: Locale,
  marketRateStr: string,
  currency: string
): string {
  switch (locale) {
    case "zh": return `恢复市场价 ${marketRateStr} ${currency}`;
    case "es": return `Restaurar tasa de mercado (${marketRateStr} ${currency})`;
    case "ja": return `市場レート (${marketRateStr} ${currency}) に戻す`;
    case "de": return `Live-Kurs wiederherstellen (${marketRateStr} ${currency})`;
    case "fr": return `Rétablir le taux du marché (${marketRateStr} ${currency})`;
    case "pt": return `Restaurar câmbio de mercado (${marketRateStr} ${currency})`;
    default: return `Reset to live rate (${marketRateStr} ${currency})`;
  }
}

export function formatCompareWinnerDiff(
  locale: Locale,
  winnerName: string,
  savesYouWord: string,
  diffAnnualStr: string,
  diffMonthlyStr: string
): string {
  switch (locale) {
    case "zh": return `${winnerName} ${savesYouWord} ${diffAnnualStr}/年（每月多留 ${diffMonthlyStr}）`;
    case "es": return `${winnerName} ${savesYouWord} ${diffAnnualStr}/año (${diffMonthlyStr}/mes)`;
    case "ja": return `${winnerName} の方が年 ${diffAnnualStr} お得（月 +${diffMonthlyStr}）`;
    case "de": return `${winnerName} spart Ihnen ${diffAnnualStr}/Jahr (${diffMonthlyStr}/Monat)`;
    case "fr": return `${winnerName} vous fait économiser ${diffAnnualStr}/an (${diffMonthlyStr}/mois)`;
    case "pt": return `${winnerName} economiza ${diffAnnualStr}/ano (${diffMonthlyStr}/mês)`;
    default: return `${winnerName} ${savesYouWord} ${diffAnnualStr}/year (${diffMonthlyStr}/mo)`;
  }
}

export function formatOpenPlatformCalcAria(locale: Locale, platformName: string): string {
  switch (locale) {
    case "zh": return `打开 ${platformName} 计算器`;
    case "es": return `Abrir calculadora de ${platformName}`;
    case "ja": return `${platformName} 計算機を開く`;
    case "de": return `${platformName}-Rechner öffnen`;
    case "fr": return `Ouvrir le calculateur ${platformName}`;
    case "pt": return `Abrir calculadora da ${platformName}`;
    default: return `Open ${platformName} calculator`;
  }
}

export function formatOpenPlatformCalcTitle(locale: Locale, platformName: string): string {
  switch (locale) {
    case "zh": return `带当前参数进入 ${platformName} 专属费率计算器`;
    case "es": return `Abrir calculadora de ${platformName} con estos parámetros`;
    case "ja": return `この設定のまま ${platformName} 詳細計算機を開く`;
    case "de": return `${platformName}-Rechner mit aktuellen Werten öffnen`;
    case "fr": return `Ouvrir le calculateur ${platformName} avec ces paramètres`;
    case "pt": return `Abrir calculadora da ${platformName} com os parâmetros atuais`;
    default: return `Open ${platformName} calculator with current settings`;
  }
}

export function formatOpenPlatformOfficialTitle(locale: Locale, platformName: string): string {
  switch (locale) {
    case "zh": return `直达 ${platformName} 官方费率与税率页面`;
    case "es": return `Abrir página oficial de tarifas e impuestos de ${platformName}`;
    case "ja": return `${platformName} の公式料金・税率ページを開く`;
    case "de": return `Offizielle Gebühren- & Steuerseite von ${platformName} öffnen`;
    case "fr": return `Ouvrir la page officielle des frais et taxes de ${platformName}`;
    case "pt": return `Abrir página oficial de taxas e impostos da ${platformName}`;
    default: return `Open official ${platformName} fee & tax page`;
  }
}

export function formatTaxInlineSummary(
  locale: Locale,
  taxRatePct: number,
  taxPricingMode: "inclusive" | "exclusive"
): string {
  if (taxRatePct <= 0) return "";
  const labels = TAX_MODE_LABELS[locale] ?? TAX_MODE_LABELS.en;
  const modeLabel = taxPricingMode === "inclusive" ? labels.inclusive : labels.exclusive;
  switch (locale) {
    case "zh": return ` · 买家税率 ${taxRatePct}%(${modeLabel})`;
    case "es": return ` · Impuesto ${taxRatePct}% (${modeLabel})`;
    case "ja": return ` · 税率 ${taxRatePct}% (${modeLabel})`;
    case "de": return ` · Steuer ${taxRatePct}% (${modeLabel})`;
    case "fr": return ` · Taxe ${taxRatePct}% (${modeLabel})`;
    case "pt": return ` · Imposto ${taxRatePct}% (${modeLabel})`;
    default: return ` · ${taxRatePct}% ${taxPricingMode} tax`;
  }
}

export function formatPlatformShareSummary(params: {
  locale: Locale;
  platformName: string;
  grossPerSale: number;
  monthlySales: number;
  taxRatePct: number;
  taxPricingMode: "inclusive" | "exclusive";
  effRateStr: string;
  netPerSaleStr: string;
  monthlyNetStr: string;
  fxNote: string;
  pageUrl: string;
}): string {
  const {
    locale,
    platformName,
    grossPerSale,
    monthlySales,
    taxRatePct,
    taxPricingMode,
    effRateStr,
    netPerSaleStr,
    monthlyNetStr,
    fxNote,
    pageUrl,
  } = params;
  const taxPart = formatTaxInlineSummary(locale, taxRatePct, taxPricingMode);
  const priceStr = `$${grossPerSale.toFixed(2)}`;
  switch (locale) {
    case "zh":
      return `${platformName} 费率测算（${priceStr} × ${monthlySales} 单/月${taxPart}）：综合费率 ${effRateStr}，每单净到手 ${netPerSaleStr}，月净到手 ${monthlyNetStr}${fxNote}\n${pageUrl}`;
    case "es":
      return `Estimación ${platformName} (${priceStr} × ${monthlySales}/mes${taxPart}): tarifa efectiva ${effRateStr}, neto/pedido ${netPerSaleStr}, neto mensual ${monthlyNetStr}${fxNote}\n${pageUrl}`;
    case "ja":
      return `${platformName} 手数料試算（${priceStr} × 月${monthlySales}件${taxPart}）：実質料率 ${effRateStr}、1件手取り ${netPerSaleStr}、月間手取り ${monthlyNetStr}${fxNote}\n${pageUrl}`;
    case "de":
      return `${platformName} Gebühren (${priceStr} × ${monthlySales}/Monat${taxPart}): Eff. Rate ${effRateStr}, Netto/Order ${netPerSaleStr}, Monatsnetto ${monthlyNetStr}${fxNote}\n${pageUrl}`;
    case "fr":
      return `Estimation ${platformName} (${priceStr} × ${monthlySales}/mois${taxPart}) : taux effectif ${effRateStr}, net/vente ${netPerSaleStr}, net mensuel ${monthlyNetStr}${fxNote}\n${pageUrl}`;
    case "pt":
      return `Simulação ${platformName} (${priceStr} × ${monthlySales}/mês${taxPart}): taxa efetiva ${effRateStr}, líquido/venda ${netPerSaleStr}, líquido mensal ${monthlyNetStr}${fxNote}\n${pageUrl}`;
    default:
      return `${platformName} Fee Estimate (${priceStr} × ${monthlySales}/mo${taxPart}): ${effRateStr} eff. rate, ${netPerSaleStr} net/sale, ${monthlyNetStr}/mo net${fxNote}\n${pageUrl}`;
  }
}

export function formatHubShareSummaryHeader(params: {
  locale: Locale;
  price: number;
  sales: number;
  monthlyGrossStr: string;
  taxRatePct: number;
  taxPricingMode: "inclusive" | "exclusive";
  fxNote: string;
}): string {
  const { locale, price, sales, monthlyGrossStr, taxRatePct, taxPricingMode, fxNote } = params;
  const taxPart = formatTaxInlineSummary(locale, taxRatePct, taxPricingMode);
  switch (locale) {
    case "zh":
      return `CreatorFeeCalc 测算（$${price} × ${sales} 单/月 = ${monthlyGrossStr}/月${taxPart}）${fxNote}`;
    case "es":
      return `Estimación CreatorFeeCalc ($${price} × ${sales}/mes = ${monthlyGrossStr}/mes${taxPart})${fxNote}`;
    case "ja":
      return `CreatorFeeCalc 試算（$${price} × 月${sales}件 = ${monthlyGrossStr}/月${taxPart}）${fxNote}`;
    case "de":
      return `CreatorFeeCalc Schätzung ($${price} × ${sales}/Monat = ${monthlyGrossStr}/Monat${taxPart})${fxNote}`;
    case "fr":
      return `Estimation CreatorFeeCalc ($${price} × ${sales}/mois = ${monthlyGrossStr}/mois${taxPart})${fxNote}`;
    case "pt":
      return `Simulação CreatorFeeCalc ($${price} × ${sales}/mês = ${monthlyGrossStr}/mês${taxPart})${fxNote}`;
    default:
      return `CreatorFeeCalc Estimate ($${price} × ${sales}/mo = ${monthlyGrossStr}/mo${taxPart})${fxNote}`;
  }
}

export function formatHubShareSummaryLine(params: {
  locale: Locale;
  index: number;
  name: string;
  tierSuffix: string;
  effRateStr: string;
  annualNetStr: string;
  localStr: string;
}): string {
  const { locale, index, name, tierSuffix, effRateStr, annualNetStr, localStr } = params;
  switch (locale) {
    case "zh":
      return `${index + 1}. ${name}${tierSuffix}：综合费率 ${effRateStr}，年净到手 ${annualNetStr}${localStr}`;
    case "es":
      return `${index + 1}. ${name}${tierSuffix}: tasa eff. ${effRateStr}, ${annualNetStr}/año${localStr}`;
    case "ja":
      return `${index + 1}. ${name}${tierSuffix}：実質料率 ${effRateStr}、年間手取り ${annualNetStr}${localStr}`;
    case "de":
      return `${index + 1}. ${name}${tierSuffix}: ${effRateStr} eff., ${annualNetStr}/Jahr${localStr}`;
    case "fr":
      return `${index + 1}. ${name}${tierSuffix} : taux eff. ${effRateStr}, ${annualNetStr}/an${localStr}`;
    case "pt":
      return `${index + 1}. ${name}${tierSuffix}: taxa efetiva ${effRateStr}, ${annualNetStr}/ano${localStr}`;
    default:
      return `${index + 1}. ${name}${tierSuffix}: ${effRateStr} eff. rate, ${annualNetStr}/yr${localStr}`;
  }
}

export function formatPriceValidationHint(
  locale: Locale,
  issue: Exclude<PriceValidationIssue, null>,
  normalizedValue: string,
  isAdjustedNotice: boolean
): string {
  if (isAdjustedNotice) {
    if (issue === "precision") {
      switch (locale) {
        case "zh": return `已按两位小数四舍五入为 $${normalizedValue}`;
        case "es": return `Redondeado a 2 decimales: $${normalizedValue}`;
        case "ja": return `小数第2位までに調整しました（$${normalizedValue}）`;
        case "de": return `Auf 2 Nachkommastellen gerundet: $${normalizedValue}`;
        case "fr": return `Arrondi au centime : $${normalizedValue}`;
        case "pt": return `Arredondado para 2 casas decimais: $${normalizedValue}`;
        default: return `Rounded to $${normalizedValue}`;
      }
    }
    switch (locale) {
      case "zh": return "已自动调整为最低单价 $0.50";
      case "es": return "Ajustado al mínimo de $0.50";
      case "ja": return "最低価格 $0.50 に調整しました";
      case "de": return "Auf Mindestpreis $0.50 korrigiert";
      case "fr": return "Ajusté au minimum de $0.50";
      case "pt": return "Ajustado para o mínimo de $0.50";
      default: return "Adjusted to minimum $0.50";
    }
  }

  if (issue === "empty") {
    switch (locale) {
      case "zh": return "请输入单价，最低 $0.50（当前按 $0.50 计算）";
      case "es": return "Ingresa un precio, mín. $0.50 (calculando con $0.50)";
      case "ja": return "価格を入力してください（最低 $0.50・現在 $0.50 で試算中）";
      case "de": return "Preis eingeben, mind. $0.50 (rechnet mit $0.50)";
      case "fr": return "Saisissez un prix, min. $0.50 (calcul sur $0.50)";
      case "pt": return "Informe um preço, mín. $0.50 (calculando com $0.50)";
      default: return "Enter a price — min $0.50 (calculating at $0.50)";
    }
  }

  if (issue === "precision") {
    switch (locale) {
      case "zh": return `单价精确到美分（当前按 $${normalizedValue} 计算）`;
      case "es": return `Precio a 2 decimales (calculando con $${normalizedValue})`;
      case "ja": return `価格はセント単位まで（現在 $${normalizedValue} で試算中）`;
      case "de": return `Preis auf Cent-Genauigkeit (rechnet mit $${normalizedValue})`;
      case "fr": return `Prix au centime près (calcul sur $${normalizedValue})`;
      case "pt": return `Preço com 2 casas decimais (calculando com $${normalizedValue})`;
      default: return `Price rounds to cents (calculating at $${normalizedValue})`;
    }
  }

  switch (locale) {
    case "zh": return "单价最低 $0.50（当前按 $0.50 计算）";
    case "es": return "El precio mínimo es $0.50 (calculando con $0.50)";
    case "ja": return "最低価格は $0.50 です（現在 $0.50 で試算中）";
    case "de": return "Mindestpreis ist $0.50 (rechnet mit $0.50)";
    case "fr": return "Prix minimum $0.50 (calcul sur $0.50)";
    case "pt": return "O preço mínimo é $0.50 (calculando com $0.50)";
    default: return "Minimum price is $0.50 (calculating at $0.50)";
  }
}

export function formatSalesValidationHint(
  locale: Locale,
  issue: Exclude<SalesValidationIssue, null>,
  normalizedValue: string,
  isAdjustedNotice: boolean
): string {
  if (isAdjustedNotice) {
    if (issue === "non_integer") {
      switch (locale) {
        case "zh": return `订单数已取整为 ${normalizedValue} 单`;
        case "es": return `Pedidos redondeados a ${normalizedValue}`;
        case "ja": return `注文数を整数の ${normalizedValue} 件に丸めました`;
        case "de": return `Orders auf ${normalizedValue} gerundet`;
        case "fr": return `Ventes arrondies à ${normalizedValue}`;
        case "pt": return `Pedidos arredondados para ${normalizedValue}`;
        default: return `Rounded to ${normalizedValue} whole orders`;
      }
    }
    switch (locale) {
      case "zh": return "已自动调整为最少 1 单";
      case "es": return "Ajustado al mínimo de 1 pedido";
      case "ja": return "最小の 1 件に調整しました";
      case "de": return "Auf Minimum 1 Order korrigiert";
      case "fr": return "Ajusté au minimum de 1 vente";
      case "pt": return "Ajustado para o mínimo de 1 pedido";
      default: return "Adjusted to minimum 1 order";
    }
  }

  if (issue === "empty") {
    switch (locale) {
      case "zh": return "请输入月订单数，最少 1 单（当前按 1 单计算）";
      case "es": return "Ingresa pedidos mensuales, mín. 1 (calculando con 1)";
      case "ja": return "月間注文数を入力してください（最小 1 件・現在 1 件で試算中）";
      case "de": return "Bestellungen eingeben, mind. 1 (rechnet mit 1)";
      case "fr": return "Saisissez les ventes, min. 1 (calcul sur 1)";
      case "pt": return "Informe os pedidos, mín. 1 (calculando com 1)";
      default: return "Enter monthly orders — min 1 (calculating at 1)";
    }
  }

  if (issue === "non_integer") {
    switch (locale) {
      case "zh": return `订单数需取整，最少 1 单（当前按 ${normalizedValue} 单计算）`;
      case "es": return `Los pedidos deben ser enteros, mín. 1 (calculando con ${normalizedValue})`;
      case "ja": return `注文数は整数のみ・最小 1 件です（現在 ${normalizedValue} 件で試算中）`;
      case "de": return `Nur ganze Orders, mind. 1 (rechnet mit ${normalizedValue})`;
      case "fr": return `Ventes entières uniquement, min. 1 (calcul sur ${normalizedValue})`;
      case "pt": return `Apenas pedidos inteiros, mín. 1 (calculando com ${normalizedValue})`;
      default: return `Orders must be a whole number, min 1 (calculating at ${normalizedValue})`;
    }
  }

  switch (locale) {
    case "zh": return "月订单数最少 1 单（当前按 1 单计算）";
    case "es": return "El mínimo es 1 pedido al mes (calculando con 1)";
    case "ja": return "月間注文数は最小 1 件です（現在 1 件で試算中）";
    case "de": return "Mindestens 1 Order pro Monat (rechnet mit 1)";
    case "fr": return "Minimum 1 vente par mois (calcul sur 1)";
    case "pt": return "O mínimo é 1 pedido por mês (calculando com 1)";
    default: return "Minimum is 1 monthly order (calculating at 1)";
  }
}

export function formatHubTaxStripLine(params: {
  locale: Locale;
  taxRatePct: number;
  taxPricingMode: "inclusive" | "exclusive";
  taxMonthlyStr: string;
  secondaryAmountStr: string;
}): string {
  const { locale, taxRatePct, taxPricingMode, taxMonthlyStr, secondaryAmountStr } = params;
  const pct = Number(taxRatePct.toFixed(1));
  if (taxPricingMode === "inclusive") {
    switch (locale) {
      case "zh": return `含 ${pct}% 税费：−${taxMonthlyStr}/月 · 税前 ${secondaryAmountStr}/月`;
      case "es": return `Incl. ${pct}% imp.: −${taxMonthlyStr}/mes · Neto imp.: ${secondaryAmountStr}/mes`;
      case "ja": return `税込 ${pct}%：−${taxMonthlyStr}/月 · 税抜 ${secondaryAmountStr}/月`;
      case "de": return `Inkl. ${pct}% Steuer: −${taxMonthlyStr}/Mo · Nettobasis: ${secondaryAmountStr}/Mo`;
      case "fr": return `Taxe ${pct}% incl. : −${taxMonthlyStr}/mois · HT : ${secondaryAmountStr}/mois`;
      case "pt": return `Incl. ${pct}% imp.: −${taxMonthlyStr}/mês · Base s/ imp.: ${secondaryAmountStr}/mês`;
      default: return `Incl. ${pct}% tax: −${taxMonthlyStr}/mo · Ex-tax: ${secondaryAmountStr}/mo`;
    }
  }
  switch (locale) {
    case "zh": return `买家实付（+${pct}% 税）：${secondaryAmountStr}/月 · 其中税费 ${taxMonthlyStr}/月`;
    case "es": return `Comprador paga (+${pct}% imp.): ${secondaryAmountStr}/mes · Imp.: ${taxMonthlyStr}/mes`;
    case "ja": return `購入者支払額（+${pct}% 税）：${secondaryAmountStr}/月 · 税額 ${taxMonthlyStr}/月`;
    case "de": return `Käufer zahlt (+${pct}% St.): ${secondaryAmountStr}/Mo · Steuer: ${taxMonthlyStr}/Mo`;
    case "fr": return `Client paie (+${pct}% taxe) : ${secondaryAmountStr}/mois · Taxe : ${taxMonthlyStr}/mois`;
    case "pt": return `Comprador paga (+${pct}% imp.): ${secondaryAmountStr}/mês · Imp.: ${taxMonthlyStr}/mês`;
    default: return `Buyer pays (+${pct}% tax): ${secondaryAmountStr}/mo · Tax: ${taxMonthlyStr}/mo`;
  }
}

export function formatHubTaxFormulaNote(locale: Locale): string {
  switch (locale) {
    case "zh":
      return "口径说明：综合费率 = 平台及通道手续费 ÷ 标价毛收入；月净到手已扣除代收税费（不含税模式费率按买家实付含税总额计算）。";
    case "es":
      return "Nota fiscal: tasa efectiva = comisiones ÷ ingresos de lista; el neto mensual ya descuenta el impuesto recaudado.";
    case "ja":
      return "計算基準：実質料率 = 手数料 ÷ 表示売上；月間手取りからは購入者税額を控除済みです（外税時は税込決済額に対して％課金）。";
    case "de":
      return "Steuer-Hinweis: Effektivsatz = Gebühren ÷ Listenumsatz; im Monatsnetto ist die abgeführte Steuer bereits abgezogen.";
    case "fr":
      return "Note fiscale : taux effectif = frais ÷ revenu affiché ; le net mensuel déduit déjà la taxe collectée.";
    case "pt":
      return "Nota fiscal: taxa efetiva = taxas ÷ receita listada; o líquido mensal já exclui o imposto recolhido.";
    default:
      return "Tax basis: Effective rate = fees ÷ list revenue; Net Take-Home excludes collected buyer tax (% fees apply on tax-inclusive checkout total).";
  }
}

export function formatHubNonMorWarning(
  locale: Locale,
  bestName: string,
  bestMorName: string
): string {
  switch (locale) {
    case "zh":
      return `${bestName} 仅按通道手续费排第 1，但不代报全球 VAT/销售税（不含自行报税工具与合规成本）；对比全包税 MoR 首选：${bestMorName}。`;
    case "es":
      return `${bestName} lidera solo por comisión base, pero no gestiona VAT/impuestos globales; compáralo con el mejor MoR: ${bestMorName}.`;
    case "ja":
      return `${bestName} は決済手数料のみで1位ですが、各国の VAT/売上税の申告は自己対応です。税務代行込みの MoR 最安は ${bestMorName} です。`;
    case "de":
      return `${bestName} liegt nur bei reinen Zahlungsgebühren vorn, übernimmt aber keine globale VAT/Steuerabführung. Bester MoR: ${bestMorName}.`;
    case "fr":
      return `${bestName} est n°1 sur les frais bruts mais ne gère pas la TVA mondiale (coût fiscal exclu). Meilleur MoR : ${bestMorName}.`;
    case "pt":
      return `${bestName} lidera apenas nas taxas brutas, mas exige gestão própria de impostos/VAT. Melhor MoR: ${bestMorName}.`;
    default:
      return `${bestName} ranks #1 on raw processing fees, but is self-managed (excludes global VAT/sales tax filing cost). Best full MoR: ${bestMorName}.`;
  }
}

export function formatFilterMorBtn(locale: Locale): string {
  switch (locale) {
    case "zh": return "只看 MoR 平台";
    case "es": return "Solo MoR";
    case "ja": return "MoR のみ表示";
    case "de": return "Nur MoR zeigen";
    case "fr": return "MoR uniquement";
    case "pt": return "Filtrar só MoR";
    default: return "Filter MoR only";
  }
}

export function formatAchIntlConflictNotice(locale: Locale): string {
  switch (locale) {
    case "zh":
      return "美国银行 ACH 仅支持美国本土美元账户；同时勾选「非美/国际卡 (+1.5%)」会给不支持 ACH 的「按刷卡估算」平台额外加收跨境费。";
    case "es":
      return "ACH bancario EE. UU. solo admite cuentas locales en USD; mantener marcada la tarjeta internacional (+1.5%) añade recargo a las plataformas con respaldo por tarjeta.";
    case "ja":
      return "米国 ACH は米国内ドル口座専用です。「海外カード (+1.5%)」を併用すると、ACH 非対応のカード試算プラットフォームに海外加算が適用されます。";
    case "de":
      return "US-Bank-ACH gilt nur für US-USD-Konten; bleibt „International (+1,5 %)“ aktiv, fällt bei Card-Fallback-Plattformen weiter der Auslandszuschlag an.";
    case "fr":
      return "Le prélèvement ACH US est réservé aux comptes américains ; garder « International (+1,5 %) » coché ajoute ce surcoût aux plateformes repliées sur carte.";
    case "pt":
      return "O ACH bancário dos EUA vale só para contas locais em USD; manter “Internacional (+1,5%)” marcado aplica sobretaxa às plataformas com fallback por cartão.";
    default:
      return "US Bank ACH only applies to domestic USD accounts; keeping “International (+1.5%)” enabled still adds cross-border fees to card-fallback platforms.";
  }
}

export function formatTurnOffIntlBtn(locale: Locale): string {
  switch (locale) {
    case "zh": return "关闭非美/国际卡";
    case "es": return "Desactivar Internacional";
    case "ja": return "海外カードをオフ";
    case "de": return "International aus";
    case "fr": return "Désactiver Intl";
    case "pt": return "Desativar Intl";
    default: return "Turn off Intl";
  }
}

export function formatSunsetShortBadge(locale: Locale): string {
  switch (locale) {
    case "zh": return "2027年3月停服";
    case "es": return "Cierre mar 2027";
    case "ja": return "2027年3月終了";
    case "de": return "Auslauf 03/2027";
    case "fr": return "Arrêt mars 2027";
    case "pt": return "Encerra mar 2027";
    default: return "Sunset Mar 2027";
  }
}

export function formatLemonSqueezySunsetBanner(locale: Locale): {
  title: string;
  body: string;
  milestones: Array<{ date: string; label: string }>;
  benchmarkNote: string;
  officialLinkLabel: string;
  officialUrl: string;
  cta: string;
} {
  const officialUrl = "https://docs.lemonsqueezy.com/migration";
  switch (locale) {
    case "zh":
      return {
        title: "官方停服与迁移通知：Lemon Squeezy 将于 2027 年 3 月 31 日停止所有交易与续费（不提供延期）",
        body: "Lemon Squeezy 已于 2026-11-16 停止新用户与新店铺注册，并于 2026-12-02 上线迁往 Stripe Managed Payments 的迁移工具（限符合资格地区/业务）。官方建议最晚 2027 年 1 月中旬启动迁移（全程约需 8 周），2027-03-31 起将彻底停止处理所有交易及存量订阅续费，且不提供延期。",
        milestones: [
          { date: "2026-11-16", label: "停止新用户与新店铺注册" },
          { date: "2026-12-02", label: "上线迁往 Stripe Managed Payments 工具" },
          { date: "2027-01 中旬", label: "官方建议最晚启动迁移（约需 8 周）" },
          { date: "2027-03-31", label: "停止所有交易与存量续费（无延期）" },
        ],
        benchmarkNote: "计算器保留 Lemon Squeezy 现有费率（5% + $0.50 起）仅作为存量店铺迁往 Paddle、Dodo Payments、Polar、Creem、Payhip、Gumroad 或 Stripe 时的基准对照，不再推荐新店注册开户。",
        officialLinkLabel: "官方迁移文档 (docs.lemonsqueezy.com/migration)",
        officialUrl,
        cta: "对比迁移替代方案",
      };
    case "es":
      return {
        title: "Aviso oficial de cierre y migración: Lemon Squeezy dejará de procesar pagos y renovaciones el 31 de marzo de 2027 (sin prórrogas)",
        body: "Lemon Squeezy dejó de aceptar nuevos usuarios y tiendas el 16/11/2026 y lanzó el 02/12/2026 su herramienta oficial de migración a Stripe Managed Payments (sujeta a elegibilidad). Se recomienda iniciar la migración a más tardar a mediados de enero de 2027 (~8 semanas), ya que el 31/03/2027 cesarán todos los cobros y renovaciones sin extensiones.",
        milestones: [
          { date: "2026-11-16", label: "Cierre de nuevos registros y tiendas" },
          { date: "2026-12-02", label: "Herramienta oficial a Stripe Managed Payments" },
          { date: "Mediados ene 2027", label: "Inicio recomendado de migración (~8 semanas)" },
          { date: "2027-03-31", label: "Fin de cobros y renovaciones (sin prórroga)" },
        ],
        benchmarkNote: "Esta calculadora conserva la tarifa histórica de Lemon Squeezy (desde 5 % + $0,50) como referencia de salida para tiendas activas que migran a Paddle, Dodo Payments, Polar, Creem, Payhip, Gumroad o Stripe; no se recomienda abrir nuevas tiendas.",
        officialLinkLabel: "Guía oficial de migración",
        officialUrl,
        cta: "Comparar alternativas activas",
      };
    case "ja":
      return {
        title: "公式サービス終了・移行のお知らせ：Lemon Squeezy は 2027 年 3 月 31 日に全決済および既存サブスク更新を終了（延長なし）",
        body: "Lemon Squeezy は 2026 年 11 月 16 日に新規ユーザー・新規ストア登録を停止し、2026 年 12 月 2 日に Stripe Managed Payments への公式移行ツール（対象地域・事業限定）を公開しました。完全移行には約 8 週間かかるため公式は 2027 年 1 月中旬までの着手開始を推奨しており、2027 年 3 月 31 日をもって既存サブスクリプション更新を含む全取引が延長なしで停止されます。",
        milestones: [
          { date: "2026-11-16", label: "新規ユーザー・新規ストア登録を停止" },
          { date: "2026-12-02", label: "Stripe Managed Payments 移行ツール公開" },
          { date: "2027年1月中旬", label: "公式推奨の最終着手期限（移行約8週間）" },
          { date: "2027-03-31", label: "全決済・サブスク更新を終了（延長なし）" },
        ],
        benchmarkNote: "本計算機は既存ストアが Paddle・Dodo Payments・Polar・Creem・Payhip・Gumroad・Stripe へ移行する際の手数料比較ベンチマークとして現行料率（5% + $0.50〜）を維持しています。新規ストア開設は推奨していません。",
        officialLinkLabel: "Lemon Squeezy 公式移行ガイド",
        officialUrl,
        cta: "移行先の手数料を比較",
      };
    case "de":
      return {
        title: "Offizieller Abschalt- & Migrationshinweis: Lemon Squeezy beendet am 31. März 2027 alle Zahlungen & Abo-Verlängerungen (keine Verlängerung)",
        body: "Lemon Squeezy akzeptiert seit dem 16.11.2026 keine neuen Nutzer oder Shops mehr und startete am 02.12.2026 das Migrationstool zu Stripe Managed Payments (für berechtigte Regionen/Unternehmen). Da die Umstellung rund 8 Wochen dauert, empfiehlt der Anbieter den Start bis spätestens Mitte Januar 2027; ab dem 31.03.2027 werden sämtliche Zahlungen und laufende Abos ohne Fristverlängerung gestoppt.",
        milestones: [
          { date: "2026-11-16", label: "Neuregistrierungen & neue Shops geschlossen" },
          { date: "2026-12-02", label: "Migrationstool zu Stripe Managed Payments" },
          { date: "Mitte Jan 2027", label: "Empfohlener spätester Start (~8 Wochen)" },
          { date: "2027-03-31", label: "Stopp aller Zahlungen & Abos (ohne Aufschub)" },
        ],
        benchmarkNote: "Der Rechner behält die bestehende Lemon-Squeezy-Gebührenstruktur (ab 5 % + $0,50) ausschließlich als Ausstiegs-Benchmark für Bestandsshops beim Wechsel zu Paddle, Dodo Payments, Polar, Creem, Payhip, Gumroad oder Stripe bei.",
        officialLinkLabel: "Offizielle Migrationsdoku",
        officialUrl,
        cta: "Aktive Alternativen vergleichen",
      };
    case "fr":
      return {
        title: "Avis officiel de fermeture et migration : Lemon Squeezy arrête tout paiement et renouvellement le 31 mars 2027 (sans report)",
        body: "Lemon Squeezy n'accepte plus de nouveaux utilisateurs ni de nouvelles boutiques depuis le 16/11/2026 et a lancé le 02/12/2026 l'outil officiel de migration vers Stripe Managed Payments (selon éligibilité). La migration prenant environ 8 semaines, l'éditeur recommande de démarrer au plus tard mi-janvier 2027 ; dès le 31/03/2027, toutes les transactions et renouvellements s'arrêteront sans délai supplémentaire.",
        milestones: [
          { date: "2026-11-16", label: "Arrêt des nouvelles inscriptions et boutiques" },
          { date: "2026-12-02", label: "Outil officiel vers Stripe Managed Payments" },
          { date: "Mi-janv. 2027", label: "Démarrage conseillé au plus tard (~8 semaines)" },
          { date: "2027-03-31", label: "Fin de tout paiement et abonnement (sans report)" },
        ],
        benchmarkNote: "Ce calculateur conserve le barème Lemon Squeezy (dès 5 % + 0,50 $) uniquement comme repère de sortie pour les boutiques existantes migrant vers Paddle, Dodo Payments, Polar, Creem, Payhip, Gumroad ou Stripe ; aucune nouvelle boutique n'est recommandée.",
        officialLinkLabel: "Documentation officielle de migration",
        officialUrl,
        cta: "Comparer les alternatives actives",
      };
    case "pt":
      return {
        title: "Aviso oficial de encerramento e migração: a Lemon Squeezy encerra todas as cobranças e renovações em 31 de março de 2027 (sem prorrogação)",
        body: "A Lemon Squeezy deixou de aceitar novos usuários e lojas em 16/11/2026 e lançou em 02/12/2026 a ferramenta oficial de migração para o Stripe Managed Payments (para regiões e negócios elegíveis). A documentação recomenda iniciar até meados de janeiro de 2027 (~8 semanas), pois em 31/03/2027 todas as transações e renovações serão encerradas sem extensão.",
        milestones: [
          { date: "2026-11-16", label: "Fim de novos cadastros e novas lojas" },
          { date: "2026-12-02", label: "Ferramenta oficial para Stripe Managed Payments" },
          { date: "Meados jan 2027", label: "Prazo recomendado para iniciar (~8 semanas)" },
          { date: "2027-03-31", label: "Fim de pagamentos e assinaturas (sem prorrogação)" },
        ],
        benchmarkNote: "Esta calculadora mantém a tabela atual da Lemon Squeezy (a partir de 5% + $0,50) apenas como referência de saída para lojas existentes que migram para Paddle, Dodo Payments, Polar, Creem, Payhip, Gumroad ou Stripe.",
        officialLinkLabel: "Guia oficial de migração",
        officialUrl,
        cta: "Comparar alternativas ativas",
      };
    default:
      return {
        title: "Official wind-down & migration notice: Lemon Squeezy stops all transactions and renewals on March 31, 2027 (no extensions)",
        body: "Lemon Squeezy stopped accepting new users and new store sign-ups on Nov 16, 2026 and launched its official migration tool to Stripe Managed Payments on Dec 2, 2026 (eligible regions/businesses only). Full migration takes ~8 weeks, so Lemon Squeezy recommends starting by mid-January 2027 before all transaction processing and existing subscription renewals stop on March 31, 2027 with no extensions offered.",
        milestones: [
          { date: "2026-11-16", label: "Stopped new users & new store sign-ups" },
          { date: "2026-12-02", label: "Stripe Managed Payments migration tool live" },
          { date: "Mid-Jan 2027", label: "Recommended latest start (~8 weeks)" },
          { date: "2027-03-31", label: "Stops all transactions & renewals (no extensions)" },
        ],
        benchmarkNote: "This calculator retains Lemon Squeezy's existing fee model (5% + $0.50 base + surcharges) strictly as a migration benchmark for existing stores moving to Paddle, Dodo Payments, Polar, Creem, Payhip, Gumroad, or Stripe—not for new store sign-ups.",
        officialLinkLabel: "Official migration docs (docs.lemonsqueezy.com/migration)",
        officialUrl,
        cta: "Compare active alternatives",
      };
  }
}

export function formatNegativeNetNotice(
  locale: Locale,
  listPriceStr: string,
  feesAndTaxStr: string
): { title: string; body: string } {
  switch (locale) {
    case "zh":
      return {
        title: "当前定价比总扣除还低（净亏损）",
        body: "每单标价 " + listPriceStr + "，但税费与手续费合计 " + feesAndTaxStr + "——若按当前参数成交会倒贴。建议提高标价，或切换到「反向算标价」倒推保底定价。",
      };
    case "es":
      return {
        title: "Pérdida neta por venta con este precio",
        body: "Tu precio (" + listPriceStr + ") es igual o menor que las comisiones e impuestos totales (" + feesAndTaxStr + "). Sube el precio o cambia a Precio Inverso para cubrir costes.",
      };
    case "ja":
      return {
        title: "手数料・税額が販売価格を上回っています（赤字）",
        body: "販売価格 " + listPriceStr + " に対して手数料・税金の合計が " + feesAndTaxStr + " となり手取りが残りません。価格を上げるか「販売価格を逆算」モードをご使用ください。",
      };
    case "de":
      return {
        title: "Negativer Nettoerlös bei diesem Preis",
        body: "Ihr Listenpreis (" + listPriceStr + ") liegt auf oder unter den gesamten Gebühren und Steuern (" + feesAndTaxStr + "). Erhöhen Sie den Preis oder wechseln Sie zum Zielpreis-Rechner.",
      };
    case "fr":
      return {
        title: "Perte nette à ce tarif de vente",
        body: "Votre prix (" + listPriceStr + ") est inférieur ou égal aux frais et taxes cumulés (" + feesAndTaxStr + "). Augmentez le prix ou passez en mode Prix Inversé.",
      };
    case "pt":
      return {
        title: "Prejuízo líquido por venda neste preço",
        body: "Seu preço (" + listPriceStr + ") é menor ou igual ao total de taxas e impostos (" + feesAndTaxStr + "). Aumente o preço ou alterne para o modo Preço Reverso.",
      };
    default:
      return {
        title: "Net loss at this price point",
        body: "Your " + listPriceStr + " list price does not cover total fees and tax (" + feesAndTaxStr + "). Raise your price or switch to Reverse Price to protect your margin.",
      };
  }
}

export function formatHubMobileResultsJump(
  locale: Locale,
  winnerShortName: string,
  metricStr: string,
  isReverse: boolean
): string {
  switch (locale) {
    case "zh":
      return isReverse
        ? "最低标价：" + winnerShortName + "（" + metricStr + "）· 看全部 15 家 ↓"
        : "省钱第 1：" + winnerShortName + "（" + metricStr + "）· 看全部 15 家 ↓";
    case "es":
      return isReverse
        ? "Precio más bajo: " + winnerShortName + " (" + metricStr + ") · Ver las 15 ↓"
        : "N.º 1 ahora: " + winnerShortName + " (" + metricStr + ") · Ver las 15 ↓";
    case "ja":
      return isReverse
        ? "最安販売価格：" + winnerShortName + "（" + metricStr + "）· 15社の順位を見る ↓"
        : "現在の1位：" + winnerShortName + "（" + metricStr + "）· 15社の順位を見る ↓";
    case "de":
      return isReverse
        ? "Niedrigster Preis: " + winnerShortName + " (" + metricStr + ") · Alle 15 ansehen ↓"
        : "Aktuell #1: " + winnerShortName + " (" + metricStr + ") · Alle 15 ansehen ↓";
    case "fr":
      return isReverse
        ? "Prix le plus bas : " + winnerShortName + " (" + metricStr + ") · Voir les 15 ↓"
        : "N° 1 actuel : " + winnerShortName + " (" + metricStr + ") · Voir les 15 ↓";
    case "pt":
      return isReverse
        ? "Menor preço: " + winnerShortName + " (" + metricStr + ") · Ver todas as 15 ↓"
        : "Nº 1 agora: " + winnerShortName + " (" + metricStr + ") · Ver todas as 15 ↓";
    default:
      return isReverse
        ? "Lowest price: " + winnerShortName + " (" + metricStr + ") · Jump to all 15 ↓"
        : "Current #1: " + winnerShortName + " (" + metricStr + ") · Jump to all 15 ↓";
  }
}

export function formatHubMobileEditInputs(locale: Locale): string {
  switch (locale) {
    case "zh": return "修改参数 ↑";
    case "es": return "Editar datos ↑";
    case "ja": return "条件を編集 ↑";
    case "de": return "Eingaben ↑";
    case "fr": return "Modifier ↑";
    case "pt": return "Editar dados ↑";
    default: return "Edit inputs ↑";
  }
}

export function formatHubReverseLabels(locale: Locale) {
  switch (locale) {
    case "zh":
      return {
        targetNetLabel: "目标净到手/单",
        monthlyTarget: "目标月净到手",
        annualTarget: "目标年净到手",
        kpiBest: "最低保底标价",
        kpiBestMor: "MoR 最低标价",
        kpiSpread: "每单标价最高可省",
        kpiSpreadSub: "对比最贵方案",
        colRequiredPrice: "需定价 (保净)",
        colPriceGap: "比最低多定",
        sortOptRequired: "按最低保底标价",
        csvColRequired: "所需最低标价 (USD)",
      };
    case "es":
      return {
        targetNetLabel: "Neto Objetivo / Venta",
        monthlyTarget: "Meta Neta Mensual",
        annualTarget: "Meta Neta Anual",
        kpiBest: "Precio Lista Más Bajo",
        kpiBestMor: "MoR Más Barato",
        kpiSpread: "Ahorro máx. / venta",
        kpiSpreadSub: "vs el precio más alto",
        colRequiredPrice: "Precio necesario",
        colPriceGap: "Sobre el menor",
        sortOptRequired: "Menor precio necesario",
        csvColRequired: "Precio de lista necesario (USD)",
      };
    case "ja":
      return {
        targetNetLabel: "目標手取り / 件",
        monthlyTarget: "目標月間手取り",
        annualTarget: "目標年間手取り",
        kpiBest: "最安設定価格",
        kpiBestMor: "MoR 最安価格",
        kpiSpread: "1件あたりの価格差",
        kpiSpreadSub: "最高価格との比較",
        colRequiredPrice: "必要販売価格",
        colPriceGap: "最安との差",
        sortOptRequired: "必要価格が安い順",
        csvColRequired: "必要販売価格 (USD)",
      };
    case "de":
      return {
        targetNetLabel: "Ziel-Netto / Verkauf",
        monthlyTarget: "Monats-Zielnetto",
        annualTarget: "Jahres-Zielnetto",
        kpiBest: "Niedrigster Zielpreis",
        kpiBestMor: "Günstigster MoR-Preis",
        kpiSpread: "Preisvorteil / Order",
        kpiSpreadSub: "vs. teuerste Plattform",
        colRequiredPrice: "Nötiger Preis",
        colPriceGap: "Über Minimum",
        sortOptRequired: "Niedrigster Zielpreis",
        csvColRequired: "Benötigter Listenpreis (USD)",
      };
    case "fr":
      return {
        targetNetLabel: "Net Visé / Vente",
        monthlyTarget: "Net Visé Mensuel",
        annualTarget: "Net Visé Annuel",
        kpiBest: "Prix Minimum Requis",
        kpiBestMor: "MoR le Moins Cher",
        kpiSpread: "Écart max / vente",
        kpiSpreadSub: "vs le plus élevé",
        colRequiredPrice: "Prix à afficher",
        colPriceGap: "Surcoût / min",
        sortOptRequired: "Prix minimum requis",
        csvColRequired: "Prix catalogue requis (USD)",
      };
    case "pt":
      return {
        targetNetLabel: "Líquido Alvo / Venda",
        monthlyTarget: "Meta Líquida Mensal",
        annualTarget: "Meta Líquida Anual",
        kpiBest: "Menor Preço de Lista",
        kpiBestMor: "MoR Mais Barato",
        kpiSpread: "Diferença máx. / venda",
        kpiSpreadSub: "vs maior preço",
        colRequiredPrice: "Preço necessário",
        colPriceGap: "Acima do menor",
        sortOptRequired: "Menor preço necessário",
        csvColRequired: "Preço de lista necessário (USD)",
      };
    default:
      return {
        targetNetLabel: "Target Net / Sale",
        monthlyTarget: "Monthly Target Net",
        annualTarget: "Annual Target Net",
        kpiBest: "Lowest List Price",
        kpiBestMor: "Lowest-Price MoR",
        kpiSpread: "Price Gap / Sale",
        kpiSpreadSub: "vs highest price",
        colRequiredPrice: "Charge to Net",
        colPriceGap: "vs Lowest",
        sortOptRequired: "Lowest List Price",
        csvColRequired: "Required List Price (USD)",
      };
  }
}

export function formatHubReverseShareHeader(params: {
  locale: Locale;
  targetNet: number;
  sales: number;
  taxRatePct: number;
  taxPricingMode: "inclusive" | "exclusive";
  fxNote: string;
}): string {
  const { locale, targetNet, sales, taxRatePct, taxPricingMode, fxNote } = params;
  const taxPart = formatTaxInlineSummary(locale, taxRatePct, taxPricingMode);
  const tStr = "$" + targetNet.toFixed(2);
  switch (locale) {
    case "zh":
      return "CreatorFeeCalc 反向保净定价测算（每单目标净到手 " + tStr + " × " + sales + " 单/月" + taxPart + "）" + fxNote;
    case "es":
      return "Precio inverso CreatorFeeCalc (meta neta " + tStr + " × " + sales + "/mes" + taxPart + ")" + fxNote;
    case "ja":
      return "CreatorFeeCalc 逆算試算（目標手取り " + tStr + " × 月" + sales + "件" + taxPart + "）" + fxNote;
    case "de":
      return "CreatorFeeCalc Zielpreis-Rechner (Ziel-Netto " + tStr + " × " + sales + "/Monat" + taxPart + ")" + fxNote;
    case "fr":
      return "Prix inversé CreatorFeeCalc (net visé " + tStr + " × " + sales + "/mois" + taxPart + ")" + fxNote;
    case "pt":
      return "Preço reverso CreatorFeeCalc (líquido alvo " + tStr + " × " + sales + "/mês" + taxPart + ")" + fxNote;
    default:
      return "CreatorFeeCalc Reverse Pricing (Target " + tStr + " net × " + sales + "/mo" + taxPart + ")" + fxNote;
  }
}

export function formatHubReverseShareLine(params: {
  locale: Locale;
  index: number;
  name: string;
  tierSuffix: string;
  requiredPriceStr: string;
  effRateStr: string;
  localStr: string;
}): string {
  const { locale, index, name, tierSuffix, requiredPriceStr, effRateStr, localStr } = params;
  switch (locale) {
    case "zh":
      return (index + 1) + ". " + name + tierSuffix + "：需定价 " + requiredPriceStr + localStr + "（综合费率 " + effRateStr + "）";
    case "es":
      return (index + 1) + ". " + name + tierSuffix + ": cobrar " + requiredPriceStr + localStr + " (tasa eff. " + effRateStr + ")";
    case "ja":
      return (index + 1) + ". " + name + tierSuffix + "：必要価格 " + requiredPriceStr + localStr + "（実質料率 " + effRateStr + "）";
    case "de":
      return (index + 1) + ". " + name + tierSuffix + ": Preis " + requiredPriceStr + localStr + " (" + effRateStr + " eff.)";
    case "fr":
      return (index + 1) + ". " + name + tierSuffix + " : afficher " + requiredPriceStr + localStr + " (taux eff. " + effRateStr + ")";
    case "pt":
      return (index + 1) + ". " + name + tierSuffix + ": cobrar " + requiredPriceStr + localStr + " (taxa ef. " + effRateStr + ")";
    default:
      return (index + 1) + ". " + name + tierSuffix + ": charge " + requiredPriceStr + localStr + " (" + effRateStr + " eff. rate)";
  }
}

export function formatLocalInputUsdEquiv(locale: Locale, usdStr: string): string {
  switch (locale) {
    case "zh": return "约折合 " + usdStr + " USD 参与算费";
    case "es": return "Equivale a " + usdStr + " USD en el cálculo";
    case "ja": return "計算基準：" + usdStr + " USD 相当";
    case "de": return "Entspricht " + usdStr + " USD in der Berechnung";
    case "fr": return "Équivaut à " + usdStr + " USD pour le calcul";
    case "pt": return "Equivale a " + usdStr + " USD no cálculo";
    default: return "Modeled at " + usdStr + " USD";
  }
}

export function formatCompareReverseHeader(
  locale: Locale,
  targetStr: string,
  sales: number
): string {
  switch (locale) {
    case "zh": return `反向保净 ${targetStr} 最低标价（${sales} 单/月）`;
    case "es": return `Precio mínimo para netear ${targetStr} (${sales}/mes)`;
    case "ja": return `手取り ${targetStr} 確保の最安設定価格（月 ${sales} 件）`;
    case "de": return `Niedrigster Zielpreis für ${targetStr} Netto (${sales}/Monat)`;
    case "fr": return `Prix minimum pour ${targetStr} net (${sales}/mois)`;
    case "pt": return `Menor preço para líquido ${targetStr} (${sales}/mês)`;
    default: return `Lowest Price to Net ${targetStr} (${sales}/mo)`;
  }
}

export function formatCompareReverseWinnerDiff(
  locale: Locale,
  winnerName: string,
  diffPerSaleStr: string,
  reqWinnerStr: string,
  reqLoserStr: string
): string {
  switch (locale) {
    case "zh": return `${winnerName} 每单可少定价 ${diffPerSaleStr}（保底定价 ${reqWinnerStr} vs ${reqLoserStr}）`;
    case "es": return `${winnerName} permite cobrar ${diffPerSaleStr} menos por venta (${reqWinnerStr} vs ${reqLoserStr})`;
    case "ja": return `${winnerName} の方が 1件あたり ${diffPerSaleStr} 安く設定可能（${reqWinnerStr} vs ${reqLoserStr}）`;
    case "de": return `${winnerName} ermöglicht ${diffPerSaleStr} niedrigeren Preis (${reqWinnerStr} vs. ${reqLoserStr})`;
    case "fr": return `${winnerName} permet un prix inférieur de ${diffPerSaleStr} par vente (${reqWinnerStr} vs ${reqLoserStr})`;
    case "pt": return `${winnerName} permite cobrar ${diffPerSaleStr} a menos por venda (${reqWinnerStr} vs ${reqLoserStr})`;
    default: return `${winnerName} lets you charge ${diffPerSaleStr} less per sale (${reqWinnerStr} vs ${reqLoserStr})`;
  }
}

export function formatCompareReverseBadge(locale: Locale): string {
  switch (locale) {
    case "zh": return "最低保底标价";
    case "es": return "Menor Precio";
    case "ja": return "最安設定価格";
    case "de": return "Niedrigster Preis";
    case "fr": return "Prix Plus Bas";
    case "pt": return "Menor Preço";
    default: return "Lowest List Price";
  }
}

export function formatCreemQuickTableBadge(locale: Locale, sales: number): string {
  switch (locale) {
    case "zh": return `含 1% 银行提现费（最低 $7）· 按月销 ${sales} 单测算`;
    case "es": return `Incl. retiro bancario 1% (mín. $7) · Calculado a ${sales} ventas/mes`;
    case "ja": return `銀行出金 1%（最低 $7）込み · 月 ${sales} 件で試算`;
    case "de": return `Inkl. 1 % Bankauszahlung (min. $7) · Basis: ${sales} Orders/Monat`;
    case "fr": return `Inclut retrait bancaire 1 % (min. 7 $) · Base ${sales} ventes/mois`;
    case "pt": return `Inclui saque bancário 1% (mín. $7) · Base ${sales} vendas/mês`;
    default: return `Includes 1% ($7 min) bank payout · Modeled at ${sales} sales/mo`;
  }
}

export function formatNotFoundCopy(locale: Locale): {
  seoTitle: string;
  badge: string;
  title: string;
  desc: string;
  ctaHome: string;
  ctaCompare: string;
  popularCalcs: string;
  popularComps: string;
} {
  switch (locale) {
    case "zh":
      return {
        seoTitle: "404 页面未找到 | CreatorFeeCalc",
        badge: "404 · 页面未找到",
        title: "这个页面不存在或已迁移",
        desc: "你访问的链接可能已失效或拼写有误。可以直接回到 15 平台费率工作台，或打开以下常用平台计算器。",
        ctaHome: "返回 15 平台对比首页",
        ctaCompare: "查看 9 组两两对比",
        popularCalcs: "热门单平台费率计算器",
        popularComps: "热门平台对比",
      };
    case "es":
      return {
        seoTitle: "404 Página no encontrada | CreatorFeeCalc",
        badge: "404 · Página no encontrada",
        title: "No encontramos esa página",
        desc: "El enlace puede estar desactualizado o mal escrito. Vuelve a la tabla de 15 plataformas o abre directamente una calculadora popular.",
        ctaHome: "Volver al comparador (15 plataformas)",
        ctaCompare: "Ver comparativas cara a cara",
        popularCalcs: "Calculadoras populares",
        popularComps: "Comparativas populares",
      };
    case "ja":
      return {
        seoTitle: "404 ページが見つかりません | CreatorFeeCalc",
        badge: "404 · ページが見つかりません",
        title: "お探しのページは見つかりませんでした",
        desc: "URL が変更されたか入力に誤りがある可能性があります。15プラットフォーム比較表に戻るか、よく使われる計算ツールを開いてください。",
        ctaHome: "15プラットフォーム比較へ戻る",
        ctaCompare: "2社直接比較を見る",
        popularCalcs: "人気の手数料計算ツール",
        popularComps: "人気の直接比較",
      };
    case "de":
      return {
        seoTitle: "404 Seite nicht gefunden | CreatorFeeCalc",
        badge: "404 · Seite nicht gefunden",
        title: "Diese Seite wurde nicht gefunden",
        desc: "Der Link ist möglicherweise veraltet oder falsch geschrieben. Kehren Sie zum 15-Plattform-Rechner zurück oder öffnen Sie direkt einen Einzelrechner.",
        ctaHome: "Zurück zum 15-Plattform-Vergleich",
        ctaCompare: "Direktvergleiche ansehen",
        popularCalcs: "Beliebte Gebührenrechner",
        popularComps: "Beliebte Direktvergleiche",
      };
    case "fr":
      return {
        seoTitle: "404 Page introuvable | CreatorFeeCalc",
        badge: "404 · Page introuvable",
        title: "Cette page est introuvable",
        desc: "Le lien a peut-être été déplacé ou contient une erreur. Revenez au comparateur des 15 plateformes ou ouvrez un calculateur populaire.",
        ctaHome: "Retour au comparateur (15 plateformes)",
        ctaCompare: "Voir les duels comparatifs",
        popularCalcs: "Calculateurs populaires",
        popularComps: "Comparatifs populaires",
      };
    case "pt":
      return {
        seoTitle: "404 Página não encontrada | CreatorFeeCalc",
        badge: "404 · Página não encontrada",
        title: "Não encontramos esta página",
        desc: "O link pode estar desatualizado ou digitado incorretamente. Volte ao painel das 15 plataformas ou abra uma calculadora popular abaixo.",
        ctaHome: "Voltar às 15 plataformas",
        ctaCompare: "Ver comparativos diretos",
        popularCalcs: "Calculadoras populares",
        popularComps: "Comparativos populares",
      };
    default:
      return {
        seoTitle: "404 Page Not Found | CreatorFeeCalc",
        badge: "404 · Page Not Found",
        title: "We couldn't find that page",
        desc: "The URL may have moved or been mistyped. Head back to the 15-platform calculator hub or jump straight to a popular fee calculator below.",
        ctaHome: "Back to 15-Platform Hub",
        ctaCompare: "Browse Head-to-Head Comparisons",
        popularCalcs: "Popular Fee Calculators",
        popularComps: "Popular Comparisons",
      };
  }
}

export function formatStartWithCta(locale: Locale, platformName: string): string {
  switch (locale) {
    case "zh": return `前往开通 ${platformName}`;
    case "es": return `Empezar con ${platformName}`;
    case "ja": return `${platformName} を始める`;
    case "de": return `Mit ${platformName} starten`;
    case "fr": return `Démarrer avec ${platformName}`;
    case "pt": return `Começar com ${platformName}`;
    default: return `Start with ${platformName}`;
  }
}

export function formatSwitchAndSaveCta(
  locale: Locale,
  winnerName: string,
  savingsStr: string,
  isReverse = false
): string {
  if (isReverse) {
    switch (locale) {
      case "zh": return `切换至 ${winnerName} · 每单省 ${savingsStr}`;
      case "es": return `Cambiar a ${winnerName} · Ahorra ${savingsStr}/venta`;
      case "ja": return `${winnerName} に切替 · 1件 ${savingsStr} 節約`;
      case "de": return `Zu ${winnerName} wechseln · ${savingsStr}/Order sparen`;
      case "fr": return `Passer à ${winnerName} · −${savingsStr}/vente`;
      case "pt": return `Mudar para ${winnerName} · Economize ${savingsStr}/venda`;
      default: return `Switch to ${winnerName} · Save ${savingsStr}/sale`;
    }
  }
  switch (locale) {
    case "zh": return `切换至 ${winnerName} · 年省 ${savingsStr}`;
    case "es": return `Cambiar a ${winnerName} · Ahorra ${savingsStr}/año`;
    case "ja": return `${winnerName} に切替 · 年 ${savingsStr} 節約`;
    case "de": return `Zu ${winnerName} wechseln · ${savingsStr}/J sparen`;
    case "fr": return `Passer à ${winnerName} · Économisez ${savingsStr}/an`;
    case "pt": return `Mudar para ${winnerName} · Economize ${savingsStr}/ano`;
    default: return `Switch to ${winnerName} · Save ${savingsStr}/yr`;
  }
}

export function formatTryAltCta(locale: Locale, altShortName: string): string {
  switch (locale) {
    case "zh": return `试用 ${altShortName}`;
    case "es": return `Probar ${altShortName}`;
    case "ja": return `${altShortName} を試す`;
    case "de": return `${altShortName} testen`;
    case "fr": return `Essayer ${altShortName}`;
    case "pt": return `Testar ${altShortName}`;
    default: return `Try ${altShortName}`;
  }
}

export function formatTableTopStartCta(locale: Locale): string {
  switch (locale) {
    case "zh": return "去开通";
    case "es": return "Empezar";
    case "ja": return "始める";
    case "de": return "Starten";
    case "fr": return "Démarrer";
    case "pt": return "Começar";
    default: return "Start";
  }
}

export function formatPartnerDisclosure(locale: Locale): string {
  switch (locale) {
    case "zh": return "直达官网 · 可能含合作推广链接，对您零额外费用";
    case "es": return "Sitio oficial · puede incluir enlace de socio sin costo extra";
    case "ja": return "公式サイト · 提携リンクを含む場合があります（追加費用 $0）";
    case "de": return "Offizielle Seite · ggf. Partnerlink ohne Mehrkosten";
    case "fr": return "Site officiel · peut inclure un lien partenaire sans surcoût";
    case "pt": return "Site oficial · pode conter link de parceiro sem custo extra";
    default: return "Official site · may include partner link at $0 extra cost";
  }
}

export function formatProReportCopy(locale: Locale): {
  buttonLabel: string;
  proBadge: string;
  earlyAccessBadge: string;
  title: string;
  subtitle: string;
  priceTag: string;
  priceScope: string;
  includedHeading: string;
  bullets: string[];
  emailLabel: string;
  emailPlaceholder: string;
  emailInvalidError: string;
  submitBtn: string;
  submittingBtn: string;
  privacyNote: string;
  successTitle: string;
  successBody: string;
  fallbackTitle: string;
  fallbackBody: string;
  fallbackMailtoBtn: string;
  fallbackCopyBtn: string;
  fallbackCopiedBtn: string;
  fallbackRetryBtn: string;
  customContactPrefix: string;
  customContactCta: string;
  closeLabel: string;
} {
  switch (locale) {
    case "zh":
      return {
        buttonLabel: "年度税费与汇损报告 (PDF/Excel)",
        proBadge: "Pro",
        earlyAccessBadge: "Early Access · 今日不扣费",
        title: "年度税费与汇损明细报告 (PDF + Excel)",
        subtitle: "根据你当前的定价与销量参数，生成可直接发给会计师或团队复盘的单次完整对比报告。",
        priceTag: "$9 一次性早鸟价",
        priceScope: "单次导出报告 · 无订阅扣费",
        includedHeading: "报告包含内容",
        bullets: [
          "全部 15 家平台年度净收入、通道费与月租分摊明细（PDF + Excel）",
          "阶梯套餐费率拐点测算（含 Polar、Payhip、Ko-fi 升级临界销量）",
          "国际卡附加费、PayPal 分流与非美元提现 FX 汇损逐项拆解",
        ],
        emailLabel: "接收上线早鸟通知的邮箱",
        emailPlaceholder: "you@example.com",
        emailInvalidError: "请输入有效的电子邮箱地址。",
        submitBtn: "上线时通知我",
        submittingBtn: "正在登记...",
        privacyNote: "仅用于早鸟通知登记：今日不扣款，邮箱仅提交至专属登记接口，绝不进入公开统计 URL。",
        successTitle: "已成功登记早鸟名单",
        successBody: "我们已收到你的早鸟登记，正式上线时将第一时间发送通知，今日不会产生任何费用。",
        fallbackTitle: "当前环境暂未接通自动登记接口",
        fallbackBody: "我们绝不静默丢弃你的需求：点击下方按钮即可一键发送预填好的早鸟预约邮件，或复制邮箱直接联系我们。",
        fallbackMailtoBtn: "一键发送预填预约邮件",
        fallbackCopyBtn: "复制邮箱",
        fallbackCopiedBtn: "已复制邮箱",
        fallbackRetryBtn: "重新提交",
        customContactPrefix: "现在就急需定制导出报告？可直接邮件联系：",
        customContactCta: "发送定制邮件",
        closeLabel: "关闭弹窗",
      };
    case "es":
      return {
        buttonLabel: "Informe Anual de Impuestos y FX (PDF/Excel)",
        proBadge: "Pro",
        earlyAccessBadge: "Early Access · Sin cobro hoy",
        title: "Informe Anual de Impuestos y FX (PDF + Excel)",
        subtitle: "Un informe único basado en tus precios y ventas actuales, listo para compartir con tu contador o equipo.",
        priceTag: "$9 pago único",
        priceScope: "Informe único · sin suscripción",
        includedHeading: "Qué incluirá el informe",
        bullets: [
          "Ingreso neto anual de las 15 plataformas con desglose completo en PDF y Excel",
          "Puntos de equilibrio por nivel de plan (Polar, Payhip, Ko-fi y más)",
          "Desglose de recargos por tarjeta internacional, PayPal y conversión FX",
        ],
        emailLabel: "Tu correo para acceso anticipado",
        emailPlaceholder: "tu@ejemplo.com",
        emailInvalidError: "Ingresa un correo electrónico válido.",
        submitBtn: "Avísame al lanzamiento",
        submittingBtn: "Registrando...",
        privacyNote: "Sin cobros hoy. Tu correo solo se envía al endpoint de lista de espera, nunca a URLs de analítica.",
        successTitle: "Lugar de acceso anticipado confirmado",
        successBody: "Hemos registrado tu correo en la lista de acceso anticipado. No se realiza ningún cargo hoy.",
        fallbackTitle: "El registro automático no está disponible aquí",
        fallbackBody: "No queremos perder tu solicitud: envía el correo prellenado con un clic o copia nuestra dirección para reservar tu lugar.",
        fallbackMailtoBtn: "Enviar correo prellenado",
        fallbackCopyBtn: "Copiar correo",
        fallbackCopiedBtn: "Correo copiado",
        fallbackRetryBtn: "Intentar de nuevo",
        customContactPrefix: "¿Necesitas un informe personalizado ahora? Escríbenos a:",
        customContactCta: "Solicitar por correo",
        closeLabel: "Cerrar ventana",
      };
    case "ja":
      return {
        buttonLabel: "年間税務・為替レポート (PDF/Excel)",
        proBadge: "Pro",
        earlyAccessBadge: "Early Access · 本日の課金なし",
        title: "年間税務・為替コスト詳細レポート (PDF + Excel)",
        subtitle: "現在の価格・販売数に基づく15社比較を、確定申告や社内共有に使える単発レポートとして出力します。",
        priceTag: "$9 買い切り（早期価格）",
        priceScope: "1回限りのレポート出力 · サブスクなし",
        includedHeading: "レポートに含まれる内容",
        bullets: [
          "全15プラットフォームの年間手取り・手数料内訳（PDF + Excel 出力）",
          "プラン切替の損益分岐点分析（Polar・Payhip・Ko-fi 等の最適プラン）",
          "海外カード加算・PayPal 比率・非USD出金の為替差損（FX）詳細",
        ],
        emailLabel: "公開通知を受け取るメールアドレス",
        emailPlaceholder: "you@example.com",
        emailInvalidError: "有効なメールアドレスを入力してください。",
        submitBtn: "公開時に通知を受け取る",
        submittingBtn: "登録中...",
        privacyNote: "本日は課金されません。メールアドレスは専用の受付窓口のみに送信され、分析URLには含まれません。",
        successTitle: "早期アクセスの登録が完了しました",
        successBody: "登録を受け付けました。公開時にご案内をお送りします（本日の課金はありません）。",
        fallbackTitle: "自動登録エンドポイントに接続できませんでした",
        fallbackBody: "ご要望を取りこぼさないよう、下のボタンから入力済みメールを1クリックで送信するか、アドレスをコピーしてご連絡ください。",
        fallbackMailtoBtn: "入力済みメールを送信",
        fallbackCopyBtn: "アドレスをコピー",
        fallbackCopiedBtn: "コピーしました",
        fallbackRetryBtn: "再試行",
        customContactPrefix: "今すぐカスタムレポートが必要な場合は直接メールでご相談ください：",
        customContactCta: "メールで問い合わせる",
        closeLabel: "閉じる",
      };
    case "de":
      return {
        buttonLabel: "Jahres-Steuer- & FX-Bericht (PDF/Excel)",
        proBadge: "Pro",
        earlyAccessBadge: "Early Access · Heute keine Zahlung",
        title: "Jahres-Steuer- & FX-Bericht (PDF + Excel)",
        subtitle: "Einmaliger Komplettbericht auf Basis Ihrer aktuellen Werte – bereit für Steuerberatung oder Team-Planung.",
        priceTag: "$9 einmalig",
        priceScope: "Einzelbericht · kein Abo",
        includedHeading: "Im Bericht enthalten",
        bullets: [
          "Jahres-Netto aller 15 Plattformen mit Gebühren-Aufschlüsselung (PDF + Excel)",
          "Tarif-Schwellenwerte & Break-even-Punkte (z. B. Polar, Payhip, Ko-fi)",
          "Detailanalyse für Auslandskarten, PayPal-Anteil und FX-Wechselkursverluste",
        ],
        emailLabel: "E-Mail für den Early-Access-Start",
        emailPlaceholder: "name@beispiel.de",
        emailInvalidError: "Bitte geben Sie eine gültige E-Mail-Adresse ein.",
        submitBtn: "Zum Start benachrichtigen",
        submittingBtn: "Wird gesendet...",
        privacyNote: "Heute keine Belastung. Ihre E-Mail geht nur an den Wartelisten-Endpunkt, niemals an Analyse-URLs.",
        successTitle: "Early-Access-Anmeldung bestätigt",
        successBody: "Vielen Dank! Ihre E-Mail wurde vorgemerkt – heute fallen keine Kosten an.",
        fallbackTitle: "Direkte Anmeldung hier nicht erreichbar",
        fallbackBody: "Damit Ihre Anfrage nicht verloren geht: Senden Sie uns per Klick eine vorausgefüllte E-Mail oder kopieren Sie unsere Adresse.",
        fallbackMailtoBtn: "Vorausgefüllte E-Mail öffnen",
        fallbackCopyBtn: "E-Mail kopieren",
        fallbackCopiedBtn: "Kopiert",
        fallbackRetryBtn: "Erneut versuchen",
        customContactPrefix: "Sie brauchen sofort einen individuellen Export? Schreiben Sie uns direkt:",
        customContactCta: "Per E-Mail anfragen",
        closeLabel: "Dialog schließen",
      };
    case "fr":
      return {
        buttonLabel: "Rapport Annuel Taxes & FX (PDF/Excel)",
        proBadge: "Pro",
        earlyAccessBadge: "Early Access · Aucun débit aujourd'hui",
        title: "Rapport Annuel Taxes & FX (PDF + Excel)",
        subtitle: "Un rapport ponctuel généré d'après vos paramètres actuels, prêt pour votre comptable ou votre équipe.",
        priceTag: "$9 paiement unique",
        priceScope: "Rapport unique · sans abonnement",
        includedHeading: "Contenu du rapport",
        bullets: [
          "Revenu net annuel sur les 15 plateformes avec détail complet (PDF + Excel)",
          "Seuils de rentabilité des forfaits (Polar, Payhip, Ko-fi, etc.)",
          "Détail des frais de cartes internationales, PayPal et pertes de change FX",
        ],
        emailLabel: "Votre e-mail pour l'accès anticipé",
        emailPlaceholder: "vous@exemple.fr",
        emailInvalidError: "Veuillez saisir une adresse e-mail valide.",
        submitBtn: "M'avertir au lancement",
        submittingBtn: "Inscription...",
        privacyNote: "Aucun paiement aujourd'hui. Votre e-mail est transmis uniquement à la liste d'attente, jamais aux URL d'analyse.",
        successTitle: "Place en accès anticipé confirmée",
        successBody: "Merci ! Votre adresse est enregistrée pour le lancement — aucun frais n'est facturé aujourd'hui.",
        fallbackTitle: "Inscription directe indisponible ici",
        fallbackBody: "Nous ne voulons pas perdre votre demande : envoyez un e-mail prérempli en un clic ou copiez notre adresse.",
        fallbackMailtoBtn: "Envoyer l'e-mail prérempli",
        fallbackCopyBtn: "Copier l'adresse",
        fallbackCopiedBtn: "Adresse copiée",
        fallbackRetryBtn: "Réessayer",
        customContactPrefix: "Besoin d'un export sur mesure dès maintenant ? Contactez-nous :",
        customContactCta: "Nous écrire par e-mail",
        closeLabel: "Fermer la fenêtre",
      };
    case "pt":
      return {
        buttonLabel: "Relatório Anual de Impostos e FX (PDF/Excel)",
        proBadge: "Pro",
        earlyAccessBadge: "Early Access · Sem cobrança hoje",
        title: "Relatório Anual de Impostos e FX (PDF + Excel)",
        subtitle: "Relatório avulso baseado nos seus valores atuais, pronto para compartilhar com sua contabilidade ou equipe.",
        priceTag: "$9 pagamento único",
        priceScope: "Relatório único · sem assinatura",
        includedHeading: "O que estará incluído",
        bullets: [
          "Receita líquida anual nas 15 plataformas com detalhamento completo (PDF + Excel)",
          "Pontos de virada entre planos (Polar, Payhip, Ko-fi e mais)",
          "Detalhamento de taxas de cartão internacional, PayPal e perda cambial FX",
        ],
        emailLabel: "Seu e-mail para aviso de lançamento",
        emailPlaceholder: "voce@exemplo.com",
        emailInvalidError: "Informe um endereço de e-mail válido.",
        submitBtn: "Avise-me no lançamento",
        submittingBtn: "Registrando...",
        privacyNote: "Nenhuma cobrança hoje. Seu e-mail vai apenas para o endpoint da lista de espera, nunca para URLs de analytics.",
        successTitle: "Interesse no acesso antecipado confirmado",
        successBody: "Recebemos seu cadastro na lista de acesso antecipado. Não há nenhuma cobrança hoje.",
        fallbackTitle: "Cadastro automático indisponível neste ambiente",
        fallbackBody: "Para não perder seu pedido, envie um e-mail já preenchido com um clique ou copie nosso endereço abaixo.",
        fallbackMailtoBtn: "Enviar e-mail pré-preenchido",
        fallbackCopyBtn: "Copiar e-mail",
        fallbackCopiedBtn: "E-mail copiado",
        fallbackRetryBtn: "Tentar novamente",
        customContactPrefix: "Precisa de um relatório personalizado agora? Fale direto por e-mail:",
        customContactCta: "Solicitar por e-mail",
        closeLabel: "Fechar janela",
      };
    default:
      return {
        buttonLabel: "Annual Tax & FX Report (PDF/Excel)",
        proBadge: "Pro",
        earlyAccessBadge: "Early Access · No charge today",
        title: "Annual Tax & FX Report (PDF + Excel)",
        subtitle: "A single-report export tailored to your current inputs—ready for your accountant, co-founder, or annual review.",
        priceTag: "$9 one-time",
        priceScope: "Single report export · no subscription",
        includedHeading: "What's included in the export",
        bullets: [
          "Full 15-platform annual net payout & fee breakdown in PDF + Excel",
          "Tiered plan crossover thresholds (Polar, Payhip, Ko-fi & fixed-plan math)",
          "International card, PayPal split, and non-USD payout FX spread audit",
        ],
        emailLabel: "Email for early-access launch notice",
        emailPlaceholder: "you@example.com",
        emailInvalidError: "Please enter a valid email address.",
        submitBtn: "Notify me at launch",
        submittingBtn: "Joining list...",
        privacyNote: "No payment today. Your email is only posted to our waitlist endpoint and never enters analytics URLs.",
        successTitle: "You're on the Early Access list",
        successBody: "Your email is recorded for launch access—no payment is collected today.",
        fallbackTitle: "Direct signup is offline in this environment",
        fallbackBody: "We never silently drop requests: send a pre-filled email with one click or copy our address so we can reserve your Early Access spot.",
        fallbackMailtoBtn: "Send pre-filled email",
        fallbackCopyBtn: "Copy email",
        fallbackCopiedBtn: "Email copied",
        fallbackRetryBtn: "Try again",
        customContactPrefix: "Need a custom export right now? Email us directly:",
        customContactCta: "Request via email",
        closeLabel: "Close dialog",
      };
  }
}
