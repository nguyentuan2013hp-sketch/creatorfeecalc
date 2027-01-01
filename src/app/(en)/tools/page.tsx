import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/site";
import { ToolsHubView } from "@/components/tools/ToolsHubView";

export const metadata: Metadata = {
  title: "Free Creator Finance Tools — Migration, Sponsorship & Invoice Calculators",
  description:
    "100% free, browser-local finance tools for creators: Lemon Squeezy 2027 migration calculator, sponsorship & UGC rate card generator, and fee-protected A4 PDF invoice builder.",
  alternates: {
    canonical: `${SITE_CONFIG.url}/tools`,
  },
  openGraph: {
    title: "Free Creator Finance Tools | CreatorFeeCalc",
    description:
      "Price brand deals, generate fee-protected A4 PDF invoices, and model your 2027 Merchant of Record migration—100% locally in your browser.",
    url: `${SITE_CONFIG.url}/tools`,
  },
};

const JSON_LD = [
  {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Free Creator Finance Tools",
    url: `${SITE_CONFIG.url}/tools`,
    description:
      "Browser-local financial tools for creators and indie SaaS founders: Lemon Squeezy migration ROI, sponsorship rate cards, and reverse-fee PDF invoices.",
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_CONFIG.url}/` },
      {
        "@type": "ListItem",
        position: 2,
        name: "Free Tools",
        item: `${SITE_CONFIG.url}/tools`,
      },
    ],
  },
];

export default function ToolsHubPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
      />
      <ToolsHubView />
    </>
  );
}
