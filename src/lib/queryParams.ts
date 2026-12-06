import type { PaymentMethod, TaxPricingMode } from "./fees.ts";
import { isValidCurrencyCode, type CurrencyCode } from "./currencyUtils.ts";
import { localizePath, type Locale } from "./locales.ts";

export interface SharedCalcQuery {
  price?: number;
  sales?: number;
  pay?: PaymentMethod;
  pp?: number; // PayPal share % (5-95) when pay === "mixed"
  intl?: boolean;
  sub?: boolean;
  fx?: boolean;
  tax?: number;
  taxMode?: TaxPricingMode;
  cur?: CurrencyCode;
  curIn?: "usd" | "local";
  lang?: Locale;
  mode?: "forward" | "reverse";
  explicitShare?: boolean;
  // Platform-specific parameters
  gc?: "direct" | "discover";
  pt?: "starter" | "pro" | "growth" | "scale";
  pht?: "free" | "plus" | "pro";
  st?: "creator" | "pro" | "max";
  pat?: "standard" | "legacy-founders" | "legacy-pro" | "legacy-pro-merch";
  km?: "standard" | "free-tip" | "free-shop" | "gold";
  ppm?: "checkout" | "card" | "advanced";
  cp?: "none" | "bank" | "usdc";
  bmac?: boolean;
  ios?: 0.15 | 0.3;
  // Whop addons: fraudAnd3ds (default true), billing, taxRemittance, gatedApp
  wf?: boolean;
  wb?: boolean;
  wt?: boolean;
  wg?: boolean;
  // Stripe addons: billing, taxBasic
  sb?: boolean;
  stax?: boolean;
}

export function buildCalcHref(basePath: string, query: SharedCalcQuery): string {
  const localizedBase = localizePath(basePath, query.lang ?? "en");
  const params = new URLSearchParams();
  const explicit = Boolean(query.explicitShare);
  if (typeof query.price === "number" && Number.isFinite(query.price) && query.price > 0) {
    params.set("price", String(query.price));
  }
  if (typeof query.sales === "number" && Number.isFinite(query.sales) && query.sales >= 1) {
    params.set("sales", String(Math.round(query.sales)));
  }
  if (query.pay && (explicit || query.pay !== "card")) {
    params.set("pay", query.pay);
    if (
      query.pay === "mixed" &&
      typeof query.pp === "number" &&
      Number.isFinite(query.pp)
    ) {
      params.set("pp", String(Math.max(5, Math.min(95, Math.round(query.pp)))));
    }
  }
  if (explicit) {
    if (query.intl !== undefined) params.set("intl", query.intl ? "1" : "0");
    if (query.sub !== undefined) params.set("sub", query.sub ? "1" : "0");
    if (query.fx !== undefined) params.set("fx", query.fx ? "1" : "0");
  } else {
    if (query.intl) params.set("intl", "1");
    if (query.sub) params.set("sub", "1");
    if (query.fx) params.set("fx", "1");
  }
  if (typeof query.tax === "number" && Number.isFinite(query.tax)) {
    if (query.tax > 0) {
      params.set("tax", String(Number(query.tax.toFixed(2))));
      if (query.taxMode === "inclusive") {
        params.set("taxMode", "inclusive");
      }
    } else if (explicit) {
      params.set("tax", "0");
    }
  }
  if (query.cur && (explicit || query.cur !== "USD")) params.set("cur", query.cur);
  if (query.cur && query.cur !== "USD" && query.curIn === "local") {
    params.set("curIn", "local");
  }
  if (query.mode === "reverse") params.set("mode", "reverse");

  if (query.gc) params.set("gc", query.gc);
  if (query.pt) params.set("pt", query.pt);
  if (query.pht) params.set("pht", query.pht);
  if (query.st) params.set("st", query.st);
  if (query.pat) params.set("pat", query.pat);
  if (query.km) params.set("km", query.km);
  if (query.ppm) params.set("ppm", query.ppm);
  if (query.cp) params.set("cp", query.cp);
  if (query.bmac !== undefined) params.set("bmac", query.bmac ? "1" : "0");
  if (query.ios === 0.15 || query.ios === 0.3) params.set("ios", String(query.ios));
  if (query.wf !== undefined) params.set("wf", query.wf ? "1" : "0");
  if (query.wb !== undefined) params.set("wb", query.wb ? "1" : "0");
  if (query.wt !== undefined) params.set("wt", query.wt ? "1" : "0");
  if (query.wg !== undefined) params.set("wg", query.wg ? "1" : "0");
  if (query.sb !== undefined) params.set("sb", query.sb ? "1" : "0");
  if (query.stax !== undefined) params.set("stax", query.stax ? "1" : "0");

  const qs = params.toString();
  return qs ? `${localizedBase}?${qs}` : localizedBase;
}

export function parseCalcSearchParams(search: string): SharedCalcQuery {
  const params = new URLSearchParams(search);
  const out: SharedCalcQuery = {};

  const p = Number(params.get("price"));
  if (Number.isFinite(p) && p >= 0.5) out.price = p;

  const s = Number(params.get("sales"));
  if (Number.isFinite(s) && s >= 1) out.sales = Math.round(s);

  const pay = params.get("pay") || params.get("pm");
  if (
    pay === "card" ||
    pay === "paypal" ||
    pay === "mixed" ||
    pay === "ach" ||
    pay === "ios"
  ) {
    out.pay = pay;
  }

  const ppRaw = params.get("pp");
  if (ppRaw !== null && !Number.isNaN(Number(ppRaw))) {
    const pp = Math.round(Number(ppRaw));
    if (pp >= 5 && pp <= 95) out.pp = pp;
  }

  if (params.has("intl")) out.intl = params.get("intl") === "1";
  if (params.has("sub")) out.sub = params.get("sub") === "1";
  if (params.has("fx")) out.fx = params.get("fx") === "1";

  const taxRaw = params.get("tax");
  if (taxRaw !== null && !Number.isNaN(Number(taxRaw))) {
    const t = Number(taxRaw);
    if (Number.isFinite(t) && t >= 0 && t <= 35) out.tax = t;
  }

  const taxMode = params.get("taxMode");
  if (taxMode === "inclusive" || taxMode === "exclusive") {
    out.taxMode = taxMode;
  }

  const cur = params.get("cur")?.toUpperCase();
  if (isValidCurrencyCode(cur)) out.cur = cur;

  const curIn = params.get("curIn");
  if (curIn === "usd" || curIn === "local") out.curIn = curIn;

  const mode = params.get("mode");
  if (mode === "forward" || mode === "reverse") out.mode = mode;

  const gc = params.get("gc");
  if (gc === "direct" || gc === "discover") out.gc = gc;

  const pt = params.get("pt");
  if (pt === "starter" || pt === "pro" || pt === "growth" || pt === "scale") out.pt = pt;

  const pht = params.get("pht");
  if (pht === "free" || pht === "plus" || pht === "pro") out.pht = pht;

  const st = params.get("st");
  if (st === "creator" || st === "pro" || st === "max") out.st = st;

  const pat = params.get("pat");
  if (
    pat === "standard" ||
    pat === "legacy-founders" ||
    pat === "legacy-pro" ||
    pat === "legacy-pro-merch"
  ) {
    out.pat = pat;
  }

  const km = params.get("km");
  if (km === "standard" || km === "free-tip" || km === "free-shop" || km === "gold") {
    out.km = km;
  }

  const ppm = params.get("ppm");
  if (ppm === "checkout" || ppm === "card" || ppm === "advanced") out.ppm = ppm;

  const cp = params.get("cp");
  if (cp === "none" || cp === "bank" || cp === "usdc") out.cp = cp;

  if (params.has("bmac")) out.bmac = params.get("bmac") === "1";

  const iosRaw = params.get("ios");
  if (iosRaw === "0.15") out.ios = 0.15;
  else if (iosRaw === "0.3" || iosRaw === "0.30") out.ios = 0.3;

  if (params.has("wf")) out.wf = params.get("wf") === "1";
  if (params.has("wb")) out.wb = params.get("wb") === "1";
  if (params.has("wt")) out.wt = params.get("wt") === "1";
  if (params.has("wg")) out.wg = params.get("wg") === "1";
  if (params.has("sb")) out.sb = params.get("sb") === "1";
  if (params.has("stax")) out.stax = params.get("stax") === "1";

  return out;
}
