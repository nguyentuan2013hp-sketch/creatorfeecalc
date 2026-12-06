import type { Metadata } from "next";
import { buildHomeMetadata, renderHomePage } from "@/lib/pageBuilders";

export const metadata: Metadata = buildHomeMetadata("de");

export default function HomePage() {
  return renderHomePage("de");
}
