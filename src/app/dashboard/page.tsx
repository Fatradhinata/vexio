"use client";

import Link from "next/link";
import {
  LayoutDashboard,
  TrendingUp,
  TrendingDown,
  Wallet,
  FileText,
  Package,
  PlusCircle,
  Receipt,
  Clock,
  ArrowRight,
} from "lucide-react";
import { useVexio } from "@/lib/vexio-store";
import { formatDateShort, formatRupiah } from "@/lib/format";
import { PageHeaderBanner } from "@/components/ui/PageHeaderBanner";
import { StatsCard } from "@/components/ui/StatsCard";
import { SectionHeader } from "@/components/ui/SectionHeader";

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

  return (
    <div className="space-y-5 pb-10">
      <PageHeaderBanner
        icon={LayoutDashboard}
        title="Pusat Kendali Operasional"
        badgeText={currentRole}
        description={`Halo ${displayName}, berikut ringkasan katalog, pesanan, invoice otomatis, dan keuangan usaha konveksi Anda.`}
        variant="terra"
        actionButton={
          <div className="flex flex-wrap items-center gap-2">
            <Link
              href="/dashboard/catalog"
              className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 border border-white/20 px-4 py-2.5 text-xs font-extrabold text-white hover:bg-white/20 active:scale-95 transition-all"
            >
              <PlusCircle className="w-4 h-4" />
              Tambah Produk
            </Link>
            <Link
              href="/dashboard/orders"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#BDE0FF] px-4 py-2.5 text-xs font-extrabold text-[#1A1A1A] hover:bg-white active:scale-95 transition-all shadow-lg"
            >
              <Receipt className="w-4 h-4" />
              Kelola Invoice
            </Link>
          </div>
        }
      />

      {/* 4-Column StatsCard Grid (style_vexio.md §3) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatsCard
          label="Laba Bersih"
          value={formatRupiah(netProfit)}
          sub="Pemasukan dikurangi pengeluaran"
          Icon={Wallet}
          color="text-[#57B0FF]"
          bgColor="bg-[#BDE0FF]/35"
          iconBg="bg-[#BDE0FF]"
          trend={netProfit >= 0 ? "Saldo Positif" : "Defisit"}
          trendDirection={netProfit >= 0 ? "up" : "down"}
        />

        <StatsCard
          label="Total Pemasukan"
          value={formatRupiah(totalIncome)}
          sub="Invoice lunas & kas masuk"
          Icon={TrendingUp}
          color="text-emerald-600"
          bgColor="bg-emerald-50"
          iconBg="bg-emerald-200"
          trend="Otomatis dari PAID"
          trendDirection="up"
        />

        <StatsCard
          label="Total Pengeluaran"
          value={formatRupiah(totalExpense)}
          sub="Bahan baku & operasional"
          Icon={TrendingDown}
          color="text-rose-600"
          bgColor="bg-rose-50"
          iconBg="bg-rose-200"
          trend="Tercatat manual"
          trendDirection="down"
        />

        <StatsCard
          label="Tagihan Tertunda"
          value={`${unpaidInvoices.length} Invoice`}
          sub={`${scopedOrders.length} pesanan • ${scopedProducts.length} produk`}
          Icon={FileText}
          color={unpaidInvoices.length > 0 ? "text-red-600" : "text-slate-600"}
          bgColor="bg-amber-50"
          iconBg="bg-red-200"
          alert={unpaidInvoices.length > 0}
        />
      </div>

      {/* Section: Two-Column Operational Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 pt-1">
        <div className="lg:col-span-7 space-y-3">
          <div className="flex items-center justify-between">
            <SectionHeader icon={FileText} title="Invoice Otomatis Terbaru" />
            <Link
              href="/dashboard/orders"
              className="inline-flex items-center gap-1 text-xs font-extrabold text-[#1A1A1A] hover:text-[#57B0FF] transition-colors"
            >
              Lihat Semua
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden divide-y divide-slate-100">
            {scopedInvoices.slice(0, 5).map((inv) => {
              const order = orders.find((o) => o.id === inv.order_id);
              const vendor = convections.find((c) => c.id === inv.convection_id);
              return (
                <div
                  key={inv.id}
                  className="px-5 py-4 flex items-center justify-between gap-3 hover:bg-slate-50/80 transition-colors"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-display font-black text-sm text-slate-900">
                        {inv.invoice_number}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded-md text-[10px] font-black uppercase tracking-wider border ${
                          inv.payment_status === "PAID"
                            ? "bg-emerald-100 text-emerald-700 border-emerald-200"
                            : inv.payment_status === "WAITING_VERIFICATION"
                            ? "bg-blue-100 text-blue-700 border-blue-200"
                            : "bg-amber-100 text-amber-700 border-amber-200"
                        }`}
                      >
                        {inv.payment_status}
                      </span>
                    </div>
                    <p className="text-xs font-semibold text-slate-500 mt-1 truncate flex items-center gap-1.5">
                      <span>{order?.customer_name || "Customer"}</span>
                      <span>•</span>
                      <span>{vendor?.shop_name}</span>
                      <span>•</span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {formatDateShort(inv.issued_at)}
                      </span>
                    </p>
                  </div>

                  <span className="font-display font-black text-sm text-slate-900 tabular-nums shrink-0">
                    {formatRupiah(inv.total_amount)}
                  </span>
                </div>
              );
            })}

            {scopedInvoices.length === 0 && (
              <div className="p-8 text-center text-sm font-semibold text-slate-500 flex flex-col items-center gap-2">
                <Package className="w-6 h-6 text-slate-300" />
                Belum ada invoice untuk toko ini.
              </div>
            )}
          </div>
        </div>

        <div className="lg:col-span-5 space-y-3">
          <div className="flex items-center justify-between">
            <SectionHeader
              icon={Wallet}
              title="Arus Kas Terakhir"
              accentClass="bg-emerald-100 text-emerald-700"
            />
            <Link
              href="/dashboard/finance"
              className="inline-flex items-center gap-1 text-xs font-extrabold text-[#1A1A1A] hover:text-emerald-700 transition-colors"
            >
              Buka Pembukuan
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden divide-y divide-slate-100">
            {scopedFinance.slice(0, 5).map((rec) => (
              <div
                key={rec.id}
                className="px-5 py-4 flex items-center justify-between gap-3 hover:bg-slate-50/80 transition-colors"
              >
                <div className="min-w-0">
                  <p className="text-xs font-black uppercase tracking-wider text-slate-800 truncate">
                    {rec.category}
                  </p>
                  <p className="text-xs font-medium text-slate-500 truncate mt-0.5">
                    {rec.description}
                  </p>
                </div>
                <span
                  className={`font-display font-black text-sm tabular-nums shrink-0 ${
                    rec.type === "INCOME" ? "text-emerald-600" : "text-rose-500"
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
