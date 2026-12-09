"use client";

export default function FinancialAbstractBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-[1] pointer-events-none select-none overflow-hidden"
    >
      {/* Top-Left: Blurred Cashflow Bar & Trend Card */}
      <div className="hidden md:block absolute top-20 left-8 lg:left-16 w-72 rounded-3xl bg-white/10 border border-white/15 p-5 backdrop-blur-md blur-[5px] opacity-35 -rotate-6">
        <div className="flex items-center justify-between text-xs font-bold uppercase tracking-widest text-[#BDE0FF]">
          <span>Arus Kas Masuk</span>
          <span>+18.4%</span>
        </div>
        <p className="text-2xl font-black text-white mt-2 tabular-nums">Rp 24.850.000</p>
        <div className="mt-4 flex items-end gap-2 h-16">
          <div className="flex-1 bg-white/25 rounded-t-md h-6" />
          <div className="flex-1 bg-white/30 rounded-t-md h-10" />
          <div className="flex-1 bg-[#BDE0FF]/50 rounded-t-md h-8" />
          <div className="flex-1 bg-[#BDE0FF]/70 rounded-t-md h-14" />
          <div className="flex-1 bg-[#57B0FF]/80 rounded-t-md h-16" />
          <div className="flex-1 bg-[#BDE0FF]/90 rounded-t-md h-12" />
        </div>
      </div>

      {/* Top-Right: Blurred Auto-Generated Invoice Card */}
      <div className="hidden md:block absolute top-24 right-8 lg:right-20 w-64 rounded-3xl bg-white/10 border border-white/15 p-5 backdrop-blur-md blur-[5px] opacity-35 rotate-6">
        <div className="flex items-center justify-between">
          <span className="text-xs font-black text-white tracking-wider">INV-2026-009</span>
          <span className="px-2 py-0.5 rounded-full bg-emerald-400/30 text-emerald-200 text-[10px] font-black uppercase">
            PAID
          </span>
        </div>
        <p className="text-xl font-black text-[#BDE0FF] mt-3 tabular-nums">Rp 4.850.000</p>
        <div className="mt-3 space-y-1.5">
          <div className="h-2 w-3/4 rounded-full bg-white/20" />
          <div className="h-2 w-1/2 rounded-full bg-white/15" />
        </div>
      </div>

      {/* Bottom-Left: Blurred Net Profit Pill */}
      <div className="hidden lg:block absolute bottom-16 left-20 w-64 rounded-3xl bg-sky-500/15 border border-[#BDE0FF]/20 p-5 backdrop-blur-md blur-[6px] opacity-30 rotate-3">
        <span className="text-[10px] font-bold uppercase tracking-widest text-white/80">
          Laba Bersih Konveksi
        </span>
        <p className="text-2xl font-black text-white mt-1.5 tabular-nums">Rp 18.240.000</p>
        <svg viewBox="0 0 180 40" className="w-full h-10 mt-2 text-[#BDE0FF]" fill="none">
          <path
            d="M0 32 Q 35 28, 60 20 T 120 14 T 180 4"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* Bottom-Right: Blurred Ledger Rows */}
      <div className="hidden lg:block absolute bottom-14 right-16 w-72 rounded-3xl bg-white/10 border border-white/15 p-5 backdrop-blur-md blur-[6px] opacity-30 -rotate-3 space-y-2.5">
        <div className="flex justify-between text-xs font-bold text-emerald-300">
          <span>Penjualan Invoice</span>
          <span>+Rp 2.875.000</span>
        </div>
        <div className="flex justify-between text-xs font-bold text-rose-300">
          <span>Bahan Baku Kain</span>
          <span>-Rp 1.150.000</span>
        </div>
        <div className="flex justify-between text-xs font-bold text-rose-300">
          <span>Operasional Jahit</span>
          <span>-Rp 420.000</span>
        </div>
      </div>
    </div>
  );
}
