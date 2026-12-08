import type { PlatformId } from "./fees.ts";

export type PartnerKey = PlatformId | "wise";

export interface AffiliateAnchorLike {
  href: string;
  rel: string;
  getAttribute(name: string): string | null;
  setAttribute(name: string, value: string): void;
  removeAttribute(name: string): void;
}

const DOMAIN_TO_PARTNER: Array<{ match: string; key: PartnerKey }> = [
  { match: "creem.io", key: "creem" },
  { match: "dodopayments.com", key: "dodo" },
  { match: "paddle.com", key: "paddle" },
  { match: "polar.sh", key: "polar" },
  { match: "lemonsqueezy.com", key: "lemon-squeezy" },
  { match: "gumroad.com", key: "gumroad" },
  { match: "stan.store", key: "stan-store" },
  { match: "payhip.com", key: "payhip" },
  { match: "whop.com", key: "whop" },
  { match: "buymeacoffee.com", key: "buymeacoffee" },
  { match: "ko-fi.com", key: "kofi" },
  { match: "patreon.com", key: "patreon" },
  { match: "substack.com", key: "substack" },
  { match: "stripe.com", key: "stripe" },
  { match: "paypal.com", key: "paypal" },
  { match: "wise.com", key: "wise" },
  { match: "partnerize.com", key: "wise" },
];

export function detectPartnerFromUrl(href: string): PartnerKey | null {
  if (!href) return null;
  const lower = href.toLowerCase();
  for (const item of DOMAIN_TO_PARTNER) {
    if (lower.includes(item.match)) {
      return item.key;
    }
  }
  return null;
}

/**
 * Rewrites outbound partner anchors with live affiliateUrls from /tracking.json.
 * Never touches direct sponsor cards (`data-monetization-sponsor="1"`), so their
 * custom sponsor href, data-partner, and rel="noopener noreferrer sponsored"
 * disclosure remain intact even when their landing URL matches a tracked domain.
 */
export function rewriteAffiliateAnchor(
  a: AffiliateAnchorLike,
  affiliateUrls?: Partial<Record<PartnerKey, string>>
): boolean {
  if (!affiliateUrls) return false;
  if (a.getAttribute("data-monetization-sponsor") === "1") return false;

  const orig = a.getAttribute("data-orig-href") || a.getAttribute("href") || a.href || "";
  const partner = detectPartnerFromUrl(orig);
  if (!partner) return false;

  if (!a.getAttribute("data-orig-href")) {
    a.setAttribute("data-orig-href", orig);
  }
  a.setAttribute("data-partner", partner);

  const customUrl = affiliateUrls[partner]?.trim();
  if (customUrl && /^https?:\/\//i.test(customUrl)) {
    a.href = customUrl;
    a.rel = "noopener noreferrer sponsored";
    a.setAttribute("data-affiliate", "1");
  } else {
    a.href = orig;
    a.rel = "noopener noreferrer";
    a.removeAttribute("data-affiliate");
  }
  return true;
}
