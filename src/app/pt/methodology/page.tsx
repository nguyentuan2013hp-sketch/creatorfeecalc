import type { Metadata } from "next";
import { buildTrustMetadata, renderTrustPage } from "@/lib/builders/trustBuilder";

export const metadata: Metadata = buildTrustMetadata("methodology", "/methodology", "pt");

export default function MethodologyPage() {
  return renderTrustPage("methodology", "pt");
}
