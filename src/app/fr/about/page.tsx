import type { Metadata } from "next";
import { buildTrustMetadata, renderTrustPage } from "@/lib/pageBuilders";

export const metadata: Metadata = buildTrustMetadata("about", "/about", "fr");

export default function AboutPage() {
  return renderTrustPage("about", "fr");
}
