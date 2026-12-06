export const PRO_REPORT_WAITLIST_VALUE = "annual_pdf_excel_9";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function isValidWaitlistEmail(raw: string): boolean {
  const trimmed = raw.trim();
  if (!trimmed || trimmed.length > 254) return false;
  return EMAIL_REGEX.test(trimmed);
}

/**
 * Build strictly anonymous telemetry payloads for the Fake-door Pro Report CTA.
 * Intentionally accepts NO email or user financial inputs so PII can never enter
 * /api/event query strings or third-party analytics calls.
 */
export function buildProReportEventPayload(
  kind: "click" | "waitlist",
  contextKey: string
): {
  eventName: "pro_report_click" | "pro_report_waitlist";
  params: { plat: string; val?: string };
} {
  const safeContext = contextKey.trim().toLowerCase().replace(/[^a-z0-9_-]/g, "").slice(0, 48) || "hub";
  if (kind === "waitlist") {
    return {
      eventName: "pro_report_waitlist",
      params: {
        plat: safeContext,
        val: PRO_REPORT_WAITLIST_VALUE,
      },
    };
  }
  return {
    eventName: "pro_report_click",
    params: {
      plat: safeContext,
    },
  };
}
