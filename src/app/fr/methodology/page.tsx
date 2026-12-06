import type { Metadata } from "next";
import { buildTrustMetadata, renderTrustPage } from "@/lib/pageBuilders";

export const metadata: Metadata = buildTrustMetadata("methodology", "/methodology", "fr");

export default function MethodologyPage() {
  return renderTrustPage("methodology", "fr");
}
