"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ExternalLink, Layers, ShieldCheck } from "lucide-react";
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
}: PlatformDirectoryGridProps) {
  const [dirCat, setDirCat] = useState<DirCategory>("all");

  const filtered = dirCat === "all" ? items : items.filter((p) => p.category === dirCat);

  return (
    <section id="calculators" className="scroll-mt-20 space-y-5">
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <Layers className="h-5 w-5 text-emerald-600" />
            <h2 className="text-xl font-extrabold tracking-tight text-slate-950 sm:text-2xl">
              {title}
            </h2>
          </div>
          <p className="mt-1 text-sm text-slate-600">{subtitle}</p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {tabs.map((tab) => {
            const active = dirCat === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setDirCat(tab.id)}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-all ${
                  active
                    ? "bg-slate-900 text-white"
                    : "bg-white text-slate-600 border border-slate-200 hover:border-slate-300 hover:text-slate-950"
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`font-mono text-[10px] ${
                    active ? "text-slate-300" : "text-slate-400"
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((p) => (
          <div
            key={p.id}
            className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-emerald-400 hover:shadow-md"
          >
            <Link href={p.href} className="block">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                  {p.localizedCategory}
                </span>
                <div className="flex flex-wrap items-center justify-end gap-1">
                  {p.sunsetBadge && (
                    <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-semibold text-amber-900">
                      {p.sunsetBadge}
                    </span>
                  )}
                  {p.isMoR && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
                      <ShieldCheck className="h-3 w-3" /> {morBadgeShort}
                    </span>
                  )}
                  <span className="rounded-full bg-slate-100 px-2 py-0.5 font-mono text-[10px] font-semibold text-slate-600">
                    {p.monthlyPlanLabel}
                  </span>
                </div>
              </div>
              <h3 className="mt-2.5 text-base font-bold text-slate-950 group-hover:text-emerald-700 transition-colors">
                {`${p.name} ${feeCalcSuffix}`}
              </h3>
              <p className="mt-1 font-mono text-xs font-semibold text-emerald-700">
                {p.headlineRate}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-slate-600 line-clamp-2 sm:text-sm">
                {p.heroSummary}
              </p>
            </Link>

            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-2 text-xs font-semibold">
              <Link
                href={p.href}
                className="inline-flex items-center text-slate-800 hover:text-emerald-700 transition-colors"
              >
                {calcPayoutCta}{" "}
                <ArrowRight className="ml-1 h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <a
                href={p.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-partner={p.id}
                className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-500 hover:text-emerald-700 transition-colors"
              >
                {officialPricingLabel}
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
