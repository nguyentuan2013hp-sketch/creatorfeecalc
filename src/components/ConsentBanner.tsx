"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Cookie, X } from "lucide-react";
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
    title: "Privacy & Analytics Preferences",
    body: "All fee calculations run locally in your browser. Optional analytics cookies (GA4 & Clarity) help us fix pricing bugs and improve calculators—only enabled with your consent.",
    privacyLink: "Privacy Policy",
    accept: "Accept Analytics",
    decline: "Essential Only",
    closeAria: "Dismiss privacy banner",
  },
  zh: {
    title: "隐私与统计偏好",
    body: "所有费率计算均在浏览器本地完成。可选的匿名统计 Cookie（GA4 与 Clarity）仅在您同意后启用，用于改进计算器体验。",
    privacyLink: "隐私政策",
    accept: "允许统计",
    decline: "仅保留必要",
    closeAria: "关闭隐私提示",
  },
  es: {
    title: "Preferencias de Privacidad y Analítica",
    body: "Todos los cálculos se ejecutan en tu navegador. Las cookies analíticas opcionales (GA4 y Clarity) solo se activan si das tu consentimiento.",
    privacyLink: "Política de Privacidad",
    accept: "Aceptar analítica",
    decline: "Solo esenciales",
    closeAria: "Cerrar aviso de privacidad",
  },
  ja: {
    title: "プライバシーと計測設定",
    body: "手数料計算はすべてブラウザ内で完結します。任意のアクセス解析（GA4・Clarity）は同意いただいた場合のみ有効になります。",
    privacyLink: "プライバシーポリシー",
    accept: "解析を許可",
    decline: "必須のみ",
    closeAria: "プライバシー通知を閉じる",
  },
  de: {
    title: "Datenschutz- & Analyse-Einstellungen",
    body: "Alle Gebührenberechnungen laufen lokal im Browser. Optionale Analyse-Cookies (GA4 & Clarity) werden erst nach Ihrer Einwilligung aktiviert.",
    privacyLink: "Datenschutz",
    accept: "Analyse akzeptieren",
    decline: "Nur essenziell",
    closeAria: "Datenschutzhinweis schließen",
  },
  fr: {
    title: "Préférences de Confidentialité et Mesure",
    body: "Tous les calculs s'exécutent localement dans votre navigateur. Les cookies analytiques optionnels (GA4 et Clarity) ne sont activés qu'avec votre accord.",
    privacyLink: "Confidentialité",
    accept: "Accepter la mesure",
    decline: "Essentiels uniquement",
    closeAria: "Fermer le bandeau",
  },
  pt: {
    title: "Preferências de Privacidade e Analytics",
    body: "Todos os cálculos rodam localmente no seu navegador. Cookies opcionais de analytics (GA4 e Clarity) só são ativados com o seu consentimento.",
    privacyLink: "Política de Privacidade",
    accept: "Aceitar analytics",
    decline: "Apenas essenciais",
    closeAria: "Fechar aviso de privacidade",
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

  if (!visible || externalCmp) return null;

  const copy = CONSENT_COPY[locale] ?? CONSENT_COPY.en;

  const handleSelect = (next: ConsentChoice) => {
    saveConsentChoice(next);
    setChoice(next);
    setVisible(false);
  };

  return (
    <aside
      role="dialog"
      aria-label={copy.title}
      className="fixed bottom-3 left-3 right-3 sm:left-auto sm:right-5 sm:bottom-5 z-40 sm:w-full sm:max-w-[400px] rounded-2xl border border-slate-200/95 bg-white/95 p-3 sm:p-4 shadow-xl backdrop-blur-md"
    >
      <div className="flex flex-col gap-2.5">
        <div className="flex items-start gap-2.5 min-w-0">
          <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700">
            <Cookie className="h-4 w-4" />
          </span>
          <div className="text-[11px] sm:text-xs leading-snug sm:leading-relaxed text-slate-600 min-w-0 flex-1">
            <div className="flex items-start justify-between gap-2">
              <p className="font-bold text-slate-900">{copy.title}</p>
              {choice !== null && (
                <button
                  type="button"
                  onClick={() => setVisible(false)}
                  aria-label={copy.closeAria}
                  className="-mr-1 -mt-1 rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition-colors shrink-0"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
            <p className="mt-0.5">
              {copy.body}{" "}
              <Link
                href={lp("/privacy-policy")}
                className="font-semibold text-emerald-700 underline hover:text-emerald-800"
              >
                {copy.privacyLink}
              </Link>
            </p>
          </div>
        </div>

        <div className="flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={() => handleSelect("denied")}
            className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
              choice === "denied"
                ? "border-slate-900 bg-slate-900 text-white"
                : "border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 hover:bg-slate-100"
            }`}
          >
            {copy.decline}
          </button>
          <button
            type="button"
            onClick={() => handleSelect("granted")}
            className="rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white shadow-xs hover:bg-emerald-700 transition-colors"
          >
            {copy.accept}
          </button>
        </div>
      </div>
    </aside>
  );
}
