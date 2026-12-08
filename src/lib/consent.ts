export type ConsentChoice = "granted" | "denied";

export const CONSENT_STORAGE_KEY = "cfc_consent_v1";
export const CONSENT_CHANGE_EVENT = "cfc:consent-changed";
export const CONSENT_OPEN_EVENT = "cfc:open-consent";

export function getStoredConsent(): ConsentChoice | null {
  if (typeof window === "undefined") return null;
  try {
    const val = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (val === "granted" || val === "denied") return val;
    return null;
  } catch {
    return null;
  }
}

export function applyGoogleConsentUpdate(choice: ConsentChoice): void {
  if (typeof window === "undefined") return;
  const status = choice === "granted" ? "granted" : "denied";
  if (typeof window.gtag === "function") {
    window.gtag("consent", "update", {
      ad_storage: status,
      ad_user_data: status,
      ad_personalization: status,
      analytics_storage: status,
    });
  }
}

export function saveConsentChoice(choice: ConsentChoice): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, choice);
  } catch {
    // Ignore storage quota or private mode restrictions
  }
  applyGoogleConsentUpdate(choice);
  window.dispatchEvent(new CustomEvent<ConsentChoice>(CONSENT_CHANGE_EVENT, { detail: choice }));
}

export function hasExternalCmpUi(): boolean {
  if (typeof window === "undefined") return false;
  return (
    typeof window.googlefc?.showRevocationMessage === "function" ||
    typeof window.__tcfapi === "function"
  );
}

export function openExternalCmpPreferences(): boolean {
  if (typeof window === "undefined") return false;
  try {
    if (typeof window.googlefc?.showRevocationMessage === "function") {
      window.googlefc.showRevocationMessage();
      return true;
    }
    if (typeof window.__tcfapi === "function") {
      window.__tcfapi("displayConsentUi", 2, () => {});
      return true;
    }
  } catch {
    // Ignore third-party CMP invocation errors
  }
  return false;
}

export function openConsentPreferences(): void {
  if (typeof window === "undefined") return;
  if (window.__cfcTracking?.useExternalCmp === true) {
    openExternalCmpPreferences();
    return;
  }
  window.dispatchEvent(new CustomEvent(CONSENT_OPEN_EVENT));
}

export function isEuLikeVisitor(locale: string): boolean {
  if (locale === "de" || locale === "fr" || locale === "es" || locale === "pt") {
    return true;
  }
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    return tz.startsWith("Europe/") || tz.startsWith("Atlantic/");
  } catch {
    return false;
  }
}
