import type { Metadata } from "next";
import type { ReactNode } from "react";
import { LocaleRootLayout, ROOT_METADATA } from "@/components/LocaleRootLayout";

export const metadata: Metadata = ROOT_METADATA;

export default function DeRootLayout({ children }: { children: ReactNode }) {
  return <LocaleRootLayout locale="de">{children}</LocaleRootLayout>;
}
