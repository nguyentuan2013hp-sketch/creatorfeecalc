import type { Metadata } from "next";
import type { ReactNode } from "react";
import { LocaleRootLayout, buildRootMetadata } from "@/components/LocaleRootLayout";

export const metadata: Metadata = buildRootMetadata("pt");

export default function PtRootLayout({ children }: { children: ReactNode }) {
  return <LocaleRootLayout locale="pt">{children}</LocaleRootLayout>;
}
