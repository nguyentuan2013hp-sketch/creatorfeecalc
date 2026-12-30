import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/site";
import { T3_CONTENT } from "@/data/toolsContent";
import { InvoiceGeneratorClient } from "@/components/tools/InvoiceGeneratorClient";

const PAGE_URL = `${SITE_CONFIG.url}/tools/creator-invoice-generator`;

export const metadata: Metadata = {
  title: "Free Creator Invoice Generator (A4 PDF + Reverse Fee Gross-Up)",
  description:
    "Generate clean A4 brand-deal and UGC PDF invoices locally in your browser with automatic PayPal and Stripe reverse fee gross-up so your payout matches your agreed rate.",
  alternates: {
    canonical: "/tools/creator-invoice-generator",
  },
  openGraph: {
    title: "Free Creator Invoice Generator | CreatorFeeCalc",
    description:
      "Browser-local creator PDF invoice builder with exact cent-verified PayPal and Stripe fee pass-on gross-up.",
    url: PAGE_URL,
  },
};

const JSON_LD = [
  {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Free Creator Invoice Generator",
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
        name: "Creator Invoice Generator",
        item: PAGE_URL,
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: T3_CONTENT.faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  },
];

export default function CreatorInvoiceGeneratorPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
      />
      <InvoiceGeneratorClient />
    </>
  );
}
