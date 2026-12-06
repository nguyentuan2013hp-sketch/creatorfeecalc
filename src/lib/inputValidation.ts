export const MIN_PRICE_USD = 0.5;
export const MIN_MONTHLY_SALES = 1;

export type PriceValidationIssue = "empty" | "below_min" | "precision" | null;
export type SalesValidationIssue = "empty" | "below_min" | "non_integer" | null;

export interface ParsedPriceInput {
  value: number;
  issue: PriceValidationIssue;
  normalized: string;
}

export interface ParsedSalesInput {
  value: number;
  issue: SalesValidationIssue;
  normalized: string;
}

function round2(n: number): number {
  return Math.round((n + Number.EPSILON) * 100) / 100;
}

function hasMoreThanTwoDecimals(n: number): boolean {
  return Math.abs(n * 100 - Math.round(n * 100)) > 1e-6;
}

export function parsePriceInput(raw: string): ParsedPriceInput {
  const trimmed = raw.trim();
  if (trimmed === "") {
    return {
      value: MIN_PRICE_USD,
      issue: "empty",
      normalized: MIN_PRICE_USD.toFixed(2),
    };
  }
  const parsed = Number(trimmed);
  if (!Number.isFinite(parsed)) {
    return {
      value: MIN_PRICE_USD,
      issue: "empty",
      normalized: MIN_PRICE_USD.toFixed(2),
    };
  }
  if (parsed < MIN_PRICE_USD) {
    return {
      value: MIN_PRICE_USD,
      issue: "below_min",
      normalized: MIN_PRICE_USD.toFixed(2),
    };
  }
  if (hasMoreThanTwoDecimals(parsed)) {
    const rounded = round2(parsed);
    return {
      value: rounded,
      issue: "precision",
      normalized: String(rounded),
    };
  }
  return {
    value: parsed,
    issue: null,
    normalized: trimmed,
  };
}

export function parseSalesInput(raw: string): ParsedSalesInput {
  const trimmed = raw.trim();
  if (trimmed === "") {
    return {
      value: MIN_MONTHLY_SALES,
      issue: "empty",
      normalized: String(MIN_MONTHLY_SALES),
    };
  }
  const parsed = Number(trimmed);
  if (!Number.isFinite(parsed)) {
    return {
      value: MIN_MONTHLY_SALES,
      issue: "empty",
      normalized: String(MIN_MONTHLY_SALES),
    };
  }
  if (parsed < MIN_MONTHLY_SALES) {
    return {
      value: MIN_MONTHLY_SALES,
      issue: "below_min",
      normalized: String(MIN_MONTHLY_SALES),
    };
  }
  if (!Number.isInteger(parsed)) {
    const rounded = Math.max(MIN_MONTHLY_SALES, Math.round(parsed));
    return {
      value: rounded,
      issue: "non_integer",
      normalized: String(rounded),
    };
  }
  return {
    value: parsed,
    issue: null,
    normalized: String(parsed),
  };
}
