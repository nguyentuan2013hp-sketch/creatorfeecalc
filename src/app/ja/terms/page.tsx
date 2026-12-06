import type { Metadata } from "next";
import { buildTrustMetadata, renderTrustPage } from "@/lib/pageBuilders";

export const metadata: Metadata = buildTrustMetadata("terms", "/terms", "ja");

export default function TermsPage() {
  return renderTrustPage("terms", "ja");
}
