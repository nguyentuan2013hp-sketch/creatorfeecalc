import type { Metadata } from "next";
import { buildTrustMetadata, renderTrustPage } from "@/lib/builders/trustBuilder";

export const metadata: Metadata = buildTrustMetadata("terms", "/terms", "zh");

export default function TermsPage() {
  return renderTrustPage("terms", "zh");
}
