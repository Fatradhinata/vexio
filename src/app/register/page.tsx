"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Home, UserPlus } from "lucide-react";
import { useVexio } from "@/lib/vexio-store";
import SilkBackground from "@/components/SilkBackground";
import FinancialAbstractBackdrop from "@/components/FinancialAbstractBackdrop";

export default function RegisterPage() {
  const router = useRouter();
  const { refreshAuth, refreshBootstrap } = useVexio();

  const [role, setRole] = useState<"CUSTOMER" | "VENDOR">("CUSTOMER");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");

  const [shopName, setShopName] = useState("");
  const [province, setProvince] = useState("");
  const [city, setCity] = useState("");
  const [address, setAddress] = useState("");
  const [bankAccount, setBankAccount] = useState("");
  const [description, setDescription] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          role,
          name,
          email,
          phone,
          password,
          shop_name: shopName,
          province,
          city,
          address,
          bank_account: bankAccount,
          description,
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setError(json.error || "Pendaftaran gagal");
        setLoading(false);
        return;
      }

      await refreshBootstrap();
      await refreshAuth();
      router.push(role === "CUSTOMER" ? "/" : "/dashboard");
      router.refresh();
    } catch {
      setError("Gagal terhubung ke server");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full relative flex items-center justify-center p-6 pt-24 pb-12 font-sans overflow-x-hidden">
      <SilkBackground variant="register" />
      <FinancialAbstractBackdrop />

      {/* Top Navigation */}
      <div className="absolute top-6 left-6 right-6 flex items-center justify-between z-20">
        <Link
          href="/"
          className="inline-flex items-center gap-3 text-white/80 hover:text-terra-blue transition-all group"
        >
          <div className="p-2.5 bg-white/10 backdrop-blur-md border border-white/15 rounded-full group-hover:bg-terra-blue group-hover:text-terra-black group-hover:border-terra-blue transition-all duration-300">
            <Home size={18} />
          </div>
          <span className="font-bold text-xs tracking-[0.2em] uppercase">Beranda</span>
        </Link>

        <span className="font-display font-black text-xl tracking-tighter uppercase text-white">
          VEXIO<span className="text-terra-blue">.</span>
        </span>
      </div>

      {/* Centered Frosted Glass Card */}
      <div className="w-full max-w-lg bg-white/95 backdrop-blur-xl p-8 sm:p-10 rounded-[2rem] shadow-[0_25px_70px_rgba(0,0,0,0.45)] border border-white/40 relative z-10 text-terra-black space-y-6">
        <div className="text-center">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="h-[2px] w-6 bg-terra-blue" />
            <span className="text-terra-blue-dark font-black tracking-[0.3em] uppercase text-[10px]">
              Registrasi Akun
            </span>
            <span className="h-[2px] w-6 bg-terra-blue" />
          </div>
          <h1 className="font-display font-black text-2xl sm:text-3xl text-terra-black uppercase tracking-tight mb-1.5">
            Daftar Vexio
          </h1>
          <p className="text-xs sm:text-sm text-gray-500 font-medium">
            Pilih jenis akun sebagai Pemesan (Customer) atau Mitra Konveksi (Vendor).
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2 bg-slate-100 p-1 rounded-xl border border-slate-200">
          <button
            type="button"
            onClick={() => setRole("CUSTOMER")}
            className={`py-2 rounded-lg text-xs font-extrabold uppercase tracking-wider transition-all cursor-pointer ${
              role === "CUSTOMER"
                ? "bg-terra-black text-terra-blue shadow-xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Customer
          </button>
          <button
            type="button"
            onClick={() => setRole("VENDOR")}
            className={`py-2 rounded-lg text-xs font-extrabold uppercase tracking-wider transition-all cursor-pointer ${
              role === "VENDOR"
                ? "bg-terra-black text-terra-blue shadow-xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Vendor Konveksi
          </button>
        </div>

        {error && (
          <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-bold text-rose-700">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                Nama Lengkap
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-semibold focus:ring-2 focus:ring-sky-400 outline-none"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                No. WhatsApp
              </label>
              <input
                type="text"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="0812..."
                className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-semibold focus:ring-2 focus:ring-sky-400 outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-semibold focus:ring-2 focus:ring-sky-400 outline-none"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                Password
              </label>
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-semibold focus:ring-2 focus:ring-sky-400 outline-none"
              />
            </div>
          </div>

          {role === "VENDOR" && (
            <div className="pt-3 border-t border-slate-200/80 space-y-3">
              <p className="text-[11px] font-bold uppercase tracking-widest text-sky-600">
                Profil Konveksi
              </p>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                  Nama Usaha Konveksi
                </label>
                <input
                  type="text"
                  required
                  value={shopName}
                  onChange={(e) => setShopName(e.target.value)}
                  placeholder="Contoh: Malang Garment Studio"
                  className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-semibold focus:ring-2 focus:ring-sky-400 outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                    Provinsi
                  </label>
                  <input
                    type="text"
                    required
                    value={province}
                    onChange={(e) => setProvince(e.target.value)}
                    placeholder="Jawa Timur"
                    className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-semibold focus:ring-2 focus:ring-sky-400 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                    Kota / Kabupaten
                  </label>
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Malang"
                    className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-semibold focus:ring-2 focus:ring-sky-400 outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                  Alamat Workshop
                </label>
                <input
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-semibold focus:ring-2 focus:ring-sky-400 outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                  Nomor Rekening Pembayaran
                </label>
                <input
                  type="text"
                  required
                  value={bankAccount}
                  onChange={(e) => setBankAccount(e.target.value)}
                  placeholder="BCA 1234567890 a.n. Nama Pemilik"
                  className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-semibold focus:ring-2 focus:ring-sky-400 outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                  Deskripsi Layanan (Opsional)
                </label>
                <textarea
                  rows={2}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-semibold focus:ring-2 focus:ring-sky-400 outline-none"
                />
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-terra-black px-5 py-3.5 text-xs font-bold uppercase tracking-widest text-white hover:bg-terra-blue hover:text-terra-black active:scale-95 transition-all disabled:opacity-50 cursor-pointer shadow-lg"
          >
            <UserPlus size={16} />
            {loading ? "Mendaftarkan..." : "Daftar Sekarang"}
          </button>
        </form>

        <p className="text-center text-xs text-slate-500">
          Sudah punya akun?{" "}
          <Link href="/login" className="font-bold text-sky-600 hover:underline">
            Masuk di sini
          </Link>
        </p>
      </div>
    </div>
  );
}
