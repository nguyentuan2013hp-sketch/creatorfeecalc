"use client";

import { AlertCircle, Info } from "lucide-react";

export interface ValidationFieldView {
  hint: string | null;
  isInvalid: boolean;
}

interface Props {
  fields: ValidationFieldView[];
  className?: string;
}

export function InputValidationNotice({ fields, className = "" }: Props) {
  const messages = fields.flatMap((field) =>
    field.hint ? [{ text: field.hint, isWarning: field.isInvalid }] : []
  );
  if (messages.length === 0) return null;
  const hasWarning = messages.some((m) => m.isWarning);

  return (
    <div
      role="status"
      aria-live="polite"
      className={`rounded-xl border px-3 py-2 text-[11px] font-medium space-y-1 ${
        hasWarning
          ? "border-amber-300 bg-amber-50/90 text-amber-950"
          : "border-slate-200 bg-slate-50 text-slate-600"
      } ${className}`}
    >
      {messages.map((msg) => (
        <p key={msg.text} className="flex items-start gap-1.5 leading-snug">
          {msg.isWarning ? (
            <AlertCircle className="h-3.5 w-3.5 shrink-0 mt-0.5 text-amber-600" />
          ) : (
            <Info className="h-3.5 w-3.5 shrink-0 mt-0.5 text-slate-400" />
          )}
          <span>{msg.text}</span>
        </p>
      ))}
    </div>
  );
}
