import type { Metadata } from "next";
import { buildTrustMetadata, renderTrustPage } from "@/lib/pageBuilders";

export const metadata: Metadata = buildTrustMetadata("contact", "/contact", "es");

export default function ContactPage() {
  return renderTrustPage("contact", "es");
}
