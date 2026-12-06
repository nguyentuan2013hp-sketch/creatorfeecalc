import type { Metadata } from "next";
import { buildTrustMetadata, renderTrustPage } from "@/lib/pageBuilders";

export const metadata: Metadata = buildTrustMetadata("privacy", "/privacy-policy", "ja");

export default function PrivacyPolicyPage() {
  return renderTrustPage("privacy", "ja");
}
