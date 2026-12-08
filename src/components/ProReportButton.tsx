"use client";

import { useEffect, useId, useState, type FormEvent } from "react";
import {
  AlertTriangle,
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
import { trackEvent } from "@/lib/analytics";
import { buildProReportEventPayload, isValidWaitlistEmail } from "@/lib/proReport";
import { SITE_CONFIG } from "@/lib/site";

interface ProReportButtonProps {
  locale: Locale;
  contextKey: string;
  snapshotSummary?: string;
  compact?: boolean;
}

type SubmitState = "idle" | "submitting" | "succeeded" | "fallback";

export function ProReportButton({
  locale,
  contextKey,
  snapshotSummary,
  compact = false,
}: ProReportButtonProps) {
  const copy = formatProReportCopy(locale);
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitState, setSubmitState] = useState<SubmitState>("idle");
  const [copiedEmail, setCopiedEmail] = useState(false);
  const titleId = useId();
  const inputId = useId();

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const handleOpen = () => {
    const payload = buildProReportEventPayload("click", contextKey);
    trackEvent(payload.eventName, payload.params);

    const checkoutUrl = window.__cfcTracking?.proCheckoutUrl?.trim();
    if (checkoutUrl && /^https?:\/\//i.test(checkoutUrl)) {
      window.open(checkoutUrl, "_blank", "noopener,noreferrer");
      return;
    }

    setError(null);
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
    email.trim() ? `My email: ${email.trim()}` : "",
    snapshotSummary ? `Scenario: ${snapshotSummary}` : "",
    `Page: ${currentPath} (${locale})`,
  ]
    .filter(Boolean)
    .join("\n");

  const mailtoHref = `mailto:${SITE_CONFIG.contactEmail}?subject=${encodeURIComponent(
    "CreatorFeeCalc Annual Tax & FX Report ($9 Early Access)"
  )}&body=${encodeURIComponent(prefilledBody)}`;

  return (
    <>
      <button
        type="button"
        onClick={handleOpen}
        data-pro-report-trigger="1"
        className={
          compact
            ? "inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:border-emerald-400 hover:text-emerald-800 transition-colors"
            : "inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-sm hover:border-emerald-400 hover:text-emerald-800 transition-colors"
        }
      >
        <FileSpreadsheet
          className={
            compact
              ? "h-3 w-3 text-emerald-600 shrink-0"
              : "h-3.5 w-3.5 text-emerald-600 shrink-0"
          }
        />
        <span className="truncate">{copy.buttonLabel}</span>
        <span className="rounded-full bg-emerald-100 px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wide text-emerald-800 shrink-0">
          {copy.proBadge}
        </span>
      </button>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 p-3 sm:p-4 backdrop-blur-[2px]"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setOpen(false);
            }
          }}
        >
          <div className="relative w-full max-w-md max-h-[90vh] overflow-y-auto rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-2xl space-y-4">
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label={copy.closeLabel}
              className="absolute right-3.5 top-3.5 rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition-colors"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="space-y-2 pr-7">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-800">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                {copy.earlyAccessBadge}
              </span>
              <h3 id={titleId} className="text-lg font-extrabold tracking-tight text-slate-950">
                {copy.title}
              </h3>
              <p className="text-xs leading-relaxed text-slate-600">{copy.subtitle}</p>
            </div>

            {snapshotSummary && (
              <div className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 font-mono text-xs font-semibold text-slate-700">
                {snapshotSummary}
              </div>
            )}

            <div className="rounded-xl border border-emerald-200/80 bg-emerald-50/55 p-3.5 space-y-2.5">
              <div className="flex items-start justify-between gap-3">
                <span className="text-[11px] font-bold uppercase tracking-wide text-emerald-900 leading-snug">
                  {copy.includedHeading}
                </span>
                <div className="text-right shrink-0">
                  <span className="font-mono text-sm font-extrabold text-emerald-800 whitespace-nowrap">
                    {copy.priceTag}
                  </span>
                  <span className="block text-[10px] font-medium text-emerald-700 whitespace-nowrap">
                    {copy.priceScope}
                  </span>
                </div>
              </div>
              <ul className="space-y-1.5 text-xs leading-relaxed text-slate-700">
                {copy.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>

            {submitState === "succeeded" ? (
              <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 space-y-2.5">
                <div className="flex items-center gap-2 text-emerald-900">
                  <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0" />
                  <p className="text-sm font-bold">{copy.successTitle}</p>
                </div>
                <p className="text-xs leading-relaxed text-emerald-900/90">{copy.successBody}</p>
                <div className="pt-1 border-t border-emerald-200/70 text-xs text-slate-700 space-y-1.5">
                  <p>{copy.customContactPrefix}</p>
                  <a
                    href={mailtoHref}
                    data-clarity-mask="true"
                    className="inline-flex items-center gap-1.5 font-semibold text-emerald-800 hover:underline"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    {copy.customContactCta} ({SITE_CONFIG.contactEmail})
                  </a>
                </div>
              </div>
            ) : submitState === "fallback" ? (
              <div className="rounded-xl border border-amber-300 bg-amber-50/90 p-4 space-y-3">
                <div className="flex items-start gap-2 text-amber-950">
                  <AlertTriangle className="mt-0.5 h-4 w-4 text-amber-600 shrink-0" />
                  <div className="space-y-1">
                    <p className="text-sm font-bold">{copy.fallbackTitle}</p>
                    <p className="text-xs leading-relaxed text-amber-900">{copy.fallbackBody}</p>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href={mailtoHref}
                    data-clarity-mask="true"
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-bold text-white shadow-xs hover:bg-emerald-700 transition-colors"
                  >
                    <Mail className="h-3.5 w-3.5 shrink-0" />
                    {copy.fallbackMailtoBtn}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyContactEmail}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-800 hover:border-emerald-400 hover:text-emerald-700 transition-colors"
                  >
                    {copiedEmail ? (
                      <Check className="h-3.5 w-3.5 text-emerald-600" />
                    ) : (
                      <Copy className="h-3.5 w-3.5 text-slate-500" />
                    )}
                    {copiedEmail ? copy.fallbackCopiedBtn : copy.fallbackCopyBtn}
                  </button>
                </div>
                <div className="flex items-center justify-between pt-1 border-t border-amber-200/80 text-[11px] text-amber-900">
                  <span className="font-mono font-semibold">{SITE_CONFIG.contactEmail}</span>
                  <button
                    type="button"
                    onClick={() => setSubmitState("idle")}
                    className="font-semibold underline hover:text-slate-950"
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
                    className="block text-xs font-semibold text-slate-700"
                  >
                    {copy.emailLabel}
                  </label>
                  <input
                    id={inputId}
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    data-clarity-mask="true"
                    value={email}
                    disabled={submitState === "submitting"}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError(null);
                    }}
                    placeholder={copy.emailPlaceholder}
                    className={`mt-1.5 w-full rounded-xl border px-3.5 py-2.5 text-base text-slate-950 placeholder:text-slate-400 focus:outline-none disabled:opacity-60 ${
                      error
                        ? "border-rose-400 focus:border-rose-500"
                        : "border-slate-300 focus:border-emerald-600"
                    }`}
                  />
                  {error && <p className="mt-1 text-xs font-medium text-rose-600">{error}</p>}
                </div>

                <button
                  type="submit"
                  disabled={submitState === "submitting"}
                  className="w-full rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-emerald-700 disabled:opacity-60 transition-colors"
                >
                  {submitState === "submitting" ? copy.submittingBtn : copy.submitBtn}
                </button>

                <p className="text-[11px] leading-relaxed text-slate-500">{copy.privacyNote}</p>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
