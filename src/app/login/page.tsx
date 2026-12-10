"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Home, LogIn, Eye, EyeOff } from "lucide-react";
import { useVexio } from "@/lib/vexio-store";
import SilkBackground from "@/components/SilkBackground";
import FinancialAbstractBackdrop from "@/components/FinancialAbstractBackdrop";

export default function LoginPage() {
  const router = useRouter();
  const { refreshAuth } = useVexio();

  const [loginMode, setLoginMode] = useState<"CUSTOMER" | "VENDOR">("CUSTOMER");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const submitLogin = async (targetEmail: string, targetPassword: string) => {
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: targetEmail, password: targetPassword }),
      });
      const json = await res.json();
      if (!res.ok) {
        setError(json.error || "Login gagal");
        setLoading(false);
        return;
      }

      await refreshAuth();
      router.push(json.user?.role === "CUSTOMER" ? "/" : "/dashboard");
      router.refresh();
    } catch {
      setError("Gagal terhubung ke server");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitLogin(email, password);
  };

  return (
    <div className="min-h-screen w-full relative flex items-center justify-center p-6 font-sans overflow-hidden">
      <SilkBackground variant="login" />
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
      <div className="w-full max-w-md bg-white/95 backdrop-blur-xl p-8 sm:p-10 rounded-[2rem] shadow-[0_25px_70px_rgba(0,0,0,0.45)] border border-white/40 relative z-10 text-terra-black space-y-6">
        <div className="text-center">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="h-[2px] w-6 bg-terra-blue" />
            <span className="text-terra-blue-dark font-black tracking-[0.3em] uppercase text-[10px]">
              Member Area
            </span>
            <span className="h-[2px] w-6 bg-terra-blue" />
          </div>
          <h1 className="font-display font-black text-2xl sm:text-3xl text-terra-black uppercase tracking-tight mb-1.5">
            Selamat Datang
          </h1>
          <p className="text-xs sm:text-sm text-gray-500 font-medium">
            Masuk sebagai Customer, Vendor Konveksi, atau Super Admin.
          </p>
        </div>

        {error && (
          <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-bold text-rose-700">
            {error}
          </div>
        )}

        <div className="grid grid-cols-2 gap-2 p-1 rounded-2xl bg-slate-100 border border-slate-200/80">
          <button
            type="button"
            onClick={() => setLoginMode("CUSTOMER")}
            className={`py-2.5 rounded-xl text-xs font-extrabold uppercase tracking-wider transition-all cursor-pointer ${
              loginMode === "CUSTOMER"
                ? "bg-terra-black text-white shadow-sm"
                : "text-slate-500 hover:text-slate-900"
            }`}
          >
            Customer
          </button>
          <button
            type="button"
            onClick={() => setLoginMode("VENDOR")}
            className={`py-2.5 rounded-xl text-xs font-extrabold uppercase tracking-wider transition-all cursor-pointer ${
              loginMode === "VENDOR"
                ? "bg-terra-blue text-terra-black shadow-sm"
                : "text-slate-500 hover:text-slate-900"
            }`}
          >
            Vendor Konveksi
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
              Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="nama@email.com"
              className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm font-semibold focus:ring-2 focus:ring-sky-400 focus:border-sky-400 outline-none"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
              Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Masukkan password"
                className="w-full pl-4 pr-11 py-3 bg-white border border-slate-200 rounded-xl text-sm font-semibold focus:ring-2 focus:ring-sky-400 focus:border-sky-400 outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Sembunyikan password" : "Lihat password"}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-terra-black px-5 py-3.5 text-xs font-bold uppercase tracking-widest text-white hover:bg-terra-blue hover:text-terra-black active:scale-95 transition-all disabled:opacity-50 cursor-pointer shadow-lg"
          >
            <LogIn size={16} />
            {loading ? "Memproses..." : "Masuk"}
          </button>
        </form>

        <p className="text-center text-xs text-slate-500">
          Belum punya akun?{" "}
          <Link href="/register" className="font-bold text-sky-600 hover:underline">
            Daftar Sekarang
          </Link>
        </p>
      </div>
    </div>
  );
}
