"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Copy, Download } from "lucide-react";
import { useCurrency } from "@/lib/currency";
import { bucketPrice, trackTelemetry } from "@/lib/analytics";
import {
  computeSponsorshipRate,
  SPONSOR_NICHE_LABELS,
  SPONSOR_PLATFORM_LABELS,
  type ExclusivityRate,
  type SponsorDeliverable,
  type SponsorNiche,
  type SponsorPlatform,
  type UsageRightsRate,
} from "@/lib/toolsMath";
import { T2_CONTENT } from "@/data/toolsContent";
import {
  MobileStickySummaryBar,
  PresetStrip,
  SwitchControl,
  ToolArticleBlock,
  ToolFaqAccordion,
  ToolRouteBar,
} from "@/components/tools/ToolShell";

type T2PresetId = "youtube" | "ugc" | "newsletter";

const T2_PRESETS: Record<
  T2PresetId,
  {
    label: string;
    platform: SponsorPlatform;
    volume: number;
    niche: SponsorNiche;
    deliverable: SponsorDeliverable;
    usage: UsageRightsRate;
    exclusivity: ExclusivityRate;
    rush: boolean;
  }
> = {
  youtube: {
    label: "YouTube 50k Views Mid-Roll",
    platform: "youtube",
    volume: 50000,
    niche: "tech",
    deliverable: "midroll",
    usage: 0.3,
    exclusivity: 0.25,
    rush: false,
  },
  ugc: {
    label: "UGC 3 Videos + 30d Paid Ads",
    platform: "ugc",
    volume: 3,
    niche: "lifestyle",
    deliverable: "midroll",
    usage: 0.3,
    exclusivity: 0,
    rush: true,
  },
  newsletter: {
    label: "Newsletter 25k Subs (45% Open)",
    platform: "newsletter",
    volume: 25000,
    niche: "finance",
    deliverable: "midroll",
    usage: 0,
    exclusivity: 0.25,
    rush: false,
  },
};

const USAGE_OPTIONS: Array<{ value: UsageRightsRate; label: string }> = [
  { value: 0, label: "None" },
  { value: 0.3, label: "30d +30%" },
  { value: 0.6, label: "90d +60%" },
  { value: 1.0, label: "Full +100%" },
];

const EXCL_OPTIONS: Array<{ value: ExclusivityRate; label: string }> = [
  { value: 0, label: "None" },
  { value: 0.25, label: "30d +25%" },
  { value: 0.5, label: "90d +50%" },
];

function parsePositiveInt(raw: string, fallback: number, min: number, max: number): number {
  const n = parseInt(raw.replace(/[^0-9]/g, ""), 10);
  if (!Number.isFinite(n)) return fallback;
  return Math.min(max, Math.max(min, n));
}

declare global {
  interface Window {
    __exportRateCardDataUrl?: () => string;
  }
}

export function SponsorshipCalculatorClient() {
  const router = useRouter();
  const { formatLocal } = useCurrency();
  const exportRef = useRef<HTMLDivElement | null>(null);

  const [activePreset, setActivePreset] = useState<T2PresetId | null>("youtube");
  const [platform, setPlatform] = useState<SponsorPlatform>("youtube");
  const [volumeStr, setVolumeStr] = useState("50000");
  const [niche, setNiche] = useState<SponsorNiche>("tech");
  const [deliverable, setDeliverable] = useState<SponsorDeliverable>("midroll");
  const [usage, setUsage] = useState<UsageRightsRate>(0.3);
  const [exclusivity, setExclusivity] = useState<ExclusivityRate>(0.25);
  const [rush, setRush] = useState(false);
  const [creatorName, setCreatorName] = useState("Alex Rivera Studio");
  const [statusMsg, setStatusMsg] = useState("");

  const volume = parsePositiveInt(volumeStr, platform === "ugc" ? 3 : 50000, 1, 50_000_000);

  const result = useMemo(
    () =>
      computeSponsorshipRate({
        platform,
        volume,
        niche,
        deliverable,
        usage,
        exclusivity,
        rush,
      }),
    [platform, volume, niche, deliverable, usage, exclusivity, rush]
  );

  const delivLabel =
    deliverable === "dedicated"
      ? "Dedicated Feature"
      : deliverable === "midroll"
        ? "Mid-Roll Integration"
        : "Short-Form Mention";

  const volStr =
    platform === "ugc"
      ? `${volume} deliverables`
      : platform === "newsletter"
        ? `${volume >= 1000 ? `${Math.round(volume / 1000)}k` : volume} subs (45% open)`
        : `${volume >= 1000 ? `${Math.round(volume / 1000)}k` : volume} avg views`;

  const usageText =
    usage === 0
      ? "Organic Only"
      : usage === 0.3
        ? "30-Day Paid Ads"
        : usage === 0.6
          ? "90-Day Paid Ads"
          : "Full Paid Ads Rights";

  const exclText =
    exclusivity === 0
      ? "Non-Exclusive"
      : exclusivity === 0.25
        ? "30-Day Category"
        : "90-Day Category";

  const deliverableHeadline = `${SPONSOR_PLATFORM_LABELS[platform]} ${delivLabel} (${volStr})`;

  const renderRateCardDataUrl = useCallback((): string => {
    const canvas = document.createElement("canvas");
    canvas.width = 1080;
    canvas.height = 1350;
    const ctx = canvas.getContext("2d");
    if (!ctx) return "";

    // Swiss Fintech Slate Ground
    ctx.fillStyle = "#0B1320";
    ctx.fillRect(0, 0, 1080, 1350);

    // Top Deep Navy Accent Rule
    ctx.fillStyle = "#0F3D5E";
    ctx.fillRect(0, 0, 1080, 18);

    // Inner Ledger Frame
    ctx.strokeStyle = "rgba(203, 213, 225, 0.22)";
    ctx.lineWidth = 2;
    ctx.strokeRect(56, 68, 968, 1214);

    // Header
    ctx.fillStyle = "#94A3B8";
    ctx.font = "600 22px system-ui, sans-serif";
    ctx.fillText("BRAND SPONSORSHIP RATE CARD", 104, 138);
    ctx.fillStyle = "#FFFFFF";
    ctx.font = "700 40px system-ui, sans-serif";
    ctx.fillText((creatorName || "Creator Studio").slice(0, 34), 104, 198);

    ctx.fillStyle = "#CBD5E1";
    ctx.font = "500 26px system-ui, sans-serif";
    ctx.fillText(deliverableHeadline.slice(0, 52), 104, 254);

    ctx.fillStyle = "rgba(203, 213, 225, 0.24)";
    ctx.fillRect(104, 294, 872, 2);

    // Hero Quote
    ctx.fillStyle = "#94A3B8";
    ctx.font = "600 22px system-ui, sans-serif";
    ctx.fillText("RECOMMENDED PACKAGE RATE", 104, 356);

    ctx.fillStyle = "#FFFFFF";
    ctx.font = "700 104px system-ui, sans-serif";
    ctx.fillText(formatLocal(result.recommended, true), 104, 472);

    // Floor & Anchor Boxes
    ctx.fillStyle = "rgba(255, 255, 255, 0.07)";
    ctx.fillRect(104, 514, 416, 86);
    ctx.fillRect(560, 514, 416, 86);

    ctx.fillStyle = "#94A3B8";
    ctx.font = "600 18px system-ui, sans-serif";
    ctx.fillText("FLOOR RATE (-15%)", 132, 548);
    ctx.fillText("ANCHOR QUOTE (+25%)", 588, 548);

    ctx.fillStyle = "#FFFFFF";
    ctx.font = "700 32px system-ui, sans-serif";
    ctx.fillText(formatLocal(result.floor, true), 132, 586);
    ctx.fillText(formatLocal(result.anchor, true), 588, 586);

    // Waterfall Breakdown
    ctx.fillStyle = "#94A3B8";
    ctx.font = "600 20px system-ui, sans-serif";
    ctx.fillText("RATE BREAKDOWN", 104, 672);

    const lines: Array<[string, string]> = [
      ["Base Media Value", formatLocal(result.base, true)],
      [
        `Paid Ads Usage (+${Math.round(usage * 100)}%)`,
        result.usageAmt > 0 ? `+${formatLocal(result.usageAmt, true)}` : formatLocal(0, true),
      ],
      [
        `Category Exclusivity (+${Math.round(exclusivity * 100)}%)`,
        result.exclusivityAmt > 0
          ? `+${formatLocal(result.exclusivityAmt, true)}`
          : formatLocal(0, true),
      ],
      [
        `48h Rush Turnaround (+${rush ? 25 : 0}%)`,
        result.rushAmt > 0 ? `+${formatLocal(result.rushAmt, true)}` : formatLocal(0, true),
      ],
    ];

    let ly = 724;
    for (const [lbl, val] of lines) {
      ctx.fillStyle = "#CBD5E1";
      ctx.font = "500 24px system-ui, sans-serif";
      ctx.fillText(lbl, 104, ly);
      ctx.fillStyle = "#FFFFFF";
      ctx.font = "700 26px system-ui, sans-serif";
      ctx.textAlign = "right";
      ctx.fillText(val, 976, ly);
      ctx.textAlign = "left";
      ctx.fillStyle = "rgba(203, 213, 225, 0.14)";
      ctx.fillRect(104, ly + 18, 872, 1);
      ly += 64;
    }

    // Terms Box
    ctx.fillStyle = "rgba(15, 61, 94, 0.44)";
    ctx.fillRect(104, 1000, 872, 152);
    ctx.fillStyle = "#E2E8F0";
    ctx.font = "600 22px system-ui, sans-serif";
    ctx.fillText(`Niche Benchmark: ${SPONSOR_NICHE_LABELS[niche]}`, 132, 1048);
    ctx.fillText(`Usage: ${usageText}`, 132, 1088);
    ctx.fillText(`Exclusivity: ${exclText}  |  Payment: Net 15`, 132, 1128);

    // Restrained Footer
    ctx.fillStyle = "#94A3B8";
    ctx.font = "500 20px system-ui, sans-serif";
    ctx.fillText("Valid for 30 days", 104, 1236);
    ctx.textAlign = "right";
    ctx.fillText("Calculated on CreatorFeeCalc.com", 976, 1236);
    ctx.textAlign = "left";

    return canvas.toDataURL("image/png");
  }, [
    creatorName,
    deliverableHeadline,
    exclusivity,
    exclText,
    formatLocal,
    niche,
    result,
    rush,
    usage,
    usageText,
  ]);

  useEffect(() => {
    window.__exportRateCardDataUrl = renderRateCardDataUrl;
    return () => {
      delete window.__exportRateCardDataUrl;
    };
  }, [renderRateCardDataUrl]);

  const applyPreset = (id: T2PresetId) => {
    const p = T2_PRESETS[id];
    setActivePreset(id);
    setPlatform(p.platform);
    setVolumeStr(String(p.volume));
    setNiche(p.niche);
    setDeliverable(p.deliverable);
    setUsage(p.usage);
    setExclusivity(p.exclusivity);
    setRush(p.rush);
    trackTelemetry("tool_interacted", {
      tool_slug: "sponsorship-rate",
      action: "preset_clicked",
      preset_id: id,
    });
  };

  const handleDownloadPng = () => {
    const dataUrl = renderRateCardDataUrl();
    if (!dataUrl) return;
    const a = document.createElement("a");
    a.download = "creator-sponsorship-rate-card.png";
    a.href = dataUrl;
    a.click();
    setStatusMsg("Downloaded 1080×1350 creator-sponsorship-rate-card.png.");
    trackTelemetry("artifact_exported", {
      tool_slug: "sponsorship-rate",
      format: "rate_card_png",
      platform,
      quote_bucket: bucketPrice(result.recommended),
    });
  };

  const handleCopyEmail = () => {
    const email = [
      `Subject: Partnership Rate & Availability — ${creatorName || "Creator Studio"}`,
      ``,
      `Hi [Name],`,
      ``,
      `Thanks for reaching out about a sponsorship. For ${deliverableHeadline}, my package rate is ${formatLocal(result.recommended, true)}.`,
      ``,
      `Included scope:`,
      `- Usage rights: ${usageText}`,
      `- Category exclusivity: ${exclText}`,
      `- Turnaround: ${rush ? "48h Rush Delivery" : "Standard 7 Days"}`,
      `- Payment terms: Net 15 upon publish`,
      ``,
      `If you would like to lock a slot on the calendar, send over the brief and I will follow up with the invoice.`,
      ``,
      `Best,`,
      creatorName || "Creator Studio",
    ].join("\n");
    if (navigator.clipboard) {
      void navigator.clipboard.writeText(email).catch(() => {});
    }
    setStatusMsg("Copied brand pitch email to clipboard.");
    trackTelemetry("artifact_exported", {
      tool_slug: "sponsorship-rate",
      format: "pitch_email",
      platform,
    });
  };

  const handleBridgeToInvoice = () => {
    const itemDesc = `${deliverableHeadline} + ${usageText}`;
    const qs = new URLSearchParams({
      item: itemDesc,
      amount: String(result.recommended),
      channel: "paypal",
      grossUp: "1",
    });
    if (creatorName.trim()) {
      qs.set("creator", creatorName.trim());
    }
    trackTelemetry("bridge_to_hub_clicked", {
      source_tool: "sponsorship-rate",
      destination: "/tools/creator-invoice-generator",
      quote_bucket: bucketPrice(result.recommended),
    });
    router.push(`/tools/creator-invoice-generator?${qs.toString()}`);
  };

  const volumeLabel =
    platform === "ugc"
      ? "Number of Videos"
      : platform === "newsletter"
        ? "Subscribers"
        : platform === "podcast"
          ? "Avg Downloads"
          : "Avg Views";

  return (
    <div>
      <ToolRouteBar
        currentPath="/tools/sponsorship-rate-calculator"
        currentCrumb="Sponsorship & UGC Rate Calculator"
      />

      <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 sm:py-7">
        {/* Mobile Sticky Live Summary Bar */}
        <MobileStickySummaryBar
          label="Recommended Quote"
          value={formatLocal(result.recommended, true)}
          subtext={`Floor ${formatLocal(result.floor, true)}`}
          actionLabel="Export PNG"
          onAction={() => exportRef.current?.scrollIntoView({ behavior: "smooth" })}
        />

        <div className="mb-4">
          <h1 className="text-2xl sm:text-[28px] font-bold tracking-[-0.025em] text-[#0B1320] leading-tight">
            Creator Sponsorship &amp; UGC Rate Calculator
          </h1>
          <p className="mt-1 text-sm text-[#475569] max-w-3xl">
            Calculate Floor, Recommended, and Anchor quotes with paid-ads usage rights and exclusivity, then export a client-ready 1080×1350 Rate Card PNG.
          </p>
        </div>

        {/* 3 Preset Chips */}
        <PresetStrip>
          {(Object.keys(T2_PRESETS) as T2PresetId[]).map((id) => {
            const p = T2_PRESETS[id];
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

        {/* Left Inputs / Right Results Split */}
        <div className="grid gap-5 lg:grid-cols-[370px_minmax(0,1fr)] items-start">
          {/* Left Parameter Rail */}
          <div className="ledger-card p-5 space-y-4">
            <h2 className="border-b border-[#0B1320]/[0.08] pb-2 text-[13px] font-bold text-[#0B1320]">
              Deal Scope &amp; Usage Rights
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label htmlFor="t2-platform" className="block text-xs font-semibold text-[#475569]">
                  Platform
                </label>
                <select
                  id="t2-platform"
                  value={platform}
                  onChange={(e) => {
                    const next = e.target.value as SponsorPlatform;
                    setActivePreset(null);
                    setPlatform(next);
                    if (next === "ugc" && volume > 20) setVolumeStr("3");
                    else if (next !== "ugc" && volume < 100) setVolumeStr("50000");
                    trackTelemetry("tool_interacted", {
                      tool_slug: "sponsorship-rate",
                      action: "platform_changed",
                      platform: next,
                    });
                  }}
                  className="h-11 md:h-10 w-full rounded-[10px] border border-[#0B1320]/20 bg-white px-3 text-sm font-semibold text-[#0B1320] focus:border-[#0F3D5E] focus:outline-none"
                >
                  <option value="youtube">YouTube</option>
                  <option value="tiktok">TikTok &amp; Reels</option>
                  <option value="instagram">Instagram</option>
                  <option value="newsletter">Newsletter</option>
                  <option value="podcast">Podcast</option>
                  <option value="ugc">UGC Video Pack</option>
                </select>
              </div>

              <div className="space-y-1">
                <label htmlFor="t2-volume" className="block text-xs font-semibold text-[#475569]">
                  {volumeLabel}
                </label>
                <input
                  id="t2-volume"
                  type="text"
                  inputMode="numeric"
                  value={volumeStr}
                  onChange={(e) => {
                    setActivePreset(null);
                    setVolumeStr(e.target.value);
                  }}
                  className="fin-num h-11 md:h-10 w-full rounded-[10px] border border-[#0B1320]/20 bg-white px-3 text-sm font-semibold text-[#0B1320] focus:border-[#0F3D5E] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label htmlFor="t2-niche" className="block text-xs font-semibold text-[#475569]">
                  Niche CPM Tier
                </label>
                <select
                  id="t2-niche"
                  value={niche}
                  onChange={(e) => {
                    setActivePreset(null);
                    setNiche(e.target.value as SponsorNiche);
                  }}
                  className="h-11 md:h-10 w-full rounded-[10px] border border-[#0B1320]/20 bg-white px-3 text-sm font-semibold text-[#0B1320] focus:border-[#0F3D5E] focus:outline-none"
                >
                  <option value="finance">Finance &amp; SaaS ($55 CPM)</option>
                  <option value="tech">Tech &amp; Dev ($38 CPM)</option>
                  <option value="business">Business &amp; Career ($34 CPM)</option>
                  <option value="lifestyle">Lifestyle &amp; Gaming ($22 CPM)</option>
                </select>
              </div>

              <div className="space-y-1">
                <label htmlFor="t2-deliv" className="block text-xs font-semibold text-[#475569]">
                  Deliverable Type
                </label>
                <select
                  id="t2-deliv"
                  value={deliverable}
                  onChange={(e) => {
                    setActivePreset(null);
                    setDeliverable(e.target.value as SponsorDeliverable);
                  }}
                  className="h-11 md:h-10 w-full rounded-[10px] border border-[#0B1320]/20 bg-white px-3 text-sm font-semibold text-[#0B1320] focus:border-[#0F3D5E] focus:outline-none"
                >
                  <option value="dedicated">Dedicated Feature (1.4×)</option>
                  <option value="midroll">Mid-Roll / Primary (1.0×)</option>
                  <option value="short">Short / Story (0.65×)</option>
                </select>
              </div>
            </div>

            {/* Owner Polish #1: Clean 2x2 Grid for Usage Rights with Full +100% & >=44px touch targets */}
            <div className="space-y-1.5">
              <span className="block text-xs font-semibold text-[#475569]">
                Paid Ads / Whitelisting Usage Rights
              </span>
              <div
                data-usage-grid="1"
                role="group"
                aria-label="Paid ads usage rights"
                className="grid grid-cols-2 gap-1.5 rounded-[10px] border border-[#0B1320]/[0.08] bg-[#EEF2F6] p-1.5"
              >
                {USAGE_OPTIONS.map((opt) => {
                  const pressed = usage === opt.value;
                  return (
                    <button
                      key={opt.label}
                      type="button"
                      aria-pressed={pressed}
                      onClick={() => {
                        setActivePreset(null);
                        setUsage(opt.value);
                        trackTelemetry("tool_interacted", {
                          tool_slug: "sponsorship-rate",
                          action: "usage_changed",
                          usage_pct: Math.round(opt.value * 100),
                        });
                      }}
                      className={`min-h-[44px] md:min-h-[36px] rounded-[8px] px-2.5 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                        pressed
                          ? "bg-white text-[#0F3D5E] shadow-xs ring-1 ring-[#0B1320]/10"
                          : "text-[#475569] hover:text-[#0B1320]"
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Category Exclusivity */}
            <div className="space-y-1.5">
              <span className="block text-xs font-semibold text-[#475569]">
                Category Exclusivity
              </span>
              <div
                role="group"
                aria-label="Category exclusivity"
                className="grid grid-cols-3 gap-1.5 rounded-[10px] border border-[#0B1320]/[0.08] bg-[#EEF2F6] p-1.5"
              >
                {EXCL_OPTIONS.map((opt) => {
                  const pressed = exclusivity === opt.value;
                  return (
                    <button
                      key={opt.label}
                      type="button"
                      aria-pressed={pressed}
                      onClick={() => {
                        setActivePreset(null);
                        setExclusivity(opt.value);
                      }}
                      className={`min-h-[44px] md:min-h-[36px] rounded-[8px] px-2 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                        pressed
                          ? "bg-white text-[#0F3D5E] shadow-xs ring-1 ring-[#0B1320]/10"
                          : "text-[#475569] hover:text-[#0B1320]"
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <SwitchControl
              id="t2-rush"
              checked={rush}
              onChange={(next) => {
                setActivePreset(null);
                setRush(next);
              }}
              label="48h Rush Turnaround (+25%)"
              sublabel="Fast-track script approval and delivery"
              ariaLabel="Toggle 48 hour rush turnaround"
            />

            <div className="space-y-1">
              <label htmlFor="t2-creator" className="block text-xs font-semibold text-[#475569]">
                Creator / Channel Name (on Rate Card)
              </label>
              <input
                id="t2-creator"
                type="text"
                data-clarity-mask="true"
                value={creatorName}
                onChange={(e) => setCreatorName(e.target.value)}
                className="h-11 md:h-10 w-full rounded-[10px] border border-[#0B1320]/20 bg-white px-3 text-sm font-semibold text-[#0B1320] focus:border-[#0F3D5E] focus:outline-none"
              />
            </div>
          </div>

          {/* Right Stage */}
          <div className="space-y-4 min-w-0">
            {/* 3 Quote Tier Cards */}
            <div className="grid gap-3 sm:grid-cols-3">
              <div className="ledger-card p-4">
                <div className="text-xs font-semibold text-[#64748B]">Floor Rate (-15%)</div>
                <div className="fin-num mt-1 text-2xl font-bold text-[#0B1320]">
                  {formatLocal(result.floor, true)}
                </div>
                <div className="mt-0.5 text-xs text-[#475569]">Walk-away minimum</div>
              </div>

              <div className="rounded-[16px] border-2 border-[#0F3D5E] bg-[#EBF3F9] p-4 shadow-xs">
                <div className="text-xs font-semibold text-[#0F3D5E]">Recommended Quote</div>
                <div
                  data-t2-recommended="1"
                  className="fin-num mt-1 text-2xl sm:text-[28px] font-bold text-[#0F3D5E]"
                >
                  {formatLocal(result.recommended, true)}
                </div>
                <div className="mt-0.5 text-xs text-[#475569]">Market-fair target rate</div>
              </div>

              <div className="ledger-card p-4">
                <div className="text-xs font-semibold text-[#64748B]">Anchor Quote (+25%)</div>
                <div className="fin-num mt-1 text-2xl font-bold text-[#0B1320]">
                  {formatLocal(result.anchor, true)}
                </div>
                <div className="mt-0.5 text-xs text-[#475569]">Opening negotiation ask</div>
              </div>
            </div>

            {/* Pricing Waterfall + Dark-Slate Rate Card Preview */}
            <div ref={exportRef} className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)] items-start">
              {/* Waterfall */}
              <div className="ledger-card p-5 space-y-3">
                <h2 className="border-b border-[#0B1320]/[0.08] pb-2 text-[13px] font-bold text-[#0B1320]">
                  Pricing Waterfall
                </h2>

                <div className="space-y-2.5 text-sm">
                  <div className="flex items-center justify-between border-b border-[#0B1320]/[0.06] pb-2">
                    <span className="text-[#475569]">Base Media Value</span>
                    <strong className="fin-num text-[#0B1320]">{formatLocal(result.base, true)}</strong>
                  </div>
                  <div className="flex items-center justify-between border-b border-[#0B1320]/[0.06] pb-2">
                    <span className="text-[#475569]">Usage Rights (+{Math.round(usage * 100)}%)</span>
                    <strong className="fin-num text-[#0B1320]">
                      {result.usageAmt > 0 ? `+${formatLocal(result.usageAmt, true)}` : formatLocal(0, true)}
                    </strong>
                  </div>
                  <div className="flex items-center justify-between border-b border-[#0B1320]/[0.06] pb-2">
                    <span className="text-[#475569]">
                      Category Exclusivity (+{Math.round(exclusivity * 100)}%)
                    </span>
                    <strong className="fin-num text-[#0B1320]">
                      {result.exclusivityAmt > 0
                        ? `+${formatLocal(result.exclusivityAmt, true)}`
                        : formatLocal(0, true)}
                    </strong>
                  </div>
                  <div className="flex items-center justify-between pb-1">
                    <span className="text-[#475569]">48h Rush Fee (+{rush ? 25 : 0}%)</span>
                    <strong className="fin-num text-[#0B1320]">
                      {result.rushAmt > 0 ? `+${formatLocal(result.rushAmt, true)}` : formatLocal(0, true)}
                    </strong>
                  </div>
                  <div className="flex items-center justify-between border-t border-[#0B1320]/15 pt-2.5 text-[15px] font-bold text-[#0B1320]">
                    <span>Recommended Package Total</span>
                    <span className="fin-num">{formatLocal(result.recommended, true)}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="mt-2 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[10px] border border-[#0B1320]/20 bg-white px-4 py-2 text-sm font-semibold text-[#0B1320] hover:bg-[#EEF2F6] transition-colors"
                >
                  <Copy className="h-4 w-4" />
                  <span>Copy Pitch Email</span>
                </button>

                {statusMsg && (
                  <p className="text-xs font-semibold text-[#047857]" aria-live="polite">
                    {statusMsg}
                  </p>
                )}
              </div>

              {/* Live Swiss Brand Sponsorship Rate Card Preview */}
              <div className="ledger-card p-4 space-y-3">
                <div className="rounded-[12px] border border-white/10 bg-[#0B1320] p-5 text-[#F8FAFC] space-y-3">
                  <div className="flex items-center justify-between text-[11px] text-[#94A3B8]">
                    <span className="text-xs font-bold text-white truncate" data-clarity-mask="true">
                      {creatorName || "Creator Studio"}
                    </span>
                    <span className="shrink-0">Brand Sponsorship Rate Card</span>
                  </div>

                  <h3 className="text-base font-bold leading-snug text-white">
                    {deliverableHeadline}
                  </h3>

                  <div className="flex items-baseline justify-between gap-2 border-y border-white/15 py-3">
                    <span className="fin-num text-3xl font-bold text-white">
                      {formatLocal(result.recommended, true)}
                    </span>
                    <span className="fin-num text-xs text-[#CBD5E1] text-right">
                      Floor {formatLocal(result.floor, true)} / Anchor {formatLocal(result.anchor, true)}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5 text-xs text-[#CBD5E1]">
                    <div>
                      <span className="block text-[11px] text-[#94A3B8]">Usage Rights</span>
                      <strong className="text-white font-semibold">{usageText}</strong>
                    </div>
                    <div>
                      <span className="block text-[11px] text-[#94A3B8]">Exclusivity</span>
                      <strong className="text-white font-semibold">{exclText}</strong>
                    </div>
                    <div>
                      <span className="block text-[11px] text-[#94A3B8]">Niche Benchmark</span>
                      <strong className="text-white font-semibold">
                        {SPONSOR_NICHE_LABELS[niche]}
                      </strong>
                    </div>
                    <div>
                      <span className="block text-[11px] text-[#94A3B8]">Turnaround</span>
                      <strong className="text-white font-semibold">
                        {rush ? "48h Rush Delivery" : "Standard 7 Days"}
                      </strong>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-1 text-[11px] text-[#94A3B8]">
                    <span>Net 15 invoice terms</span>
                    <span>Calculated on CreatorFeeCalc.com</span>
                  </div>
                </div>

                <button
                  type="button"
                  data-t2-download-png="1"
                  onClick={handleDownloadPng}
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[10px] bg-[#0F3D5E] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#0A2B43] transition-colors"
                >
                  <Download className="h-4 w-4" />
                  <span>Download Rate Card PNG</span>
                </button>
              </div>
            </div>

            {/* Cross-Route Bridge: T2 -> T3 -> / */}
            <div className="rounded-[14px] border border-[#0B1320]/15 bg-white p-4 shadow-xs flex flex-wrap items-center justify-between gap-3">
              <div className="text-sm text-[#0B1320]">
                Paid <strong className="fin-num">{formatLocal(result.recommended, true)}</strong> via
                PayPal? You lose{" "}
                <span className="fin-num font-bold text-[#BE123C]">
                  ~{formatLocal(result.paypalLoss)}
                </span>{" "}
                in processing fees.
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  data-t2-to-t3-bridge="1"
                  onClick={handleBridgeToInvoice}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[10px] bg-[#0F3D5E] px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-[#0A2B43] transition-colors"
                >
                  <span>Create Fee-Pass-On Invoice</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <Link
                  href="/"
                  onClick={() =>
                    trackTelemetry("bridge_to_hub_clicked", {
                      source_tool: "sponsorship-rate",
                      destination: "/",
                    })
                  }
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[10px] border border-[#0B1320]/20 bg-white px-3.5 py-2 text-xs sm:text-sm font-semibold text-[#0B1320] hover:bg-[#EEF2F6] transition-colors"
                >
                  <span>Compare 15 Platforms</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Methodology + CPM Table + FAQ */}
        <ToolArticleBlock
          sections={T2_CONTENT.sections}
          extraAfterFirst={
            <div className="mt-4 overflow-x-auto rounded-[12px] border border-[#0B1320]/[0.08]">
              <table className="w-full border-collapse text-left text-xs sm:text-[13px]">
                <thead>
                  <tr className="bg-[#EEF2F6] text-[#475569] border-b border-[#0B1320]/[0.08]">
                    <th className="px-4 py-2.5 font-semibold">Niche Tier</th>
                    <th className="px-4 py-2.5 font-semibold">YouTube Mid-Roll</th>
                    <th className="px-4 py-2.5 font-semibold">Newsletter</th>
                    <th className="px-4 py-2.5 font-semibold">UGC Video Pack</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#0B1320]/[0.06] bg-white">
                  {T2_CONTENT.cpmBenchmarks.map((row) => (
                    <tr key={row.niche}>
                      <td className="px-4 py-2.5 font-semibold text-[#0B1320]">{row.niche}</td>
                      <td className="fin-num px-4 py-2.5 text-[#475569]">{row.youtube}</td>
                      <td className="fin-num px-4 py-2.5 text-[#475569]">{row.newsletter}</td>
                      <td className="fin-num px-4 py-2.5 text-[#475569]">{row.ugc}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          }
        />
        <ToolFaqAccordion faqs={T2_CONTENT.faqs} />
      </div>
    </div>
  );
}
