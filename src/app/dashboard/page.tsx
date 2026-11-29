"use client";

import Link from "next/link";
import {
  TrendingUp,
  TrendingDown,
  Wallet,
  FileText,
  Package,
  PlusCircle,
  Receipt,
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

  const activeVendor = convections.find((c) => c.id === activeConvectionId);
  const displayName =
    currentRole === "VENDOR"
      ? activeVendor?.shop_name || "Vendor Konveksi"
      : currentRole === "SUPER_ADMIN"
      ? "Super Admin"
      : "Andi Pratama";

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

  const quickActions = [
    { href: "/dashboard/catalog", label: "Tambah Produk", icon: PlusCircle },
    { href: "/dashboard/orders", label: "Cek Invoice", icon: Receipt },
    { href: "/dashboard/finance", label: "Catat Kas", icon: Wallet },
  ];

  return (
    <div className="space-y-8 pb-10">
      {/* 1. Konvexi-style Command Center Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-display font-bold text-2xl tracking-tight text-terra-black">
            Pusat Kendali Operasional
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Halo <span className="font-bold text-terra-blue-dark">{displayName}</span>, berikut
            ringkasan katalog, pesanan, invoice otomatis, dan keuangan usaha konveksi Anda.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {quickActions.map((act) => {
            const Icon = act.icon;
            return (
              <Link
                key={act.href}
                href={act.href}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 bg-white hover:bg-terra-blue/35 text-xs font-bold text-terra-black shadow-xs transition-colors"
              >
                <Icon size={14} className="text-terra-blue-dark" />
                {act.label}
              </Link>
            );
          })}
        </div>
      </div>

      {/* 2. 4-Column KPI Bento Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="rounded-2xl bg-white border border-slate-200 p-6 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Laba Bersih
            </span>
            <div className="h-9 w-9 rounded-xl bg-terra-blue/40 text-terra-black flex items-center justify-center">
              <Wallet size={18} />
            </div>
          </div>
          <p className="font-display font-black text-2xl text-terra-black mt-3">
            {formatRupiah(netProfit)}
          </p>
          <p className="text-xs text-slate-500 mt-1">Pemasukan dikurangi pengeluaran</p>
        </div>

        <div className="rounded-2xl bg-white border border-slate-200 p-6 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Total Pemasukan
            </span>
            <div className="h-9 w-9 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
              <TrendingUp size={18} />
            </div>
          </div>
          <p className="font-display font-black text-2xl text-terra-black mt-3">
            {formatRupiah(totalIncome)}
          </p>
          <p className="text-xs text-slate-500 mt-1">Dari invoice lunas &amp; manual</p>
        </div>

        <div className="rounded-2xl bg-white border border-slate-200 p-6 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Total Pengeluaran
            </span>
            <div className="h-9 w-9 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center">
              <TrendingDown size={18} />
            </div>
          </div>
          <p className="font-display font-black text-2xl text-terra-black mt-3">
            {formatRupiah(totalExpense)}
          </p>
          <p className="text-xs text-slate-500 mt-1">Bahan baku &amp; operasional</p>
        </div>

        <div className="rounded-2xl bg-white border border-slate-200 p-6 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Tagihan Berjalan
            </span>
            <div className="h-9 w-9 rounded-xl bg-terra-black text-terra-blue flex items-center justify-center">
              <FileText size={18} />
            </div>
          </div>
          <p className="font-display font-black text-2xl text-terra-black mt-3">
            {unpaidInvoices.length} Invoice
          </p>
          <p className="text-xs text-slate-500 mt-1">
            {scopedOrders.length} pesanan • {scopedProducts.length} produk katalog
          </p>
        </div>
      </div>

      {/* 3. Two-Column Operational Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Recent Auto-Generated Invoices */}
        <div className="lg:col-span-7 rounded-2xl bg-white border border-slate-200 shadow-xs overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
            <div>
              <h3 className="font-display font-bold text-sm uppercase tracking-tight text-terra-black">
                Invoice Terbaru (Auto-Generated)
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Terbit otomatis saat customer checkout dari katalog.
              </p>
            </div>
            <Link
              href="/dashboard/orders"
              className="text-xs font-bold text-terra-blue-dark hover:underline"
            >
              Lihat Semua
            </Link>
          </div>

          <div className="divide-y divide-slate-100">
            {scopedInvoices.slice(0, 5).map((inv) => {
              const order = orders.find((o) => o.id === inv.order_id);
              const vendor = convections.find((c) => c.id === inv.convection_id);
              return (
                <div
                  key={inv.id}
                  className="px-6 py-4 flex items-center justify-between gap-3 hover:bg-slate-50/70 transition-colors"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-display font-bold text-sm text-terra-black">
                        {inv.invoice_number}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                          inv.payment_status === "PAID"
                            ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                            : inv.payment_status === "WAITING_VERIFICATION"
                            ? "bg-terra-blue/50 text-terra-black"
                            : "bg-amber-50 text-amber-700 border border-amber-200"
                        }`}
                      >
                        {inv.payment_status}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 mt-0.5 truncate flex items-center gap-1.5">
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

                  <span className="font-display font-bold text-sm text-terra-black shrink-0">
                    {formatRupiah(inv.total_amount)}
                  </span>
                </div>
              );
            })}

            {scopedInvoices.length === 0 && (
              <div className="p-8 text-center text-sm text-slate-500 flex flex-col items-center gap-2">
                <Package size={22} className="text-slate-300" />
                Belum ada invoice untuk toko ini.
              </div>
            )}
          </div>
        </div>

        {/* Right: Recent Bookkeeping Records */}
        <div className="lg:col-span-5 rounded-2xl bg-white border border-slate-200 shadow-xs overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
            <div>
              <h3 className="font-display font-bold text-sm uppercase tracking-tight text-terra-black">
                Mutasi Pembukuan
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Pemasukan invoice &amp; pengeluaran operasional.
              </p>
            </div>
            <Link
              href="/dashboard/finance"
              className="text-xs font-bold text-terra-blue-dark hover:underline"
            >
              Kelola Kas
            </Link>
          </div>

          <div className="divide-y divide-slate-100">
            {scopedFinance.slice(0, 5).map((rec) => (
              <div
                key={rec.id}
                className="px-6 py-4 flex items-center justify-between gap-3 hover:bg-slate-50/70 transition-colors"
              >
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-terra-black truncate">
                    {rec.category}
                  </p>
                  <p className="text-xs text-slate-500 truncate mt-0.5">{rec.description}</p>
                </div>
                <span
                  className={`font-display font-bold text-sm shrink-0 ${
                    rec.type === "INCOME" ? "text-emerald-700" : "text-rose-600"
                  }`}
                >
                  {rec.type === "INCOME" ? "+" : "-"} {formatRupiah(rec.amount)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
