"use client";

import { useCurrency } from "@/lib/currency";

export function LocalCurrencyHint({ usd }: { usd: number }) {
  const { currency, formatLocal } = useCurrency();
  if (currency === "USD") return null;
  return (
    <span className="block text-[11px] font-medium text-emerald-700/75">
      ≈ {formatLocal(usd)}
    </span>
  );
}
