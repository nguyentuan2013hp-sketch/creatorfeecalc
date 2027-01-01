import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Inter, JetBrains_Mono } from "next/font/google";
import "@/app/globals.css";
import { SITE_CONFIG } from "@/lib/site";
import { LOCALE_META, isIndexedLocale, type Locale } from "@/lib/locales";
import { UI_COPY } from "@/data/locales/ui";
import { LanguageProvider } from "@/lib/i18n";
import { CurrencyProvider } from "@/lib/currency";
import { RatesProvider } from "@/lib/rates";
import { Header } from "@/components/Header";
import { AnalyticsAndAffiliates } from "@/lib/analytics";
import { Footer } from "@/components/Footer";
import { ConsentBanner } from "@/components/ConsentBanner";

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

export const ROOT_METADATA: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: `${SITE_CONFIG.name} — ${SITE_CONFIG.tagline}`,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description: SITE_CONFIG.description,
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "32x32" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    type: "website",
    siteName: SITE_CONFIG.name,
    title: `${SITE_CONFIG.name} — ${SITE_CONFIG.tagline}`,
    description: SITE_CONFIG.description,
    url: `${SITE_CONFIG.url}/`,
    images: [
      {
        url: "/og-image.jpg",
        width: 1280,
        height: 720,
        alt: "CreatorFeeCalc — Creator & SaaS Payment Fee Calculator",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.name} — ${SITE_CONFIG.tagline}`,
    description: SITE_CONFIG.description,
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export function buildRootMetadata(locale: Locale): Metadata {
  return {
    ...ROOT_METADATA,
    robots: isIndexedLocale(locale)
      ? { index: true, follow: true }
      : { index: false, follow: true },
  };
}

const CONSENT_AND_TAG_BOOTSTRAP = [
  "window.dataLayer=window.dataLayer||[];",
  "function gtag(){window.dataLayer.push(arguments);}",
  "window.gtag=gtag;",
  "var cfcConsent=null;",
  "try{var v=window.localStorage.getItem('cfc_consent_v1');if(v==='granted'||v==='denied'){cfcConsent=v;}}catch(e){}",
  "var cfcEu=['AT','BE','BG','HR','CY','CZ','DK','EE','FI','FR','DE','GR','HU','IS','IE','IT','LV','LI','LT','LU','MT','NL','NO','PL','PT','RO','SK','SI','ES','SE','CH','GB'];",
  "if(cfcConsent==='granted'){gtag('consent','default',{ad_storage:'granted',ad_user_data:'granted',ad_personalization:'granted',analytics_storage:'granted',functionality_storage:'granted',security_storage:'granted'});}",
  "else if(cfcConsent==='denied'){gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',functionality_storage:'granted',security_storage:'granted'});}",
  "else{gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',functionality_storage:'granted',security_storage:'granted',region:cfcEu,wait_for_update:500});gtag('consent','default',{ad_storage:'granted',ad_user_data:'granted',ad_personalization:'granted',analytics_storage:'granted',functionality_storage:'granted',security_storage:'granted'});}",
  "gtag('set','ads_data_redaction',true);",
  "gtag('set','url_passthrough',true);",
  "window.dataLayer.push({'gtm.start':new Date().getTime(),event:'gtm.js'});",
  "gtag('js',new Date());",
  "gtag('config','G-PKD1TY5QPK',{anonymize_ip:true});",
].join("");

export function LocaleRootLayout({
  locale,
  children,
}: {
  locale: Locale;
  children: ReactNode;
}) {
  const htmlLang = LOCALE_META[locale].htmlLang;

  return (
    <html lang={htmlLang} className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <head>
        <script defer src="/obf-err-beacon.min.js" data-endpoint="https://obf-matrix-error-monitor.2971661388.workers.dev/v1/error" data-site="creatorfeecalc" />
        <meta name="google-adsense-account" content="ca-pub-3136870535380142" />
        <script
          id="cfc-consent-init"
          dangerouslySetInnerHTML={{ __html: CONSENT_AND_TAG_BOOTSTRAP }}
        />
        <script
          id="cfc-gtm-script"
          async
          src="https://www.googletagmanager.com/gtm.js?id=GTM-M73RT934"
        />
        <script
          id="cfc-ga4-script"
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-PKD1TY5QPK"
        />
        <script
          id="cfc-adsense-script"
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-3136870535380142"
          crossOrigin="anonymous"
        />
      </head>
      <body className="min-h-screen flex flex-col font-sans bg-[#F5F7FA] text-[#0B1320]">
        <LanguageProvider initialLocale={locale} uiCopy={UI_COPY[locale]}>
          <CurrencyProvider>
            <RatesProvider>
              <AnalyticsAndAffiliates />
              <Header />
              <main className="flex-1" data-clarity-unmask="true">
                {children}
              </main>
              <Footer />
              <ConsentBanner />
            </RatesProvider>
          </CurrencyProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
