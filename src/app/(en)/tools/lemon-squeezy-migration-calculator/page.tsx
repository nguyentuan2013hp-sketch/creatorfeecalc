import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/site";
import { T1_CONTENT } from "@/data/toolsContent";
import { MigrationCalculatorClient } from "@/components/tools/MigrationCalculatorClient";

const PAGE_URL = `${SITE_CONFIG.url}/tools/lemon-squeezy-migration-calculator`;

export const metadata: Metadata = {
  title: "Lemon Squeezy Migration Calculator (2027 Shutdown ROI)",
  description:
    "Model 12-month net savings before Lemon Squeezy stops processing on March 31, 2027. Compare Creem, Polar.sh, Paddle, Dodo Payments, Payhip, and Stripe Direct side by side.",
  alternates: {
    canonical: "/tools/lemon-squeezy-migration-calculator",
  },
  openGraph: {
    title: "Lemon Squeezy 2027 Migration Calculator | CreatorFeeCalc",
    description:
      "Compare exact annual take-home across 6 MoR and direct replacements before Lemon Squeezy ends processing on March 31, 2027.",
    url: PAGE_URL,
  },
};

const JSON_LD = [
  {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Lemon Squeezy 2027 Migration Calculator",
    url: PAGE_URL,
    applicationCategory: "FinanceApplication",
    operatingSystem: "Any",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_CONFIG.url },
      {
        "@type": "ListItem",
        position: 2,
        name: "Free Tools",
        item: `${SITE_CONFIG.url}/tools`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "Lemon Squeezy Migration Calculator",
        item: PAGE_URL,
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: T1_CONTENT.faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  },
];

export default function LemonSqueezyMigrationPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
      />
      <MigrationCalculatorClient />
    </>
  );
}
