import type { Metadata } from "next";
import { buildTrustMetadata, renderTrustPage } from "@/lib/pageBuilders";

export const metadata: Metadata = buildTrustMetadata("methodology", "/methodology", "en");

export default function MethodologyPage() {
  return renderTrustPage("methodology", "en");
}
