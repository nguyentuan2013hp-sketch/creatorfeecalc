import type { Metadata } from "next";
import { buildTrustMetadata, renderTrustPage } from "@/lib/pageBuilders";

export const metadata: Metadata = buildTrustMetadata("methodology", "/methodology", "zh");

export default function MethodologyPage() {
  return renderTrustPage("methodology", "zh");
}
