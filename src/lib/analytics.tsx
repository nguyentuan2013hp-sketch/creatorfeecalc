"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import type { PlatformId } from "@/lib/fees";

export type PartnerKey = PlatformId | "wise";

export interface TrackingConfigPayload {
  version?: string;
  analytics?: {
    beaconEnabled?: boolean;
    beaconEndpoint?: string;
    gaMeasurementId?: string;
    gtmContainerId?: string;
    clarityProjectId?: string;
  };
  affiliateUrls?: Partial<Record<PartnerKey, string>>;
}

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    clarity?: (...args: unknown[]) => void;
    __cfcTracking?: TrackingConfigPayload;
  }
}

const DOMAIN_TO_PARTNER: Array<{ match: string; key: PartnerKey }> = [
  { match: "creem.io", key: "creem" },
  { match: "dodopayments.com", key: "dodo" },
  { match: "paddle.com", key: "paddle" },
  { match: "polar.sh", key: "polar" },
  { match: "lemonsqueezy.com", key: "lemon-squeezy" },
  { match: "gumroad.com", key: "gumroad" },
  { match: "stan.store", key: "stan-store" },
  { match: "payhip.com", key: "payhip" },
  { match: "whop.com", key: "whop" },
  { match: "buymeacoffee.com", key: "buymeacoffee" },
  { match: "ko-fi.com", key: "kofi" },
  { match: "patreon.com", key: "patreon" },
  { match: "substack.com", key: "substack" },
  { match: "stripe.com", key: "stripe" },
  { match: "paypal.com", key: "paypal" },
  { match: "wise.com", key: "wise" },
  { match: "partnerize.com", key: "wise" },
];

export function detectPartnerFromUrl(href: string): PartnerKey | null {
  if (!href) return null;
  const lower = href.toLowerCase();
  for (const item of DOMAIN_TO_PARTNER) {
    if (lower.includes(item.match)) {
      return item.key;
    }
  }
  return null;
}

export function trackEvent(
  eventName: string,
  params: {
    plat?: string;
    aff?: boolean;
    val?: string;
  } = {}
): void {
  if (typeof window === "undefined") return;

  const cfg = window.__cfcTracking;
  const page = window.location.pathname || "/";
  const lang = document.documentElement.lang || "en";
  let refHost = "";
  try {
    if (document.referrer) {
      const u = new URL(document.referrer);
      if (u.hostname !== window.location.hostname) {
        refHost = u.hostname;
      }
    }
  } catch {
    // Ignore malformed referrer
  }

  // 1. Forward custom events to Google Analytics 4 when configured
  if (typeof window.gtag === "function" && eventName !== "page_view") {
    window.gtag("event", eventName, {
      page_path: page,
      platform_id: params.plat || undefined,
      is_affiliate: params.aff ? "1" : "0",
      event_value: params.val || undefined,
      ui_lang: lang,
    });
  }

  // 1b. Forward custom smart events & partner tags to Microsoft Clarity
  if (typeof window.clarity === "function" && eventName !== "page_view") {
    try {
      window.clarity("event", eventName);
      if (params.plat) {
        window.clarity("set", "last_partner_click", params.plat);
      }
    } catch {
      // Ignore Clarity queue errors
    }
  }

  // 2. Send anonymous first-party beacon (zero cookies, zero user financial inputs)
  const beaconEnabled = cfg?.analytics?.beaconEnabled !== false;
  const endpoint = cfg?.analytics?.beaconEndpoint || "/api/event";
  if (!beaconEnabled) return;

  const qs = new URLSearchParams();
  qs.set("ev", eventName);
  qs.set("p", page);
  qs.set("lang", lang);
  if (params.plat) qs.set("plat", params.plat);
  if (params.aff !== undefined) qs.set("aff", params.aff ? "1" : "0");
  if (params.val) qs.set("val", params.val);
  if (refHost) qs.set("ref", refHost);

  const url = `${endpoint}?${qs.toString()}`;
  try {
    if (typeof navigator.sendBeacon === "function") {
      navigator.sendBeacon(url);
    } else {
      void fetch(url, { method: "GET", keepalive: true, cache: "no-store" });
    }
  } catch {
    // Fail silently so analytics never affects calculator UX
  }
}

function injectGa4(measurementId: string, gtmId?: string) {
  const id = measurementId.trim();
  const container = (gtmId || "").trim();
  if (!id && !container) return;
  if (document.getElementById("cfc-ga4-script")) return;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag(...args: unknown[]) {
    window.dataLayer?.push(args);
  };
  window.gtag("js", new Date());
  if (id) {
    window.gtag("config", id, { anonymize_ip: true });
  }

  const s = document.createElement("script");
  s.id = "cfc-ga4-script";
  s.async = true;
  s.src = container
    ? `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(container)}`
    : `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
  document.head.appendChild(s);
}

function injectClarity(projectId: string) {
  const id = projectId.trim();
  if (!id || document.getElementById("cfc-clarity-script")) return;

  const s = document.createElement("script");
  s.id = "cfc-clarity-script";
  s.async = true;
  s.textContent = `(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script",${JSON.stringify(id)});`;
  document.head.appendChild(s);
}

function applyAffiliateRewrites(affiliateUrls?: Partial<Record<PartnerKey, string>>) {
  if (!affiliateUrls) return;
  const anchors = document.querySelectorAll<HTMLAnchorElement>('a[target="_blank"]');
  anchors.forEach((a) => {
    const orig = a.getAttribute("data-orig-href") || a.getAttribute("href") || "";
    const partner = detectPartnerFromUrl(orig);
    if (!partner) return;
    if (!a.getAttribute("data-orig-href")) {
      a.setAttribute("data-orig-href", orig);
    }
    a.setAttribute("data-partner", partner);

    const customUrl = affiliateUrls[partner]?.trim();
    if (customUrl && /^https?:\/\//i.test(customUrl)) {
      a.href = customUrl;
      a.rel = "noopener noreferrer sponsored";
      a.setAttribute("data-affiliate", "1");
    } else {
      a.href = orig;
      a.rel = "noopener noreferrer";
      a.removeAttribute("data-affiliate");
    }
  });
}

export function AnalyticsAndAffiliates() {
  const pathname = usePathname();
  const initializedRef = useRef(false);
  const lastTrackedPathRef = useRef<string>("");

  useEffect(() => {
    let cancelled = false;

    async function bootstrap() {
      try {
        const res = await fetch(`/tracking.json?t=${Date.now()}`, {
          cache: "no-store",
        });
        if (res.ok) {
          const cfg = (await res.json()) as TrackingConfigPayload;
          if (cancelled) return;
          window.__cfcTracking = cfg;
          if (cfg.analytics?.gaMeasurementId || cfg.analytics?.gtmContainerId) {
            injectGa4(cfg.analytics.gaMeasurementId || "", cfg.analytics.gtmContainerId);
          }
          if (cfg.analytics?.clarityProjectId) {
            injectClarity(cfg.analytics.clarityProjectId);
          }
          applyAffiliateRewrites(cfg.affiliateUrls);
        }
      } catch {
        // Ignore network errors and fall back to default beacon
      } finally {
        if (!cancelled && !initializedRef.current) {
          initializedRef.current = true;
          const curPath = window.location.pathname || "/";
          lastTrackedPathRef.current = curPath;
          const params = new URLSearchParams(window.location.search);
          const utm = params.get("utm_source") || "";
          trackEvent("page_view", { val: utm || undefined });
        }
      }
    }

    void bootstrap();

    const observer = new MutationObserver(() => {
      if (window.__cfcTracking?.affiliateUrls) {
        applyAffiliateRewrites(window.__cfcTracking.affiliateUrls);
      }
    });
    observer.observe(document.body, { childList: true, subtree: true });

    const handleDocClick = (ev: MouseEvent) => {
      const target = ev.target as HTMLElement | null;
      const anchor = target?.closest?.("a") as HTMLAnchorElement | null;
      if (!anchor) return;
      const partner =
        (anchor.getAttribute("data-partner") as PartnerKey | null) ||
        detectPartnerFromUrl(anchor.href);
      if (!partner) return;

      const customUrl = window.__cfcTracking?.affiliateUrls?.[partner]?.trim();
      const isAff = Boolean(customUrl && /^https?:\/\//i.test(customUrl));
      if (isAff && customUrl) {
        anchor.href = customUrl;
        anchor.rel = "noopener noreferrer sponsored";
      }
      trackEvent("outbound_click", {
        plat: partner,
        aff: isAff,
      });
    };

    document.addEventListener("click", handleDocClick, { capture: true });

    return () => {
      cancelled = true;
      observer.disconnect();
      document.removeEventListener("click", handleDocClick, { capture: true });
    };
  }, []);

  useEffect(() => {
    if (!initializedRef.current) return;
    const curPath = pathname || "/";
    if (curPath === lastTrackedPathRef.current) return;
    lastTrackedPathRef.current = curPath;
    if (window.__cfcTracking?.affiliateUrls) {
      applyAffiliateRewrites(window.__cfcTracking.affiliateUrls);
    }
    const gaId = window.__cfcTracking?.analytics?.gaMeasurementId?.trim();
    if (gaId && typeof window.gtag === "function") {
      window.gtag("config", gaId, { page_path: curPath });
    }
    trackEvent("page_view");
  }, [pathname]);

  return null;
}
