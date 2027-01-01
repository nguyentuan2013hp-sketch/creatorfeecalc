import type { Metadata } from "next";
import type { ReactNode } from "react";
import { LocaleRootLayout, buildRootMetadata } from "@/components/LocaleRootLayout";

export const metadata: Metadata = buildRootMetadata("en");

export default function EnRootLayout({ children }: { children: ReactNode }) {
  return <LocaleRootLayout locale="en">{children}</LocaleRootLayout>;
}
