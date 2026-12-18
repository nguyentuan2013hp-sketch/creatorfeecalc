"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Check, ChevronDown, ShieldCheck } from "lucide-react";
import { PLATFORMS_CORE, STANDALONE_PLATFORMS_CORE } from "@/data/platformsCore";
import { COMPARISONS_CORE } from "@/data/comparisonsCore";
import { localizePath, type Locale } from "@/lib/locales";
import type { PlatformId } from "@/lib/fees";
import { trackTelemetry } from "@/lib/analytics";

const SWITCHER_LABELS: Record<Locale, { switchPlatform: string; switchDuel: string }> = {
  en: { switchPlatform: "Switch Platform", switchDuel: "Switch Duel" },
  zh: { switchPlatform: "切换平台", switchDuel: "切换对决" },
  es: { switchPlatform: "Cambiar plataforma", switchDuel: "Cambiar duelo" },
  ja: { switchPlatform: "サービス切替", switchDuel: "比較を切替" },
  de: { switchPlatform: "Plattform wechseln", switchDuel: "Vergleich wechseln" },
  fr: { switchPlatform: "Changer de plateforme", switchDuel: "Changer de duel" },
  pt: { switchPlatform: "Trocar plataforma", switchDuel: "Trocar duelo" },
};

interface PlatformSwitcherProps {
  kind: "platform";
  currentId: PlatformId;
  locale: Locale;
}

interface DuelSwitcherProps {
  kind: "duel";
  currentSlug: string;
  locale: Locale;
}

export function RouteSwitcher(props: PlatformSwitcherProps | DuelSwitcherProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement | null>(null);
  const labels = SWITCHER_LABELS[props.locale] ?? SWITCHER_LABELS.en;

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onClickOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, [open]);

  if (props.kind === "platform") {
    const current = PLATFORMS_CORE[props.currentId];
    return (
      <div ref={ref} className="relative inline-block">
        <button
          type="button"
          aria-expanded={open}
          data-track-event="platform_switch"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex h-7 items-center gap-1.5 rounded-[8px] border border-[#0B1320]/10 bg-white px-2.5 text-xs font-semibold text-[#0B1320] hover:border-[#0F3D5E]/40 hover:bg-[#F8FAFC] transition-colors whitespace-nowrap"
        >
          <span className="text-[#64748B] hidden sm:inline">{labels.switchPlatform}:</span>
          <span className="text-[#0F3D5E]">{current.shortName}</span>
          <ChevronDown
            className={`h-3.5 w-3.5 text-[#64748B] transition-transform ${open ? "rotate-180" : ""}`}
          />
        </button>

        {open && (
          <div className="absolute right-0 top-full mt-1.5 z-30 w-64 max-h-80 overflow-y-auto rounded-[12px] border border-[#0B1320]/10 bg-white p-1.5 shadow-xl">
            {STANDALONE_PLATFORMS_CORE.map((p) => {
              const active = p.id === props.currentId;
              const href = localizePath(`/${p.slug}`, props.locale);
              return (
                <Link
                  key={p.id}
                  href={href}
                  onClick={() => {
                    setOpen(false);
                    trackTelemetry("nav_route_click", {
                      option_key: "platform_switch",
                      option_value: p.slug,
                      target_path: href,
                      placement: "switcher",
                    });
                  }}
                  className={`flex items-center justify-between gap-2 rounded-[8px] px-2.5 py-1.5 text-xs transition-colors ${
                    active
                      ? "bg-[#EFF6FF] font-bold text-[#1D4ED8]"
                      : "font-medium text-[#0B1320] hover:bg-[#F5F7FA]"
                  }`}
                >
                  <span className="inline-flex items-center gap-1.5 truncate">
                    {active && <Check className="h-3 w-3 shrink-0" />}
                    <span className="truncate">{p.name}</span>
                  </span>
                  {p.isMoR && (
                    <span className="inline-flex items-center gap-0.5 rounded bg-[#ECFDF5] px-1.5 py-0.5 text-[9px] font-bold text-[#047857] shrink-0">
                      <ShieldCheck className="h-2.5 w-2.5" />
                      MoR
                    </span>
                  )}
                </Link>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  const currentComp = COMPARISONS_CORE.find((c) => c.slug === props.currentSlug);
  const currentLabel = currentComp
    ? `${PLATFORMS_CORE[currentComp.leftId].shortName} vs ${PLATFORMS_CORE[currentComp.rightId].shortName}`
    : labels.switchDuel;

  return (
    <div ref={ref} className="relative inline-block">
      <button
        type="button"
        aria-expanded={open}
        data-track-event="duel_switch"
        onClick={() => setOpen((v) => !v)}
        className="inline-flex h-7 items-center gap-1.5 rounded-[8px] border border-[#0B1320]/10 bg-white px-2.5 text-xs font-semibold text-[#0B1320] hover:border-[#0F3D5E]/40 hover:bg-[#F8FAFC] transition-colors whitespace-nowrap"
      >
        <span className="text-[#64748B] hidden sm:inline">{labels.switchDuel}:</span>
        <span className="text-[#0F3D5E]">{currentLabel}</span>
        <ChevronDown
          className={`h-3.5 w-3.5 text-[#64748B] transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-1.5 z-30 w-64 max-h-80 overflow-y-auto rounded-[12px] border border-[#0B1320]/10 bg-white p-1.5 shadow-xl">
          {COMPARISONS_CORE.map((c) => {
            const active = c.slug === props.currentSlug;
            const left = PLATFORMS_CORE[c.leftId];
            const right = PLATFORMS_CORE[c.rightId];
            const href = localizePath(`/compare/${c.slug}`, props.locale);
            return (
              <Link
                key={c.slug}
                href={href}
                onClick={() => {
                  setOpen(false);
                  trackTelemetry("nav_route_click", {
                    option_key: "duel_switch",
                    option_value: c.slug,
                    target_path: href,
                    placement: "switcher",
                  });
                }}
                className={`flex items-center justify-between gap-2 rounded-[8px] px-2.5 py-1.5 text-xs transition-colors ${
                  active
                    ? "bg-[#EFF6FF] font-bold text-[#1D4ED8]"
                    : "font-medium text-[#0B1320] hover:bg-[#F5F7FA]"
                }`}
              >
                <span className="truncate">
                  {left.shortName} vs {right.shortName}
                </span>
                {active && <Check className="h-3 w-3 shrink-0" />}
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
