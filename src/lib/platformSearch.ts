import type { PlatformId } from "./fees.ts";
import type { Locale } from "./locales.ts";
import type { PlatformCategory } from "../data/platforms.ts";
import { PLATFORMS_CORE } from "../data/platformsCore.ts";

const CATEGORY_LOCALE_LABELS: Record<PlatformCategory, Record<Locale, string>> = {
  "Merchant of Record": {
    en: "Merchant of Record",
    zh: "MoR 包税平台",
    es: "Merchant of Record",
    ja: "MoR（税務代行）",
    de: "Merchant of Record",
    fr: "Merchant of Record",
    pt: "Merchant of Record",
  },
  "Creator Storefront": {
    en: "Creator Storefront",
    zh: "创作者小店",
    es: "Tienda de Creador",
    ja: "クリエイターストア",
    de: "Creator-Shop",
    fr: "Boutique Créateur",
    pt: "Loja de Criador",
  },
  "Newsletter & Membership": {
    en: "Newsletter & Membership",
    zh: "订阅专栏与会员",
    es: "Newsletter y Membresía",
    ja: "ニュースレター・会員制",
    de: "Newsletter & Mitgliedschaft",
    fr: "Newsletter & Abonnement",
    pt: "Newsletter e Assinatura",
  },
  "Payment Processor": {
    en: "Payment Processor",
    zh: "直连支付通道",
    es: "Pasarela de Pago",
    ja: "決済代行ゲートウェイ",
    de: "Direkt-Anbieter",
    fr: "Processeur de Paiement",
    pt: "Gateway de Pagamento",
  },
};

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

export function getLocalizedCategoryLabel(category: PlatformCategory, locale: Locale): string {
  return CATEGORY_LOCALE_LABELS[category]?.[locale] ?? category;
}

export function matchesPlatformSearch(
  platformId: PlatformId,
  rawQuery: string,
  locale: Locale
): boolean {
  const q = rawQuery.trim().toLowerCase();
  if (!q) return true;
  const qNorm = normalizeSearchToken(q);
  const meta = PLATFORMS_CORE[platformId];
  const locCategory = getLocalizedCategoryLabel(meta.category, locale);

  const candidates = [
    meta.name,
    meta.shortName,
    meta.id,
    meta.slug,
    meta.category,
    locCategory,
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
