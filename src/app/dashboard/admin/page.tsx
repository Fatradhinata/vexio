"use client";

import { motion } from "framer-motion";
import { MapPin, ShieldCheck, ShieldAlert, Store } from "lucide-react";
import { useVexio } from "@/lib/vexio-store";
import { PageHeaderBanner } from "@/components/ui/PageHeaderBanner";
import { StatsCard } from "@/components/ui/StatsCard";
import { SectionHeader } from "@/components/ui/SectionHeader";

export default function SuperAdminPage() {
  const { convections, products, orders, toggleConvectionVerified } = useVexio();

  const verifiedCount = convections.filter((c) => c.is_verified).length;
  const pendingCount = convections.length - verifiedCount;

  return (
    <div className="space-y-5 pb-10">
      <PageHeaderBanner
        icon={ShieldCheck}
        title="Moderasi Vendor Se-Indonesia"
        badgeText="Super Admin"
        description="Verifikasi dan kelola mitra konveksi dari seluruh Indonesia agar tampil terpercaya di katalog publik Vexio."
        variant="terra"
      />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatsCard
          label="Total Vendor Terdaftar"
          value={`${convections.length} Mitra`}
          Icon={Store}
          color="text-[#57B0FF]"
          bgColor="bg-[#BDE0FF]/40"
          iconBg="bg-[#BDE0FF]"
        />
        <StatsCard
          label="Sudah Terverifikasi"
          value={`${verifiedCount} Aktif`}
          Icon={ShieldCheck}
          color="text-emerald-600"
          bgColor="bg-emerald-50"
          iconBg="bg-emerald-200"
        />
        <StatsCard
          label="Menunggu Verifikasi"
          value={`${pendingCount} Vendor`}
          Icon={ShieldAlert}
          color="text-amber-600"
          bgColor="bg-amber-50"
          iconBg="bg-amber-200"
          alert={pendingCount > 0}
        />
      </div>

      <SectionHeader icon={Store} title="Daftar Konveksi Nasional" />

      <div className="grid grid-cols-1 gap-4">
        {convections.map((conv, idx) => {
          const productCount = products.filter((p) => p.convection_id === conv.id).length;
          const orderCount = orders.filter((o) => o.convection_id === conv.id).length;

          return (
            <motion.div
              key={conv.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2, delay: idx * 0.04 }}
              className="rounded-2xl bg-white border border-slate-200 p-5 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h3 className="font-display font-black text-base text-slate-900">
                    {conv.shop_name}
                  </h3>
                  <span
                    className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md text-[10px] font-black uppercase border ${
                      conv.is_verified
                        ? "bg-emerald-100 text-emerald-700 border-emerald-200"
                        : "bg-amber-100 text-amber-700 border-amber-200"
                    }`}
                  >
                    {conv.is_verified ? (
                      <ShieldCheck className="w-3 h-3" />
                    ) : (
                      <ShieldAlert className="w-3 h-3" />
                    )}
                    {conv.is_verified ? "Verified" : "Pending"}
                  </span>
                </div>

                <p className="text-xs font-bold text-slate-600 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#57B0FF]" />
                  {conv.city}, {conv.province} • {conv.address}
                </p>

                <p className="text-xs font-medium text-slate-400">
                  Rekening: {conv.bank_account} • {productCount} Produk • {orderCount} Pesanan
                </p>
              </div>

              <button
                type="button"
                onClick={() => toggleConvectionVerified(conv.id)}
                className={`px-5 py-2.5 rounded-xl text-xs font-extrabold uppercase tracking-wider active:scale-95 transition-all cursor-pointer shrink-0 ${
                  conv.is_verified
                    ? "bg-slate-100 text-slate-700 hover:bg-rose-50 hover:text-rose-700"
                    : "bg-[#1A1A1A] text-[#BDE0FF] hover:bg-[#57B0FF] hover:text-white shadow-sm"
                }`}
              >
                {conv.is_verified ? "Cabut Verifikasi" : "Verifikasi Vendor"}
              </button>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
