import type { Metadata } from "next";
import type { ReactNode } from "react";
import { LocaleRootLayout, buildRootMetadata } from "@/components/LocaleRootLayout";

export const metadata: Metadata = buildRootMetadata("zh");

export default function ZhRootLayout({ children }: { children: ReactNode }) {
  return <LocaleRootLayout locale="zh">{children}</LocaleRootLayout>;
}
