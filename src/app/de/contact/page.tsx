import type { Metadata } from "next";
import { buildTrustMetadata, renderTrustPage } from "@/lib/pageBuilders";

export const metadata: Metadata = buildTrustMetadata("contact", "/contact", "de");

export default function ContactPage() {
  return renderTrustPage("contact", "de");
}
