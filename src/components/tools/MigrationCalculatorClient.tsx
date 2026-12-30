"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { AlertTriangle, ArrowRight, Copy, Download } from "lucide-react";
import { useCurrency } from "@/lib/currency";
import { useRates } from "@/lib/rates";
import {
  bucketPrice,
  bucketSavings,
  bucketVolume,
  trackTelemetry,
} from "@/lib/analytics";
import { computeLemonSqueezyMigration } from "@/lib/toolsMath";
import { T1_CONTENT } from "@/data/toolsContent";
import {
  MobileStickySummaryBar,
  PresetStrip,
  SwitchControl,
  ToolArticleBlock,
  ToolFaqAccordion,
  ToolRouteBar,
} from "@/components/tools/ToolShell";

type PresetId = "saas" | "templates" | "course";

const T1_PRESETS: Record<
  PresetId,
  {
    label: string;
    price: number;
    orders: number;
    recurring: boolean;
    intl: number;
    paypal: number;
  }
> = {
  saas: {
    label: "Micro-SaaS $29 × 120/mo",
    price: 29,
    orders: 120,
    recurring: true,
    intl: 45,
    paypal: 15,
  },
  templates: {
    label: "Digital Templates $19 × 250/mo",
    price: 19,
    orders: 250,
    recurring: false,
    intl: 35,
    paypal: 25,
  },
  course: {
    label: "Cohort Course $149 × 35/mo",
    price: 149,
    orders: 35,
    recurring: false,
    intl: 30,
    paypal: 20,
  },
};

function parsePositive(raw: string, fallback: number, min: number, max: number): number {
  const n = parseFloat(raw.replace(/[^0-9.]/g, ""));
  if (!Number.isFinite(n)) return fallback;
  return Math.min(max, Math.max(min, n));
}

export function MigrationCalculatorClient() {
  const { currencyMeta, formatLocal } = useCurrency();
  const { rateOverrides } = useRates();
  const exportRef = useRef<HTMLDivElement | null>(null);

  const [activePreset, setActivePreset] = useState<PresetId | null>("saas");
  const [priceStr, setPriceStr] = useState("29");
  const [ordersStr, setOrdersStr] = useState("120");
  const [recurring, setRecurring] = useState(true);
  const [intlShare, setIntlShare] = useState(45);
  const [paypalShare, setPaypalShare] = useState(15);
  const [statusMsg, setStatusMsg] = useState("");

  const price = parsePositive(priceStr, 29, 0.5, 50000);
  const monthlySales = Math.round(parsePositive(ordersStr, 120, 1, 100000));

  const result = useMemo(
    () =>
      computeLemonSqueezyMigration({
        price,
        monthlySales,
        isSubscription: recurring,
        intlSharePct: intlShare,
        paypalSharePct: paypalShare,
        rateOverrides,
      }),
    [price, monthlySales, recurring, intlShare, paypalShare, rateOverrides]
  );

  const applyPreset = (id: PresetId) => {
    const p = T1_PRESETS[id];
    setActivePreset(id);
    setPriceStr(String(p.price));
    setOrdersStr(String(p.orders));
    setRecurring(p.recurring);
    setIntlShare(p.intl);
    setPaypalShare(p.paypal);
    trackTelemetry("tool_interacted", {
      tool_slug: "lemon-squeezy-migration",
      action: "preset_clicked",
      preset_id: id,
      price_bucket: bucketPrice(p.price),
      volume_bucket: bucketVolume(p.orders),
    });
  };

  const handleExportPng = () => {
    const canvas = document.createElement("canvas");
    canvas.width = 1200;
    canvas.height = 675;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.fillStyle = "#0B1320";
    ctx.fillRect(0, 0, 1200, 675);
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(36, 36, 1128, 603);
    ctx.fillStyle = "#0F3D5E";
    ctx.fillRect(36, 36, 1128, 8);

    ctx.fillStyle = "#475569";
    ctx.font = "600 18px system-ui, sans-serif";
    ctx.fillText("LEMON SQUEEZY 2027 MIGRATION SUMMARY", 72, 92);
    ctx.fillStyle = "#0B1320";
    ctx.font = "700 36px system-ui, sans-serif";
    ctx.fillText(`#1 MoR Replacement: ${result.bestMor.name}`, 72, 144);

    ctx.fillStyle = "#ECFDF5";
    ctx.fillRect(72, 174, 480, 118);
    ctx.fillStyle = "#047857";
    ctx.font = "600 16px system-ui, sans-serif";
    ctx.fillText("12-MONTH NET SAVINGS VS LEMON SQUEEZY", 96, 210);
    ctx.font = "700 46px system-ui, sans-serif";
    const sign = result.bestMor.savingsVsLs >= 0 ? "+" : "";
    ctx.fillText(`${sign}${formatLocal(result.bestMor.savingsVsLs, true)}/yr`, 96, 266);

    ctx.fillStyle = "#F5F7FA";
    ctx.fillRect(576, 174, 548, 118);
    ctx.fillStyle = "#475569";
    ctx.font = "600 16px system-ui, sans-serif";
    ctx.fillText("MODELED VOLUME & EFFECTIVE RATE DROP", 600, 210);
    ctx.fillStyle = "#0B1320";
    ctx.font = "700 26px system-ui, sans-serif";
    ctx.fillText(
      `${formatLocal(price, true)} x ${monthlySales}/mo  |  ${result.baseline.effectiveRatePct.toFixed(2)}% -> ${result.bestMor.effectiveRatePct.toFixed(2)}%`,
      600,
      258
    );

    let y = 345;
    ctx.fillStyle = "#64748B";
    ctx.font = "600 15px system-ui, sans-serif";
    ctx.fillText("PLATFORM", 72, y);
    ctx.fillText("TAX MODEL", 380, y);
    ctx.fillText("EFF. RATE", 650, y);
    ctx.fillText("12-MO VS LS", 890, y);
    y += 14;
    ctx.fillStyle = "#E2E8F0";
    ctx.fillRect(72, y, 1052, 2);
    y += 38;

    for (const p of result.replacements.slice(0, 4)) {
      ctx.fillStyle = "#0B1320";
      ctx.font = "700 20px system-ui, sans-serif";
      ctx.fillText(p.name, 72, y);
      ctx.fillStyle = "#475569";
      ctx.font = "500 18px system-ui, sans-serif";
      ctx.fillText(p.taxModel, 380, y);
      ctx.fillText(`${p.effectiveRatePct.toFixed(2)}%`, 650, y);
      ctx.fillStyle = p.savingsVsLs >= 0 ? "#047857" : "#BE123C";
      ctx.font = "700 20px system-ui, sans-serif";
      ctx.fillText(
        `${p.savingsVsLs >= 0 ? "+" : ""}${formatLocal(p.savingsVsLs, true)}/yr`,
        890,
        y
      );
      y += 48;
    }

    ctx.fillStyle = "#64748B";
    ctx.font = "500 15px system-ui, sans-serif";
    ctx.fillText(
      "Calculated on CreatorFeeCalc.com/tools/lemon-squeezy-migration-calculator",
      72,
      608
    );

    const a = document.createElement("a");
    a.download = "lemon-squeezy-migration-summary.png";
    a.href = canvas.toDataURL("image/png");
    a.click();
    setStatusMsg("Exported lemon-squeezy-migration-summary.png.");
    trackTelemetry("artifact_exported", {
      tool_slug: "lemon-squeezy-migration",
      format: "png",
      winner_mor: result.bestMor.platformId,
      savings_bucket: bucketSavings(result.bestMor.savingsVsLs),
    });
  };

  const handleCopyChecklist = () => {
    const sign = result.bestMor.savingsVsLs >= 0 ? "+" : "";
    const md = [
      `# Lemon Squeezy 2027 Migration Checklist`,
      `- Modeled Volume: ${formatLocal(price, true)} x ${monthlySales}/mo (${formatLocal(result.annualGross, true)}/yr)`,
      `- #1 MoR Replacement: ${result.bestMor.name} (${sign}${formatLocal(result.bestMor.savingsVsLs, true)}/yr vs Lemon Squeezy)`,
      ``,
      `1. Export active subscriber emails, license keys, and renewal dates from Lemon Squeezy.`,
      `2. Complete KYB & payout bank verification on ${result.bestMor.name} at least 45 days before March 31, 2027.`,
      `3. Recreate product tiers, webhook secrets, and checkout links in staging.`,
      `4. Route new checkouts to ${result.bestMor.name} first and verify webhook delivery for 7 days.`,
      `5. Send renewal migration links to existing subscribers before their final billing cycle.`,
    ].join("\n");
    if (navigator.clipboard) {
      void navigator.clipboard.writeText(md).catch(() => {});
    }
    setStatusMsg("Copied 5-step Markdown migration checklist.");
    trackTelemetry("artifact_exported", {
      tool_slug: "lemon-squeezy-migration",
      format: "markdown_checklist",
      winner_mor: result.bestMor.platformId,
    });
  };

  const rateDrop = result.bestMor.effectiveRatePct - result.baseline.effectiveRatePct;
  const saveSign = result.bestMor.savingsVsLs >= 0 ? "+" : "";

  return (
    <div>
      <ToolRouteBar
        currentPath="/tools/lemon-squeezy-migration-calculator"
        currentCrumb="Lemon Squeezy Migration Calculator"
      />

      <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 sm:py-7">
        {/* Mobile Sticky Live Summary Bar */}
        <MobileStickySummaryBar
          label={`#1 MoR: ${result.bestMor.name}`}
          value={`${saveSign}${formatLocal(result.bestMor.savingsVsLs, true)}/yr`}
          subtext={`${result.bestMor.effectiveRatePct.toFixed(2)}% eff.`}
          actionLabel="Export"
          tone="profit"
          onAction={() => exportRef.current?.scrollIntoView({ behavior: "smooth" })}
        />

        {/* Restrained Amber Sunset Banner */}
        <div
          role="status"
          className="mb-4 flex items-start sm:items-center gap-2.5 rounded-[12px] border border-[#FDE68A] bg-[#FFFBEB] px-3.5 py-2.5 text-xs sm:text-[13.5px] font-medium text-[#78350F]"
        >
          <AlertTriangle className="h-4 w-4 shrink-0 text-[#B45309] mt-0.5 sm:mt-0" />
          <span>
            Lemon Squeezy stops processing transactions (including renewals) on{" "}
            <strong>March 31, 2027</strong>. Model your 12-month net savings before migrating.
          </span>
        </div>

        <div className="mb-4">
          <h1 className="text-2xl sm:text-[28px] font-bold tracking-[-0.025em] text-[#0B1320] leading-tight">
            Lemon Squeezy 2027 Migration Calculator
          </h1>
          <p className="mt-1 text-sm text-[#475569] max-w-3xl">
            Compare exact annual take-home across 6 Merchant of Record and direct replacements using our live fee engine.
          </p>
        </div>

        {/* 3 Preset Scenario Chips */}
        <PresetStrip>
          {(Object.keys(T1_PRESETS) as PresetId[]).map((id) => {
            const p = T1_PRESETS[id];
            const pressed = activePreset === id;
            return (
              <button
                key={id}
                type="button"
                aria-pressed={pressed}
                onClick={() => applyPreset(id)}
                className={`inline-flex min-h-[44px] md:min-h-[36px] shrink-0 items-center rounded-[10px] border px-3 py-1.5 text-xs sm:text-[13px] font-semibold whitespace-nowrap transition-colors ${
                  pressed
                    ? "border-[#0F3D5E] bg-[#0F3D5E] text-white"
                    : "border-[#0B1320]/10 bg-white text-[#0B1320] hover:border-[#0F3D5E]/40"
                }`}
              >
                {p.label}
              </button>
            );
          })}
        </PresetStrip>

        {/* Left Inputs / Right Ledger Split */}
        <div className="grid gap-5 lg:grid-cols-[360px_minmax(0,1fr)] items-start">
          {/* Left Rail */}
          <div className="ledger-card p-5 space-y-4">
            <h2 className="border-b border-[#0B1320]/[0.08] pb-2 text-[13px] font-bold text-[#0B1320]">
              Your Lemon Squeezy Volume
            </h2>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label htmlFor="t1-price" className="block text-xs font-semibold text-[#475569]">
                  Avg Order Price
                </label>
                <div className="relative flex items-center">
                  <span className="pointer-events-none absolute left-3 text-xs font-bold text-[#64748B]">
                    {currencyMeta.symbol}
                  </span>
                  <input
                    id="t1-price"
                    type="text"
                    inputMode="decimal"
                    value={priceStr}
                    onChange={(e) => {
                      setActivePreset(null);
                      setPriceStr(e.target.value);
                      trackTelemetry("tool_interacted", {
                        tool_slug: "lemon-squeezy-migration",
                        action: "price_changed",
                        price_bucket: bucketPrice(parsePositive(e.target.value, 29, 0.5, 50000)),
                      });
                    }}
                    className="fin-num h-11 md:h-10 w-full rounded-[10px] border border-[#0B1320]/20 bg-white pl-7 pr-3 text-sm font-semibold text-[#0B1320] focus:border-[#0F3D5E] focus:outline-none"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label htmlFor="t1-orders" className="block text-xs font-semibold text-[#475569]">
                  Monthly Orders
                </label>
                <input
                  id="t1-orders"
                  type="text"
                  inputMode="numeric"
                  value={ordersStr}
                  onChange={(e) => {
                    setActivePreset(null);
                    setOrdersStr(e.target.value);
                    trackTelemetry("tool_interacted", {
                      tool_slug: "lemon-squeezy-migration",
                      action: "volume_changed",
                      volume_bucket: bucketVolume(parsePositive(e.target.value, 120, 1, 100000)),
                    });
                  }}
                  className="fin-num h-11 md:h-10 w-full rounded-[10px] border border-[#0B1320]/20 bg-white px-3 text-sm font-semibold text-[#0B1320] focus:border-[#0F3D5E] focus:outline-none"
                />
              </div>
            </div>

            <SwitchControl
              id="t1-recurring"
              checked={recurring}
              onChange={(next) => {
                setActivePreset(null);
                setRecurring(next);
                trackTelemetry("tool_interacted", {
                  tool_slug: "lemon-squeezy-migration",
                  action: "recurring_toggled",
                  enabled: next,
                });
              }}
              label="Recurring Subscriptions"
              sublabel="Adds +0.5% on LS/Dodo, +0.7% on Stripe Billing"
              ariaLabel="Toggle recurring subscriptions"
            />

            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <label htmlFor="t1-intl" className="font-semibold text-[#475569]">
                  International / EU Buyer Share
                </label>
                <span className="fin-num font-bold text-[#0F3D5E]">{intlShare}%</span>
              </div>
              <input
                id="t1-intl"
                type="range"
                min={0}
                max={100}
                step={5}
                value={intlShare}
                onChange={(e) => {
                  setActivePreset(null);
                  setIntlShare(Number(e.target.value));
                }}
                className="w-full accent-[#0F3D5E] cursor-pointer h-8"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <label htmlFor="t1-paypal" className="font-semibold text-[#475569]">
                  PayPal Checkout Share
                </label>
                <span className="fin-num font-bold text-[#0F3D5E]">{paypalShare}%</span>
              </div>
              <input
                id="t1-paypal"
                type="range"
                min={0}
                max={100}
                step={5}
                value={paypalShare}
                onChange={(e) => {
                  setActivePreset(null);
                  setPaypalShare(Number(e.target.value));
                }}
                className="w-full accent-[#0F3D5E] cursor-pointer h-8"
              />
            </div>

            <div className="space-y-1.5 border-t border-[#0B1320]/[0.08] pt-3 text-xs sm:text-[13px]">
              <div className="flex items-center justify-between text-[#475569]">
                <span>Annual Gross Volume</span>
                <strong className="fin-num text-[#0B1320]">
                  {formatLocal(result.annualGross, true)}/yr
                </strong>
              </div>
              <div className="flex items-center justify-between text-[#475569]">
                <span>Lemon Squeezy Baseline Fees</span>
                <strong className="fin-num text-[#BE123C]">
                  -{formatLocal(result.baseline.annualFee, true)}/yr
                </strong>
              </div>
            </div>
          </div>

          {/* Right Stage */}
          <div className="space-y-4 min-w-0">
            {/* 3 KPI Cards */}
            <div className="grid gap-3 sm:grid-cols-3">
              <div className="ledger-card p-4">
                <div className="text-xs font-semibold text-[#64748B]">
                  #1 Best MoR Replacement
                </div>
                <div className="mt-1 text-2xl font-bold tracking-[-0.02em] text-[#0B1320]">
                  {result.bestMor.name}
                </div>
                <div className="mt-0.5 text-xs text-[#475569]">
                  {result.bestMor.taxModel} ({result.bestMor.migrationEffort} switch)
                </div>
              </div>

              <div className="rounded-[16px] border border-[#A7F3D0] bg-[#ECFDF5] p-4 shadow-xs">
                <div className="text-xs font-semibold text-[#065F46]">
                  12-Month Net Savings vs LS
                </div>
                <div className="fin-num mt-1 text-2xl font-bold text-[#047857]">
                  {saveSign}
                  {formatLocal(result.bestMor.savingsVsLs, true)}/yr
                </div>
                <div className="fin-num mt-0.5 text-xs text-[#065F46]">
                  {saveSign}
                  {formatLocal(result.bestMor.monthlySavingsVsLs)}/mo kept
                </div>
              </div>

              <div className="ledger-card p-4">
                <div className="text-xs font-semibold text-[#64748B]">
                  Effective Rate Drop
                </div>
                <div className="fin-num mt-1 text-2xl font-bold text-[#0B1320]">
                  {rateDrop <= 0 ? "" : "+"}
                  {rateDrop.toFixed(2)}%
                </div>
                <div className="fin-num mt-0.5 text-xs text-[#475569]">
                  {result.baseline.effectiveRatePct.toFixed(2)}% down to{" "}
                  {result.bestMor.effectiveRatePct.toFixed(2)}%
                </div>
              </div>
            </div>

            {/* 6-Platform Ledger Table */}
            <div ref={exportRef} className="ledger-card overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#0B1320]/[0.08] px-4 py-3.5">
                <h2 className="text-sm font-bold text-[#0B1320]">
                  6 Replacements vs Lemon Squeezy Baseline
                </h2>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleExportPng}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-[10px] bg-[#0F3D5E] px-3.5 py-2 text-xs sm:text-[13px] font-semibold text-white hover:bg-[#0A2B43] transition-colors"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Export Migration Summary PNG</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleCopyChecklist}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-[10px] border border-[#0B1320]/20 bg-white px-3.5 py-2 text-xs sm:text-[13px] font-semibold text-[#0B1320] hover:bg-[#EEF2F6] transition-colors"
                  >
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy 5-Step Checklist</span>
                  </button>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-[13px]">
                  <thead>
                    <tr className="border-b border-[#0B1320]/[0.08] bg-[#EEF2F6] text-left text-[11.5px] font-semibold text-[#64748B]">
                      <th className="px-4 py-2.5 whitespace-nowrap">Platform</th>
                      <th className="px-3 py-2.5 whitespace-nowrap">Tax Model</th>
                      <th className="px-3 py-2.5 whitespace-nowrap">Switch</th>
                      <th className="px-3 py-2.5 text-right whitespace-nowrap">Eff. Rate</th>
                      <th className="px-3 py-2.5 text-right whitespace-nowrap">Annual Net</th>
                      <th className="px-3 py-2.5 text-right whitespace-nowrap">12-Mo vs LS</th>
                      <th className="px-4 py-2.5 text-right whitespace-nowrap">Details</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#0B1320]/[0.06]">
                    {result.replacements.map((row) => {
                      const isWinner = row.platformId === result.bestMor.platformId;
                      const pos = row.savingsVsLs >= 0;
                      return (
                        <tr
                          key={row.platformId}
                          className={
                            isWinner
                              ? "bg-[#ECFDF5]/60 hover:bg-[#ECFDF5]"
                              : "hover:bg-[#F8FAFC]"
                          }
                        >
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-1.5 font-bold text-[#0B1320]">
                              <span>{row.name}</span>
                              {isWinner && (
                                <span className="rounded bg-[#ECFDF5] border border-[#A7F3D0] px-1.5 py-0.5 text-[10.5px] font-bold text-[#047857]">
                                  #1 MoR
                                </span>
                              )}
                            </div>
                            <div className="font-mono text-[11px] text-[#64748B]">
                              {row.formulaSummary}
                            </div>
                          </td>
                          <td className="px-3 py-3 whitespace-nowrap">
                            <span
                              className={`inline-flex rounded px-2 py-0.5 text-[11px] font-semibold ${
                                row.isMor
                                  ? "bg-[#EBF3F9] text-[#0F3D5E]"
                                  : "bg-[#EEF2F6] text-[#475569]"
                              }`}
                            >
                              {row.taxModel}
                            </span>
                          </td>
                          <td className="px-3 py-3 text-[#475569] whitespace-nowrap">
                            {row.migrationEffort}
                          </td>
                          <td className="fin-num px-3 py-3 text-right text-[#0B1320] whitespace-nowrap">
                            {row.effectiveRatePct.toFixed(2)}%
                          </td>
                          <td className="fin-num px-3 py-3 text-right font-bold text-[#0B1320] whitespace-nowrap">
                            {formatLocal(row.annualNet, true)}
                          </td>
                          <td
                            className={`fin-num px-3 py-3 text-right font-bold whitespace-nowrap ${
                              pos ? "text-[#047857]" : "text-[#BE123C]"
                            }`}
                          >
                            {pos ? "+" : ""}
                            {formatLocal(row.savingsVsLs, true)}
                          </td>
                          <td className="px-4 py-3 text-right whitespace-nowrap">
                            <Link
                              href={row.compareHref}
                              onClick={() =>
                                trackTelemetry("bridge_to_hub_clicked", {
                                  source_tool: "lemon-squeezy-migration",
                                  destination: row.compareHref,
                                })
                              }
                              className="inline-flex items-center gap-1 font-semibold text-[#0F3D5E] hover:underline"
                            >
                              <span>Compare</span>
                              <ArrowRight className="h-3 w-3" />
                            </Link>
                          </td>
                        </tr>
                      );
                    })}

                    {/* Lemon Squeezy Baseline Row */}
                    <tr className="bg-[#FFFBEB]/60">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1.5 font-bold text-[#0B1320]">
                          <span>Lemon Squeezy</span>
                          <span className="rounded border border-[#FDE68A] bg-[#FFFBEB] px-1.5 py-0.5 text-[10.5px] font-bold text-[#92400E]">
                            Baseline
                          </span>
                        </div>
                        <div className="font-mono text-[11px] text-[#64748B]">
                          {result.baseline.formulaSummary}
                        </div>
                      </td>
                      <td className="px-3 py-3 whitespace-nowrap">
                        <span className="inline-flex rounded border border-[#FDE68A] bg-[#FFFBEB] px-2 py-0.5 text-[11px] font-semibold text-[#92400E]">
                          Ends Mar 2027
                        </span>
                      </td>
                      <td className="px-3 py-3 text-[#64748B]">Current</td>
                      <td className="fin-num px-3 py-3 text-right text-[#0B1320]">
                        {result.baseline.effectiveRatePct.toFixed(2)}%
                      </td>
                      <td className="fin-num px-3 py-3 text-right font-bold text-[#0B1320]">
                        {formatLocal(result.baseline.annualNet, true)}
                      </td>
                      <td className="fin-num px-3 py-3 text-right text-[#64748B]">
                        {formatLocal(0, true)}
                      </td>
                      <td className="px-4 py-3 text-right text-xs text-[#64748B]">
                        Retiring
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#0B1320]/[0.08] px-4 py-2.5 text-xs">
                <span className="font-semibold text-[#047857]" aria-live="polite">
                  {statusMsg}
                </span>
                <span className="text-[#64748B]">
                  Powered by CreatorFeeCalc single-source fee engine (auto-optimized tiers).
                </span>
              </div>
            </div>

            {/* Bridge to 15-Platform Hub */}
            <div className="ledger-card p-4 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs sm:text-sm text-[#475569]">
                Need Gumroad, Whop, Stan Store, or Ko-fi too?{" "}
                <strong className="text-[#0B1320]">Compare all 15 platforms</strong> with VAT/FX modeling.
              </span>
              <Link
                href="/"
                onClick={() =>
                  trackTelemetry("bridge_to_hub_clicked", {
                    source_tool: "lemon-squeezy-migration",
                    destination: "/",
                  })
                }
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-[10px] border border-[#0B1320]/20 bg-white px-3.5 py-1.5 text-xs sm:text-sm font-semibold text-[#0B1320] hover:bg-[#EEF2F6]"
              >
                <span>Open 15-Platform Hub</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>

        <ToolArticleBlock sections={T1_CONTENT.sections} />
        <ToolFaqAccordion faqs={T1_CONTENT.faqs} />
      </div>
    </div>
  );
}
