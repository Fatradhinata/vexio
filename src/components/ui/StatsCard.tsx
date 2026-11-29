"use client";

import * as React from "react";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";

export interface StatsCardProps {
  label: string;
  value: string | number;
  sub?: string;
  Icon: React.ComponentType<{ className?: string }>;
  color: string;
  bgColor: string;
  iconBg: string;
  trend?: string;
  trendDirection?: "up" | "down" | "neutral";
  alert?: boolean;
}

export function StatsCard({
  label,
  value,
  sub,
  Icon,
  color,
  bgColor,
  iconBg,
  trend,
  trendDirection = "neutral",
  alert,
}: StatsCardProps) {
  return (
    <div
      className={`relative overflow-hidden rounded-2xl border ${
        alert ? "border-red-200 bg-red-50/40" : "border-slate-200 bg-white"
      } p-5 shadow-sm h-full flex flex-col justify-between min-h-[140px] transition-all hover:shadow-md`}
    >
      <div
        className={`absolute -right-4 -top-4 w-24 h-24 ${iconBg} rounded-full opacity-40 pointer-events-none`}
      />
      <div
        className={`absolute -right-1 -top-1 w-14 h-14 ${iconBg} rounded-full opacity-20 pointer-events-none`}
      />
      <Icon className={`absolute right-4 top-4 w-9 h-9 ${color} opacity-20 pointer-events-none`} />

      <div className="relative z-10">
        {trend ? (
          <div className="flex items-center gap-1 mb-2.5">
            {trendDirection === "down" && (
              <ArrowDownRight className="w-3.5 h-3.5 shrink-0 text-rose-600" />
            )}
            {trendDirection === "up" && (
              <ArrowUpRight className="w-3.5 h-3.5 shrink-0 text-emerald-600" />
            )}
            <span
              className={`text-[11px] font-bold tracking-tight ${
                trendDirection === "up"
                  ? "text-emerald-700"
                  : trendDirection === "down"
                  ? "text-rose-600"
                  : "text-slate-500"
              }`}
            >
              {trend}
            </span>
          </div>
        ) : (
          <div className={`inline-flex p-2 rounded-xl ${bgColor} mb-2.5`}>
            <Icon className={`w-4 h-4 ${color}`} />
          </div>
        )}

        <p
          className={`text-[10px] font-bold uppercase tracking-widest ${
            alert ? "text-red-500" : "text-slate-500"
          }`}
        >
          {label}
        </p>

        <p
          className={`font-display text-xl font-black leading-none mt-2 tabular-nums ${
            alert ? "text-red-700" : "text-slate-900"
          }`}
        >
          {value}
        </p>
      </div>

      {sub && (
        <p className="relative z-10 text-[11px] font-semibold text-slate-400 mt-3">{sub}</p>
      )}
    </div>
  );
}
