import type { Metadata } from "next";
import type { ReactNode } from "react";
import { LocaleRootLayout, buildRootMetadata } from "@/components/LocaleRootLayout";

export const metadata: Metadata = buildRootMetadata("de");

export default function DeRootLayout({ children }: { children: ReactNode }) {
  return <LocaleRootLayout locale="de">{children}</LocaleRootLayout>;
}
