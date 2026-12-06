export type CurrencyCode =
  | "USD"
  | "CNY"
  | "EUR"
  | "GBP"
  | "HKD"
  | "SGD"
  | "JPY"
  | "AUD"
  | "CAD";

export interface CurrencyMeta {
  code: CurrencyCode;
  symbol: string;
  nameEn: string;
  nameZh: string;
  decimals: number;
}

export const CURRENCIES: CurrencyMeta[] = [
  { code: "USD", symbol: "$", nameEn: "US Dollar", nameZh: "美元", decimals: 2 },
  { code: "EUR", symbol: "€", nameEn: "Euro", nameZh: "欧元", decimals: 2 },
  { code: "GBP", symbol: "£", nameEn: "British Pound", nameZh: "英镑", decimals: 2 },
  { code: "CAD", symbol: "C$", nameEn: "Canadian Dollar", nameZh: "加元", decimals: 2 },
  { code: "AUD", symbol: "A$", nameEn: "Australian Dollar", nameZh: "澳元", decimals: 2 },
  { code: "JPY", symbol: "¥", nameEn: "Japanese Yen", nameZh: "日元", decimals: 0 },
  { code: "SGD", symbol: "S$", nameEn: "Singapore Dollar", nameZh: "新加坡元", decimals: 2 },
  { code: "HKD", symbol: "HK$", nameEn: "Hong Kong Dollar", nameZh: "港币", decimals: 2 },
  { code: "CNY", symbol: "¥", nameEn: "Chinese Yuan", nameZh: "人民币", decimals: 2 },
];

export const CURRENCY_MAP: Record<CurrencyCode, CurrencyMeta> = CURRENCIES.reduce(
  (acc, item) => {
    acc[item.code] = item;
    return acc;
  },
  {} as Record<CurrencyCode, CurrencyMeta>
);

// Built-in baseline fallback rates (USD = 1)
export const BASELINE_RATES: Record<CurrencyCode, number> = {
  USD: 1,
  CNY: 6.6782,
  EUR: 0.9125,
  GBP: 0.7633,
  HKD: 7.8419,
  SGD: 1.2899,
  JPY: 159.24,
  AUD: 1.5073,
  CAD: 1.4291,
};

const VALID_CODES = new Set<string>(CURRENCIES.map((c) => c.code));

export function isValidCurrencyCode(val: string | null | undefined): val is CurrencyCode {
  return Boolean(val && VALID_CODES.has(val.toUpperCase()));
}

export function formatConvertedAmount(
  usdAmount: number,
  currency: CurrencyCode,
  rate: number,
  compact = false
): string {
  const meta = CURRENCY_MAP[currency];
  const converted = usdAmount * rate;
  const abs = Math.abs(converted);
  const sign = converted < 0 ? "-" : "";
  const decimals = compact && abs >= 1000 ? 0 : meta.decimals;
  const formatted = abs.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
  return `${sign}${meta.symbol}${formatted}`;
}

export function formatRateDisplay(rate: number, currency: CurrencyCode): string {
  if (currency === "USD") return "1.0000";
  if (currency === "JPY") return rate.toFixed(2);
  return rate.toFixed(4);
}

export interface LocalQuickPrice {
  localVal: number;
  draftStr: string;
  label: string;
  usdStr: string;
}

function roundNicely(raw: number, decimals: number): number {
  if (raw <= 0) return 0;
  if (decimals === 0) {
    if (raw >= 10000) return Math.round(raw / 1000) * 1000;
    if (raw >= 1000) return Math.round(raw / 100) * 100;
    if (raw >= 200) return Math.round(raw / 50) * 50;
    return Math.max(1, Math.round(raw / 10) * 10);
  }
  if (raw >= 500) return Math.round(raw / 50) * 50;
  if (raw >= 100) return Math.round(raw / 10) * 10;
  if (raw >= 20) return Math.round(raw / 5) * 5;
  return Math.max(1, Math.round(raw));
}

export function buildLocalQuickPrices(
  usdPrices: number[],
  symbol: string,
  activeRate: number,
  decimals: number
): LocalQuickPrice[] {
  const safeRate = Number.isFinite(activeRate) && activeRate > 0 ? activeRate : 1;
  const seen = new Set<number>();
  const out: LocalQuickPrice[] = [];
  for (const usd of usdPrices) {
    let localVal = roundNicely(usd * safeRate, decimals);
    if (localVal / safeRate < 0.5) {
      localVal = Math.ceil(0.5 * safeRate);
    }
    while (seen.has(localVal)) {
      localVal += decimals === 0 ? 50 : 1;
    }
    seen.add(localVal);
    const usdNum = Math.max(0.5, Math.round((localVal / safeRate) * 100) / 100);
    const draftStr = decimals === 0 ? String(Math.round(localVal)) : String(localVal);
    const formattedNum =
      decimals === 0
        ? Math.round(localVal).toLocaleString("en-US")
        : Number.isInteger(localVal)
          ? localVal.toLocaleString("en-US")
          : localVal.toFixed(decimals);
    out.push({
      localVal,
      draftStr,
      label: `${symbol}${formattedNum}`,
      usdStr: usdNum.toFixed(2),
    });
  }
  return out;
}
