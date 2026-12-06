"use client";

import { useCallback, useMemo, useState } from "react";
import type { Locale } from "@/lib/locales";
import {
  formatPriceValidationHint,
  formatSalesValidationHint,
} from "@/data/locales/formatters";
import {
  parsePriceInput,
  parseSalesInput,
  type PriceValidationIssue,
  type SalesValidationIssue,
} from "@/lib/inputValidation";

type FieldKind = "price" | "sales";

export function validationBorderClass(isInvalid: boolean): string {
  return isInvalid
    ? "border-amber-400 bg-amber-50/40 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20"
    : "border-slate-300 bg-white focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/15";
}

/**
 * Manages raw controlled string input alongside parsed numeric clamping/rounding,
 * live validation hints while typing, and blur/Enter normalization.
 */
export function useValidatedNumericField(
  kind: FieldKind,
  initialValue: string,
  locale: Locale
) {
  const [raw, setRawState] = useState<string>(initialValue);
  const [adjustedNotice, setAdjustedNotice] = useState<{
    issue: Exclude<PriceValidationIssue | SalesValidationIssue, null>;
    value: string;
  } | null>(null);

  const parsed = useMemo(
    () => (kind === "price" ? parsePriceInput(raw) : parseSalesInput(raw)),
    [kind, raw]
  );

  const setProgrammatic = useCallback((nextRaw: string) => {
    setAdjustedNotice(null);
    setRawState(nextRaw);
  }, []);

  const handleChange = useCallback((nextRaw: string) => {
    setAdjustedNotice(null);
    setRawState(nextRaw);
  }, []);

  const commit = useCallback(() => {
    const res = kind === "price" ? parsePriceInput(raw) : parseSalesInput(raw);
    if (res.issue) {
      setRawState(res.normalized);
      setAdjustedNotice({ issue: res.issue, value: res.normalized });
    } else if (raw !== res.normalized) {
      setRawState(res.normalized);
    }
  }, [kind, raw]);

  const hint = useMemo(() => {
    const activeIssue = parsed.issue ?? adjustedNotice?.issue ?? null;
    if (!activeIssue) return null;
    const isAdjusted = !parsed.issue && adjustedNotice !== null;
    const val = parsed.issue ? parsed.normalized : adjustedNotice!.value;
    if (kind === "price") {
      return formatPriceValidationHint(
        locale,
        activeIssue as Exclude<PriceValidationIssue, null>,
        val,
        isAdjusted
      );
    }
    return formatSalesValidationHint(
      locale,
      activeIssue as Exclude<SalesValidationIssue, null>,
      val,
      isAdjusted
    );
  }, [kind, locale, parsed, adjustedNotice]);

  return {
    raw,
    numericValue: parsed.value,
    isInvalid: parsed.issue !== null,
    isAdjusted: !parsed.issue && adjustedNotice !== null,
    hint,
    setProgrammatic,
    handleChange,
    commit,
  };
}
