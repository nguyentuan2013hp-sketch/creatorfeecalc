import type { Metadata } from "next";
import { buildTrustMetadata, renderTrustPage } from "@/lib/pageBuilders";

export const metadata: Metadata = buildTrustMetadata("about", "/about", "en");

export default function AboutPage() {
  return renderTrustPage("about", "en");
}
