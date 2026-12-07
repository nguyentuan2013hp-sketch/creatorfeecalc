import type { Metadata } from "next";
import { buildTrustMetadata, renderTrustPage } from "@/lib/builders/trustBuilder";

export const metadata: Metadata = buildTrustMetadata("contact", "/contact", "es");

export default function ContactPage() {
  return renderTrustPage("contact", "es");
}
