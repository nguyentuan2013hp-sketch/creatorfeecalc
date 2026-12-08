import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "@/app/globals.css";
import { UI_COPY } from "@/data/locales/ui";
import { LanguageProvider } from "@/lib/i18n";
import { CurrencyProvider } from "@/lib/currency";
import { RatesProvider } from "@/lib/rates";
import { AnalyticsAndAffiliates } from "@/lib/analytics";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ConsentBanner } from "@/components/ConsentBanner";
import { NotFoundView } from "@/components/NotFoundView";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "404 Page Not Found",
  robots: { index: false, follow: true },
};

// Note: With multiple root layouts (no src/app/layout.tsx), Next.js wraps root
// src/app/not-found.tsx in its own single <html><head><body> document shell.
// Do NOT wrap with LocaleRootLayout here, or out/404.html gets nested <html> tags.
export default function NotFound() {
  return (
    <div
      className={`${inter.variable} ${jetbrainsMono.variable} min-h-screen flex flex-col font-sans bg-slate-50 text-slate-900`}
    >
      <LanguageProvider initialLocale="en" uiCopy={UI_COPY.en}>
        <CurrencyProvider>
          <RatesProvider>
            <AnalyticsAndAffiliates />
            <Header />
            <main className="flex-1" data-clarity-unmask="true">
              <NotFoundView />
            </main>
            <Footer />
            <ConsentBanner />
          </RatesProvider>
        </CurrencyProvider>
      </LanguageProvider>
    </div>
  );
}
