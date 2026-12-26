"use client";

import { useEffect, useRef, useState } from "react";
import { ExternalLink } from "lucide-react";
import {
  TRACKING_LOADED_EVENT,
  trackEvent,
  type TrackingConfigPayload,
} from "@/lib/analytics";
import {
  CONSENT_CHANGE_EVENT,
  getStoredConsent,
  type ConsentChoice,
} from "@/lib/consent";
import {
  resolveMonetizationMode,
  type MonetizationPlacement,
} from "@/lib/monetization";

const ADSENSE_SCRIPT_ID = "cfc-adsense-script";

function ensureAdSenseScript(clientId: string): void {
  if (typeof document === "undefined") return;
  if (
    document.getElementById(ADSENSE_SCRIPT_ID) ||
    document.querySelector('script[src*="pagead2.googlesyndication.com/pagead/js/adsbygoogle.js"]')
  ) {
    return;
  }

  const script = document.createElement("script");
  script.id = ADSENSE_SCRIPT_ID;
  script.async = true;
  script.crossOrigin = "anonymous";
  script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(
    clientId
  )}`;
  document.head.appendChild(script);
}

interface MonetizationSlotProps {
  placement: MonetizationPlacement;
}

export function MonetizationSlot({ placement }: MonetizationSlotProps) {
  const [tracking, setTracking] = useState<TrackingConfigPayload | null>(null);
  const [consent, setConsent] = useState<ConsentChoice | null>(null);
  const pushedKeyRef = useRef<string | null>(null);

  useEffect(() => {
    setConsent(getStoredConsent());
    if (window.__cfcTracking) {
      setTracking(window.__cfcTracking);
    }

    const onTrackingLoaded = (ev: Event) => {
      const detail = (ev as CustomEvent<TrackingConfigPayload>).detail;
      setTracking(detail ?? window.__cfcTracking ?? null);
    };
    const onConsentChange = (ev: Event) => {
      const detail = (ev as CustomEvent<ConsentChoice>).detail;
      setConsent(detail ?? getStoredConsent());
    };

    window.addEventListener(TRACKING_LOADED_EVENT, onTrackingLoaded);
    window.addEventListener(CONSENT_CHANGE_EVENT, onConsentChange);
    return () => {
      window.removeEventListener(TRACKING_LOADED_EVENT, onTrackingLoaded);
      window.removeEventListener(CONSENT_CHANGE_EVENT, onConsentChange);
    };
  }, []);

  const mode = resolveMonetizationMode(tracking, consent, placement);

  useEffect(() => {
    if (mode.kind !== "adsense") {
      pushedKeyRef.current = null;
      return;
    }
    ensureAdSenseScript(mode.clientId);

    const slotKey = `${mode.clientId}:${mode.slotId}:${placement}`;
    if (pushedKeyRef.current === slotKey) return;
    pushedKeyRef.current = slotKey;

    try {
      window.adsbygoogle = window.adsbygoogle || [];
      window.adsbygoogle.push({});
    } catch {
      // Ignore AdSense push errors when blocked by client extensions
    }
  }, [mode, placement]);

  if (mode.kind === "none") {
    return null;
  }

  if (mode.kind === "sponsor") {
    return (
      <aside
        aria-label={mode.badge}
        data-monetization-slot={placement}
        className="rounded-2xl border border-emerald-200/85 bg-white px-4 py-3.5 sm:px-5 sm:py-4 shadow-sm"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0 space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-emerald-800">
                {mode.badge}
              </span>
              {mode.name && (
                <span className="text-sm font-bold text-slate-950">{mode.name}</span>
              )}
            </div>
            {mode.headline && (
              <p className="text-xs leading-relaxed text-slate-600 sm:text-sm">
                {mode.headline}
              </p>
            )}
          </div>

          <a
            href={mode.url}
            target="_blank"
            rel="noopener noreferrer sponsored"
            data-monetization-sponsor="1"
            data-partner={mode.partnerKey}
            onClick={() =>
              trackEvent("outbound_click", {
                plat: mode.partnerKey,
                aff: true,
                val: placement,
              })
            }
            className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl border border-slate-900 bg-slate-900 px-3.5 py-2 text-xs font-bold text-white shadow-xs hover:bg-emerald-700 hover:border-emerald-700 transition-colors"
          >
            <span>{mode.ctaText}</span>
            <ExternalLink className="h-3.5 w-3.5 shrink-0" />
          </a>
        </div>
      </aside>
    );
  }

  return (
    <aside
      aria-label="Advertisement"
      data-monetization-slot={placement}
      className="rounded-2xl border border-slate-200/80 bg-white/85 px-4 py-2.5 min-h-[100px] max-h-[120px] overflow-hidden flex flex-col justify-center"
    >
      <p className="mb-1 text-center text-[10px] font-medium uppercase tracking-widest text-slate-400">
        Advertisement
      </p>
      <ins
        className="adsbygoogle block w-full h-[90px] max-h-[90px] overflow-hidden"
        style={{ display: "block", width: "100%", height: "90px" }}
        data-ad-client={mode.clientId}
        data-ad-slot={mode.slotId}
        data-ad-format="horizontal"
        data-full-width-responsive="false"
      />
    </aside>
  );
}
