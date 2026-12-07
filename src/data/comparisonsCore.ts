import type { PlatformId } from "../lib/fees.ts";

export interface ComparisonCoreMeta {
  slug: string;
  leftId: PlatformId;
  rightId: PlatformId;
  defaultPrice: number;
  defaultSales: number;
  defaultIntl?: boolean;
  defaultSub?: boolean;
}

export const COMPARISONS_CORE: ComparisonCoreMeta[] = [
  { slug: "creem-vs-paddle", leftId: "creem", rightId: "paddle", defaultPrice: 29, defaultSales: 100, defaultIntl: true, defaultSub: true },
  { slug: "dodo-payments-vs-lemon-squeezy", leftId: "dodo", rightId: "lemon-squeezy", defaultPrice: 29, defaultSales: 80, defaultIntl: true, defaultSub: true },
  { slug: "lemon-squeezy-vs-paddle", leftId: "lemon-squeezy", rightId: "paddle", defaultPrice: 29, defaultSales: 100, defaultIntl: true, defaultSub: true },
  { slug: "polar-vs-paddle", leftId: "polar", rightId: "paddle", defaultPrice: 49, defaultSales: 80, defaultIntl: false, defaultSub: true },
  { slug: "gumroad-vs-lemon-squeezy", leftId: "gumroad", rightId: "lemon-squeezy", defaultPrice: 29, defaultSales: 60, defaultIntl: false, defaultSub: false },
  { slug: "stan-store-vs-gumroad", leftId: "stan-store", rightId: "gumroad", defaultPrice: 29, defaultSales: 40, defaultIntl: false, defaultSub: false },
  { slug: "gumroad-vs-payhip", leftId: "gumroad", rightId: "payhip", defaultPrice: 29, defaultSales: 50, defaultIntl: false, defaultSub: false },
  { slug: "buy-me-a-coffee-vs-kofi", leftId: "buymeacoffee", rightId: "kofi", defaultPrice: 10, defaultSales: 40, defaultIntl: false, defaultSub: false },
  { slug: "substack-vs-patreon", leftId: "substack", rightId: "patreon", defaultPrice: 10, defaultSales: 200, defaultIntl: false, defaultSub: true },
  { slug: "stripe-vs-paypal", leftId: "stripe", rightId: "paypal", defaultPrice: 50, defaultSales: 60, defaultIntl: true, defaultSub: false },
  { slug: "stripe-vs-paddle", leftId: "stripe", rightId: "paddle", defaultPrice: 49, defaultSales: 100, defaultIntl: true, defaultSub: true },
  { slug: "whop-vs-gumroad", leftId: "whop", rightId: "gumroad", defaultPrice: 29, defaultSales: 60, defaultIntl: false, defaultSub: false },
  { slug: "whop-vs-stan-store", leftId: "whop", rightId: "stan-store", defaultPrice: 29, defaultSales: 50, defaultIntl: false, defaultSub: false },
];
