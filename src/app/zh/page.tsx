import type { Metadata } from "next";
import { buildHomeMetadata, renderHomePage } from "@/lib/builders/homeBuilder";

export const metadata: Metadata = buildHomeMetadata("zh");

export default function HomePage() {
  return renderHomePage("zh");
}
