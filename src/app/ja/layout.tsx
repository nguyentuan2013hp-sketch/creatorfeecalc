import type { Metadata } from "next";
import type { ReactNode } from "react";
import { LocaleRootLayout, buildRootMetadata } from "@/components/LocaleRootLayout";

export const metadata: Metadata = buildRootMetadata("ja");

export default function JaRootLayout({ children }: { children: ReactNode }) {
  return <LocaleRootLayout locale="ja">{children}</LocaleRootLayout>;
}
