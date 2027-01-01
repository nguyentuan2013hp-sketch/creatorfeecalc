import type { Metadata } from "next";
import type { ReactNode } from "react";
import { LocaleRootLayout, buildRootMetadata } from "@/components/LocaleRootLayout";

export const metadata: Metadata = buildRootMetadata("es");

export default function EsRootLayout({ children }: { children: ReactNode }) {
  return <LocaleRootLayout locale="es">{children}</LocaleRootLayout>;
}
