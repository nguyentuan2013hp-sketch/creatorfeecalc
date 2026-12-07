import type { Metadata } from "next";
import { buildTrustMetadata, renderTrustPage } from "@/lib/builders/trustBuilder";

export const metadata: Metadata = buildTrustMetadata("privacy", "/privacy-policy", "de");

export default function PrivacyPolicyPage() {
  return renderTrustPage("privacy", "de");
}
