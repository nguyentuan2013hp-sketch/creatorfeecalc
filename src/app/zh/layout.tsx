import type { Metadata } from "next";
import type { ReactNode } from "react";
import { LocaleRootLayout, ROOT_METADATA } from "@/components/LocaleRootLayout";

export const metadata: Metadata = ROOT_METADATA;

export default function ZhRootLayout({ children }: { children: ReactNode }) {
  return <LocaleRootLayout locale="zh">{children}</LocaleRootLayout>;
}
