"use client";

import { useEffect, useId, useState, type FormEvent } from "react";
import { createPortal } from "react-dom";
import {
  AlertTriangle,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  FileSpreadsheet,
  Mail,
  ShieldCheck,
  X,
} from "lucide-react";
import type { Locale } from "@/lib/locales";
import { formatProReportCopy } from "@/data/locales/formatters";
import { trackEvent, trackTelemetry } from "@/lib/analytics";
import { buildProReportEventPayload, isValidWaitlistEmail } from "@/lib/proReport";
import { SITE_CONFIG } from "@/lib/site";

interface ProReportButtonProps {
  locale: Locale;
  contextKey: string;
  snapshotSummary?: string;
  compact?: boolean;
  variant?: "default" | "compact" | "header" | "contextual";
  triggerPlacement?: "savings_card" | "header" | "breakdown_bar" | "toolbar";
  contextualLabel?: string;
}

type SubmitState = "idle" | "submitting" | "succeeded" | "fallback";

const HEADER_PRO_LABEL: Record<Locale, string> = {
  en: "PRO Report",
  zh: "PRO 报表",
  es: "Informe PRO",
  ja: "PROレポート",
  de: "PRO-Bericht",
  fr: "Rapport PRO",
  pt: "Relatório PRO",
};

export function ProReportButton({
  locale,
  contextKey,
  snapshotSummary,
  compact = false,
  variant,
  triggerPlacement = "toolbar",
  contextualLabel,
}: ProReportButtonProps) {
  const copy = formatProReportCopy(locale);
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitState, setSubmitState] = useState<SubmitState>("idle");
  const [copiedEmail, setCopiedEmail] = useState(false);
  const titleId = useId();
  const inputId = useId();
  const errorId = useId();

  const resolvedVariant = variant ?? (compact ? "compact" : "default");

  const closeModal = () => {
    if (submitState !== "succeeded") {
      trackTelemetry("paywall_dismissed", {
        trigger_placement: triggerPlacement,
        plan_id: "tax_fx_report_pro",
      });
    }
    setOpen(false);
  };

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    const prevPaddingRight = document.body.style.paddingRight;
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = "hidden";
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (submitState !== "succeeded") {
          trackTelemetry("paywall_dismissed", {
            trigger_placement: triggerPlacement,
            plan_id: "tax_fx_report_pro",
          });
        }
        setOpen(false);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
      document.body.style.paddingRight = prevPaddingRight;
    };
  }, [open, submitState, triggerPlacement]);

  const handleOpen = () => {
    const payload = buildProReportEventPayload("click", contextKey);
    trackEvent(payload.eventName, payload.params);
    trackTelemetry("paywall_viewed", {
      trigger_placement: triggerPlacement,
      plan_id: "tax_fx_report_pro",
    });

    const checkoutUrl = window.__cfcTracking?.proCheckoutUrl?.trim();
    if (checkoutUrl && /^https?:\/\//i.test(checkoutUrl)) {
      trackTelemetry("begin_checkout_intent", {
        trigger_placement: triggerPlacement,
        plan_id: "tax_fx_report_pro",
        checkout_mode: "direct",
      });
      window.open(checkoutUrl, "_blank", "noopener,noreferrer");
      return;
    }

    setError(null);
    if (submitState === "fallback") {
      setSubmitState("idle");
    }
    setOpen(true);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedEmail = email.trim();
    if (!isValidWaitlistEmail(trimmedEmail)) {
      setError(copy.emailInvalidError);
      return;
    }
    setError(null);
    setSubmitState("submitting");

    trackTelemetry("begin_checkout_intent", {
      trigger_placement: triggerPlacement,
      plan_id: "tax_fx_report_pro",
      checkout_mode: "waitlist",
    });

    const endpoint = window.__cfcTracking?.waitlistEndpoint?.trim() || "/api/waitlist";
    const currentPage =
      typeof window !== "undefined" ? window.location.pathname || "/" : "/";

    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: trimmedEmail,
          locale,
          page: currentPage,
          context: contextKey,
          snapshot: snapshotSummary || "",
          timestamp: new Date().toISOString(),
        }),
      });

      if (res.ok) {
        // Strict zero-PII telemetry: never include email in URL query or analytics params.
        const payload = buildProReportEventPayload("waitlist", contextKey);
        trackEvent(payload.eventName, payload.params);
        trackTelemetry("early_bird_email_submitted", {
          trigger_placement: triggerPlacement,
          plan_id: "tax_fx_report_pro",
        });
        setSubmitState("succeeded");
        return;
      }

      setSubmitState("fallback");
    } catch {
      setSubmitState("fallback");
    }
  };

  const handleCopyContactEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.contactEmail);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Ignore clipboard failure
    }
  };

  const currentPath =
    typeof window !== "undefined" ? window.location.pathname || "/" : "/";
  const prefilledBody = [
    "Hi CreatorFeeCalc team,",
    "",
    "Please add me to the $9 Annual Tax & FX Report Early Access list.",
    snapshotSummary ? `Scenario: ${snapshotSummary}` : "",
    `Page: ${currentPath} (${locale})`,
  ]
    .filter(Boolean)
    .join("\n");

  const mailtoHref = `mailto:${SITE_CONFIG.contactEmail}?subject=${encodeURIComponent(
    "CreatorFeeCalc Annual Tax & FX Report ($9 Early Access)"
  )}&body=${encodeURIComponent(prefilledBody)}`;

  const renderTrigger = () => {
    if (resolvedVariant === "header") {
      return (
        <button
          type="button"
          onClick={handleOpen}
          data-pro-report-trigger="1"
          data-track-paywall="tax_fx_pro"
          className="hidden sm:inline-flex h-8 items-center gap-1.5 rounded-[10px] border border-[#1D4ED8]/25 bg-[#EFF6FF]/75 px-2.5 text-xs font-semibold text-[#1D4ED8] hover:border-[#1D4ED8]/45 hover:bg-[#EFF6FF] transition-colors whitespace-nowrap shrink-0"
        >
          <FileSpreadsheet className="h-3.5 w-3.5 shrink-0" />
          <span>{HEADER_PRO_LABEL[locale] ?? HEADER_PRO_LABEL.en}</span>
        </button>
      );
    }

    if (resolvedVariant === "contextual") {
      return (
        <button
          type="button"
          onClick={handleOpen}
          data-pro-report-trigger="1"
          data-track-paywall="tax_fx_pro"
          className="group inline-flex w-full items-center justify-between gap-2 rounded-[10px] border border-[#1D4ED8]/20 bg-[#EFF6FF]/65 px-3 py-2 text-left text-xs font-semibold text-[#0F3D5E] hover:border-[#1D4ED8]/40 hover:bg-[#EFF6FF] transition-colors"
        >
          <span className="inline-flex items-center gap-1.5 min-w-0">
            <FileSpreadsheet className="h-3.5 w-3.5 text-[#1D4ED8] shrink-0" />
            <span className="truncate">{contextualLabel || copy.buttonLabel}</span>
          </span>
          <span className="inline-flex items-center gap-1 shrink-0">
            <span className="rounded bg-[#1D4ED8]/10 px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wide text-[#1D4ED8]">
              {copy.proBadge}
            </span>
            <ArrowRight className="h-3 w-3 text-[#1D4ED8] transition-transform group-hover:translate-x-0.5" />
          </span>
        </button>
      );
    }

    return (
      <button
        type="button"
        onClick={handleOpen}
        data-pro-report-trigger="1"
        data-track-paywall="tax_fx_pro"
        className={
          resolvedVariant === "compact"
            ? "inline-flex items-center gap-1.5 rounded-[10px] border border-[#1D4ED8]/20 bg-[#EFF6FF]/60 px-2.5 py-1 text-[11px] font-semibold text-[#1D4ED8] hover:border-[#1D4ED8]/40 hover:bg-[#EFF6FF] transition-colors whitespace-nowrap"
            : "inline-flex items-center gap-1.5 rounded-[10px] border border-[#0B1320]/10 bg-white px-3 py-1.5 text-xs font-semibold text-[#0B1320] hover:border-[#1D4ED8]/40 hover:text-[#1D4ED8] transition-colors whitespace-nowrap"
        }
      >
        <FileSpreadsheet className="h-3.5 w-3.5 text-[#1D4ED8] shrink-0" />
        <span className="truncate">{copy.buttonLabel}</span>
        <span className="rounded bg-[#EFF6FF] px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wide text-[#1D4ED8] shrink-0">
          {copy.proBadge}
        </span>
      </button>
    );
  };

  const modalContent =
    open && typeof document !== "undefined"
      ? createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            data-pro-report-modal="1"
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#0B1320]/55 p-4 backdrop-blur-[2px]"
            onClick={(e) => {
              if (e.target === e.currentTarget) {
                closeModal();
              }
            }}
          >
            <div
              data-pro-report-dialog="1"
              className="relative w-full max-w-[480px] max-h-[calc(100dvh-32px)] overflow-y-auto overflow-x-hidden rounded-[16px] border border-[#0B1320]/10 bg-white p-5 sm:p-6 shadow-2xl space-y-4"
            >
              <button
                type="button"
                onClick={closeModal}
                aria-label={copy.closeLabel}
                data-pro-report-close="1"
                className="absolute right-3 top-3 inline-flex h-10 w-10 items-center justify-center rounded-[10px] text-[#64748B] hover:bg-[#EEF2F6] hover:text-[#0B1320] focus:outline-none focus:ring-2 focus:ring-[#0F3D5E]/25 transition-colors"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="space-y-1.5 pr-11">
              <span className="inline-flex items-center gap-1.5 rounded-md border border-[#1D4ED8]/20 bg-[#EFF6FF] px-2.5 py-0.5 text-[11px] font-bold text-[#1D4ED8]">
                <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
                {copy.earlyAccessBadge}
              </span>
              <h3 id={titleId} className="text-lg font-bold tracking-tight text-[#0B1320]">
                {copy.title}
              </h3>
              <p className="text-xs leading-relaxed text-[#475569]">{copy.subtitle}</p>
            </div>

            {snapshotSummary && (
              <div className="rounded-[10px] border border-[#0B1320]/[0.08] bg-[#F5F7FA] px-3 py-2 font-mono text-xs font-semibold text-[#0B1320]">
                {snapshotSummary}
              </div>
            )}

            <div className="rounded-[12px] border border-[#0B1320]/[0.08] bg-[#F8FAFC] p-3.5 space-y-2.5">
              <div className="flex items-start justify-between gap-3">
                <span className="text-[11px] font-bold uppercase tracking-wide text-[#0F3D5E] leading-snug">
                  {copy.includedHeading}
                </span>
                <div className="text-right shrink-0">
                  <span className="fin-num text-base font-bold text-[#0F3D5E] whitespace-nowrap">
                    {copy.priceTag}
                  </span>
                  <span className="block text-[10px] font-medium text-[#64748B] whitespace-nowrap">
                    {copy.priceScope}
                  </span>
                </div>
              </div>
              <ul className="space-y-1.5 text-xs leading-relaxed text-[#475569]">
                {copy.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#047857]" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>

            {submitState === "succeeded" ? (
              <div className="rounded-[12px] border border-[#047857]/25 bg-[#ECFDF5] p-4 space-y-2.5">
                <div className="flex items-center gap-2 text-[#047857]">
                  <CheckCircle2 className="h-5 w-5 shrink-0" />
                  <p className="text-sm font-bold text-[#0B1320]">{copy.successTitle}</p>
                </div>
                <p className="text-xs leading-relaxed text-[#475569]">{copy.successBody}</p>
                <div className="pt-1 border-t border-[#047857]/15 text-xs text-[#475569] space-y-1.5">
                  <p>{copy.customContactPrefix}</p>
                  <a
                    href={mailtoHref}
                    data-clarity-mask="true"
                    className="inline-flex items-center gap-1.5 font-semibold text-[#0F3D5E] hover:underline"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    {copy.customContactCta} ({SITE_CONFIG.contactEmail})
                  </a>
                </div>
              </div>
            ) : submitState === "fallback" ? (
              <div className="rounded-[12px] border border-[#B45309]/25 bg-[#FFFBEB] p-4 space-y-3">
                <div className="flex items-start gap-2 text-[#B45309]">
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                  <div className="space-y-1">
                    <p className="text-sm font-bold text-[#0B1320]">{copy.fallbackTitle}</p>
                    <p className="text-xs leading-relaxed text-[#475569]">{copy.fallbackBody}</p>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href={mailtoHref}
                    data-clarity-mask="true"
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-[10px] bg-[#0F3D5E] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#0A2B43] transition-colors"
                  >
                    <Mail className="h-3.5 w-3.5 shrink-0" />
                    {copy.fallbackMailtoBtn}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyContactEmail}
                    className="inline-flex items-center gap-1.5 rounded-[10px] border border-[#0B1320]/15 bg-white px-3 py-2 text-xs font-semibold text-[#0B1320] hover:bg-[#F8FAFC] transition-colors"
                  >
                    {copiedEmail ? (
                      <Check className="h-3.5 w-3.5 text-[#047857]" />
                    ) : (
                      <Copy className="h-3.5 w-3.5 text-[#64748B]" />
                    )}
                    {copiedEmail ? copy.fallbackCopiedBtn : copy.fallbackCopyBtn}
                  </button>
                </div>
                <div className="flex items-center justify-between pt-1 border-t border-[#B45309]/15 text-[11px] text-[#475569]">
                  <span className="font-mono font-semibold">{SITE_CONFIG.contactEmail}</span>
                  <button
                    type="button"
                    onClick={() => setSubmitState("idle")}
                    className="font-semibold text-[#0F3D5E] underline"
                  >
                    {copy.fallbackRetryBtn}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-3">
                <div>
                  <label
                    htmlFor={inputId}
                    className="block text-xs font-semibold text-[#475569]"
                  >
                    {copy.emailLabel}
                  </label>
                  <input
                    id={inputId}
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    aria-invalid={Boolean(error)}
                    aria-describedby={error ? errorId : undefined}
                    data-clarity-mask="true"
                    value={email}
                    disabled={submitState === "submitting"}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError(null);
                    }}
                    placeholder={copy.emailPlaceholder}
                    className={`mt-1.5 w-full rounded-[10px] border px-3.5 py-2.5 text-sm text-[#0B1320] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 disabled:opacity-60 ${
                      error
                        ? "border-[#BE123C] focus:ring-[#BE123C]/20"
                        : "border-[#0B1320]/15 focus:border-[#0F3D5E] focus:ring-[#0F3D5E]/15"
                    }`}
                  />
                  {error && (
                    <p id={errorId} role="alert" className="mt-1 text-xs font-medium text-[#BE123C]">
                      {error}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={submitState === "submitting"}
                  className="w-full rounded-[10px] bg-[#0F3D5E] px-4 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-[#0A2B43] disabled:opacity-60 transition-colors"
                >
                  {submitState === "submitting" ? copy.submittingBtn : copy.submitBtn}
                </button>

                <p className="text-[11px] leading-relaxed text-[#64748B]">{copy.privacyNote}</p>
              </form>
            )}
          </div>
          </div>,
          document.body
        )
      : null;

  return (
    <>
      {renderTrigger()}
      {modalContent}
    </>
  );
}
