"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  BASELINE_RATES,
  CURRENCIES,
  CURRENCY_MAP,
  formatConvertedAmount,
  formatRateDisplay,
  isValidCurrencyCode,
  type CurrencyCode,
  type CurrencyMeta,
} from "@/lib/currencyUtils";

export {
  BASELINE_RATES,
  buildLocalQuickPrices,
  CURRENCIES,
  CURRENCY_MAP,
  formatConvertedAmount,
  formatRateDisplay,
  isValidCurrencyCode,
  type CurrencyCode,
  type CurrencyMeta,
  type LocalQuickPrice,
} from "@/lib/currencyUtils";

export type FxStatus = "baseline" | "loading" | "live" | "cached" | "error";

interface CachedFxPayload {
  rates: Record<CurrencyCode, number>;
  fetchedAt: number;
  source: string;
  providerDate?: string;
}

const CURRENCY_STORAGE_KEY = "creatorfeecalc_currency";
const FX_CACHE_KEY = "creatorfeecalc_fx_cache_v1";
const FX_CACHE_TTL_MS = 30 * 60 * 1000; // 30 minutes

interface CurrencyContextValue {
  currency: CurrencyCode;
  currencyMeta: CurrencyMeta;
  setCurrency: (next: CurrencyCode) => void;
  rates: Record<CurrencyCode, number>;
  activeRate: number;
  marketRate: number;
  customRate: number | null;
  setCustomRate: (val: number | null) => void;
  status: FxStatus;
  source: string;
  fetchedAt: number | null;
  providerDate: string | null;
  refreshRates: () => Promise<boolean>;
  formatLocal: (usdAmount: number, compact?: boolean) => string;
}

const CurrencyContext = createContext<CurrencyContextValue>({
  currency: "USD",
  currencyMeta: CURRENCY_MAP.USD,
  setCurrency: () => {},
  rates: BASELINE_RATES,
  activeRate: 1,
  marketRate: 1,
  customRate: null,
  setCustomRate: () => {},
  status: "baseline",
  source: "Baseline",
  fetchedAt: null,
  providerDate: null,
  refreshRates: async () => false,
  formatLocal: (usdAmount: number) => formatConvertedAmount(usdAmount, "USD", 1),
});

async function fetchLiveRatesFromApis(): Promise<{
  rates: Record<CurrencyCode, number>;
  source: string;
  providerDate?: string;
}> {
  // Primary: open.er-api.com (free, CORS enabled, supports all 9 currencies)
  try {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 7000);
    const res = await fetch("https://open.er-api.com/v6/latest/USD", {
      cache: "no-store",
      signal: controller.signal,
    });
    window.clearTimeout(timer);
    if (res.ok) {
      const data = await res.json();
      if (data?.result === "success" && data?.rates) {
        const merged: Record<CurrencyCode, number> = { ...BASELINE_RATES };
        for (const c of CURRENCIES) {
          const val = Number(data.rates[c.code]);
          if (Number.isFinite(val) && val > 0) {
            merged[c.code] = val;
          }
        }
        return {
          rates: merged,
          source: "ExchangeRate-API",
          providerDate:
            typeof data.time_last_update_utc === "string"
              ? data.time_last_update_utc.slice(5, 16)
              : undefined,
        };
      }
    }
  } catch {
    // Fall through to secondary provider
  }

  // Fallback: Frankfurter (ECB rates, free, CORS enabled)
  const symbols = CURRENCIES.filter((c) => c.code !== "USD")
    .map((c) => c.code)
    .join(",");
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), 7000);
  const res = await fetch(
    `https://api.frankfurter.dev/v1/latest?base=USD&symbols=${symbols}`,
    {
      cache: "no-store",
      signal: controller.signal,
    }
  );
  window.clearTimeout(timer);
  if (!res.ok) {
    throw new Error(`FX API HTTP ${res.status}`);
  }
  const data = await res.json();
  const merged: Record<CurrencyCode, number> = { ...BASELINE_RATES };
  if (data?.rates) {
    for (const c of CURRENCIES) {
      if (c.code === "USD") continue;
      const val = Number(data.rates[c.code]);
      if (Number.isFinite(val) && val > 0) {
        merged[c.code] = val;
      }
    }
  }
  return {
    rates: merged,
    source: "ECB Frankfurter",
    providerDate: typeof data?.date === "string" ? data.date : undefined,
  };
}

export function CurrencyProvider({ children }: { children: ReactNode }) {
  const [currency, setCurrencyState] = useState<CurrencyCode>("USD");
  const [rates, setRates] = useState<Record<CurrencyCode, number>>(BASELINE_RATES);
  const [customRates, setCustomRates] = useState<Partial<Record<CurrencyCode, number>>>({});
  const [status, setStatus] = useState<FxStatus>("baseline");
  const [source, setSource] = useState<string>("Baseline");
  const [fetchedAt, setFetchedAt] = useState<number | null>(null);
  const [providerDate, setProviderDate] = useState<string | null>(null);

  const refreshRates = useCallback(async (): Promise<boolean> => {
    setStatus("loading");
    try {
      const live = await fetchLiveRatesFromApis();
      const now = Date.now();
      setRates(live.rates);
      setSource(live.source);
      setFetchedAt(now);
      setProviderDate(live.providerDate ?? null);
      setStatus("live");
      // Clear manual custom override for current currency when user explicitly refreshes
      setCustomRates({});
      try {
        const payload: CachedFxPayload = {
          rates: live.rates,
          fetchedAt: now,
          source: live.source,
          providerDate: live.providerDate,
        };
        window.localStorage.setItem(FX_CACHE_KEY, JSON.stringify(payload));
      } catch {
        // Ignore storage errors
      }
      return true;
    } catch {
      setStatus("error");
      return false;
    }
  }, []);

  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const urlCur = params.get("cur")?.toUpperCase();
      if (isValidCurrencyCode(urlCur)) {
        setCurrencyState(urlCur);
        window.localStorage.setItem(CURRENCY_STORAGE_KEY, urlCur);
      } else {
        const saved = window.localStorage.getItem(CURRENCY_STORAGE_KEY);
        if (isValidCurrencyCode(saved)) {
          setCurrencyState(saved);
        }
      }

      const rawCache = window.localStorage.getItem(FX_CACHE_KEY);
      if (rawCache) {
        const parsed = JSON.parse(rawCache) as CachedFxPayload;
        if (
          parsed?.rates &&
          typeof parsed.fetchedAt === "number" &&
          Date.now() - parsed.fetchedAt < FX_CACHE_TTL_MS
        ) {
          setRates({ ...BASELINE_RATES, ...parsed.rates });
          setFetchedAt(parsed.fetchedAt);
          setSource(parsed.source || "ExchangeRate-API");
          setProviderDate(parsed.providerDate ?? null);
          setStatus("cached");
          return;
        }
      }
    } catch {
      // Ignore storage errors
    }

    // Fetch live rates quietly in background on first load
    void refreshRates();
  }, [refreshRates]);

  const setCurrency = useCallback((next: CurrencyCode) => {
    setCurrencyState(next);
    try {
      window.localStorage.setItem(CURRENCY_STORAGE_KEY, next);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const setCustomRate = useCallback(
    (val: number | null) => {
      setCustomRates((prev) => {
        const next = { ...prev };
        if (val === null || !Number.isFinite(val) || val <= 0) {
          delete next[currency];
        } else {
          next[currency] = val;
        }
        return next;
      });
    },
    [currency]
  );

  const marketRate = rates[currency] ?? 1;
  const customRate = currency === "USD" ? null : (customRates[currency] ?? null);
  const activeRate = currency === "USD" ? 1 : (customRate ?? marketRate);

  const formatLocal = useCallback(
    (usdAmount: number, compact = false) =>
      formatConvertedAmount(usdAmount, currency, activeRate, compact),
    [currency, activeRate]
  );

  const value = useMemo<CurrencyContextValue>(
    () => ({
      currency,
      currencyMeta: CURRENCY_MAP[currency],
      setCurrency,
      rates,
      activeRate,
      marketRate,
      customRate,
      setCustomRate,
      status,
      source,
      fetchedAt,
      providerDate,
      refreshRates,
      formatLocal,
    }),
    [
      currency,
      setCurrency,
      rates,
      activeRate,
      marketRate,
      customRate,
      setCustomRate,
      status,
      source,
      fetchedAt,
      providerDate,
      refreshRates,
      formatLocal,
    ]
  );

  return <CurrencyContext.Provider value={value}>{children}</CurrencyContext.Provider>;
}

export function useCurrency(): CurrencyContextValue {
  return useContext(CurrencyContext);
}
