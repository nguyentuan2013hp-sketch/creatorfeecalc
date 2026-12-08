import type { ConsentChoice } from "./consent.ts";

export type MonetizationPlacement = "belowWorkbench" | "belowComparison";

export interface DirectSponsorConfig {
  enabled?: boolean;
  badge?: string;
  name?: string;
  headline?: string;
  ctaText?: string;
  url?: string;
}

export interface AdsSlotsConfig {
  belowWorkbench?: string;
  belowComparison?: string;
}

export interface AdsConfig {
  enabled?: boolean;
  adsenseClientId?: string;
  slots?: AdsSlotsConfig;
  directSponsor?: DirectSponsorConfig;
}

export interface MonetizationTrackingConfig {
  useExternalCmp?: boolean;
  ads?: AdsConfig;
}

export type ResolvedMonetizationMode =
  | { kind: "none" }
  | {
      kind: "sponsor";
      badge: string;
      name: string;
      headline: string;
      ctaText: string;
      url: string;
      partnerKey: string;
    }
  | {
      kind: "adsense";
      clientId: string;
      slotId: string;
    };

const ADSENSE_CLIENT_RE = /^ca-pub-\d{10,20}$/;
const ADSENSE_SLOT_RE = /^[A-Za-z0-9_-]{4,32}$/;
const HTTP_URL_RE = /^https?:\/\/.+/i;

function toSponsorPartnerKey(name: string, url: string): string {
  const base = name.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  if (base) return `sponsor_${base.slice(0, 32)}`;
  try {
    const host = new URL(url).hostname.replace(/^www\./, "").replace(/[^a-z0-9]+/gi, "-").toLowerCase();
    if (host) return `sponsor_${host.slice(0, 32)}`;
  } catch {
    // Ignore malformed URL fallback
  }
  return "sponsor_direct";
}

export function resolveMonetizationMode(
  cfg: MonetizationTrackingConfig | null | undefined,
  consent: ConsentChoice | null,
  placement: MonetizationPlacement
): ResolvedMonetizationMode {
  if (!cfg?.ads) {
    return { kind: "none" };
  }

  const sponsor = cfg.ads.directSponsor;
  if (sponsor?.enabled === true) {
    const url = (sponsor.url || "").trim();
    const name = (sponsor.name || "").trim();
    const headline = (sponsor.headline || "").trim();
    if (HTTP_URL_RE.test(url) && (name || headline)) {
      return {
        kind: "sponsor",
        badge: (sponsor.badge || "").trim() || "Sponsored Partner",
        name,
        headline,
        ctaText: (sponsor.ctaText || "").trim() || "Learn more",
        url,
        partnerKey: toSponsorPartnerKey(name, url),
      };
    }
  }

  if (cfg.ads.enabled === true) {
    const canLoadAdsense = consent === "granted" || cfg.useExternalCmp === true;
    if (!canLoadAdsense) {
      return { kind: "none" };
    }
    const clientId = (cfg.ads.adsenseClientId || "").trim();
    const slotId = (cfg.ads.slots?.[placement] || "").trim();
    if (ADSENSE_CLIENT_RE.test(clientId) && ADSENSE_SLOT_RE.test(slotId)) {
      return {
        kind: "adsense",
        clientId,
        slotId,
      };
    }
  }

  return { kind: "none" };
}
