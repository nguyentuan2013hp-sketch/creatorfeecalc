"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { Check, Copy, Plus, Printer, Trash2 } from "lucide-react";
import { bucketPrice, trackTelemetry } from "@/lib/analytics";
import {
  computeInvoiceTotals,
  INVOICE_CHANNELS,
  type InvoiceChannelId,
  type InvoiceLineItem,
} from "@/lib/toolsMath";
import { T3_CONTENT } from "@/data/toolsContent";
import {
  MobileStickySummaryBar,
  PresetStrip,
  SwitchControl,
  ToolArticleBlock,
  ToolFaqAccordion,
  ToolRouteBar,
} from "@/components/tools/ToolShell";

type T3PresetId = "youtube" | "ugc" | "call";
type InvoiceCurrency = "USD" | "EUR" | "GBP" | "CAD" | "AUD";

const CURRENCY_SYM: Record<InvoiceCurrency, string> = {
  USD: "$",
  EUR: "€",
  GBP: "£",
  CAD: "C$",
  AUD: "A$",
};

const T3_PRESETS: Record<
  T3PresetId,
  {
    label: string;
    channelId: InvoiceChannelId;
    grossUp: boolean;
    items: InvoiceLineItem[];
  }
> = {
  youtube: {
    label: "YouTube Brand Deal ($2,500 · PayPal Gross-Up)",
    channelId: "paypal",
    grossUp: true,
    items: [
      {
        id: "yt-1",
        description: "YouTube 60s Mid-Roll Integration + 30d Paid Ads Usage Rights",
        qty: 1,
        rate: 2500,
      },
    ],
  },
  ugc: {
    label: "UGC Retainer ($1,200 · Stripe Gross-Up)",
    channelId: "stripe",
    grossUp: true,
    items: [
      {
        id: "ugc-1",
        description: "UGC 3× Short-Form Ad Concepts + Raw B-Roll Package",
        qty: 3,
        rate: 400,
      },
    ],
  },
  call: {
    label: "1:1 Strategy Call ($450 · Wise $0)",
    channelId: "wise",
    grossUp: false,
    items: [
      {
        id: "call-1",
        description: "1:1 Creator Monetization & Channel Audit Strategy Call (60 min)",
        qty: 1,
        rate: 450,
      },
    ],
  },
};

function fmtInvoiceMoney(amount: number, cur: InvoiceCurrency): string {
  const sym = CURRENCY_SYM[cur] ?? "$";
  const sign = amount < 0 ? "-" : "";
  return `${sign}${sym}${Math.abs(amount).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

function parseFloatSafe(raw: string, fallback: number, min: number, max: number): number {
  const n = parseFloat(raw.replace(/[^0-9.]/g, ""));
  if (!Number.isFinite(n)) return fallback;
  return Math.min(max, Math.max(min, n));
}

export function InvoiceGeneratorClient() {
  const previewRef = useRef<HTMLDivElement | null>(null);

  const [activePreset, setActivePreset] = useState<T3PresetId | null>("youtube");
  const [fromName, setFromName] = useState("Alex Rivera Media LLC");
  const [fromEmail, setFromEmail] = useState("billing@alexrivera.studio");
  const [clientName, setClientName] = useState("Northstar Cloud Inc.");
  const [invoiceNum, setInvoiceNum] = useState("INV-2026-048");
  const [issueDate, setIssueDate] = useState("2026-12-30");
  const [dueDate, setDueDate] = useState("2027-01-14");
  const [taxStr, setTaxStr] = useState("0");
  const [invoiceCurrency, setInvoiceCurrency] = useState<InvoiceCurrency>("USD");
  const [grossUp, setGrossUp] = useState(true);
  const [channelId, setChannelId] = useState<InvoiceChannelId>("paypal");
  const [items, setItems] = useState<InvoiceLineItem[]>(T3_PRESETS.youtube.items);
  const [statusMsg, setStatusMsg] = useState(
    "Live Swiss A4 preview ready for clean print or PDF."
  );

  // Hydrate from T2 query params (?item=...&amount=...&channel=paypal&grossUp=1&creator=...)
  useEffect(() => {
    try {
      const sp = new URLSearchParams(window.location.search);
      const qItem = sp.get("item");
      const qAmount = sp.get("amount");
      const qChannel = sp.get("channel") as InvoiceChannelId | null;
      const qGrossUp = sp.get("grossUp");
      const qCreator = sp.get("creator");

      if (qItem || qAmount) {
        const parsedAmount = parseFloatSafe(qAmount || "2500", 2500, 1, 999999);
        setActivePreset(null);
        setItems([
          {
            id: "handoff-1",
            description: qItem || "Brand Sponsorship Deliverable",
            qty: 1,
            rate: parsedAmount,
          },
        ]);
        if (qChannel && qChannel in INVOICE_CHANNELS) {
          setChannelId(qChannel);
        }
        if (qGrossUp !== null) {
          setGrossUp(qGrossUp === "1" || qGrossUp === "true");
        }
        if (qCreator && qCreator.trim()) {
          setFromName(qCreator.trim());
        }
        setStatusMsg("Pre-filled from Sponsorship Rate Calculator with fee gross-up enabled.");
      }
    } catch {
      // Ignore query parse issues
    }
  }, []);

  const taxPct = parseFloatSafe(taxStr, 0, 0, 50);

  const computed = useMemo(
    () =>
      computeInvoiceTotals({
        items,
        taxPct,
        grossUp,
        channelId,
      }),
    [items, taxPct, grossUp, channelId]
  );

  const applyPreset = (id: T3PresetId) => {
    const p = T3_PRESETS[id];
    setActivePreset(id);
    setChannelId(p.channelId);
    setGrossUp(p.grossUp);
    setItems(p.items.map((it) => ({ ...it })));
    setStatusMsg(`Loaded preset: ${p.label}.`);
    trackTelemetry("tool_interacted", {
      tool_slug: "creator-invoice",
      action: "preset_clicked",
      preset_id: id,
    });
  };

  const addLineItem = () => {
    setActivePreset(null);
    setItems((prev) => [
      ...prev,
      {
        id: `line-${Date.now()}`,
        description: "Additional Deliverable / Usage Extension",
        qty: 1,
        rate: 500,
      },
    ]);
  };

  const removeLineItem = (id: string) => {
    setActivePreset(null);
    setItems((prev) => (prev.length > 1 ? prev.filter((it) => it.id !== id) : prev));
  };

  const updateItem = (id: string, patch: Partial<InvoiceLineItem>) => {
    setActivePreset(null);
    setItems((prev) => prev.map((it) => (it.id === id ? { ...it, ...patch } : it)));
  };

  const handlePrintPdf = () => {
    trackTelemetry("artifact_exported", {
      tool_slug: "creator-invoice",
      format: "pdf_print",
      channel: channelId,
      gross_up: grossUp,
      amount_bucket: bucketPrice(computed.totalDue),
    });
    setStatusMsg("Opening print dialog — choose 'Save as PDF' for clean A4 output.");
    window.print();
  };

  const handleCopySummary = () => {
    const lines = [
      `INVOICE ${invoiceNum}`,
      `From: ${fromName} (${fromEmail})`,
      `Bill To: ${clientName}`,
      `Issued: ${issueDate} | Due: ${dueDate}`,
      ``,
      ...items.map(
        (it) =>
          `- ${it.description} (${it.qty} × ${fmtInvoiceMoney(it.rate, invoiceCurrency)}) = ${fmtInvoiceMoney(it.qty * it.rate, invoiceCurrency)}`
      ),
      ...(grossUp && computed.feePassOn > 0
        ? [
            `- Payment Processing Fee Pass-On (${computed.channel.shortLabel}): ${fmtInvoiceMoney(computed.feePassOn, invoiceCurrency)}`,
          ]
        : []),
      ``,
      `Subtotal: ${fmtInvoiceMoney(computed.subtotal, invoiceCurrency)}`,
      ...(taxPct > 0
        ? [`Tax (${taxPct}%): ${fmtInvoiceMoney(computed.taxAmt, invoiceCurrency)}`]
        : []),
      `Total Due: ${fmtInvoiceMoney(computed.totalDue, invoiceCurrency)}`,
      `Payment Method: ${computed.channel.label}`,
    ].join("\n");
    if (navigator.clipboard) {
      void navigator.clipboard.writeText(lines).catch(() => {});
    }
    setStatusMsg("Copied invoice summary to clipboard.");
    trackTelemetry("artifact_exported", {
      tool_slug: "creator-invoice",
      format: "text_summary",
      channel: channelId,
      gross_up: grossUp,
    });
  };

  return (
    <div>
      <ToolRouteBar
        currentPath="/tools/creator-invoice-generator"
        currentCrumb="Creator Invoice Generator"
      />

      <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 sm:py-7">
        {/* Mobile Sticky Live Summary Bar */}
        <MobileStickySummaryBar
          label={grossUp && computed.feePassOn > 0 ? "Total Due (Fee Gross-Up)" : "Invoice Total Due"}
          value={fmtInvoiceMoney(computed.totalDue, invoiceCurrency)}
          subtext={`Net ${fmtInvoiceMoney(computed.verifiedNetAfterFee, invoiceCurrency)}`}
          actionLabel="Print PDF"
          tone="profit"
          onAction={() => previewRef.current?.scrollIntoView({ behavior: "smooth" })}
        />

        <div className="no-print mb-4">
          <h1 className="text-2xl sm:text-[28px] font-bold tracking-[-0.025em] text-[#0B1320] leading-tight">
            Free Creator Invoice Generator
          </h1>
          <p className="mt-1 text-sm text-[#475569] max-w-3xl">
            Build a clean Swiss A4 brand-deal PDF invoice 100% locally in your browser with automatic PayPal or Stripe reverse fee gross-up.
          </p>
        </div>

        {/* 3 Preset Chips */}
        <PresetStrip>
          {(Object.keys(T3_PRESETS) as T3PresetId[]).map((id) => {
            const p = T3_PRESETS[id];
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

        {/* Split A3 Editor (Left) + Live A4 Paper Preview (Right) */}
        <div className="grid gap-5 lg:grid-cols-[minmax(0,440px)_minmax(0,1fr)] items-start">
          {/* Left Editor Panel (Hidden in @media print) */}
          <div className="no-print ledger-card p-5 space-y-4">
            <h2 className="border-b border-[#0B1320]/[0.08] pb-2 text-[13px] font-bold text-[#0B1320]">
              Invoice Details (100% Browser-Local)
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label htmlFor="t3-from" className="block text-xs font-semibold text-[#475569]">
                  Creator / Studio
                </label>
                <input
                  id="t3-from"
                  type="text"
                  data-clarity-mask="true"
                  value={fromName}
                  onChange={(e) => setFromName(e.target.value)}
                  className="h-11 md:h-10 w-full rounded-[10px] border border-[#0B1320]/20 bg-white px-3 text-sm font-semibold text-[#0B1320] focus:border-[#0F3D5E] focus:outline-none"
                />
              </div>
              <div className="space-y-1">
                <label htmlFor="t3-email" className="block text-xs font-semibold text-[#475569]">
                  Your Email
                </label>
                <input
                  id="t3-email"
                  type="email"
                  data-clarity-mask="true"
                  value={fromEmail}
                  onChange={(e) => setFromEmail(e.target.value)}
                  className="h-11 md:h-10 w-full rounded-[10px] border border-[#0B1320]/20 bg-white px-3 text-sm font-semibold text-[#0B1320] focus:border-[#0F3D5E] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label htmlFor="t3-client" className="block text-xs font-semibold text-[#475569]">
                  Brand Client
                </label>
                <input
                  id="t3-client"
                  type="text"
                  data-clarity-mask="true"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  className="h-11 md:h-10 w-full rounded-[10px] border border-[#0B1320]/20 bg-white px-3 text-sm font-semibold text-[#0B1320] focus:border-[#0F3D5E] focus:outline-none"
                />
              </div>
              <div className="space-y-1">
                <label htmlFor="t3-invnum" className="block text-xs font-semibold text-[#475569]">
                  Invoice #
                </label>
                <input
                  id="t3-invnum"
                  type="text"
                  data-clarity-mask="true"
                  value={invoiceNum}
                  onChange={(e) => setInvoiceNum(e.target.value)}
                  className="font-mono h-11 md:h-10 w-full rounded-[10px] border border-[#0B1320]/20 bg-white px-3 text-sm font-semibold text-[#0B1320] focus:border-[#0F3D5E] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label htmlFor="t3-issue" className="block text-xs font-semibold text-[#475569]">
                  Issue Date
                </label>
                <input
                  id="t3-issue"
                  type="date"
                  value={issueDate}
                  onChange={(e) => setIssueDate(e.target.value)}
                  className="h-11 md:h-10 w-full rounded-[10px] border border-[#0B1320]/20 bg-white px-3 text-sm font-semibold text-[#0B1320] focus:border-[#0F3D5E] focus:outline-none"
                />
              </div>
              <div className="space-y-1">
                <label htmlFor="t3-due" className="block text-xs font-semibold text-[#475569]">
                  Due Date (Net 15)
                </label>
                <input
                  id="t3-due"
                  type="date"
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                  className="h-11 md:h-10 w-full rounded-[10px] border border-[#0B1320]/20 bg-white px-3 text-sm font-semibold text-[#0B1320] focus:border-[#0F3D5E] focus:outline-none"
                />
              </div>
            </div>

            {/* Owner Polish #2: Line Items with Full-Width Description Row 1 + Qty/Unit Price/Delete Row 2 */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#475569]">Line Items</span>
                <button
                  type="button"
                  onClick={addLineItem}
                  className="inline-flex min-h-[36px] items-center gap-1 rounded-[8px] px-2.5 py-1 text-xs font-semibold text-[#0F3D5E] hover:bg-[#EBF3F9] transition-colors"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Add Item</span>
                </button>
              </div>

              <div className="space-y-2.5" data-line-items-editor="1">
                {items.map((item, idx) => (
                  <div
                    key={item.id}
                    className="rounded-[10px] border border-[#0B1320]/[0.08] bg-[#F8FAFC] p-2.5 space-y-2"
                  >
                    {/* Row 1: Full-width Description */}
                    <div>
                      <label className="sr-only" htmlFor={`item-desc-${item.id}`}>
                        Line item {idx + 1} description
                      </label>
                      <input
                        id={`item-desc-${item.id}`}
                        type="text"
                        data-clarity-mask="true"
                        placeholder="Deliverable description..."
                        value={item.description}
                        onChange={(e) => updateItem(item.id, { description: e.target.value })}
                        className="h-11 md:h-10 w-full rounded-[8px] border border-[#0B1320]/20 bg-white px-3 text-sm font-semibold text-[#0B1320] focus:border-[#0F3D5E] focus:outline-none"
                      />
                    </div>

                    {/* Row 2: Qty + Unit Price + Delete */}
                    <div className="grid grid-cols-[84px_minmax(0,1fr)_44px] gap-2 items-end">
                      <div className="space-y-0.5">
                        <label
                          htmlFor={`item-qty-${item.id}`}
                          className="block text-[11px] font-semibold text-[#64748B]"
                        >
                          Qty
                        </label>
                        <input
                          id={`item-qty-${item.id}`}
                          type="text"
                          inputMode="decimal"
                          value={item.qty}
                          onChange={(e) =>
                            updateItem(item.id, {
                              qty: parseFloatSafe(e.target.value, 1, 0, 999),
                            })
                          }
                          className="fin-num h-11 md:h-9 w-full rounded-[8px] border border-[#0B1320]/20 bg-white px-2.5 text-sm font-semibold text-[#0B1320] focus:border-[#0F3D5E] focus:outline-none"
                        />
                      </div>

                      <div className="space-y-0.5">
                        <label
                          htmlFor={`item-rate-${item.id}`}
                          className="block text-[11px] font-semibold text-[#64748B]"
                        >
                          Unit Price ({CURRENCY_SYM[invoiceCurrency]})
                        </label>
                        <input
                          id={`item-rate-${item.id}`}
                          type="text"
                          inputMode="decimal"
                          value={item.rate}
                          onChange={(e) =>
                            updateItem(item.id, {
                              rate: parseFloatSafe(e.target.value, 0, 0, 999999),
                            })
                          }
                          className="fin-num h-11 md:h-9 w-full rounded-[8px] border border-[#0B1320]/20 bg-white px-2.5 text-sm font-semibold text-[#0B1320] focus:border-[#0F3D5E] focus:outline-none"
                        />
                      </div>

                      <button
                        type="button"
                        disabled={items.length <= 1}
                        aria-label={`Remove line item ${idx + 1}`}
                        onClick={() => removeLineItem(item.id)}
                        className="inline-flex h-11 md:h-9 w-11 items-center justify-center rounded-[8px] border border-[#0B1320]/10 bg-white text-[#475569] hover:border-[#FECDD3] hover:bg-[#FFF1F2] hover:text-[#BE123C] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label htmlFor="t3-tax" className="block text-xs font-semibold text-[#475569]">
                  Optional Tax / VAT (%)
                </label>
                <input
                  id="t3-tax"
                  type="text"
                  inputMode="decimal"
                  value={taxStr}
                  onChange={(e) => setTaxStr(e.target.value)}
                  className="fin-num h-11 md:h-10 w-full rounded-[10px] border border-[#0B1320]/20 bg-white px-3 text-sm font-semibold text-[#0B1320] focus:border-[#0F3D5E] focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label htmlFor="t3-cur" className="block text-xs font-semibold text-[#475569]">
                  Invoice Currency
                </label>
                <select
                  id="t3-cur"
                  value={invoiceCurrency}
                  onChange={(e) => setInvoiceCurrency(e.target.value as InvoiceCurrency)}
                  className="h-11 md:h-10 w-full rounded-[10px] border border-[#0B1320]/20 bg-white px-3 text-sm font-semibold text-[#0B1320] focus:border-[#0F3D5E] focus:outline-none"
                >
                  <option value="USD">USD ($)</option>
                  <option value="EUR">EUR (€)</option>
                  <option value="GBP">GBP (£)</option>
                  <option value="CAD">CAD (C$)</option>
                  <option value="AUD">AUD (A$)</option>
                </select>
              </div>
            </div>

            {/* Signature Reverse Fee Gross-Up Module */}
            <div className="rounded-[12px] border border-[#0F3D5E]/20 bg-[#EBF3F9] p-3.5 space-y-3">
              <SwitchControl
                id="t3-grossup"
                checked={grossUp}
                onChange={(next) => {
                  setActivePreset(null);
                  setGrossUp(next);
                  trackTelemetry("tool_interacted", {
                    tool_slug: "creator-invoice",
                    action: "gross_up_toggled",
                    enabled: next,
                    channel: channelId,
                  });
                }}
                label="Gross-up invoice for processing fees"
                sublabel="Pass fee to client so net payout equals target"
                ariaLabel="Toggle reverse fee gross-up"
                surface="white"
              />

              <div className="space-y-1">
                <label htmlFor="t3-channel" className="block text-xs font-semibold text-[#0F3D5E]">
                  Payment Channel
                </label>
                <select
                  id="t3-channel"
                  value={channelId}
                  onChange={(e) => {
                    const next = e.target.value as InvoiceChannelId;
                    setActivePreset(null);
                    setChannelId(next);
                    trackTelemetry("tool_interacted", {
                      tool_slug: "creator-invoice",
                      action: "channel_changed",
                      channel: next,
                    });
                  }}
                  className="h-11 md:h-10 w-full rounded-[10px] border border-[#0F3D5E]/25 bg-white px-3 text-sm font-semibold text-[#0B1320] focus:border-[#0F3D5E] focus:outline-none"
                >
                  {(Object.keys(INVOICE_CHANNELS) as InvoiceChannelId[]).map((key) => (
                    <option key={key} value={key}>
                      {INVOICE_CHANNELS[key].label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Annual 24-Invoice Fee Drag Tip */}
            <div className="rounded-[10px] border border-[#FDE68A] bg-[#FFFBEB] px-3.5 py-2.5 text-xs text-[#78350F] flex flex-wrap items-center justify-between gap-2">
              <span>
                {computed.annualFeeDrag24 > 0
                  ? `At 24 invoices/yr, ${computed.channel.shortLabel} fees cost ${fmtInvoiceMoney(computed.annualFeeDrag24, invoiceCurrency)}/yr.`
                  : "Zero processing fee selected with Wise / ACH."}
              </span>
              <Link
                href="/"
                onClick={() =>
                  trackTelemetry("bridge_to_hub_clicked", {
                    source_tool: "creator-invoice",
                    destination: "/",
                  })
                }
                className="font-bold text-[#0F3D5E] underline whitespace-nowrap"
              >
                Compare 15 platforms
              </Link>
            </div>
          </div>

          {/* Right Live Swiss A4 Paper Preview */}
          <div ref={previewRef} className="space-y-3 min-w-0">
            <div className="no-print flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold text-[#047857]" aria-live="polite">
                {statusMsg}
              </span>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrintPdf}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[10px] bg-[#0F3D5E] px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-[#0A2B43] transition-colors"
                >
                  <Printer className="h-4 w-4" />
                  <span>Download / Print Clean PDF</span>
                </button>
                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[10px] border border-[#0B1320]/20 bg-white px-3.5 py-2 text-xs sm:text-sm font-semibold text-[#0B1320] hover:bg-[#EEF2F6] transition-colors"
                >
                  <Copy className="h-4 w-4" />
                  <span>Copy Summary</span>
                </button>
              </div>
            </div>

            {/* A4 Printable Invoice Paper */}
            <div
              id="invoice-print-sheet"
              className="rounded-[14px] border border-[#0B1320]/[0.09] bg-white p-5 sm:p-7 shadow-sm space-y-5"
            >
              <div className="flex flex-wrap items-start justify-between gap-4 border-b-2 border-[#0B1320] pb-4">
                <div>
                  <div className="text-lg font-bold text-[#0B1320]" data-clarity-mask="true">
                    {fromName || "Creator Studio"}
                  </div>
                  <div className="text-xs sm:text-[13px] text-[#475569]" data-clarity-mask="true">
                    {fromEmail}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xs font-bold tracking-wider text-[#0F3D5E]">INVOICE</div>
                  <div className="font-mono text-base font-bold text-[#0B1320]" data-clarity-mask="true">
                    {invoiceNum || "INV-001"}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
                    Bill To
                  </div>
                  <div className="mt-0.5 font-bold text-[#0B1320]" data-clarity-mask="true">
                    {clientName || "Brand Client"}
                  </div>
                </div>
                <div className="sm:text-right">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
                    Schedule
                  </div>
                  <div className="font-mono text-xs text-[#0B1320] mt-0.5">
                    Issued: {issueDate}
                  </div>
                  <div className="font-mono text-xs text-[#475569]">Due: {dueDate}</div>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-[13px]">
                  <thead>
                    <tr className="border-b border-[#0B1320]/20 text-left text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
                      <th className="py-2 pr-2">Description</th>
                      <th className="py-2 px-2 text-right">Qty</th>
                      <th className="py-2 px-2 text-right">Rate</th>
                      <th className="py-2 pl-2 text-right">Amount</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#0B1320]/[0.08]">
                    {items.map((item) => (
                      <tr key={item.id}>
                        <td className="py-2.5 pr-2 text-[#0B1320]" data-clarity-mask="true">
                          {item.description || "Creative Services"}
                        </td>
                        <td className="fin-num py-2.5 px-2 text-right text-[#475569]">
                          {item.qty}
                        </td>
                        <td className="fin-num py-2.5 px-2 text-right text-[#475569] whitespace-nowrap">
                          {fmtInvoiceMoney(item.rate, invoiceCurrency)}
                        </td>
                        <td className="fin-num py-2.5 pl-2 text-right font-semibold text-[#0B1320] whitespace-nowrap">
                          {fmtInvoiceMoney(item.qty * item.rate, invoiceCurrency)}
                        </td>
                      </tr>
                    ))}

                    {grossUp && computed.feePassOn > 0 && (
                      <tr className="bg-[#EBF3F9] font-semibold text-[#0F3D5E]">
                        <td className="py-2.5 pr-2 pl-2">
                          Payment Processing Fee Pass-On ({computed.channel.shortLabel}{" "}
                          {(computed.channel.pct * 100).toFixed(2)}% +{" "}
                          {CURRENCY_SYM[invoiceCurrency]}
                          {computed.channel.fixed.toFixed(2)})
                        </td>
                        <td className="fin-num py-2.5 px-2 text-right">1</td>
                        <td className="fin-num py-2.5 px-2 text-right whitespace-nowrap">
                          {fmtInvoiceMoney(computed.feePassOn, invoiceCurrency)}
                        </td>
                        <td className="fin-num py-2.5 pl-2 pr-2 text-right whitespace-nowrap">
                          {fmtInvoiceMoney(computed.feePassOn, invoiceCurrency)}
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              <div className="ml-auto w-full max-w-[300px] space-y-1.5 text-sm">
                <div className="flex items-center justify-between text-[#475569]">
                  <span>Subtotal</span>
                  <span className="fin-num">
                    {fmtInvoiceMoney(computed.subtotal, invoiceCurrency)}
                  </span>
                </div>

                {taxPct > 0 && (
                  <div className="flex items-center justify-between text-[#475569]">
                    <span>Tax / VAT ({taxPct}%)</span>
                    <span className="fin-num">
                      {fmtInvoiceMoney(computed.taxAmt, invoiceCurrency)}
                    </span>
                  </div>
                )}

                {grossUp && computed.feePassOn > 0 && (
                  <div className="flex items-center justify-between text-[#0F3D5E] font-medium">
                    <span>Fee Pass-On ({computed.channel.shortLabel})</span>
                    <span className="fin-num">
                      +{fmtInvoiceMoney(computed.feePassOn, invoiceCurrency)}
                    </span>
                  </div>
                )}

                <div className="flex items-center justify-between border-t-2 border-[#0B1320] pt-2 text-lg font-bold text-[#0B1320]">
                  <span>Total Due</span>
                  <span className="fin-num" data-t3-total-due="1">
                    {fmtInvoiceMoney(computed.totalDue, invoiceCurrency)}
                  </span>
                </div>
              </div>

              {/* Net Payout Assurance Strip (hidden on print) */}
              <div className="no-print flex items-center gap-2 rounded-[10px] border border-[#A7F3D0] bg-[#ECFDF5] px-3.5 py-2.5 text-xs font-semibold text-[#047857]">
                <Check className="h-4 w-4 shrink-0" />
                <span data-t3-net-assurance="1">
                  {grossUp && computed.feePassOn > 0
                    ? `After ${computed.channel.shortLabel} deducts ${fmtInvoiceMoney(computed.feePassOn, invoiceCurrency)}, your exact net payout is ${fmtInvoiceMoney(computed.verifiedNetAfterFee, invoiceCurrency)}.`
                    : computed.channel.pct === 0
                      ? `Wise / ACH transfer incurs ${fmtInvoiceMoney(0, invoiceCurrency)} processing fee. You keep ${fmtInvoiceMoney(computed.targetNet, invoiceCurrency)}.`
                      : `Gross-up off: ${computed.channel.shortLabel} deducts ${fmtInvoiceMoney(computed.rawFeeIfAbsorbed, invoiceCurrency)}, leaving ${fmtInvoiceMoney(computed.verifiedNetAfterFee, invoiceCurrency)} net.`}
                </span>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#0B1320]/[0.08] pt-3 text-xs text-[#64748B]">
                <span>
                  Payment Method: {computed.channel.label}. Due {dueDate}.
                </span>
                <span>Generated locally on CreatorFeeCalc.com</span>
              </div>
            </div>
          </div>
        </div>

        <ToolArticleBlock sections={T3_CONTENT.sections} />
        <ToolFaqAccordion faqs={T3_CONTENT.faqs} />
      </div>
    </div>
  );
}
