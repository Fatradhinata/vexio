"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, LogIn } from "lucide-react";
import { useVexio } from "@/lib/vexio-store";

const DEMO_ACCOUNTS = [
  {
    label: "Customer",
    email: "andi@komunitas.id",
    password: "hashed_demo_123",
  },
  {
    label: "Vendor (Bandung)",
    email: "budi@bandunggarment.id",
    password: "hashed_demo_123",
  },
  {
    label: "Super Admin",
    email: "admin@vexio.id",
    password: "hashed_demo_123",
  },
];

export default function LoginPage() {
  const router = useRouter();
  const { refreshAuth } = useVexio();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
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
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center items-center p-4 font-sans text-slate-900">
      <div className="w-full max-w-md space-y-4">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-900 transition-colors"
        >
          <ArrowLeft size={14} />
          Kembali ke Katalog
        </Link>

        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-6">
          <div>
            <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-sky-500 text-white font-black text-sm mb-3">
              V
            </div>
            <h1 className="text-2xl font-black tracking-tight text-slate-900">Masuk ke Vexio</h1>
            <p className="text-sm text-slate-500 mt-1">
              Gunakan akun Customer, Vendor Konveksi, atau Super Admin.
            </p>
          </div>

          {error && (
            <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-bold text-rose-700">
              {error}
            </div>
          )}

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
                className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-semibold focus:ring-2 focus:ring-sky-400 focus:border-sky-400 outline-none"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Masukkan password"
                className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-semibold focus:ring-2 focus:ring-sky-400 focus:border-sky-400 outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-sky-600 px-5 py-3 text-sm font-extrabold text-white hover:bg-sky-700 active:scale-95 transition-all disabled:opacity-50 cursor-pointer"
            >
              <LogIn size={16} />
              {loading ? "Memproses..." : "Masuk"}
            </button>
          </form>

          {/* Quick Demo Accounts */}
          <div className="pt-4 border-t border-slate-100 space-y-2.5">
            <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
              Akun Demo (Sekali Klik)
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {DEMO_ACCOUNTS.map((acc) => (
                <button
                  key={acc.email}
                  type="button"
                  disabled={loading}
                  onClick={() => submitLogin(acc.email, acc.password)}
                  className="px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 hover:bg-sky-50 hover:border-sky-300 text-[11px] font-bold text-slate-700 hover:text-sky-700 active:scale-95 transition-all cursor-pointer"
                >
                  {acc.label}
                </button>
              ))}
            </div>
          </div>

          <p className="text-center text-xs text-slate-500">
            Belum punya akun?{" "}
            <Link href="/register" className="font-bold text-sky-600 hover:underline">
              Daftar Sekarang
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
