"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, ShieldCheck, ShieldAlert, Store, Layers, Plus, Trash2 } from "lucide-react";
import { useVexio } from "@/lib/vexio-store";
import { PageHeaderBanner } from "@/components/ui/PageHeaderBanner";
import { StatsCard } from "@/components/ui/StatsCard";
import { SectionHeader } from "@/components/ui/SectionHeader";

export default function SuperAdminPage() {
  const {
    convections,
    products,
    orders,
    categories,
    toggleConvectionVerified,
    addCategory,
    deleteCategory,
  } = useVexio();

  const [newCategoryName, setNewCategoryName] = useState("");
  const [catError, setCatError] = useState("");

  const verifiedCount = convections.filter((c) => c.is_verified).length;
  const pendingCount = convections.length - verifiedCount;

  const handleAddCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    setCatError("");
    if (!newCategoryName.trim()) return;
    const ok = await addCategory(newCategoryName.trim());
    if (ok) {
      setNewCategoryName("");
    } else {
      setCatError("Gagal menambah kategori (mungkin slug sudah ada).");
    }
  };

  const handleDeleteCategory = async (id: string) => {
    setCatError("");
    const ok = await deleteCategory(id);
    if (!ok) {
      setCatError("Kategori tidak bisa dihapus karena masih dipakai oleh produk.");
    }
  };

  return (
    <div className="space-y-6 pb-10">
      <PageHeaderBanner
        icon={ShieldCheck}
        title="Moderasi Vendor Se-Indonesia"
        badgeText="Super Admin"
        description="Verifikasi mitra konveksi dari seluruh Indonesia dan kelola kategori produk global platform Vexio."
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

      {/* Kelola Kategori Global */}
      <div className="space-y-3">
        <SectionHeader
          icon={Layers}
          title="Kelola Kategori Global"
          accentClass="bg-sky-100 text-sky-700"
        />

        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
          <form onSubmit={handleAddCategory} className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              value={newCategoryName}
              onChange={(e) => setNewCategoryName(e.target.value)}
              placeholder="Nama kategori baru (misal: Wearpack & Seragam)"
              className="flex-1 px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-semibold focus:ring-2 focus:ring-sky-400 outline-none"
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-xl bg-sky-600 text-white text-xs font-extrabold uppercase tracking-wider hover:bg-sky-700 active:scale-95 transition-all cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              Tambah Kategori
            </button>
          </form>

          {catError && <p className="text-xs font-bold text-rose-600">{catError}</p>}

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <div
                key={cat.id}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-bold text-slate-800"
              >
                <span>{cat.name}</span>
                <span className="text-[10px] font-medium text-slate-400">({cat.slug})</span>
                <button
                  type="button"
                  onClick={() => handleDeleteCategory(cat.id)}
                  className="text-slate-400 hover:text-rose-600 transition-colors cursor-pointer"
                  aria-label={`Hapus kategori ${cat.name}`}
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Daftar Vendor */}
      <div className="space-y-3">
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
                    <h3 className="font-black text-base text-slate-900">{conv.shop_name}</h3>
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
    </div>
  );
}
