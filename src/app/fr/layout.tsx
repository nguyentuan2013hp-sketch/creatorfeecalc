import type { Metadata } from "next";
import type { ReactNode } from "react";
import { LocaleRootLayout, buildRootMetadata } from "@/components/LocaleRootLayout";

export const metadata: Metadata = buildRootMetadata("fr");

export default function FrRootLayout({ children }: { children: ReactNode }) {
  return <LocaleRootLayout locale="fr">{children}</LocaleRootLayout>;
}
