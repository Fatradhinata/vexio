"use client";

import { useState } from "react";
import { Plus, TrendingUp, TrendingDown, Wallet, X } from "lucide-react";
import { useVexio } from "@/lib/vexio-store";
import { formatRupiah } from "@/lib/format";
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

  const scopedRecords = (
    currentRole === "VENDOR"
      ? financialRecords.filter((f) => f.convection_id === activeConvectionId)
      : financialRecords
  ).filter((f) => (filterType === "ALL" ? true : f.type === filterType));

  const allScoped =
    currentRole === "VENDOR"
      ? financialRecords.filter((f) => f.convection_id === activeConvectionId)
      : financialRecords;

  const totalIncome = allScoped
    .filter((f) => f.type === "INCOME")
    .reduce((sum, f) => sum + f.amount, 0);

  const totalExpense = allScoped
    .filter((f) => f.type === "EXPENSE")
    .reduce((sum, f) => sum + f.amount, 0);

  const netProfit = totalIncome - totalExpense;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!description.trim() || amount <= 0) return;
    addFinancialRecord({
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
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-terra-blue-dark">
            Keuangan Sederhana
          </p>
          <h2 className="font-display font-black text-2xl uppercase tracking-tight text-terra-black mt-1">
            Pembukuan Konveksi
          </h2>
        </div>

        <button
          type="button"
          onClick={() => setIsModalOpen(true)}
          className="inline-flex items-center gap-2 bg-terra-black text-white px-5 py-3 rounded-full text-xs font-bold uppercase tracking-wider hover:bg-terra-blue hover:text-terra-black transition-colors cursor-pointer self-start"
        >
          <Plus size={15} />
          Catat Transaksi
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="rounded-3xl bg-white border border-terra-black/10 p-6">
          <div className="flex items-center justify-between text-emerald-700">
            <span className="text-xs font-bold uppercase tracking-wider">Pemasukan</span>
            <TrendingUp size={18} />
          </div>
          <p className="font-display font-black text-2xl text-terra-black mt-2">
            {formatRupiah(totalIncome)}
          </p>
        </div>

        <div className="rounded-3xl bg-white border border-terra-black/10 p-6">
          <div className="flex items-center justify-between text-rose-600">
            <span className="text-xs font-bold uppercase tracking-wider">Pengeluaran</span>
            <TrendingDown size={18} />
          </div>
          <p className="font-display font-black text-2xl text-terra-black mt-2">
            {formatRupiah(totalExpense)}
          </p>
        </div>

        <div className="rounded-3xl bg-terra-blue border border-terra-black/15 p-6">
          <div className="flex items-center justify-between text-terra-black">
            <span className="text-xs font-bold uppercase tracking-wider">Laba Bersih</span>
            <Wallet size={18} />
          </div>
          <p className="font-display font-black text-2xl text-terra-black mt-2">
            {formatRupiah(netProfit)}
          </p>
        </div>
      </div>

      {/* Filter Pills */}
      <div className="flex gap-2">
        {(["ALL", "INCOME", "EXPENSE"] as const).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setFilterType(t)}
            className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider cursor-pointer transition-colors ${
              filterType === t
                ? "bg-terra-black text-white"
                : "bg-white border border-terra-black/15 text-terra-black/70 hover:bg-terra-blue/30"
            }`}
          >
            {t === "ALL" ? "Semua" : t === "INCOME" ? "Pemasukan" : "Pengeluaran"}
          </button>
        ))}
      </div>

      {/* Mutasi Table */}
      <div className="rounded-3xl bg-white border border-terra-black/10 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-terra-black text-white text-[11px] font-bold uppercase tracking-wider">
                <th className="py-3.5 px-5">Tanggal</th>
                <th className="py-3.5 px-5">Tipe</th>
                <th className="py-3.5 px-5">Kategori</th>
                <th className="py-3.5 px-5">Keterangan</th>
                <th className="py-3.5 px-5 text-right">Nominal</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-terra-black/8 text-sm">
              {scopedRecords.map((rec) => (
                <tr key={rec.id} className="hover:bg-slate-50">
                  <td className="py-3.5 px-5 font-medium text-terra-black/75 whitespace-nowrap">
                    {rec.record_date}
                  </td>
                  <td className="py-3.5 px-5">
                    <span
                      className={`px-2.5 py-1 rounded-full text-[11px] font-bold uppercase ${
                        rec.type === "INCOME"
                          ? "bg-emerald-100 text-emerald-800"
                          : "bg-rose-100 text-rose-800"
                      }`}
                    >
                      {rec.type}
                    </span>
                  </td>
                  <td className="py-3.5 px-5 font-semibold text-terra-black">{rec.category}</td>
                  <td className="py-3.5 px-5 text-terra-black/75">
                    {rec.description}
                    {rec.invoice_id && (
                      <span className="ml-2 px-2 py-0.5 rounded-full bg-terra-blue/50 text-terra-black text-[10px] font-bold uppercase">
                        Auto Invoice
                      </span>
                    )}
                  </td>
                  <td
                    className={`py-3.5 px-5 text-right font-display font-bold whitespace-nowrap ${
                      rec.type === "INCOME" ? "text-emerald-700" : "text-rose-600"
                    }`}
                  >
                    {rec.type === "INCOME" ? "+" : "-"} {formatRupiah(rec.amount)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Transaction Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-terra-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border border-terra-black/15 w-full max-w-md overflow-hidden shadow-2xl">
            <div className="bg-terra-blue px-6 py-4 flex items-center justify-between border-b border-terra-black/10">
              <h3 className="font-display font-black text-base uppercase text-terra-black">
                Catat Pembukuan
              </h3>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="p-1.5 rounded-full bg-white/70 hover:bg-white cursor-pointer"
              >
                <X size={16} />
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
                  className={`py-2.5 rounded-full text-xs font-bold uppercase tracking-wider cursor-pointer border ${
                    type === "INCOME"
                      ? "bg-terra-black text-terra-blue border-terra-black"
                      : "bg-white text-terra-black/70 border-terra-black/15"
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
                  className={`py-2.5 rounded-full text-xs font-bold uppercase tracking-wider cursor-pointer border ${
                    type === "EXPENSE"
                      ? "bg-terra-black text-terra-blue border-terra-black"
                      : "bg-white text-terra-black/70 border-terra-black/15"
                  }`}
                >
                  Pengeluaran
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-terra-black/70 mb-1.5">
                    Kategori
                  </label>
                  <input
                    type="text"
                    required
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-terra-black/20 text-sm focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-terra-black/70 mb-1.5">
                    Tanggal
                  </label>
                  <input
                    type="date"
                    required
                    value={recordDate}
                    onChange={(e) => setRecordDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-terra-black/20 text-sm focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-terra-black/70 mb-1.5">
                  Nominal (IDR)
                </label>
                <input
                  type="number"
                  min={1000}
                  required
                  value={amount}
                  onChange={(e) => setAmount(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-terra-black/20 text-sm font-bold focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-terra-black/70 mb-1.5">
                  Keterangan
                </label>
                <textarea
                  rows={2}
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Contoh: Beli kain combed 30s warna hitam 2 roll"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-terra-black/20 text-sm focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-terra-black text-white py-3.5 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-terra-blue hover:text-terra-black border border-terra-black transition-colors cursor-pointer"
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
