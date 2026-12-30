"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import {
  CONSENT_CHANGE_EVENT,
  CONSENT_STORAGE_KEY,
  getStoredConsent,
  isEuLikeVisitor,
  type ConsentChoice,
} from "@/lib/consent";
import type { AdsConfig } from "@/lib/monetization";
import {
  detectPartnerFromUrl,
  rewriteAffiliateAnchor,
  type PartnerKey,
} from "@/lib/affiliateRewrite";
import { stripLocalePrefix } from "@/lib/locales";

export { detectPartnerFromUrl, rewriteAffiliateAnchor, type PartnerKey };

export const TRACKING_LOADED_EVENT = "cfc:tracking-loaded";
export const TELEMETRY_SITE_SLUG = "creator-fee-calc";
const OFFLINE_QUEUE_KEY = "obf_telemetry_queue_v1";
const MAX_OFFLINE_QUEUE = 50;
const MAX_TELEMETRY_LOG = 200;

export type RouteType = "hub" | "platform" | "compare" | "trust" | "tools";

export interface TelemetryLogEntry {
  event: string;
  ts: number;
  params: Record<string, string | number | boolean>;
  queued_offline?: boolean;
  __sanitized_keys_dropped?: string[];
}

export interface TrackingConfigPayload {
  version?: string;
  updatedAt?: string;
  useExternalCmp?: boolean;
  waitlistEndpoint?: string;
  proCheckoutUrl?: string;
  analytics?: {
    beaconEnabled?: boolean;
    beaconEndpoint?: string;
    gaMeasurementId?: string;
    gtmContainerId?: string;
    clarityProjectId?: string;
  };
  ads?: AdsConfig;
  affiliateUrls?: Partial<Record<PartnerKey, string>>;
}

export type TrackEventParams = {
  plat?: string;
  aff?: boolean;
  val?: string;
  [key: string]: unknown;
};

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    clarity?: (...args: unknown[]) => void;
    adsbygoogle?: unknown[];
    googlefc?: {
      showRevocationMessage?: () => void;
      callbackQueue?: Array<() => void>;
    };
    __tcfapi?: (
      command: string,
      version: number,
      callback: (data: unknown, success: boolean) => void
    ) => void;
    __cfcTracking?: TrackingConfigPayload;
    __obfTelemetryLog?: TelemetryLogEntry[];
    __cfcTelemetryLog?: TelemetryLogEntry[];
    __obfTrack?: (eventName: string, params?: Record<string, unknown>) => void;
    __obfTelemetry?: {
      track: (eventName: string, params?: Record<string, unknown>) => void;
      flushOfflineQueue: () => void;
      siteSlug: string;
    };
    __obfConsentUpdate?: (analyticsStorage: ConsentChoice, adStorage?: ConsentChoice) => void;
  }
}

const PII_KEY_BLACKLIST = new Set([
  "filename",
  "file_name",
  "fileName",
  "email",
  "user_email",
  "userEmail",
  "text",
  "raw_text",
  "rawText",
  "content",
  "custom_term",
  "customTerm",
  "query_text",
  "queryText",
  "token",
  "license_key",
  "licenseKey",
  "key",
  "password",
  "ssn",
  "phone",
  "address",
  "snapshot",
]);

const EMAIL_PATTERN = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g;

const sessionState = {
  mountTs: 0,
  firstInteractionFired: false,
  hasEngagedOptions: false,
  valueRealized: false,
  abandonedFired: false,
  lastStep: "view",
  runtimeErrorsCount: 0,
};

const debounceTimers = new Map<string, number>();

export function isLocalOrSmokeEnv(): boolean {
  if (typeof window === "undefined") return false;
  const host = window.location.hostname;
  if (host === "localhost" || host === "127.0.0.1" || host === "[::1]") return true;
  try {
    const sp = new URLSearchParams(window.location.search);
    if (sp.get("smoke_test") === "1") return true;
  } catch {
    // Ignore URL errors
  }
  return false;
}

export function getViewportBucket(): "mobile" | "tablet" | "desktop" {
  if (typeof window === "undefined") return "desktop";
  const w = window.innerWidth;
  if (w < 640) return "mobile";
  if (w < 1024) return "tablet";
  return "desktop";
}

export function inferRouteContext(pathname: string): {
  route_type: RouteType;
  platform_slug: string;
} {
  const clean = stripLocalePrefix(pathname || "/");
  if (clean === "/" || clean === "") {
    return { route_type: "hub", platform_slug: "home" };
  }
  if (clean === "/tools" || clean.startsWith("/tools/")) {
    return {
      route_type: "tools",
      platform_slug:
        clean === "/tools" ? "tools-hub" : clean.replace(/^\/tools\//, ""),
    };
  }
  if (clean.startsWith("/compare/")) {
    return { route_type: "compare", platform_slug: clean.replace(/^\/compare\//, "") };
  }
  if (clean.endsWith("-fee-calculator")) {
    return {
      route_type: "platform",
      platform_slug: clean.replace(/^\//, "").replace(/-fee-calculator$/, ""),
    };
  }
  return { route_type: "trust", platform_slug: clean.replace(/^\//, "") || "home" };
}

export function bucketPrice(price: number): "lt_10" | "10_29" | "30_99" | "100_499" | "gte_500" {
  if (!Number.isFinite(price) || price < 10) return "lt_10";
  if (price < 30) return "10_29";
  if (price < 100) return "30_99";
  if (price < 500) return "100_499";
  return "gte_500";
}

export function bucketVolume(orders: number): "1_20" | "21_100" | "101_500" | "gt_500" {
  if (!Number.isFinite(orders) || orders <= 20) return "1_20";
  if (orders <= 100) return "21_100";
  if (orders <= 500) return "101_500";
  return "gt_500";
}

export function bucketSavings(
  annualSavings: number
): "lt_100" | "100_499" | "500_1999" | "2000_9999" | "gte_10000" {
  const abs = Math.abs(Number.isFinite(annualSavings) ? annualSavings : 0);
  if (abs < 100) return "lt_100";
  if (abs < 500) return "100_499";
  if (abs < 2000) return "500_1999";
  if (abs < 10000) return "2000_9999";
  return "gte_10000";
}

export function sanitizeTelemetryParams(raw: Record<string, unknown>): {
  clean: Record<string, string | number | boolean>;
  droppedKeys: string[];
} {
  const clean: Record<string, string | number | boolean> = {};
  const droppedKeys: string[] = [];

  for (const [k, v] of Object.entries(raw)) {
    if (v === undefined || v === null) continue;
    if (PII_KEY_BLACKLIST.has(k) || PII_KEY_BLACKLIST.has(k.toLowerCase())) {
      droppedKeys.push(k);
      continue;
    }
    if (typeof v === "boolean") {
      clean[k] = v;
    } else if (typeof v === "number") {
      if (Number.isFinite(v)) clean[k] = v;
    } else if (typeof v === "string") {
      const redacted = v.replace(EMAIL_PATTERN, "[REDACTED]").trim();
      if (redacted.length > 0) {
        clean[k] = redacted.slice(0, 80);
      }
    }
  }

  return { clean, droppedKeys };
}

function getTelemetryLog(): TelemetryLogEntry[] {
  if (typeof window === "undefined") return [];
  if (!Array.isArray(window.__obfTelemetryLog)) {
    window.__obfTelemetryLog = [];
  }
  window.__cfcTelemetryLog = window.__obfTelemetryLog;
  return window.__obfTelemetryLog;
}

function pushToTelemetryLog(entry: TelemetryLogEntry): void {
  const log = getTelemetryLog();
  log.push(entry);
  if (log.length > MAX_TELEMETRY_LOG) {
    log.splice(0, log.length - MAX_TELEMETRY_LOG);
  }
}

function enqueueOfflineEvent(entry: TelemetryLogEntry): void {
  try {
    const raw = window.localStorage.getItem(OFFLINE_QUEUE_KEY);
    const arr: TelemetryLogEntry[] = raw ? JSON.parse(raw) : [];
    arr.push({ ...entry, queued_offline: true });
    while (arr.length > MAX_OFFLINE_QUEUE) arr.shift();
    window.localStorage.setItem(OFFLINE_QUEUE_KEY, JSON.stringify(arr));
  } catch {
    // Ignore storage quota or private mode restrictions
  }
}

function flushOfflineQueue(): void {
  if (typeof window === "undefined" || navigator.onLine === false) return;
  try {
    const raw = window.localStorage.getItem(OFFLINE_QUEUE_KEY);
    if (!raw) return;
    const arr: TelemetryLogEntry[] = JSON.parse(raw);
    window.localStorage.removeItem(OFFLINE_QUEUE_KEY);
    if (!Array.isArray(arr) || arr.length === 0) return;
    for (const item of arr) {
      dispatchToExternalSinks(item.event, item.params);
    }
  } catch {
    // Ignore parse errors
  }
}

function ensureGtagFn(): void {
  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag !== "function") {
    // Must push `arguments` (IArguments), never a rest Array, per gtag.js / GTM spec.
    window.gtag = function gtag() {
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer?.push(arguments);
    };
  }
}

function readActiveCurrency(): string {
  try {
    const saved = window.localStorage.getItem("creatorfeecalc_currency");
    if (saved && /^[A-Z]{3}$/.test(saved)) return saved;
  } catch {
    // Ignore storage errors
  }
  return "USD";
}

function dispatchToExternalSinks(
  eventName: string,
  cleanParams: Record<string, string | number | boolean>
): void {
  if (typeof window === "undefined" || isLocalOrSmokeEnv()) return;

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

  // 1. Forward custom events to Google Analytics 4 (Consent Mode v2 governs cookieless vs full)
  if (typeof window.gtag === "function" && eventName !== "page_view") {
    window.gtag("event", eventName, {
      ...cleanParams,
      page_path: page,
      platform_id:
        typeof cleanParams.plat === "string"
          ? cleanParams.plat
          : typeof cleanParams.partner_slug === "string"
            ? cleanParams.partner_slug
            : undefined,
      is_affiliate: cleanParams.is_affiliate === true || cleanParams.aff === true ? "1" : "0",
      event_value: typeof cleanParams.val === "string" ? cleanParams.val : undefined,
      ui_lang: lang,
    });
  }

  // 1b. Forward custom smart events to Microsoft Clarity (only loaded after analytics consent)
  const params = cleanParams;
  if (typeof window.clarity === "function" && eventName !== "page_view") {
    try {
      window.clarity("event", eventName);
      // Only tag last_partner_click on genuine outbound partner clicks
      if (eventName === "outbound_click" && params.plat) {
        window.clarity("set", "last_partner_click", String(params.plat));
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
  if (typeof cleanParams.plat === "string") qs.set("plat", cleanParams.plat);
  else if (typeof cleanParams.partner_slug === "string") qs.set("plat", cleanParams.partner_slug);
  if (cleanParams.aff !== undefined) qs.set("aff", cleanParams.aff ? "1" : "0");
  else if (cleanParams.is_affiliate !== undefined) {
    qs.set("aff", cleanParams.is_affiliate ? "1" : "0");
  }
  if (typeof cleanParams.val === "string") qs.set("val", cleanParams.val);
  else if (typeof cleanParams.option_key === "string") qs.set("val", cleanParams.option_key);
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

export function triggerFirstInteraction(actionKey: string): void {
  if (typeof window === "undefined" || sessionState.firstInteractionFired) return;
  sessionState.firstInteractionFired = true;
  const elapsed =
    sessionState.mountTs > 0 ? Math.max(0, Math.round(Date.now() - sessionState.mountTs)) : 0;
  trackTelemetry("first_interaction", {
    time_to_first_interaction_ms: elapsed,
    first_action_key: actionKey,
  });
}

export function markValueRealized(): void {
  sessionState.valueRealized = true;
}

export function trackTelemetry(
  eventName: string,
  params: Record<string, unknown> = {}
): void {
  if (typeof window === "undefined") return;

  const pathname = window.location.pathname || "/";
  const { route_type, platform_slug } = inferRouteContext(pathname);
  const locale = document.documentElement.lang || "en";
  const isOffline = navigator.onLine === false;

  if (
    eventName === "tool_option_changed" ||
    eventName === "tool_interacted" ||
    eventName === "sample_preset_clicked" ||
    eventName === "paywall_viewed"
  ) {
    sessionState.hasEngagedOptions = true;
    sessionState.lastStep =
      typeof params.option_key === "string"
        ? params.option_key
        : typeof params.action === "string"
          ? params.action
          : eventName;
    if (!sessionState.firstInteractionFired) {
      triggerFirstInteraction(sessionState.lastStep);
    }
  }

  if (
    eventName === "result_copied" ||
    eventName === "result_exported" ||
    eventName === "artifact_exported" ||
    eventName === "bridge_to_hub_clicked" ||
    eventName === "affiliate_clicked" ||
    eventName === "outbound_click" ||
    eventName === "begin_checkout_intent"
  ) {
    sessionState.valueRealized = true;
    if (!sessionState.firstInteractionFired) {
      triggerFirstInteraction(eventName);
    }
  }

  const enriched: Record<string, unknown> = {
    site_slug: TELEMETRY_SITE_SLUG,
    route_type,
    platform_slug,
    locale,
    currency: readActiveCurrency(),
    viewport_bucket: getViewportBucket(),
    is_offline: isOffline,
    ...params,
  };

  const { clean, droppedKeys } = sanitizeTelemetryParams(enriched);
  const entry: TelemetryLogEntry = {
    event: eventName,
    ts: Date.now(),
    params: clean,
    ...(droppedKeys.length > 0 ? { __sanitized_keys_dropped: droppedKeys } : {}),
  };

  pushToTelemetryLog(entry);

  if (isOffline) {
    enqueueOfflineEvent(entry);
    return;
  }

  dispatchToExternalSinks(eventName, clean);
}

export function trackDebouncedOption(
  debounceKey: string,
  params: Record<string, unknown>,
  delayMs = 600
): void {
  if (typeof window === "undefined") return;
  const prev = debounceTimers.get(debounceKey);
  if (prev !== undefined) window.clearTimeout(prev);
  const timer = window.setTimeout(() => {
    debounceTimers.delete(debounceKey);
    trackTelemetry("tool_option_changed", params);
  }, delayMs);
  debounceTimers.set(debounceKey, timer);
}

/**
 * Backward-compatible event tracker supporting both legacy `{ plat, aff, val }`
 * and Telemetry V1 structured parameters.
 */
export function trackEvent(eventName: string, params: TrackEventParams = {}): void {
  if (typeof window === "undefined") return;
  trackTelemetry(eventName, params);
}

function injectGtmAndGa4(measurementId: string, gtmId?: string) {
  if (isLocalOrSmokeEnv()) return;
  const id = measurementId.trim();
  const container = (gtmId || "").trim();
  if (!id && !container) return;

  ensureGtagFn();

  if (container && !document.getElementById("cfc-gtm-script")) {
    window.dataLayer?.push({ "gtm.start": new Date().getTime(), event: "gtm.js" });
    const gtmScript = document.createElement("script");
    gtmScript.id = "cfc-gtm-script";
    gtmScript.async = true;
    gtmScript.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(container)}`;
    document.head.appendChild(gtmScript);
  }

  if (id && !document.getElementById("cfc-ga4-script")) {
    window.gtag?.("js", new Date());
    window.gtag?.("config", id, { anonymize_ip: true });
    const gaScript = document.createElement("script");
    gaScript.id = "cfc-ga4-script";
    gaScript.async = true;
    gaScript.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
    document.head.appendChild(gaScript);
  }
}

function isClarityAllowed(): boolean {
  const stored = getStoredConsent();
  if (stored === "denied") return false;
  if (stored === "granted") return true;
  const lang = typeof document !== "undefined" ? document.documentElement.lang || "en" : "en";
  return !isEuLikeVisitor(lang);
}

function injectClarity(projectId: string) {
  if (isLocalOrSmokeEnv()) return;
  const id = projectId.trim();
  if (!id || document.getElementById("cfc-clarity-script")) return;
  if (!isClarityAllowed()) return;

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
    if (a.getAttribute("data-monetization-sponsor") === "1") return;
    rewriteAffiliateAnchor(a, affiliateUrls);
  });
}

export function AnalyticsAndAffiliates() {
  const pathname = usePathname();
  const initializedRef = useRef(false);
  const lastTrackedPathRef = useRef<string>("");
  const scrollMilestonesRef = useRef<Set<number>>(new Set());
  const viewedZonesRef = useRef<Set<string>>(new Set());

  useEffect(() => {
    let cancelled = false;
    sessionState.mountTs = Date.now();
    sessionState.firstInteractionFired = false;
    sessionState.hasEngagedOptions = false;
    sessionState.valueRealized = false;
    sessionState.abandonedFired = false;
    sessionState.runtimeErrorsCount = 0;

    // Expose Telemetry V1 globals
    getTelemetryLog();
    window.__obfTrack = trackTelemetry;
    window.__obfTelemetry = {
      track: trackTelemetry,
      flushOfflineQueue,
      siteSlug: TELEMETRY_SITE_SLUG,
    };
    window.__obfConsentUpdate = (analyticsStorage, adStorage = "denied") => {
      trackTelemetry("consent_updated", {
        analytics_storage: analyticsStorage,
        ad_storage: adStorage,
      });
    };

    flushOfflineQueue();

    async function bootstrap() {
      try {
        const res = await fetch(`/tracking.json?t=${Date.now()}`, {
          cache: "no-store",
        });
        if (res.ok) {
          const cfg = (await res.json()) as TrackingConfigPayload;
          if (cancelled) return;
          window.__cfcTracking = cfg;
          if (cfg.useExternalCmp === true) {
            try {
              window.localStorage.removeItem(CONSENT_STORAGE_KEY);
            } catch {
              // Ignore storage access errors in private browsing
            }
          }
          if (cfg.analytics?.gaMeasurementId || cfg.analytics?.gtmContainerId) {
            injectGtmAndGa4(cfg.analytics.gaMeasurementId || "", cfg.analytics.gtmContainerId);
          }
          if (cfg.analytics?.clarityProjectId && isClarityAllowed()) {
            injectClarity(cfg.analytics.clarityProjectId);
          }
          applyAffiliateRewrites(cfg.affiliateUrls);
        }
      } catch {
        // Ignore network errors and fall back to default beacon
      } finally {
        if (!cancelled) {
          window.dispatchEvent(
            new CustomEvent<TrackingConfigPayload>(TRACKING_LOADED_EVENT, {
              detail: window.__cfcTracking ?? {},
            })
          );
        }
        if (!cancelled && !initializedRef.current) {
          initializedRef.current = true;
          const curPath = window.location.pathname || "/";
          lastTrackedPathRef.current = curPath;
          const params = new URLSearchParams(window.location.search);
          const utm = params.get("utm_source") || "";
          trackTelemetry("page_context_ready", {
            cluster_slug: inferRouteContext(curPath).platform_slug,
          });
          trackEvent("page_view", { val: utm || undefined });
        }
      }
    }

    void bootstrap();

    const handleConsentChange = (ev: Event) => {
      const detail = (ev as CustomEvent<ConsentChoice>).detail;
      trackTelemetry("consent_updated", {
        analytics_storage: detail,
        ad_storage: "denied",
      });
      if (detail === "granted") {
        const clarityId = window.__cfcTracking?.analytics?.clarityProjectId;
        if (clarityId) {
          injectClarity(clarityId);
        }
        if (typeof window.clarity === "function") {
          try {
            window.clarity("consent");
          } catch {
            // Ignore Clarity consent errors
          }
        }
      }
    };
    window.addEventListener(CONSENT_CHANGE_EVENT, handleConsentChange);

    const handleOnline = () => flushOfflineQueue();
    window.addEventListener("online", handleOnline);

    // L1 scroll_depth tracker (25 / 50 / 75 / 90)
    const handleScroll = () => {
      const docEl = document.documentElement;
      const maxScroll = docEl.scrollHeight - window.innerHeight;
      if (maxScroll <= 0) return;
      const pct = Math.round((window.scrollY / maxScroll) * 100);
      for (const milestone of [25, 50, 75, 90]) {
        if (pct >= milestone && !scrollMilestonesRef.current.has(milestone)) {
          scrollMilestonesRef.current.add(milestone);
          trackTelemetry("scroll_depth", { percent: milestone });
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });

    // L1 runtime_error_caught (capped at 3 per page)
    const handleWindowError = () => {
      if (sessionState.runtimeErrorsCount >= 3) return;
      sessionState.runtimeErrorsCount += 1;
      trackTelemetry("runtime_error_caught", {
        error_type: "window_error",
        stage: sessionState.lastStep,
      });
    };
    const handleUnhandledRejection = () => {
      if (sessionState.runtimeErrorsCount >= 3) return;
      sessionState.runtimeErrorsCount += 1;
      trackTelemetry("runtime_error_caught", {
        error_type: "unhandled_rejection",
        stage: sessionState.lastStep,
      });
    };
    window.addEventListener("error", handleWindowError);
    window.addEventListener("unhandledrejection", handleUnhandledRejection);

    // L2 session_abandoned_before_export on pagehide
    const handlePageHide = () => {
      if (
        sessionState.hasEngagedOptions &&
        !sessionState.valueRealized &&
        !sessionState.abandonedFired
      ) {
        sessionState.abandonedFired = true;
        trackTelemetry("session_abandoned_before_export", {
          last_step: sessionState.lastStep,
          engaged_ms: Math.max(0, Math.round(Date.now() - sessionState.mountTs)),
        });
      }
    };
    window.addEventListener("pagehide", handlePageHide);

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
      if (anchor.getAttribute("data-monetization-sponsor") === "1") return;

      // Track legal links & nav routes annotated with data-track-group
      const trackGroup = anchor.getAttribute("data-track-group");
      if (trackGroup === "legal_link") {
        trackTelemetry("legal_link_click", {
          target_path: anchor.getAttribute("href") || "/",
        });
      }

      const partner =
        (anchor.getAttribute("data-partner") as PartnerKey | null) ||
        detectPartnerFromUrl(anchor.href);
      if (!partner) return;

      const customUrl = window.__cfcTracking?.affiliateUrls?.[partner]?.trim();
      const isAff = Boolean(customUrl && /^https?:\/\//i.test(customUrl));
      if (isAff && customUrl) {
        anchor.href = customUrl;
        anchor.rel = "noopener noreferrer sponsored";
        anchor.setAttribute("data-affiliate", "1");
      } else {
        anchor.rel = "noopener noreferrer";
        anchor.removeAttribute("data-affiliate");
      }

      let targetHost = "";
      try {
        targetHost = new URL(anchor.href).hostname;
      } catch {
        // Ignore URL parse error
      }
      const placement = anchor.getAttribute("data-track-placement") || "inline";
      const savingsBucket = anchor.getAttribute("data-savings-bucket") || undefined;

      trackTelemetry("outbound_click", {
        plat: partner,
        partner_slug: partner,
        aff: isAff,
        is_affiliate: isAff,
        target_host: targetHost,
        placement,
        ...(savingsBucket ? { savings_bucket: savingsBucket } : {}),
      });
    };

    document.addEventListener("click", handleDocClick, { capture: true });

    return () => {
      cancelled = true;
      observer.disconnect();
      window.removeEventListener(CONSENT_CHANGE_EVENT, handleConsentChange);
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("error", handleWindowError);
      window.removeEventListener("unhandledrejection", handleUnhandledRejection);
      window.removeEventListener("pagehide", handlePageHide);
      document.removeEventListener("click", handleDocClick, { capture: true });
    };
  }, []);

  // Re-run route context & section_viewed observer on pathname change
  useEffect(() => {
    scrollMilestonesRef.current.clear();
    viewedZonesRef.current.clear();

    let io: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== "undefined") {
      io = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            const zone = entry.target.getAttribute("data-seo-zone");
            if (zone && !viewedZonesRef.current.has(zone)) {
              viewedZonesRef.current.add(zone);
              trackTelemetry("section_viewed", { zone });
            }
          }
        },
        { threshold: 0.35 }
      );
      document.querySelectorAll("[data-seo-zone]").forEach((el) => io?.observe(el));
    }

    if (initializedRef.current) {
      const curPath = pathname || "/";
      if (curPath !== lastTrackedPathRef.current) {
        lastTrackedPathRef.current = curPath;
        if (window.__cfcTracking?.affiliateUrls) {
          applyAffiliateRewrites(window.__cfcTracking.affiliateUrls);
        }
        const gaId = window.__cfcTracking?.analytics?.gaMeasurementId?.trim();
        if (gaId && typeof window.gtag === "function" && !isLocalOrSmokeEnv()) {
          window.gtag("config", gaId, { page_path: curPath });
        }
        trackTelemetry("page_context_ready", {
          cluster_slug: inferRouteContext(curPath).platform_slug,
        });
        trackEvent("page_view");
      }
    }

    return () => {
      io?.disconnect();
    };
  }, [pathname]);

  return null;
}
