import type { Metadata } from "next";
import { buildTrustMetadata, renderTrustPage } from "@/lib/pageBuilders";

export const metadata: Metadata = buildTrustMetadata("methodology", "/methodology", "ja");

export default function MethodologyPage() {
  return renderTrustPage("methodology", "ja");
}
