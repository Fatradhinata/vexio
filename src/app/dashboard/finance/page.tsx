"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Plus, TrendingUp, TrendingDown, Wallet, X } from "lucide-react";
import { useVexio } from "@/lib/vexio-store";
import { formatRupiah } from "@/lib/format";
import { PageHeaderBanner } from "@/components/ui/PageHeaderBanner";
import { StatsCard } from "@/components/ui/StatsCard";
import { SectionHeader } from "@/components/ui/SectionHeader";
import type { FinancialType } from "@/types/vexio";

export default function FinanceBookkeepingPage() {
  const { currentRole, activeConvectionId, financialRecords, addFinancialRecord } = useVexio();

  const [filterType, setFilterType] = useState<"ALL" | FinancialType>("ALL");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [type, setType] = useState<FinancialType>("EXPENSE");
  const [category, setCategory] = useState("Bahan Baku");
  const [amount, setAmount] = useState(500000);
  const [description, setDescription] = useState("");
  const [recordDate, setRecordDate] = useState("2026-11-29");

  const allScoped =
    currentRole === "VENDOR"
      ? financialRecords.filter((f) => f.convection_id === activeConvectionId)
      : financialRecords;

  const scopedRecords = allScoped.filter((f) =>
    filterType === "ALL" ? true : f.type === filterType
  );

  const totalIncome = allScoped
    .filter((f) => f.type === "INCOME")
    .reduce((sum, f) => sum + f.amount, 0);

  const totalExpense = allScoped
    .filter((f) => f.type === "EXPENSE")
    .reduce((sum, f) => sum + f.amount, 0);

  const netProfit = totalIncome - totalExpense;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!description.trim() || amount <= 0) return;
    await addFinancialRecord({
      type,
      category,
      amount: Number(amount),
      description: description.trim(),
      record_date: recordDate,
    });
    setDescription("");
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-5 pb-10">
      <PageHeaderBanner
        icon={Wallet}
        title="Pembukuan Konveksi"
        badgeText="Keuangan"
        description="Catat pemasukan dan pengeluaran operasional konveksi. Pelunasan invoice otomatis masuk sebagai pemasukan."
        variant="emerald"
        actionButton={
          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-xs font-extrabold uppercase tracking-wider text-white hover:bg-emerald-600 active:scale-95 transition-all cursor-pointer shadow-lg shadow-emerald-500/25"
          >
            <Plus className="w-4 h-4" />
            Catat Transaksi
          </button>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatsCard
          label="Total Pemasukan"
          value={formatRupiah(totalIncome)}
          sub="Penjualan invoice & kas masuk"
          Icon={TrendingUp}
          color="text-emerald-600"
          bgColor="bg-emerald-50"
          iconBg="bg-emerald-200"
          trend="Arus Masuk"
          trendDirection="up"
        />
        <StatsCard
          label="Total Pengeluaran"
          value={formatRupiah(totalExpense)}
          sub="Bahan baku, sablon & gaji"
          Icon={TrendingDown}
          color="text-rose-600"
          bgColor="bg-rose-50"
          iconBg="bg-rose-200"
          trend="Arus Keluar"
          trendDirection="down"
        />
        <StatsCard
          label="Laba Bersih"
          value={formatRupiah(netProfit)}
          sub="Selisih pemasukan & pengeluaran"
          Icon={Wallet}
          color="text-[#57B0FF]"
          bgColor="bg-[#BDE0FF]/40"
          iconBg="bg-[#BDE0FF]"
          alert={netProfit < 0}
        />
      </div>

      <div className="flex items-center justify-between flex-wrap gap-3">
        <SectionHeader
          icon={Wallet}
          title="Arus Aktivitas Pembukuan"
          accentClass="bg-emerald-100 text-emerald-700"
        />

        <div className="flex gap-1.5 bg-white border border-slate-200 rounded-xl p-1 shadow-xs">
          {(["ALL", "INCOME", "EXPENSE"] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setFilterType(t)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-extrabold uppercase tracking-wider transition-all cursor-pointer ${
                filterType === t
                  ? "bg-[#1A1A1A] text-[#BDE0FF]"
                  : "text-slate-500 hover:bg-slate-50"
              }`}
            >
              {t === "ALL" ? "Semua" : t === "INCOME" ? "Pemasukan" : "Pengeluaran"}
            </button>
          ))}
        </div>
      </div>

      {/* Mutasi Table (style_vexio.md §10) */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/95 border-b border-slate-200 text-[11px] font-bold text-slate-500 uppercase tracking-widest">
                <th className="py-3.5 px-5">Tanggal</th>
                <th className="py-3.5 px-5">Tipe</th>
                <th className="py-3.5 px-5">Kategori</th>
                <th className="py-3.5 px-5">Keterangan</th>
                <th className="py-3.5 px-5 text-right">Nominal</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {scopedRecords.map((rec, idx) => (
                <motion.tr
                  key={rec.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2, delay: idx * 0.03 }}
                  className="hover:bg-slate-50/80 transition-colors"
                >
                  <td className="py-3.5 px-5 font-semibold text-slate-600 whitespace-nowrap">
                    {rec.record_date}
                  </td>
                  <td className="py-3.5 px-5">
                    <span
                      className={`px-2.5 py-0.5 rounded-md text-[10px] font-black uppercase border ${
                        rec.type === "INCOME"
                          ? "bg-emerald-100 text-emerald-700 border-emerald-200"
                          : "bg-rose-100 text-rose-700 border-rose-200"
                      }`}
                    >
                      {rec.type}
                    </span>
                  </td>
                  <td className="py-3.5 px-5 font-extrabold text-slate-900">{rec.category}</td>
                  <td className="py-3.5 px-5 text-slate-600 font-medium">
                    {rec.description}
                    {rec.invoice_id && (
                      <span className="ml-2 px-2 py-0.5 rounded-md bg-[#BDE0FF]/50 text-[#1A1A1A] text-[10px] font-black uppercase">
                        Auto Invoice
                      </span>
                    )}
                  </td>
                  <td
                    className={`py-3.5 px-5 text-right font-display font-black tabular-nums whitespace-nowrap ${
                      rec.type === "INCOME" ? "text-emerald-600" : "text-rose-500"
                    }`}
                  >
                    {rec.type === "INCOME" ? "+" : "-"} {formatRupiah(rec.amount)}
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-slate-200 w-full max-w-md overflow-hidden shadow-2xl">
            <div className="bg-gradient-to-r from-[#1A1A1A] to-slate-900 px-6 py-4 flex items-center justify-between text-white">
              <h3 className="font-display font-black text-base uppercase">
                Catat Pembukuan
              </h3>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setType("INCOME");
                    setCategory("Penjualan Offline");
                  }}
                  className={`py-2.5 rounded-xl text-xs font-extrabold uppercase tracking-wider cursor-pointer border active:scale-95 transition-all ${
                    type === "INCOME"
                      ? "bg-emerald-600 text-white border-emerald-600"
                      : "bg-white text-slate-600 border-slate-200"
                  }`}
                >
                  Pemasukan
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setType("EXPENSE");
                    setCategory("Bahan Baku");
                  }}
                  className={`py-2.5 rounded-xl text-xs font-extrabold uppercase tracking-wider cursor-pointer border active:scale-95 transition-all ${
                    type === "EXPENSE"
                      ? "bg-rose-600 text-white border-rose-600"
                      : "bg-white text-slate-600 border-slate-200"
                  }`}
                >
                  Pengeluaran
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-1.5">
                    Kategori
                  </label>
                  <input
                    type="text"
                    required
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-semibold focus:ring-2 focus:ring-emerald-400 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-1.5">
                    Tanggal
                  </label>
                  <input
                    type="date"
                    required
                    value={recordDate}
                    onChange={(e) => setRecordDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-semibold focus:ring-2 focus:ring-emerald-400 outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-1.5">
                  Nominal (IDR)
                </label>
                <input
                  type="number"
                  min={1000}
                  required
                  value={amount}
                  onChange={(e) => setAmount(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-black focus:ring-2 focus:ring-emerald-400 outline-none"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-1.5">
                  Keterangan
                </label>
                <textarea
                  rows={2}
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Contoh: Beli kain combed 30s warna hitam 2 roll"
                  className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-semibold focus:ring-2 focus:ring-emerald-400 outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-emerald-600 text-white py-3 rounded-xl text-xs font-extrabold uppercase tracking-widest hover:bg-emerald-700 active:scale-95 transition-all cursor-pointer shadow-lg shadow-emerald-600/25"
              >
                Simpan Catatan
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
