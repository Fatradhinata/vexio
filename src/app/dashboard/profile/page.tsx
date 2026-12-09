"use client";

import { useEffect, useState } from "react";
import { Store, Save, CheckCircle2 } from "lucide-react";
import { useVexio } from "@/lib/vexio-store";
import { PageHeaderBanner } from "@/components/ui/PageHeaderBanner";
import { SectionHeader } from "@/components/ui/SectionHeader";

export default function VendorProfilePage() {
  const { activeConvectionId, convections, updateConvectionProfile } = useVexio();
  const activeVendor = convections.find((c) => c.id === activeConvectionId);

  const [shopName, setShopName] = useState("");
  const [province, setProvince] = useState("");
  const [city, setCity] = useState("");
  const [address, setAddress] = useState("");
  const [bankAccount, setBankAccount] = useState("");
  const [description, setDescription] = useState("");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (activeVendor) {
      setShopName(activeVendor.shop_name);
      setProvince(activeVendor.province);
      setCity(activeVendor.city);
      setAddress(activeVendor.address);
      setBankAccount(activeVendor.bank_account);
      setDescription(activeVendor.description);
    }
  }, [activeVendor]);

  if (!activeVendor) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
        Profil konveksi tidak ditemukan.
      </div>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(false);
    const ok = await updateConvectionProfile(activeVendor.id, {
      shop_name: shopName,
      province,
      city,
      address,
      bank_account: bankAccount,
      description,
    });
    if (ok) {
      setSaved(true);
    }
  };

  return (
    <div className="space-y-5 pb-10">
      <PageHeaderBanner
        icon={Store}
        title="Profil Konveksi"
        badgeText={activeVendor.is_verified ? "Verified" : "Pending"}
        description="Perbarui informasi workshop, lokasi provinsi/kota, dan rekening pembayaran untuk invoice."
        variant="blue"
      />

      <SectionHeader
        icon={Store}
        title="Informasi Usaha Konveksi"
        accentClass="bg-sky-100 text-sky-700"
      />

      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-4 max-w-3xl"
      >
        {saved && (
          <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-bold text-emerald-700">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            Profil konveksi berhasil diperbarui ke database Supabase.
          </div>
        )}

        <div>
          <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-1.5">
            Nama Usaha Konveksi
          </label>
          <input
            type="text"
            required
            value={shopName}
            onChange={(e) => setShopName(e.target.value)}
            className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-semibold focus:ring-2 focus:ring-sky-400 outline-none"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-1.5">
              Provinsi
            </label>
            <input
              type="text"
              required
              value={province}
              onChange={(e) => setProvince(e.target.value)}
              className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-semibold focus:ring-2 focus:ring-sky-400 outline-none"
            />
          </div>
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-1.5">
              Kota / Kabupaten
            </label>
            <input
              type="text"
              required
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-semibold focus:ring-2 focus:ring-sky-400 outline-none"
            />
          </div>
        </div>

        <div>
          <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-1.5">
            Alamat Workshop
          </label>
          <input
            type="text"
            required
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-semibold focus:ring-2 focus:ring-sky-400 outline-none"
          />
        </div>

        <div>
          <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-1.5">
            Nomor Rekening Pembayaran
          </label>
          <input
            type="text"
            required
            value={bankAccount}
            onChange={(e) => setBankAccount(e.target.value)}
            className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-semibold focus:ring-2 focus:ring-sky-400 outline-none"
          />
        </div>

        <div>
          <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-1.5">
            Deskripsi Layanan
          </label>
          <textarea
            rows={3}
            required
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-semibold focus:ring-2 focus:ring-sky-400 outline-none"
          />
        </div>

        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-xl bg-sky-600 px-6 py-3 text-xs font-extrabold uppercase tracking-wider text-white hover:bg-sky-700 active:scale-95 transition-all cursor-pointer"
        >
          <Save className="w-4 h-4" />
          Simpan Profil
        </button>
      </form>
    </div>
  );
}
