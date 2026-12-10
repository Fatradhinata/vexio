"use client";

import Link from "next/link";
import {
  Coins,
  FileText,
  Package,
  Wallet,
  ArrowRight,
  PlusCircle,
  Receipt,
  Clock,
  ShieldCheck,
  Users,
  Store,
  Layers,
} from "lucide-react";
import { useVexio } from "@/lib/vexio-store";
import { formatDateShort, formatRupiah } from "@/lib/format";

export default function DashboardOverviewPage() {
    const {
    authUser,
    currentRole,
    activeConvectionId,
    convections,
    categories,
    products,
    orders,
    invoices,
    financialRecords,
  } = useVexio();

  const activeVendor = convections.find((c) => c.id === activeConvectionId);
  const displayName =
    authUser?.name ||
    (currentRole === "VENDOR"
      ? activeVendor?.shop_name || "Vendor Konveksi"
      : currentRole === "SUPER_ADMIN"
      ? "Super Admin"
      : "Customer");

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
  const totalReceivable = unpaidInvoices.reduce((acc, i) => acc + i.total_amount, 0);

  const quickActions = [
    { href: "/dashboard/catalog", label: "Tambah Produk", icon: PlusCircle },
    { href: "/dashboard/orders", label: "Kelola Invoice", icon: Receipt },
    { href: "/dashboard/finance", label: "Catat Kas", icon: Wallet },
  ];

  if (currentRole === "CUSTOMER") {
    const processingCount = scopedOrders.filter((o) => o.status === "PROCESSING").length;
    const completedCount = scopedOrders.filter((o) => o.status === "COMPLETED").length;

    return (
      <div className="space-y-8 pb-10">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">
              Ringkasan Pesanan Saya
            </h2>
            <p className="text-slate-500 text-sm mt-1">
              Halo <span className="font-bold text-sky-600">{displayName}</span>, pantau status
              pesanan dan tagihan invoice konveksi Anda di sini.
            </p>
          </div>
          <Link
            href="/#catalog"
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-sky-600 text-white rounded-xl text-xs font-bold hover:bg-sky-700 transition-colors self-start"
          >
            Pesan dari Katalog
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-xs">
            <p className="text-xs font-medium text-slate-500">Total Pesanan</p>
            <h4 className="text-2xl font-extrabold text-slate-900 mt-1 tabular-nums">
              {scopedOrders.length} Order
            </h4>
          </div>
          <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-xs">
            <p className="text-xs font-medium text-slate-500">Invoice Belum Lunas</p>
            <h4 className="text-2xl font-extrabold text-amber-600 mt-1 tabular-nums">
              {unpaidInvoices.length} Tagihan
            </h4>
          </div>
          <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-xs">
            <p className="text-xs font-medium text-slate-500">Sedang Diproses</p>
            <h4 className="text-2xl font-extrabold text-sky-600 mt-1 tabular-nums">
              {processingCount} Order
            </h4>
          </div>
          <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-xs">
            <p className="text-xs font-medium text-slate-500">Selesai</p>
            <h4 className="text-2xl font-extrabold text-emerald-600 mt-1 tabular-nums">
              {completedCount} Order
            </h4>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider">
              Invoice &amp; Pesanan Terbaru
            </h3>
            <Link href="/dashboard/orders" className="text-xs font-bold text-sky-600 hover:underline">
              Lihat Detail &amp; Upload Bukti
            </Link>
          </div>
          <div className="divide-y divide-slate-100">
            {scopedInvoices.slice(0, 5).map((inv) => {
              const vendor = convections.find((c) => c.id === inv.convection_id);
              return (
                <div key={inv.id} className="px-6 py-4 flex items-center justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-sm text-slate-900">{inv.invoice_number}</span>
                      <span className="px-2 py-0.5 rounded-md text-[10px] font-bold uppercase bg-slate-100 text-slate-700">
                        {inv.payment_status}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 mt-1">
                      {vendor?.shop_name} • {formatDateShort(inv.issued_at)}
                    </p>
                  </div>
                  <span className="font-extrabold text-sm text-slate-900 tabular-nums">
                    {formatRupiah(inv.total_amount)}
                  </span>
                </div>
              );
            })}
            {scopedInvoices.length === 0 && (
              <div className="p-8 text-center text-sm text-slate-500">
                Belum ada pesanan. Silakan pilih produk dari katalog untuk membuat pesanan pertama.
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (currentRole === "SUPER_ADMIN") {
    const verifiedVendors = convections.filter((c) => c.is_verified).length;
    const activeProductsCount = products.filter((p) => p.is_active).length;
    const processingOrdersCount = orders.filter((o) => o.status === "PROCESSING").length;

    const adminActions = [
      { href: "/dashboard/users", label: "Detail User", icon: Users },
      { href: "/dashboard/catalog", label: "Semua Katalog", icon: Package },
      { href: "/dashboard/admin", label: "Moderasi Vendor", icon: ShieldCheck },
      { href: "/dashboard/orders", label: "Semua Pesanan", icon: FileText },
    ];

    return (
      <div className="space-y-8 pb-10">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">
              Pusat Kendali Developer &amp; Super Admin
            </h2>
            <p className="text-slate-500 text-sm mt-1">
              Halo <span className="font-bold text-sky-600">{displayName}</span>, pantau seluruh
              pengguna, mitra konveksi, katalog produk, dan aktivitas pesanan platform Vexio.
            </p>
          </div>
          <span className="px-3.5 py-2 rounded-xl bg-slate-900 text-[#BDE0FF] text-xs font-extrabold uppercase tracking-wider w-fit">
            SUPER ADMIN
          </span>
        </div>

        <div className="flex flex-wrap gap-3">
          {adminActions.map((action) => (
            <Link
              key={action.href}
              href={action.href}
              className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-bold text-slate-700 shadow-xs hover:border-sky-300 hover:text-sky-600 hover:shadow-md transition-all"
            >
              <action.icon className="h-4 w-4" />
              <span>{action.label}</span>
            </Link>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Link
            href="/dashboard/admin"
            className="group bg-white border border-slate-100 rounded-2xl p-6 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] hover:shadow-md hover:border-sky-200 transition-all"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 rounded-xl bg-sky-50 text-sky-600">
                <Store className="h-6 w-6" />
              </div>
              <span className="text-[10px] font-bold text-slate-400 bg-slate-50 px-2 py-1 rounded">
                MITRA VENDOR
              </span>
            </div>
            <p className="text-xs font-medium text-slate-500">Total Konveksi</p>
            <h4 className="text-2xl font-extrabold text-slate-900 mt-1 tabular-nums">
              {convections.length} Mitra
            </h4>
            <p className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded w-fit mt-2">
              {verifiedVendors} Terverifikasi
            </p>
          </Link>

          <Link
            href="/dashboard/catalog"
            className="group bg-white border border-slate-100 rounded-2xl p-6 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] hover:shadow-md hover:border-sky-200 transition-all"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 rounded-xl bg-sky-50 text-sky-600">
                <Package className="h-6 w-6" />
              </div>
              <span className="text-[10px] font-bold text-slate-400 bg-slate-50 px-2 py-1 rounded">
                SEMUA KATALOG
              </span>
            </div>
            <p className="text-xs font-medium text-slate-500">Total Produk Katalog</p>
            <h4 className="text-2xl font-extrabold text-slate-900 mt-1 tabular-nums">
              {products.length} Produk
            </h4>
            <p className="text-xs font-semibold text-sky-600 bg-sky-50 px-2 py-0.5 rounded w-fit mt-2">
              {activeProductsCount} Aktif di Marketplace
            </p>
          </Link>

          <Link
            href="/dashboard/orders"
            className="group bg-white border border-slate-100 rounded-2xl p-6 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] hover:shadow-md hover:border-blue-200 transition-all"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 rounded-xl bg-blue-50 text-blue-600">
                <FileText className="h-6 w-6" />
              </div>
              <span className="text-[10px] font-bold text-slate-400 bg-slate-50 px-2 py-1 rounded">
                AKTIVITAS ORDER
              </span>
            </div>
            <p className="text-xs font-medium text-slate-500">Total Pesanan</p>
            <h4 className="text-2xl font-extrabold text-slate-900 mt-1 tabular-nums">
              {orders.length} Order
            </h4>
            <p className="text-xs font-semibold text-blue-600 bg-blue-50 px-2 py-0.5 rounded w-fit mt-2">
              {processingOrdersCount} Sedang Diproses
            </p>
          </Link>

          <Link
            href="/dashboard/users"
            className="group bg-white border border-slate-100 rounded-2xl p-6 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] hover:shadow-md hover:border-slate-300 transition-all"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 rounded-xl bg-slate-100 text-slate-700">
                <Layers className="h-6 w-6" />
              </div>
              <span className="text-[10px] font-bold text-slate-400 bg-slate-50 px-2 py-1 rounded">
                KATEGORI &amp; USER
              </span>
            </div>
            <p className="text-xs font-medium text-slate-500">Kategori Global</p>
            <h4 className="text-2xl font-extrabold text-slate-900 mt-1 tabular-nums">
              {categories.length} Kategori
            </h4>
            <p className="text-xs font-semibold text-slate-600 bg-slate-100 px-2 py-0.5 rounded w-fit mt-2">
              Lihat Detail Akun User
            </p>
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider">
                  Pesanan Terbaru Platform
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Ringkasan status pesanan lintas konveksi se-Indonesia.
                </p>
              </div>
              <Link href="/dashboard/orders" className="text-xs font-bold text-sky-600 hover:underline">
                Lihat Semua
              </Link>
            </div>
            <div className="divide-y divide-slate-100">
              {orders.slice(0, 5).map((ord) => {
                const vendor = convections.find((c) => c.id === ord.convection_id);
                return (
                  <div
                    key={ord.id}
                    className="px-6 py-4 flex items-center justify-between gap-3 hover:bg-slate-50/70 transition-colors"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-sm text-slate-900">{ord.order_code}</span>
                        <span className="px-2 py-0.5 rounded-md text-[10px] font-bold uppercase bg-sky-50 text-sky-700 border border-sky-200">
                          {ord.status}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 mt-1 truncate">
                        {ord.customer_name} • {vendor?.shop_name || "Vendor"}
                      </p>
                    </div>
                    <span className="text-xs font-semibold text-slate-500 shrink-0">
                      {formatDateShort(ord.created_at)}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider">
                  Mitra Konveksi Terdaftar
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Status verifikasi mitra dari berbagai daerah.
                </p>
              </div>
              <Link href="/dashboard/admin" className="text-xs font-bold text-sky-600 hover:underline">
                Moderasi
              </Link>
            </div>
            <div className="divide-y divide-slate-100">
              {convections.slice(0, 5).map((c) => (
                <div
                  key={c.id}
                  className="px-6 py-4 flex items-center justify-between gap-3 hover:bg-slate-50/70 transition-colors"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-slate-900 truncate">{c.shop_name}</p>
                    <p className="text-xs text-slate-500 truncate mt-0.5">
                      {c.city}, {c.province}
                    </p>
                  </div>
                  <span
                    className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase border shrink-0 ${
                      c.is_verified
                        ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                        : "bg-amber-50 text-amber-700 border-amber-200"
                    }`}
                  >
                    {c.is_verified ? "Aktif" : "Pending"}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-10">
      {/* 1. Konvexi Header Section */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">
            Pusat Kendali Operasional
          </h2>
          <p className="text-slate-500 text-sm mt-1">
            Halo <span className="font-bold text-sky-600">{displayName}</span>, berikut adalah
            ringkasan katalog, pesanan, invoice, dan keuangan konveksi Anda hari ini.
          </p>
        </div>

        <div className="flex items-center gap-1 bg-white border border-slate-200 rounded-xl p-1 shadow-xs w-fit">
          <span className="px-3 py-1.5 text-xs font-bold rounded-lg bg-sky-600 text-white shadow-sm">
            Bulan Ini
          </span>
          <span className="px-3 py-1.5 text-xs font-bold rounded-lg text-slate-500">
            {currentRole}
          </span>
        </div>
      </div>

      {/* 1b. Konvexi Quick Action Bar */}
      <div className="flex flex-wrap items-center gap-2">
        {quickActions.map((action) => (
          <Link
            key={action.href}
            href={action.href}
            className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-bold text-slate-700 shadow-xs hover:border-sky-300 hover:text-sky-600 hover:shadow-md transition-all"
          >
            <action.icon className="h-4 w-4" />
            <span>{action.label}</span>
          </Link>
        ))}
      </div>

      {/* 2. Konvexi Horizontal Pipeline Map (Blue Theme) */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <div className="h-2 w-2 rounded-full bg-sky-500 animate-pulse" />
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest">
            Alur Kerja Operasional Terpadu
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Card 1: Katalog */}
          <Link
            href="/dashboard/catalog"
            className="group relative bg-white border border-slate-100 rounded-2xl p-6 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] hover:shadow-md hover:border-sky-200 transition-all cursor-pointer"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 rounded-xl bg-sky-50 text-sky-600">
                <Package className="h-6 w-6" />
              </div>
              <span className="text-[10px] font-bold text-slate-400 bg-slate-50 px-2 py-1 rounded">
                ETALASE
              </span>
            </div>
            <div>
              <p className="text-xs font-medium text-slate-500">Katalog Produk</p>
              <h4 className="text-2xl font-extrabold text-slate-900 mt-1 tabular-nums">
                {scopedProducts.length} Produk
              </h4>
              <p className="text-xs font-semibold text-sky-600 bg-sky-50 px-2 py-0.5 rounded w-fit mt-2">
                {scopedProducts.filter((p) => p.is_active).length} Aktif di Marketplace
              </p>
            </div>
            <div className="border-t border-slate-100 mt-4 pt-3 text-right">
              <span className="text-xs font-bold text-sky-600 group-hover:text-sky-700 inline-flex items-center gap-1">
                <span>Kelola Katalog</span>
                <ArrowRight className="h-3 w-3" />
              </span>
            </div>
          </Link>

          {/* Card 2: Pesanan */}
          <Link
            href="/dashboard/orders"
            className="group relative bg-white border border-slate-100 rounded-2xl p-6 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] hover:shadow-md hover:border-blue-200 transition-all cursor-pointer"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 rounded-xl bg-blue-50 text-blue-600">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <span className="text-[10px] font-bold text-slate-400 bg-slate-50 px-2 py-1 rounded">
                PESANAN MASUK
              </span>
            </div>
            <div>
              <p className="text-xs font-medium text-slate-500">Total Pesanan</p>
              <h4 className="text-2xl font-extrabold text-slate-900 mt-1 tabular-nums">
                {scopedOrders.length} Order
              </h4>
              <p className="text-xs font-semibold text-blue-600 bg-blue-50 px-2 py-0.5 rounded w-fit mt-2">
                {scopedOrders.filter((o) => o.status === "PROCESSING").length} Sedang Diproses
              </p>
            </div>
            <div className="border-t border-slate-100 mt-4 pt-3 text-right">
              <span className="text-xs font-bold text-sky-600 group-hover:text-sky-700 inline-flex items-center gap-1">
                <span>Monitor Pesanan</span>
                <ArrowRight className="h-3 w-3" />
              </span>
            </div>
          </Link>

          {/* Card 3: Tagihan / Invoice */}
          <Link
            href="/dashboard/orders"
            className="group relative bg-white border border-slate-100 rounded-2xl p-6 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] hover:shadow-md hover:border-amber-200 transition-all cursor-pointer"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 rounded-xl bg-amber-50 text-amber-600">
                <FileText className="h-6 w-6" />
              </div>
              <span className="text-[10px] font-bold text-slate-400 bg-slate-50 px-2 py-1 rounded">
                PIUTANG USAHA
              </span>
            </div>
            <div>
              <p className="text-xs font-medium text-slate-500">Invoice Aktif</p>
              <h4 className="text-2xl font-extrabold text-slate-900 mt-1 tabular-nums">
                {unpaidInvoices.length} Invoice
              </h4>
              <p className="text-xs font-semibold text-rose-700 bg-rose-50 border border-rose-100 px-2 py-0.5 rounded w-fit mt-2 tabular-nums">
                Sisa Tagihan: {formatRupiah(totalReceivable)}
              </p>
            </div>
            <div className="border-t border-slate-100 mt-4 pt-3 text-right">
              <span className="text-xs font-bold text-sky-600 group-hover:text-sky-700 inline-flex items-center gap-1">
                <span>Kelola Invoice</span>
                <ArrowRight className="h-3 w-3" />
              </span>
            </div>
          </Link>

          {/* Card 4: Laba Bersih */}
          <Link
            href="/dashboard/finance"
            className="group relative bg-white border border-slate-100 rounded-2xl p-6 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] hover:shadow-md hover:border-emerald-200 transition-all cursor-pointer"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 rounded-xl bg-emerald-50 text-emerald-600">
                <Coins className="h-6 w-6" />
              </div>
              <span className="text-[10px] font-bold text-slate-400 bg-slate-50 px-2 py-1 rounded">
                PEMBUKUAN
              </span>
            </div>
            <div>
              <p className="text-xs font-medium text-slate-500">Laba Bersih</p>
              <h4 className="text-2xl font-extrabold text-slate-900 mt-1 tabular-nums">
                {formatRupiah(netProfit)}
              </h4>
              <p className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded w-fit mt-2 tabular-nums">
                Masuk: {formatRupiah(totalIncome)}
              </p>
            </div>
            <div className="border-t border-slate-100 mt-4 pt-3 text-right">
              <span className="text-xs font-bold text-sky-600 group-hover:text-sky-700 inline-flex items-center gap-1">
                <span>Buka Arus Kas</span>
                <ArrowRight className="h-3 w-3" />
              </span>
            </div>
          </Link>
        </div>
      </div>

      {/* 3. Two-Column Operational Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider">
                Invoice Terbaru
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Terbit otomatis saat customer checkout dari katalog.
              </p>
            </div>
            <Link href="/dashboard/orders" className="text-xs font-bold text-sky-600 hover:underline">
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
                      <span className="font-bold text-sm text-slate-900">
                        {inv.invoice_number}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded-md text-[10px] font-bold uppercase border ${
                          inv.payment_status === "PAID"
                            ? "bg-emerald-100 text-emerald-700 border-emerald-200"
                            : inv.payment_status === "WAITING_VERIFICATION"
                            ? "bg-sky-100 text-sky-700 border-sky-200"
                            : "bg-amber-100 text-amber-700 border-amber-200"
                        }`}
                      >
                        {inv.payment_status}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 mt-1 truncate flex items-center gap-1.5">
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

                  <span className="font-extrabold text-sm text-slate-900 tabular-nums shrink-0">
                    {formatRupiah(inv.total_amount)}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider">
                Mutasi Pembukuan
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Pemasukan invoice &amp; pengeluaran operasional.
              </p>
            </div>
            <Link href="/dashboard/finance" className="text-xs font-bold text-sky-600 hover:underline">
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
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-800 truncate">
                    {rec.category}
                  </p>
                  <p className="text-xs text-slate-500 truncate mt-0.5">{rec.description}</p>
                </div>
                <span
                  className={`font-extrabold text-sm tabular-nums shrink-0 ${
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
