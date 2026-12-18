"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown, ExternalLink, Layers, Scale, ShieldCheck } from "lucide-react";
import type { PlatformCategory } from "@/data/platforms";
import type { PlatformId } from "@/lib/fees";

type DirCategory = "all" | PlatformCategory;

export interface PlatformDirectoryCardItem {
  id: PlatformId;
  name: string;
  slug: string;
  href: string;
  officialUrl: string;
  category: PlatformCategory;
  localizedCategory: string;
  isMoR: boolean;
  monthlyPlanLabel: string;
  headlineRate: string;
  heroSummary: string;
  sunsetBadge?: string;
}

export interface ComparisonDirectoryCardItem {
  slug: string;
  href: string;
  leftShortName: string;
  rightShortName: string;
  bothMoR: boolean;
  title: string;
  heroSummary: string;
}

export interface PlatformDirectoryTab {
  id: DirCategory;
  label: string;
  count: number;
}

interface PlatformDirectoryGridProps {
  title: string;
  subtitle: string;
  tabs: PlatformDirectoryTab[];
  items: PlatformDirectoryCardItem[];
  morBadgeShort: string;
  feeCalcSuffix: string;
  calcPayoutCta: string;
  officialPricingLabel: string;
  h2hTitle?: string;
  h2hSub?: string;
  compareSideBySide?: string;
  comparisons?: ComparisonDirectoryCardItem[];
}

export function PlatformDirectoryGrid({
  title,
  subtitle,
  tabs,
  items,
  morBadgeShort,
  feeCalcSuffix,
  calcPayoutCta,
  officialPricingLabel,
  h2hTitle,
  h2hSub,
  compareSideBySide,
  comparisons = [],
}: PlatformDirectoryGridProps) {
  const [dirCat, setDirCat] = useState<DirCategory>("all");
  const [mobileSection, setMobileSection] = useState<"platforms" | "comparisons">("platforms");
  const [mobileExpanded, setMobileExpanded] = useState(false);

  const filtered = dirCat === "all" ? items : items.filter((p) => p.category === dirCat);

  return (
    <div className="space-y-8 sm:space-y-10" data-seo-zone="usecases">
      {/* Mobile Compact Tab Switcher (< md) to prevent 13,424px vertical stacking */}
      {comparisons.length > 0 && (
        <div className="md:hidden grid grid-cols-2 rounded-[12px] bg-[#EEF2F6] p-1 text-xs font-semibold">
          <button
            type="button"
            onClick={() => {
              setMobileSection("platforms");
              setMobileExpanded(false);
            }}
            className={`rounded-[9px] py-2 px-3 transition-colors ${
              mobileSection === "platforms"
                ? "bg-white text-[#0B1320] shadow-xs"
                : "text-[#475569]"
            }`}
          >
            {title.split(" ")[0]} · {items.length}
          </button>
          <button
            type="button"
            onClick={() => {
              setMobileSection("comparisons");
              setMobileExpanded(false);
            }}
            className={`rounded-[9px] py-2 px-3 transition-colors ${
              mobileSection === "comparisons"
                ? "bg-white text-[#0B1320] shadow-xs"
                : "text-[#475569]"
            }`}
          >
            VS · {comparisons.length}
          </button>
        </div>
      )}

      {/* 15 Dedicated Platform Calculators */}
      <section
        id="calculators"
        className={`scroll-mt-20 space-y-4 ${
          mobileSection === "comparisons" ? "hidden md:block" : "block"
        }`}
      >
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <Layers className="h-4 w-4 text-[#0F3D5E]" />
              <h2 className="text-lg font-bold tracking-tight text-[#0B1320] sm:text-xl">
                {title}
              </h2>
            </div>
            <p className="mt-0.5 text-xs sm:text-sm text-[#475569]">{subtitle}</p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {tabs.map((tab) => {
              const active = dirCat === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setDirCat(tab.id)}
                  className={`inline-flex items-center gap-1.5 rounded-[8px] px-2.5 py-1 text-xs font-semibold transition-colors ${
                    active
                      ? "bg-[#0F3D5E] text-white"
                      : "bg-white text-[#475569] border border-[#0B1320]/10 hover:border-[#0F3D5E]/40 hover:text-[#0B1320]"
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`font-mono text-[10px] ${
                      active ? "text-white/75" : "text-[#94A3B8]"
                    }`}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Desktop & Tablet Cards (>= md) */}
        <div className="hidden md:grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => (
            <div
              key={p.id}
              className="group flex flex-col justify-between rounded-[14px] border border-[#0B1320]/[0.08] bg-white p-4 shadow-ledger transition-all hover:border-[#0F3D5E]/35"
            >
              <Link href={p.href} className="block">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold uppercase tracking-wide text-[#64748B]">
                    {p.localizedCategory}
                  </span>
                  <div className="flex flex-wrap items-center justify-end gap-1">
                    {p.sunsetBadge && (
                      <span className="rounded bg-[#FFFBEB] px-1.5 py-0.5 text-[10px] font-semibold text-[#B45309]">
                        {p.sunsetBadge}
                      </span>
                    )}
                    {p.isMoR && (
                      <span className="inline-flex items-center gap-0.5 rounded bg-[#ECFDF5] px-1.5 py-0.5 text-[10px] font-semibold text-[#047857]">
                        <ShieldCheck className="h-2.5 w-2.5" /> {morBadgeShort}
                      </span>
                    )}
                    <span className="rounded bg-[#EEF2F6] px-1.5 py-0.5 font-mono text-[10px] font-medium text-[#475569]">
                      {p.monthlyPlanLabel}
                    </span>
                  </div>
                </div>
                <h3 className="mt-2 text-[15px] font-bold text-[#0B1320] group-hover:text-[#0F3D5E] transition-colors">
                  {`${p.name} ${feeCalcSuffix}`}
                </h3>
                <p className="mt-0.5 font-mono text-xs font-semibold text-[#0F3D5E]">
                  {p.headlineRate}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#475569] line-clamp-2">
                  {p.heroSummary}
                </p>
              </Link>

              <div className="mt-3 pt-2.5 border-t border-[#0B1320]/[0.06] flex items-center justify-between gap-2 text-xs font-semibold">
                <Link
                  href={p.href}
                  className="inline-flex items-center text-[#0F3D5E] hover:underline"
                >
                  {calcPayoutCta}
                  <ArrowRight className="ml-1 h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </Link>
                <a
                  href={p.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-partner={p.id}
                  data-track-placement="directory"
                  className="inline-flex items-center gap-1 text-[11px] font-medium text-[#64748B] hover:text-[#0F3D5E] transition-colors"
                >
                  {officialPricingLabel}
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile Compact Ledger List (< md) */}
        <div className="md:hidden rounded-[14px] border border-[#0B1320]/[0.08] bg-white divide-y divide-[#0B1320]/[0.06] overflow-hidden">
          {filtered.map((p, idx) => (
            <Link
              key={p.id}
              href={p.href}
              className={`flex items-center justify-between gap-2 px-3.5 py-2.5 hover:bg-[#F8FAFC] transition-colors ${
                !mobileExpanded && idx >= 6 ? "hidden" : "flex"
              }`}
            >
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="text-sm font-bold text-[#0B1320] truncate">{p.name}</span>
                  {p.isMoR && (
                    <span className="rounded bg-[#ECFDF5] px-1.5 py-0.5 text-[9px] font-bold text-[#047857] shrink-0">
                      MoR
                    </span>
                  )}
                </div>
                <p className="font-mono text-[11px] text-[#64748B] truncate">{p.headlineRate}</p>
              </div>
              <ArrowRight className="h-4 w-4 text-[#94A3B8] shrink-0" />
            </Link>
          ))}
          {filtered.length > 6 && (
            <button
              type="button"
              onClick={() => setMobileExpanded((v) => !v)}
              className="flex w-full items-center justify-center gap-1 bg-[#F8FAFC] py-2.5 text-xs font-semibold text-[#0F3D5E]"
            >
              <span>{mobileExpanded ? "−" : `+${filtered.length - 6}`}</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform ${mobileExpanded ? "rotate-180" : ""}`}
              />
            </button>
          )}
        </div>
      </section>

      {/* 13 Head-to-Head Comparisons */}
      {comparisons.length > 0 && h2hTitle && (
        <section
          id="comparisons"
          className={`scroll-mt-20 space-y-4 ${
            mobileSection === "platforms" ? "hidden md:block" : "block"
          }`}
        >
          <div>
            <div className="flex items-center gap-2">
              <Scale className="h-4 w-4 text-[#0F3D5E]" />
              <h2 className="text-lg font-bold tracking-tight text-[#0B1320] sm:text-xl">
                {h2hTitle}
              </h2>
            </div>
            {h2hSub && <p className="mt-0.5 text-xs sm:text-sm text-[#475569]">{h2hSub}</p>}
          </div>

          {/* Desktop & Tablet Cards (>= md) */}
          <div className="hidden md:grid gap-3.5 md:grid-cols-2 lg:grid-cols-3">
            {comparisons.map((c) => (
              <Link
                key={c.slug}
                href={c.href}
                className="group flex flex-col justify-between rounded-[14px] border border-[#0B1320]/[0.08] bg-white p-4 shadow-ledger transition-all hover:border-[#0F3D5E]/35"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#475569]">
                      <span className="rounded bg-[#EEF2F6] px-2 py-0.5 text-[#0B1320]">
                        {c.leftShortName}
                      </span>
                      <span className="font-mono text-[10px] font-bold text-[#94A3B8]">VS</span>
                      <span className="rounded bg-[#EEF2F6] px-2 py-0.5 text-[#0B1320]">
                        {c.rightShortName}
                      </span>
                    </div>
                    {c.bothMoR && (
                      <span className="rounded bg-[#ECFDF5] px-1.5 py-0.5 text-[10px] font-semibold text-[#047857]">
                        MoR
                      </span>
                    )}
                  </div>
                  <h3 className="mt-2.5 text-[15px] font-bold text-[#0B1320] group-hover:text-[#0F3D5E] transition-colors">
                    {c.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#475569] line-clamp-2">
                    {c.heroSummary}
                  </p>
                </div>
                <p className="mt-3 pt-2.5 border-t border-[#0B1320]/[0.06] inline-flex items-center text-xs font-semibold text-[#0F3D5E]">
                  {compareSideBySide}{" "}
                  <ArrowRight className="ml-1 h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </p>
              </Link>
            ))}
          </div>

          {/* Mobile Compact List (< md) */}
          <div className="md:hidden rounded-[14px] border border-[#0B1320]/[0.08] bg-white divide-y divide-[#0B1320]/[0.06] overflow-hidden">
            {comparisons.map((c, idx) => (
              <Link
                key={c.slug}
                href={c.href}
                className={`flex items-center justify-between gap-2 px-3.5 py-2.5 hover:bg-[#F8FAFC] transition-colors ${
                  !mobileExpanded && idx >= 6 ? "hidden" : "flex"
                }`}
              >
                <div className="min-w-0">
                  <p className="text-sm font-bold text-[#0B1320] truncate">
                    {c.leftShortName} vs {c.rightShortName}
                  </p>
                  <p className="text-[11px] text-[#64748B] truncate">{c.title}</p>
                </div>
                <ArrowRight className="h-4 w-4 text-[#94A3B8] shrink-0" />
              </Link>
            ))}
            {comparisons.length > 6 && (
              <button
                type="button"
                onClick={() => setMobileExpanded((v) => !v)}
                className="flex w-full items-center justify-center gap-1 bg-[#F8FAFC] py-2.5 text-xs font-semibold text-[#0F3D5E]"
              >
                <span>{mobileExpanded ? "−" : `+${comparisons.length - 6}`}</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform ${mobileExpanded ? "rotate-180" : ""}`}
                />
              </button>
            )}
          </div>
        </section>
      )}
    </div>
  );
}
