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
import type {
  PlatformFeeOverride,
  PlatformFeeOverridesMap,
  PlatformId,
  TaxPricingMode,
} from "@/lib/fees";

export type TaxRegionCode =
  | "NONE"
  | "US_AVG"
  | "EU_AVG"
  | "UK"
  | "DE"
  | "FR"
  | "SE"
  | "CA"
  | "AU"
  | "JP"
  | "SG"
  | "CH"
  | "CUSTOM";

export interface TaxRegionItem {
  code: Exclude<TaxRegionCode, "CUSTOM">;
  ratePct: number;
  nameEn: string;
  nameZh: string;
  shortEn: string;
  shortZh: string;
}

export interface PlatformRateSnapshot {
  headlineEn: string;
  headlineZh: string;
  isMoR: boolean;
  verifiedDate: string;
  officialUrl: string;
  fees?: PlatformFeeOverride;
}

export interface RatesRegistryPayload {
  version: string;
  verifiedAt: string;
  source: string;
  taxRegions: TaxRegionItem[];
  platformRates: Partial<Record<PlatformId, PlatformRateSnapshot>>;
}

export const DEFAULT_TAX_REGIONS: TaxRegionItem[] = [
  { code: "NONE", ratePct: 0, nameEn: "No Tax / B2B Reverse Charge", nameZh: "免税 / B2B 反向征税", shortEn: "0% Tax-Free", shortZh: "免税 0%" },
  { code: "US_AVG", ratePct: 7.5, nameEn: "United States (Avg Sales Tax)", nameZh: "美国（平均销售税）", shortEn: "US 7.5%", shortZh: "美国 7.5%" },
  { code: "EU_AVG", ratePct: 21.0, nameEn: "European Union (Avg VAT)", nameZh: "欧盟（平均 VAT）", shortEn: "EU 21%", shortZh: "欧盟 21%" },
  { code: "UK", ratePct: 20.0, nameEn: "United Kingdom (VAT)", nameZh: "英国（标准 VAT）", shortEn: "UK 20%", shortZh: "英国 20%" },
  { code: "DE", ratePct: 19.0, nameEn: "Germany (MwSt / VAT)", nameZh: "德国（标准 VAT）", shortEn: "DE 19%", shortZh: "德国 19%" },
  { code: "FR", ratePct: 20.0, nameEn: "France (TVA / VAT)", nameZh: "法国（标准 VAT）", shortEn: "FR 20%", shortZh: "法国 20%" },
  { code: "SE", ratePct: 25.0, nameEn: "Sweden (Moms / VAT)", nameZh: "瑞典（标准 VAT）", shortEn: "SE 25%", shortZh: "瑞典 25%" },
  { code: "CA", ratePct: 5.0, nameEn: "Canada (Federal GST)", nameZh: "加拿大（联邦 GST）", shortEn: "CA 5%", shortZh: "加拿大 5%" },
  { code: "AU", ratePct: 10.0, nameEn: "Australia (GST)", nameZh: "澳大利亚（GST）", shortEn: "AU 10%", shortZh: "澳洲 10%" },
  { code: "JP", ratePct: 10.0, nameEn: "Japan (Consumption Tax)", nameZh: "日本（消费税 JCT）", shortEn: "JP 10%", shortZh: "日本 10%" },
  { code: "SG", ratePct: 9.0, nameEn: "Singapore (GST)", nameZh: "新加坡（GST）", shortEn: "SG 9%", shortZh: "新加坡 9%" },
  { code: "CH", ratePct: 8.1, nameEn: "Switzerland (VAT)", nameZh: "瑞士（标准 VAT）", shortEn: "CH 8.1%", shortZh: "瑞士 8.1%" },
];

export type RatesSyncStatus = "baseline" | "loading" | "synced" | "error";

interface RatesContextValue {
  taxRegions: TaxRegionItem[];
  platformRates: Partial<Record<PlatformId, PlatformRateSnapshot>>;
  rateOverrides: PlatformFeeOverridesMap;
  registryVersion: string;
  verifiedAt: string;
  syncedAt: number | null;
  status: RatesSyncStatus;
  taxRegion: TaxRegionCode;
  setTaxRegion: (code: TaxRegionCode) => void;
  taxRatePct: number;
  setCustomTaxRate: (pct: number) => void;
  taxPricingMode: TaxPricingMode;
  setTaxPricingMode: (mode: TaxPricingMode) => void;
  refreshLatestRates: () => Promise<boolean>;
}

const TAX_STORAGE_KEY = "creatorfeecalc_tax_pref_v1";

const RatesContext = createContext<RatesContextValue>({
  taxRegions: DEFAULT_TAX_REGIONS,
  platformRates: {},
  rateOverrides: {},
  registryVersion: "v2.5",
  verifiedAt: "2026-12-06",
  syncedAt: null,
  status: "baseline",
  taxRegion: "NONE",
  setTaxRegion: () => {},
  taxRatePct: 0,
  setCustomTaxRate: () => {},
  taxPricingMode: "exclusive",
  setTaxPricingMode: () => {},
  refreshLatestRates: async () => false,
});

export function RatesProvider({ children }: { children: ReactNode }) {
  const [taxRegions, setTaxRegions] = useState<TaxRegionItem[]>(DEFAULT_TAX_REGIONS);
  const [platformRates, setPlatformRates] = useState<
    Partial<Record<PlatformId, PlatformRateSnapshot>>
  >({});
  const [registryVersion, setRegistryVersion] = useState<string>("v2.5");
  const [verifiedAt, setVerifiedAt] = useState<string>("2026-12-06");
  const [syncedAt, setSyncedAt] = useState<number | null>(null);
  const [status, setStatus] = useState<RatesSyncStatus>("baseline");

  const [taxRegion, setTaxRegionState] = useState<TaxRegionCode>("NONE");
  const [customTaxPct, setCustomTaxPct] = useState<number>(0);
  const [taxPricingMode, setTaxPricingModeState] = useState<TaxPricingMode>("exclusive");

  const persistPref = useCallback(
    (region: TaxRegionCode, customPct: number, mode: TaxPricingMode) => {
      try {
        window.localStorage.setItem(
          TAX_STORAGE_KEY,
          JSON.stringify({ region, customPct, mode })
        );
      } catch {
        // Ignore storage errors
      }
    },
    []
  );

  const refreshLatestRates = useCallback(async (): Promise<boolean> => {
    setStatus("loading");
    try {
      const controller = new AbortController();
      const timer = window.setTimeout(() => controller.abort(), 7000);
      const res = await fetch(`/rates.json?t=${Date.now()}`, {
        cache: "no-store",
        signal: controller.signal,
      });
      window.clearTimeout(timer);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const payload = (await res.json()) as RatesRegistryPayload;
      if (Array.isArray(payload.taxRegions) && payload.taxRegions.length > 0) {
        setTaxRegions(payload.taxRegions);
      }
      if (payload.platformRates) {
        setPlatformRates(payload.platformRates);
      }
      if (payload.version) setRegistryVersion(payload.version);
      if (payload.verifiedAt) setVerifiedAt(payload.verifiedAt);
      setSyncedAt(Date.now());
      setStatus("synced");
      return true;
    } catch {
      setStatus("error");
      return false;
    }
  }, []);

  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const qTax = params.get("tax");
      const qTaxMode = params.get("taxMode");

      if (qTax !== null && !Number.isNaN(parseFloat(qTax))) {
        const parsed = Math.max(0, Math.min(35, parseFloat(qTax)));
        const matched = DEFAULT_TAX_REGIONS.find(
          (r) => Math.abs(r.ratePct - parsed) < 0.01
        );
        if (matched) {
          setTaxRegionState(matched.code);
          setCustomTaxPct(matched.ratePct);
        } else {
          setTaxRegionState("CUSTOM");
          setCustomTaxPct(parsed);
        }
        if (qTaxMode === "inclusive" || qTaxMode === "exclusive") {
          setTaxPricingModeState(qTaxMode);
        }
      } else {
        const raw = window.localStorage.getItem(TAX_STORAGE_KEY);
        if (raw) {
          const saved = JSON.parse(raw) as {
            region?: TaxRegionCode;
            customPct?: number;
            mode?: TaxPricingMode;
          };
          if (saved.region) setTaxRegionState(saved.region);
          if (typeof saved.customPct === "number" && Number.isFinite(saved.customPct)) {
            setCustomTaxPct(Math.max(0, Math.min(35, saved.customPct)));
          }
          if (saved.mode === "inclusive" || saved.mode === "exclusive") {
            setTaxPricingModeState(saved.mode);
          }
        }
      }
    } catch {
      // Ignore parse errors
    }

    // Quietly sync latest rates registry on initial load
    void refreshLatestRates();
  }, [refreshLatestRates]);

  const setTaxRegion = useCallback(
    (code: TaxRegionCode) => {
      setTaxRegionState(code);
      if (code !== "CUSTOM") {
        const found = taxRegions.find((r) => r.code === code);
        const pct = found?.ratePct ?? 0;
        setCustomTaxPct(pct);
        persistPref(code, pct, taxPricingMode);
      } else {
        persistPref("CUSTOM", customTaxPct, taxPricingMode);
      }
    },
    [taxRegions, customTaxPct, taxPricingMode, persistPref]
  );

  const setCustomTaxRate = useCallback(
    (pct: number) => {
      const clamped = Math.max(0, Math.min(35, Number.isFinite(pct) ? pct : 0));
      setCustomTaxPct(clamped);
      const matched = taxRegions.find((r) => Math.abs(r.ratePct - clamped) < 0.001);
      const nextCode: TaxRegionCode = matched ? matched.code : "CUSTOM";
      setTaxRegionState(nextCode);
      persistPref(nextCode, clamped, taxPricingMode);
    },
    [taxRegions, taxPricingMode, persistPref]
  );

  const setTaxPricingMode = useCallback(
    (mode: TaxPricingMode) => {
      setTaxPricingModeState(mode);
      persistPref(taxRegion, customTaxPct, mode);
    },
    [taxRegion, customTaxPct, persistPref]
  );

  const taxRatePct = useMemo(() => {
    if (taxRegion === "CUSTOM") return customTaxPct;
    const found = taxRegions.find((r) => r.code === taxRegion);
    return found ? found.ratePct : 0;
  }, [taxRegion, customTaxPct, taxRegions]);

  const rateOverrides = useMemo<PlatformFeeOverridesMap>(() => {
    const out: PlatformFeeOverridesMap = {};
    for (const [id, snap] of Object.entries(platformRates) as [
      PlatformId,
      PlatformRateSnapshot | undefined,
    ][]) {
      if (snap?.fees) {
        out[id] = snap.fees;
      }
    }
    return out;
  }, [platformRates]);

  const value = useMemo<RatesContextValue>(
    () => ({
      taxRegions,
      platformRates,
      rateOverrides,
      registryVersion,
      verifiedAt,
      syncedAt,
      status,
      taxRegion,
      setTaxRegion,
      taxRatePct,
      setCustomTaxRate,
      taxPricingMode,
      setTaxPricingMode,
      refreshLatestRates,
    }),
    [
      taxRegions,
      platformRates,
      rateOverrides,
      registryVersion,
      verifiedAt,
      syncedAt,
      status,
      taxRegion,
      setTaxRegion,
      taxRatePct,
      setCustomTaxRate,
      taxPricingMode,
      setTaxPricingMode,
      refreshLatestRates,
    ]
  );

  return <RatesContext.Provider value={value}>{children}</RatesContext.Provider>;
}

export function useRates(): RatesContextValue {
  return useContext(RatesContext);
}
