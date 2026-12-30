import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/site";
import { T2_CONTENT } from "@/data/toolsContent";
import { SponsorshipCalculatorClient } from "@/components/tools/SponsorshipCalculatorClient";

const PAGE_URL = `${SITE_CONFIG.url}/tools/sponsorship-rate-calculator`;

export const metadata: Metadata = {
  title: "Creator Sponsorship & UGC Rate Calculator (+ Free Rate Card PNG)",
  description:
    "Calculate YouTube, TikTok, Instagram, Newsletter, Podcast, and UGC sponsorship quotes with paid-ads usage rights, exclusivity, and instant 1080×1350 Rate Card PNG export.",
  alternates: {
    canonical: "/tools/sponsorship-rate-calculator",
  },
  openGraph: {
    title: "Creator Sponsorship & UGC Rate Calculator | CreatorFeeCalc",
    description:
      "Price brand deals with Floor, Recommended, and Anchor quotes, copy pitch emails, and export a 1080×1350 Rate Card PNG.",
    url: PAGE_URL,
  },
};

const JSON_LD = [
  {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Creator Sponsorship & UGC Rate Calculator",
    url: PAGE_URL,
    applicationCategory: "BusinessApplication",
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
        name: "Sponsorship Rate Calculator",
        item: PAGE_URL,
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: T2_CONTENT.faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  },
];

export default function SponsorshipRatePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
      />
      <SponsorshipCalculatorClient />
    </>
  );
}
