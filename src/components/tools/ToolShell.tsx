"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { ArrowDown, ChevronDown } from "lucide-react";
import type { ToolArticleSection, ToolFaqItem } from "@/data/toolsContent";

export type ToolRoutePath =
  | "/tools"
  | "/tools/lemon-squeezy-migration-calculator"
  | "/tools/sponsorship-rate-calculator"
  | "/tools/creator-invoice-generator";

const TOOL_TABS: Array<{ href: ToolRoutePath; label: string }> = [
  { href: "/tools", label: "Tools Hub" },
  { href: "/tools/lemon-squeezy-migration-calculator", label: "T1 Migration" },
  { href: "/tools/sponsorship-rate-calculator", label: "T2 Sponsor Rate" },
  { href: "/tools/creator-invoice-generator", label: "T3 Invoice PDF" },
];

export function ToolRouteBar({
  currentPath,
  currentCrumb,
}: {
  currentPath: ToolRoutePath;
  currentCrumb: string;
}) {
  return (
    <div className="no-print border-b border-[#0B1320]/[0.08] bg-[#F5F7FA]">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 sm:px-6">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-1.5 text-xs sm:text-[13px] text-[#64748B] overflow-x-auto no-scrollbar whitespace-nowrap"
        >
          <Link
            href="/"
            className="font-medium text-[#475569] hover:text-[#0F3D5E] hover:underline py-1"
          >
            Home
          </Link>
          <span aria-hidden="true">/</span>
          {currentPath === "/tools" ? (
            <span className="font-semibold text-[#0B1320]">Free Tools</span>
          ) : (
            <>
              <Link
                href="/tools"
                className="font-medium text-[#475569] hover:text-[#0F3D5E] hover:underline py-1"
              >
                Free Tools
              </Link>
              <span aria-hidden="true">/</span>
              <span className="font-semibold text-[#0B1320]">{currentCrumb}</span>
            </>
          )}
        </nav>

        <div
          aria-label="Free tool routes"
          className="flex items-center gap-1.5 overflow-x-auto no-scrollbar max-w-full"
        >
          {TOOL_TABS.map((tab) => {
            const active = tab.href === currentPath;
            return (
              <Link
                key={tab.href}
                href={tab.href}
                aria-current={active ? "page" : undefined}
                className={`inline-flex items-center whitespace-nowrap rounded-full border px-3 py-1 text-xs font-semibold transition-colors shrink-0 ${
                  active
                    ? "border-[#0F3D5E] bg-[#0F3D5E] text-white"
                    : "border-[#0B1320]/10 bg-white text-[#475569] hover:border-[#0F3D5E]/40 hover:text-[#0B1320]"
                }`}
              >
                {tab.label}
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function MobileStickySummaryBar({
  label,
  value,
  subtext,
  actionLabel,
  onAction,
  tone = "brand",
}: {
  label: string;
  value: string;
  subtext?: string;
  actionLabel: string;
  onAction: () => void;
  tone?: "brand" | "profit";
}) {
  return (
    <div
      data-mobile-sticky-bar="1"
      className="no-print md:hidden sticky top-14 z-30 -mx-4 mb-3 border-y border-[#0B1320]/10 bg-white/95 backdrop-blur-md px-4 py-2 shadow-xs"
    >
      <div className="flex items-center justify-between gap-2">
        <div className="min-w-0">
          <div className="text-[11px] font-semibold text-[#64748B] truncate">
            {label}
          </div>
          <div className="flex items-baseline gap-1.5">
            <span
              className={`fin-num text-base font-bold leading-tight ${
                tone === "profit" ? "text-[#047857]" : "text-[#0B1320]"
              }`}
            >
              {value}
            </span>
            {subtext && (
              <span className="fin-num text-[11px] font-medium text-[#475569] truncate">
                {subtext}
              </span>
            )}
          </div>
        </div>
        <button
          type="button"
          onClick={onAction}
          className="inline-flex min-h-[44px] shrink-0 items-center gap-1 rounded-[10px] bg-[#0F3D5E] px-3 py-1.5 text-xs font-semibold text-white active:scale-[0.98]"
        >
          <span>{actionLabel}</span>
          <ArrowDown className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}

export function PresetStrip({
  label = "Presets:",
  children,
}: {
  label?: string;
  children: ReactNode;
}) {
  return (
    <div className="no-print preset-scroll-fade mb-4">
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 pr-8 md:flex-wrap md:overflow-visible md:pr-0">
        <span className="shrink-0 text-xs font-semibold text-[#64748B]">
          {label}
        </span>
        {children}
      </div>
    </div>
  );
}

export function SwitchControl({
  id,
  checked,
  onChange,
  label,
  sublabel,
  ariaLabel,
  surface = "well",
}: {
  id: string;
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
  sublabel?: string;
  ariaLabel: string;
  surface?: "well" | "white";
}) {
  return (
    <div
      className={`flex items-center justify-between gap-3 rounded-[10px] border border-[#0B1320]/[0.08] px-3 py-2.5 ${
        surface === "white" ? "bg-white" : "bg-[#EEF2F6]"
      }`}
    >
      <label htmlFor={id} className="cursor-pointer select-none min-w-0">
        <span className="block text-[13px] font-semibold text-[#0B1320] leading-snug">
          {label}
        </span>
        {sublabel && (
          <span className="block text-[11.5px] text-[#64748B] leading-snug mt-0.5">
            {sublabel}
          </span>
        )}
      </label>
      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={ariaLabel}
        onClick={() => onChange(!checked)}
        className="relative inline-flex min-h-[44px] min-w-[46px] shrink-0 items-center justify-center cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F3D5E] rounded-lg"
      >
        <span
          className={`relative inline-block h-6 w-11 rounded-full border transition-colors ${
            checked
              ? "border-[#0F3D5E] bg-[#0F3D5E]"
              : "border-[#0B1320]/20 bg-[#CBD5E1]"
          }`}
        >
          <span
            className={`absolute top-0.5 left-0.5 h-[18px] w-[18px] rounded-full bg-white shadow-xs transition-transform ${
              checked ? "translate-x-5" : "translate-x-0"
            }`}
          />
        </span>
      </button>
    </div>
  );
}

export function ToolFaqAccordion({
  title = "Frequently Asked Questions",
  faqs,
}: {
  title?: string;
  faqs: ToolFaqItem[];
}) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section className="no-print mt-10">
      <h2 className="text-lg sm:text-xl font-bold tracking-[-0.02em] text-[#0B1320] mb-4">
        {title}
      </h2>
      <div className="divide-y divide-[#0B1320]/[0.08] rounded-[16px] border border-[#0B1320]/[0.08] bg-white shadow-xs overflow-hidden">
        {faqs.map((faq, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div key={faq.question}>
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIdx(isOpen ? null : idx)}
                className="flex w-full min-h-[52px] items-center justify-between gap-4 px-5 py-3.5 text-left text-sm sm:text-[15px] font-semibold text-[#0B1320] hover:bg-[#F8FAFC] transition-colors"
              >
                <span>{faq.question}</span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-[#64748B] transition-transform duration-150 ${
                    isOpen ? "rotate-180 text-[#0F3D5E]" : ""
                  }`}
                />
              </button>
              {isOpen && (
                <div className="px-5 pb-4 text-sm leading-relaxed text-[#475569]">
                  {faq.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

export function ToolArticleBlock({
  sections,
  extraAfterFirst,
}: {
  sections: ToolArticleSection[];
  extraAfterFirst?: ReactNode;
}) {
  return (
    <section className="no-print mt-10 rounded-[16px] border border-[#0B1320]/[0.08] bg-white p-5 sm:p-7 shadow-xs space-y-6">
      {sections.map((sec, idx) => (
        <div key={sec.heading} className="space-y-3">
          <h2 className="text-base sm:text-lg font-bold tracking-[-0.02em] text-[#0B1320]">
            {sec.heading}
          </h2>
          {sec.paragraphs.map((p) => (
            <p key={p.slice(0, 32)} className="text-sm leading-relaxed text-[#475569]">
              {p}
            </p>
          ))}
          {sec.bullets && (
            <ul className="list-disc pl-5 space-y-1.5 text-sm leading-relaxed text-[#475569]">
              {sec.bullets.map((b) => (
                <li key={b.slice(0, 32)}>{b}</li>
              ))}
            </ul>
          )}
          {idx === 0 && extraAfterFirst}
        </div>
      ))}
    </section>
  );
}
