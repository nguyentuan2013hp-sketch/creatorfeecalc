"use client";

import { useMemo } from "react";
import Link from "next/link";
import { ArrowLeftRight, ArrowRight, FileText, Tag } from "lucide-react";
import { useCurrency } from "@/lib/currency";
import { useRates } from "@/lib/rates";
import { trackTelemetry } from "@/lib/analytics";
import {
  computeInvoiceTotals,
  computeLemonSqueezyMigration,
  computeSponsorshipRate,
} from "@/lib/toolsMath";
import { ToolRouteBar } from "@/components/tools/ToolShell";

export function ToolsHubView() {
  const { formatLocal } = useCurrency();
  const { rateOverrides } = useRates();

  const t1Sample = useMemo(
    () =>
      computeLemonSqueezyMigration({
        price: 29,
        monthlySales: 120,
        isSubscription: true,
        intlSharePct: 45,
        paypalSharePct: 15,
        rateOverrides,
      }),
    [rateOverrides]
  );

  const t2Sample = useMemo(
    () =>
      computeSponsorshipRate({
        platform: "youtube",
        volume: 50000,
        niche: "tech",
        deliverable: "midroll",
        usage: 0.3,
        exclusivity: 0.25,
        rush: false,
      }),
    []
  );

  const t3Sample = useMemo(
    () =>
      computeInvoiceTotals({
        items: [{ id: "1", description: "YouTube Mid-Roll", qty: 1, rate: 2500 }],
        taxPct: 0,
        grossUp: true,
        channelId: "paypal",
      }),
    []
  );

  return (
    <div>
      <ToolRouteBar currentPath="/tools" currentCrumb="Free Tools" />

      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8">
        {/* Compact Swiss Hero (<= 120px) */}
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-[30px] font-bold tracking-[-0.025em] text-[#0B1320] leading-tight">
              Free Creator Finance Tools
            </h1>
            <p className="mt-1 text-sm sm:text-[15px] text-[#475569] max-w-2xl">
              Price brand deals, generate fee-protected A4 PDF invoices, and model your 2027 Merchant of Record migration.
            </p>
          </div>
          <span className="inline-flex items-center rounded-full border border-[#0B1320]/10 bg-white px-3 py-1 text-xs font-semibold text-[#475569]">
            100% Free · Browser-Local · No Signup
          </span>
        </div>

        {/* 3 Tool Entry Cards */}
        <div className="grid gap-5 lg:grid-cols-3">
          {/* Card T1 */}
          <article className="ledger-card p-5 sm:p-6 flex flex-col justify-between gap-4 hover:border-[#0F3D5E]/40 transition-colors">
            <div className="space-y-3.5">
              <div className="flex items-center justify-between gap-2">
                <span className="flex h-10 w-10 items-center justify-center rounded-[10px] bg-[#EBF3F9] text-[#0F3D5E]">
                  <ArrowLeftRight className="h-5 w-5" />
                </span>
                <span className="rounded-md border border-[#FDE68A] bg-[#FFFBEB] px-2.5 py-0.5 text-xs font-semibold text-[#92400E]">
                  Sunset Mar 31, 2027
                </span>
              </div>

              <div>
                <h2 className="text-lg font-bold tracking-[-0.015em] text-[#0B1320]">
                  Lemon Squeezy Migration Calculator
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                  Model 12-month net take-home across Creem, Polar.sh, Paddle, Dodo Payments, Payhip, and Stripe Direct using our single-source fee engine.
                </p>
              </div>

              <div className="rounded-[10px] border border-[#0B1320]/[0.08] bg-[#EEF2F6] px-3.5 py-3 flex items-baseline justify-between gap-2">
                <span className="text-xs font-semibold text-[#64748B]">
                  Micro-SaaS ($29 × 120/mo)
                </span>
                <span className="fin-num text-lg font-bold text-[#047857] whitespace-nowrap">
                  Save {formatLocal(Math.max(0, t1Sample.bestMor.savingsVsLs), true)}/yr
                </span>
              </div>
            </div>

            <Link
              href="/tools/lemon-squeezy-migration-calculator"
              onClick={() =>
                trackTelemetry("tool_interacted", {
                  tool_slug: "tools-hub",
                  action: "open_t1",
                })
              }
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[10px] bg-[#0F3D5E] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#0A2B43] transition-colors"
            >
              <span>Open Migration Calculator</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </article>

          {/* Card T2 */}
          <article className="ledger-card p-5 sm:p-6 flex flex-col justify-between gap-4 hover:border-[#0F3D5E]/40 transition-colors">
            <div className="space-y-3.5">
              <div className="flex items-center justify-between gap-2">
                <span className="flex h-10 w-10 items-center justify-center rounded-[10px] bg-[#EBF3F9] text-[#0F3D5E]">
                  <Tag className="h-5 w-5" />
                </span>
                <span className="rounded-md bg-[#EBF3F9] px-2.5 py-0.5 text-xs font-semibold text-[#0F3D5E]">
                  1080×1350 Rate Card PNG
                </span>
              </div>

              <div>
                <h2 className="text-lg font-bold tracking-[-0.015em] text-[#0B1320]">
                  Sponsorship &amp; UGC Rate Calculator
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                  Calculate Floor, Recommended, and Anchor quotes with paid-ads usage rights, category exclusivity, pitch email copy, and instant PNG export.
                </p>
              </div>

              <div className="rounded-[10px] border border-[#0B1320]/[0.08] bg-[#EEF2F6] px-3.5 py-3 flex items-baseline justify-between gap-2">
                <span className="text-xs font-semibold text-[#64748B]">
                  YouTube 50k Views Mid-Roll
                </span>
                <span className="fin-num text-lg font-bold text-[#0B1320] whitespace-nowrap">
                  {formatLocal(t2Sample.recommended, true)}
                </span>
              </div>
            </div>

            <Link
              href="/tools/sponsorship-rate-calculator"
              onClick={() =>
                trackTelemetry("tool_interacted", {
                  tool_slug: "tools-hub",
                  action: "open_t2",
                })
              }
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[10px] border border-[#0B1320]/20 bg-white px-4 py-2.5 text-sm font-semibold text-[#0B1320] hover:bg-[#EEF2F6] hover:border-[#0F3D5E] transition-colors"
            >
              <span>Open Rate Calculator</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </article>

          {/* Card T3 */}
          <article className="ledger-card p-5 sm:p-6 flex flex-col justify-between gap-4 hover:border-[#0F3D5E]/40 transition-colors">
            <div className="space-y-3.5">
              <div className="flex items-center justify-between gap-2">
                <span className="flex h-10 w-10 items-center justify-center rounded-[10px] bg-[#EBF3F9] text-[#0F3D5E]">
                  <FileText className="h-5 w-5" />
                </span>
                <span className="rounded-md border border-[#A7F3D0] bg-[#ECFDF5] px-2.5 py-0.5 text-xs font-semibold text-[#047857]">
                  Auto Fee Gross-Up PDF
                </span>
              </div>

              <div>
                <h2 className="text-lg font-bold tracking-[-0.015em] text-[#0B1320]">
                  Free Creator Invoice Generator
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                  Build a clean Swiss A4 brand-deal invoice and automatically gross-up PayPal or Stripe processing fees so your net deposit matches your quote.
                </p>
              </div>

              <div className="rounded-[10px] border border-[#0B1320]/[0.08] bg-[#EEF2F6] px-3.5 py-3 flex items-baseline justify-between gap-2">
                <span className="text-xs font-semibold text-[#64748B]">
                  Net $2,500 via PayPal Gross-Up
                </span>
                <span className="fin-num text-lg font-bold text-[#0B1320] whitespace-nowrap">
                  {formatLocal(t3Sample.totalDue)}
                </span>
              </div>
            </div>

            <Link
              href="/tools/creator-invoice-generator"
              onClick={() =>
                trackTelemetry("tool_interacted", {
                  tool_slug: "tools-hub",
                  action: "open_t3",
                })
              }
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[10px] border border-[#0B1320]/20 bg-white px-4 py-2.5 text-sm font-semibold text-[#0B1320] hover:bg-[#EEF2F6] hover:border-[#0F3D5E] transition-colors"
            >
              <span>Open Invoice Generator</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </article>
        </div>

        {/* Bridge back to 15-Platform Hub */}
        <div className="ledger-card mt-6 p-5 flex flex-wrap items-center justify-between gap-4">
          <div className="text-sm text-[#475569]">
            <strong className="text-[#0B1320]">
              Comparing checkout fees across all 15 platforms?
            </strong>{" "}
            Model Stripe, PayPal, Gumroad, Paddle, Polar.sh, Creem, Whop, Payhip, and Ko-fi side by side.
          </div>
          <Link
            href="/"
            onClick={() =>
              trackTelemetry("bridge_to_hub_clicked", {
                source_tool: "tools-hub",
                destination: "/",
              })
            }
            className="inline-flex min-h-[44px] items-center gap-2 rounded-[10px] border border-[#0B1320]/20 bg-white px-4 py-2 text-sm font-semibold text-[#0B1320] hover:bg-[#EEF2F6] hover:border-[#0F3D5E] transition-colors whitespace-nowrap"
          >
            <span>Open 15-Platform Hub</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
