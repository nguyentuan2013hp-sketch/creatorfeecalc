import type { PlatformId } from "./fees.ts";
import type { Locale } from "./locales.ts";
import { PLATFORMS } from "../data/platforms.ts";
import { getLocalizedPlatform } from "../data/locales/index.ts";

const PLATFORM_ALIASES: Record<PlatformId, string[]> = {
  creem: ["creem", "creemio"],
  dodo: ["dodo", "dodopayments"],
  paddle: ["paddle"],
  polar: ["polar", "polarsh"],
  "lemon-squeezy": ["lemonsqueezy", "ls", "lemon"],
  whop: ["whop"],
  payhip: ["payhip"],
  "stan-store": ["stan", "stanstore"],
  gumroad: ["gumroad"],
  kofi: ["kofi", "kofigold"],
  buymeacoffee: ["buymeacoffee", "bmac", "bmc", "coffee"],
  patreon: ["patreon"],
  substack: ["substack"],
  stripe: ["stripe"],
  paypal: ["paypal", "pp"],
};

export function normalizeSearchToken(value: string): string {
  return value.toLowerCase().replace(/[\s\-_.·/]+/g, "");
}

export function matchesPlatformSearch(
  platformId: PlatformId,
  rawQuery: string,
  locale: Locale
): boolean {
  const q = rawQuery.trim().toLowerCase();
  if (!q) return true;
  const qNorm = normalizeSearchToken(q);
  const meta = PLATFORMS[platformId];
  const locMeta = getLocalizedPlatform(platformId, locale);

  const candidates = [
    meta.name,
    meta.shortName,
    meta.id,
    meta.slug,
    meta.category,
    locMeta.category,
    ...(PLATFORM_ALIASES[platformId] || []),
  ];

  for (const cand of candidates) {
    const lower = cand.toLowerCase();
    if (lower.includes(q)) return true;
    if (qNorm && normalizeSearchToken(lower).includes(qNorm)) return true;
  }

  if (
    meta.isMoR &&
    (qNorm === "mor" || qNorm === "merchantofrecord" || q.includes("全包税"))
  ) {
    return true;
  }
  if (
    !meta.isMoR &&
    (qNorm === "self" ||
      qNorm === "selfmanaged" ||
      q.includes("自行报税") ||
      q.includes("自报税"))
  ) {
    return true;
  }

  return false;
}
