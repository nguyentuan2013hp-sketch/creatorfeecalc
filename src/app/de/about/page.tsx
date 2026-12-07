import type { Metadata } from "next";
import { buildTrustMetadata, renderTrustPage } from "@/lib/builders/trustBuilder";

export const metadata: Metadata = buildTrustMetadata("about", "/about", "de");

export default function AboutPage() {
  return renderTrustPage("about", "de");
}
