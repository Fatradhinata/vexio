"use client";

import Link from "next/link";
import {
  TrendingUp,
  TrendingDown,
  Wallet,
  FileText,
  Package,
  ArrowRight,
  Clock,
} from "lucide-react";
import { useVexio } from "@/lib/vexio-store";
import { formatDateShort, formatRupiah } from "@/lib/format";

export default function DashboardOverviewPage() {
  const {
    currentRole,
    activeConvectionId,
    convections,
    products,
    orders,
    invoices,
    financialRecords,
  } = useVexio();

  const scopedOrders =
    currentRole === "VENDOR"
      ? orders.filter((o) => o.convection_id === activeConvectionId)
      : orders;

  const scopedInvoices =
    currentRole === "VENDOR"
      ? invoices.filter((i) => i.convection_id === activeConvectionId)
      : invoices;

  const scopedFinance =
    currentRole === "VENDOR"
      ? financialRecords.filter((f) => f.convection_id === activeConvectionId)
      : financialRecords;

  const scopedProducts =
    currentRole === "VENDOR"
      ? products.filter((p) => p.convection_id === activeConvectionId)
      : products;

  const totalIncome = scopedFinance
    .filter((f) => f.type === "INCOME")
    .reduce((acc, f) => acc + f.amount, 0);

  const totalExpense = scopedFinance
    .filter((f) => f.type === "EXPENSE")
    .reduce((acc, f) => acc + f.amount, 0);

  const netProfit = totalIncome - totalExpense;
  const unpaidInvoices = scopedInvoices.filter((i) => i.payment_status !== "PAID");

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-terra-blue-dark">
            Dashboard {currentRole === "SUPER_ADMIN" ? "Platform" : currentRole}
          </p>
          <h2 className="font-display font-black text-2xl sm:text-3xl uppercase tracking-tight text-terra-black mt-1">
            Ringkasan Operasional
          </h2>
        </div>

        <Link
          href="/dashboard/orders"
          className="inline-flex items-center gap-2 bg-terra-black text-white px-5 py-3 rounded-full text-xs font-bold uppercase tracking-wider hover:bg-terra-blue hover:text-terra-black transition-colors self-start"
        >
          Kelola Pesanan &amp; Invoice
          <ArrowRight size={14} />
        </Link>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="rounded-3xl bg-terra-blue border border-terra-black/15 p-6">
          <div className="flex items-center justify-between text-terra-black/75">
            <span className="text-xs font-bold uppercase tracking-wider">Laba Bersih</span>
            <Wallet size={18} />
          </div>
          <p className="font-display font-black text-2xl text-terra-black mt-3">
            {formatRupiah(netProfit)}
          </p>
          <p className="text-xs font-semibold text-terra-black/70 mt-1">
            Pemasukan dikurangi pengeluaran
          </p>
        </div>

        <div className="rounded-3xl bg-white border border-terra-black/10 p-6">
          <div className="flex items-center justify-between text-emerald-700">
            <span className="text-xs font-bold uppercase tracking-wider">Total Pemasukan</span>
            <TrendingUp size={18} />
          </div>
          <p className="font-display font-black text-2xl text-terra-black mt-3">
            {formatRupiah(totalIncome)}
          </p>
          <p className="text-xs text-terra-black/60 mt-1">Dari invoice lunas &amp; manual</p>
        </div>

        <div className="rounded-3xl bg-white border border-terra-black/10 p-6">
          <div className="flex items-center justify-between text-rose-600">
            <span className="text-xs font-bold uppercase tracking-wider">Total Pengeluaran</span>
            <TrendingDown size={18} />
          </div>
          <p className="font-display font-black text-2xl text-terra-black mt-3">
            {formatRupiah(totalExpense)}
          </p>
          <p className="text-xs text-terra-black/60 mt-1">Bahan baku &amp; operasional</p>
        </div>

        <div className="rounded-3xl bg-white border border-terra-black/10 p-6">
          <div className="flex items-center justify-between text-terra-black/70">
            <span className="text-xs font-bold uppercase tracking-wider">Invoice Menunggu</span>
            <FileText size={18} />
          </div>
          <p className="font-display font-black text-2xl text-terra-black mt-3">
            {unpaidInvoices.length} Tagihan
          </p>
          <p className="text-xs text-terra-black/60 mt-1">
            Total {scopedOrders.length} pesanan • {scopedProducts.length} produk
          </p>
        </div>
      </div>

      {/* Recent Auto-Generated Invoices */}
      <div className="rounded-3xl bg-white border border-terra-black/10 overflow-hidden">
        <div className="px-6 py-5 border-b border-terra-black/10 flex items-center justify-between">
          <div>
            <h3 className="font-display font-bold text-base uppercase tracking-tight text-terra-black">
              Invoice Terbaru (Auto-Generated)
            </h3>
            <p className="text-xs text-terra-black/60 mt-0.5">
              Terbit otomatis setiap kali customer checkout dari katalog.
            </p>
          </div>
          <Link
            href="/dashboard/orders"
            className="text-xs font-bold uppercase tracking-wider text-terra-black hover:underline"
          >
            Lihat Semua
          </Link>
        </div>

        <div className="divide-y divide-terra-black/8">
          {scopedInvoices.slice(0, 5).map((inv) => {
            const order = orders.find((o) => o.id === inv.order_id);
            const vendor = convections.find((c) => c.id === inv.convection_id);
            return (
              <div
                key={inv.id}
                className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-50 transition-colors"
              >
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2.5">
                    <span className="font-display font-bold text-sm text-terra-black">
                      {inv.invoice_number}
                    </span>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase ${
                        inv.payment_status === "PAID"
                          ? "bg-emerald-100 text-emerald-800"
                          : inv.payment_status === "WAITING_VERIFICATION"
                          ? "bg-terra-blue text-terra-black"
                          : "bg-amber-100 text-amber-800"
                      }`}
                    >
                      {inv.payment_status}
                    </span>
                  </div>
                  <p className="text-xs text-terra-black/65 flex items-center gap-2">
                    <span>{order?.customer_name || "Customer"}</span>
                    <span>•</span>
                    <span>{vendor?.shop_name}</span>
                    <span>•</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock size={11} />
                      {formatDateShort(inv.issued_at)}
                    </span>
                  </p>
                </div>

                <div className="flex items-center gap-4">
                  <span className="font-display font-black text-base text-terra-black">
                    {formatRupiah(inv.total_amount)}
                  </span>
                </div>
              </div>
            );
          })}

          {scopedInvoices.length === 0 && (
            <div className="p-8 text-center text-sm text-terra-black/60 flex flex-col items-center gap-2">
              <Package size={24} className="text-terra-black/30" />
              Belum ada invoice untuk toko ini.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
