"use client";

import React, { ReactNode } from "react";
import { LucideIcon } from "lucide-react";

export type BannerVariant = "terra" | "emerald" | "blue" | "amber";

interface PageHeaderBannerProps {
  icon: LucideIcon;
  title: string;
  badgeText?: string;
  description: string;
  actionButton?: ReactNode;
  variant?: BannerVariant;
  children?: ReactNode;
}

const variantStyles: Record<
  BannerVariant,
  {
    bgGradient: string;
    blob1: string;
    blob2: string;
    iconBox: string;
    iconColor: string;
    badge: string;
  }
> = {
  terra: {
    bgGradient: "from-[#1A1A1A] via-sky-950 to-slate-950",
    blob1: "bg-[#BDE0FF]/15",
    blob2: "bg-[#57B0FF]/10",
    iconBox: "bg-[#BDE0FF]/15 border-[#BDE0FF]/30",
    iconColor: "text-[#BDE0FF]",
    badge: "bg-[#BDE0FF]/20 border-[#BDE0FF]/35 text-[#BDE0FF]",
  },
  emerald: {
    bgGradient: "from-[#1A1A1A] via-emerald-950 to-slate-950",
    blob1: "bg-emerald-500/15",
    blob2: "bg-[#BDE0FF]/10",
    iconBox: "bg-emerald-500/20 border-emerald-500/30",
    iconColor: "text-emerald-400",
    badge: "bg-emerald-500/20 border-emerald-500/30 text-emerald-300",
  },
  blue: {
    bgGradient: "from-[#1A1A1A] via-sky-950 to-slate-900",
    blob1: "bg-[#57B0FF]/15",
    blob2: "bg-[#BDE0FF]/10",
    iconBox: "bg-[#57B0FF]/20 border-[#57B0FF]/30",
    iconColor: "text-[#BDE0FF]",
    badge: "bg-[#57B0FF]/20 border-[#57B0FF]/30 text-[#BDE0FF]",
  },
  amber: {
    bgGradient: "from-[#1A1A1A] via-amber-950 to-slate-950",
    blob1: "bg-amber-500/15",
    blob2: "bg-amber-500/10",
    iconBox: "bg-amber-500/20 border-amber-500/30",
    iconColor: "text-amber-400",
    badge: "bg-amber-500/20 border-amber-500/30 text-amber-300",
  },
};

export function PageHeaderBanner({
  icon: Icon,
  title,
  badgeText,
  description,
  actionButton,
  variant = "terra",
  children,
}: PageHeaderBannerProps) {
  const styles = variantStyles[variant];

  return (
    <div
      className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${styles.bgGradient} p-6 text-white shadow-xl border border-slate-800/80`}
    >
      <div
        className={`pointer-events-none absolute -right-12 -top-12 h-56 w-56 rounded-full ${styles.blob1} blur-3xl`}
      />
      <div
        className={`pointer-events-none absolute -bottom-10 right-24 h-40 w-40 rounded-full ${styles.blob2} blur-xl`}
      />

      <div className="relative z-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-4">
          <div className={`hidden sm:flex p-3 rounded-xl backdrop-blur-sm border shrink-0 ${styles.iconBox}`}>
            <Icon className={`h-6 w-6 ${styles.iconColor}`} />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="font-display text-xl sm:text-2xl font-black tracking-tight text-white">
                {title}
              </h1>
              {badgeText && (
                <span
                  className={`text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-md border ${styles.badge}`}
                >
                  {badgeText}
                </span>
              )}
            </div>
            <p className="text-sm text-slate-400 mt-1 max-w-xl leading-relaxed">
              {description}
            </p>
          </div>
        </div>

        {actionButton && <div className="shrink-0">{actionButton}</div>}
      </div>

      {children && (
        <div className="relative z-10 mt-5 pt-4 border-t border-white/10">{children}</div>
      )}
    </div>
  );
}
