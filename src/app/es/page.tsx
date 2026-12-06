import type { Metadata } from "next";
import { buildHomeMetadata, renderHomePage } from "@/lib/pageBuilders";

export const metadata: Metadata = buildHomeMetadata("es");

export default function HomePage() {
  return renderHomePage("es");
}
