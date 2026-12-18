"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { X } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import type { Locale } from "@/lib/locales";
import {
  CONSENT_OPEN_EVENT,
  getStoredConsent,
  openExternalCmpPreferences,
  saveConsentChoice,
  type ConsentChoice,
} from "@/lib/consent";
import { TRACKING_LOADED_EVENT, type TrackingConfigPayload } from "@/lib/analytics";

interface ConsentCopy {
  title: string;
  body: string;
  privacyLink: string;
  accept: string;
  decline: string;
  closeAria: string;
}

const CONSENT_COPY: Record<Locale, ConsentCopy> = {
  en: {
    title: "Privacy Preferences",
    body: "All calculations run 100% locally. Optional analytics cookies (GA4/Clarity) help improve fee accuracy.",
    privacyLink: "Privacy Policy",
    accept: "Accept Analytics",
    decline: "Essential Only",
    closeAria: "Dismiss privacy bar",
  },
  zh: {
    title: "隐私与统计偏好",
    body: "所有计算均 100% 本地运行。可选统计 Cookie（GA4/Clarity）仅在您同意后启用。",
    privacyLink: "隐私政策",
    accept: "允许统计",
    decline: "仅保留必要",
    closeAria: "关闭隐私提示",
  },
  es: {
    title: "Preferencias de Privacidad",
    body: "Todos los cálculos corren 100% en tu navegador. Cookies analíticas opcionales (GA4/Clarity) solo con tu permiso.",
    privacyLink: "Privacidad",
    accept: "Aceptar analítica",
    decline: "Solo esenciales",
    closeAria: "Cerrar aviso",
  },
  ja: {
    title: "プライバシー設定",
    body: "計算はすべてブラウザ内で完結します。任意のアクセス解析（GA4/Clarity）は同意時のみ有効化されます。",
    privacyLink: "プライバシー",
    accept: "解析を許可",
    decline: "必須のみ",
    closeAria: "通知を閉じる",
  },
  de: {
    title: "Datenschutz-Einstellungen",
    body: "Alle Berechnungen laufen lokal im Browser. Optionale Analyse-Cookies (GA4/Clarity) nur mit Einwilligung.",
    privacyLink: "Datenschutz",
    accept: "Akzeptieren",
    decline: "Nur essenziell",
    closeAria: "Hinweis schließen",
  },
  fr: {
    title: "Préférences de Confidentialité",
    body: "Tous les calculs restent 100 % locaux. Les cookies analytiques optionnels (GA4/Clarity) nécessitent votre accord.",
    privacyLink: "Confidentialité",
    accept: "Accepter",
    decline: "Essentiels seuls",
    closeAria: "Fermer le bandeau",
  },
  pt: {
    title: "Preferências de Privacidade",
    body: "Todos os cálculos rodam 100% no navegador. Cookies opcionais de analytics (GA4/Clarity) só com seu aceite.",
    privacyLink: "Privacidade",
    accept: "Aceitar analytics",
    decline: "Apenas essenciais",
    closeAria: "Fechar aviso",
  },
};

export function formatCookieSettingsLabel(locale: Locale): string {
  switch (locale) {
    case "zh":
      return "Cookie 与隐私设置";
    case "es":
      return "Configuración de cookies";
    case "ja":
      return "Cookie 設定";
    case "de":
      return "Cookie-Einstellungen";
    case "fr":
      return "Paramètres des cookies";
    case "pt":
      return "Preferências de cookies";
    default:
      return "Cookie Settings";
  }
}

export function ConsentBanner() {
  const { locale, lp } = useLanguage();
  const [visible, setVisible] = useState(false);
  const [choice, setChoice] = useState<ConsentChoice | null>(null);
  const [externalCmp, setExternalCmp] = useState(false);

  useEffect(() => {
    const stored = getStoredConsent();
    setChoice(stored);

    let settled = false;
    const applyTrackingCfg = (cfg?: TrackingConfigPayload) => {
      settled = true;
      const useExt = cfg?.useExternalCmp === true;
      setExternalCmp(useExt);
      if (useExt) {
        setVisible(false);
      } else if (!getStoredConsent()) {
        setVisible(true);
      }
    };

    if (window.__cfcTracking) {
      applyTrackingCfg(window.__cfcTracking);
    }

    const fallbackTimer = window.setTimeout(() => {
      if (!settled && !window.__cfcTracking?.useExternalCmp && !getStoredConsent()) {
        setVisible(true);
      }
    }, 1200);

    const onTrackingLoaded = (ev: Event) => {
      const detail = (ev as CustomEvent<TrackingConfigPayload>).detail;
      applyTrackingCfg(detail ?? window.__cfcTracking);
    };

    const onOpen = () => {
      if (window.__cfcTracking?.useExternalCmp === true) {
        setExternalCmp(true);
        setVisible(false);
        openExternalCmpPreferences();
        return;
      }
      setChoice(getStoredConsent());
      setVisible(true);
    };

    window.addEventListener(TRACKING_LOADED_EVENT, onTrackingLoaded);
    window.addEventListener(CONSENT_OPEN_EVENT, onOpen);
    return () => {
      window.clearTimeout(fallbackTimer);
      window.removeEventListener(TRACKING_LOADED_EVENT, onTrackingLoaded);
      window.removeEventListener(CONSENT_OPEN_EVENT, onOpen);
    };
  }, []);

  useEffect(() => {
    if (typeof document === "undefined") return;
    if (visible && !externalCmp) {
      document.body.dataset.consentBar = "visible";
    } else {
      delete document.body.dataset.consentBar;
    }
    return () => {
      delete document.body.dataset.consentBar;
    };
  }, [visible, externalCmp]);

  if (!visible || externalCmp) return null;

  const copy = CONSENT_COPY[locale] ?? CONSENT_COPY.en;

  const handleSelect = (next: ConsentChoice) => {
    saveConsentChoice(next);
    setChoice(next);
    setVisible(false);
  };

  return (
    <aside
      role="region"
      aria-label={copy.title}
      data-consent-whisper="1"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-[#0B1320]/10 bg-white/95 backdrop-blur-md shadow-whisper"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-1.5 px-3 py-2 md:h-12 md:flex-row md:items-center md:justify-between md:gap-4 md:py-0 sm:px-6">
        <p className="text-[11px] leading-snug text-[#475569] line-clamp-2 md:line-clamp-1 md:text-xs min-w-0">
          <span>{copy.body}</span>{" "}
          <Link
            href={lp("/privacy-policy")}
            data-track-group="legal_link"
            className="font-semibold text-[#0F3D5E] underline underline-offset-2 hover:text-[#1D4ED8] whitespace-nowrap"
          >
            {copy.privacyLink}
          </Link>
        </p>

        <div className="flex items-center justify-end gap-2 shrink-0">
          <button
            type="button"
            data-consent-action="deny"
            onClick={() => handleSelect("denied")}
            className={`h-7 md:h-8 rounded-[8px] border px-2.5 md:px-3 text-[11px] md:text-xs font-semibold transition-colors whitespace-nowrap ${
              choice === "denied"
                ? "border-[#0B1320] bg-[#0B1320] text-white"
                : "border-[#0B1320]/15 bg-white text-[#475569] hover:bg-[#F5F7FA] hover:text-[#0B1320]"
            }`}
          >
            {copy.decline}
          </button>
          <button
            type="button"
            data-consent-action="accept"
            onClick={() => handleSelect("granted")}
            className="h-7 md:h-8 rounded-[8px] bg-[#0F3D5E] px-2.5 md:px-3 text-[11px] md:text-xs font-semibold text-white hover:bg-[#0A2B43] transition-colors whitespace-nowrap"
          >
            {copy.accept}
          </button>
          {choice !== null && (
            <button
              type="button"
              onClick={() => setVisible(false)}
              aria-label={copy.closeAria}
              className="rounded-md p-1 text-[#64748B] hover:bg-[#EEF2F6] hover:text-[#0B1320]"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>
    </aside>
  );
}
