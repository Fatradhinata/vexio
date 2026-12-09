"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Package,
  FileText,
  Wallet,
  ShieldCheck,
  Store,
  Menu,
  X,
  ExternalLink,
  LogOut,
  LogIn,
} from "lucide-react";
import { useVexio } from "@/lib/vexio-store";
import type { UserRole } from "@/types/vexio";

const NAV_ITEMS = [
  {
    label: "Beranda",
    href: "/dashboard",
    icon: LayoutDashboard,
    section: "UTAMA",
    roles: ["CUSTOMER", "VENDOR", "SUPER_ADMIN"] as UserRole[],
  },
  {
    label: "Katalog Produk",
    href: "/dashboard/catalog",
    icon: Package,
    section: "OPERASIONAL",
    roles: ["VENDOR", "SUPER_ADMIN"] as UserRole[],
  },
  {
    label: "Pesanan & Invoice",
    href: "/dashboard/orders",
    icon: FileText,
    section: "OPERASIONAL",
    roles: ["CUSTOMER", "VENDOR", "SUPER_ADMIN"] as UserRole[],
  },
  {
    label: "Arus Kas & Pembukuan",
    href: "/dashboard/finance",
    icon: Wallet,
    section: "KEUANGAN",
    roles: ["VENDOR", "SUPER_ADMIN"] as UserRole[],
  },
  {
    label: "Profil Konveksi",
    href: "/dashboard/profile",
    icon: Store,
    section: "PENGATURAN",
    roles: ["VENDOR"] as UserRole[],
  },
  {
    label: "Moderasi Vendor",
    href: "/dashboard/admin",
    icon: ShieldCheck,
    section: "PLATFORM",
    roles: ["SUPER_ADMIN"] as UserRole[],
  },
];

export default function DashboardShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const {
    authUser,
    authLoaded,
    logout,
    currentRole,
    dbConnected,
    convections,
    activeConvectionId,
    setActiveConvectionId,
  } = useVexio();

  if (authLoaded && !authUser) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 font-sans">
        <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-sm text-center space-y-4">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-sky-50 text-sky-600">
            <LogIn size={22} />
          </div>
          <h2 className="text-xl font-bold text-slate-900">Sesi Login Diperlukan</h2>
          <p className="text-sm text-slate-500">
            Silakan masuk terlebih dahulu menggunakan akun Customer, Vendor, atau Super Admin.
          </p>
          <div className="flex flex-col sm:flex-row gap-2 pt-2">
            <Link
              href="/login"
              className="flex-1 rounded-xl bg-sky-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-sky-700 transition-colors"
            >
              Masuk Sekarang
            </Link>
            <Link
              href="/"
              className="flex-1 rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-bold text-slate-700 hover:bg-slate-50 transition-colors"
            >
              Kembali ke Katalog
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const visibleNav = NAV_ITEMS.filter((item) => item.roles.includes(currentRole));
  const currentNav = NAV_ITEMS.find((item) => item.href === pathname);
  const isRouteAllowed = currentNav ? currentNav.roles.includes(currentRole) : true;
  const activeVendor = convections.find((c) => c.id === activeConvectionId);
  const pageTitle = currentNav ? currentNav.label : "Beranda";

  const brandText =
    currentRole === "VENDOR"
      ? activeVendor?.shop_name || "VEXIO"
      : currentRole === "SUPER_ADMIN"
      ? "VEXIO ADMIN"
      : "VEXIO";

  const handleLogout = async () => {
    await logout();
    router.push("/login");
    router.refresh();
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 selection:bg-sky-100 selection:text-sky-700 flex">
      {/* Desktop Sidebar */}
      <aside
        className={`fixed left-0 top-0 z-40 hidden h-screen border-r border-slate-100 bg-white/85 backdrop-blur-xl lg:flex lg:flex-col shadow-[4px_0_24px_rgba(0,0,0,0.02)] transition-all duration-300 ease-in-out ${
          isCollapsed ? "w-20" : "w-64"
        }`}
      >
        <div
          className={`flex h-16 shrink-0 items-center transition-all duration-300 ${
            isCollapsed ? "justify-center" : "px-6"
          }`}
        >
          <Link href="/" className="flex items-center gap-3 min-w-0">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-sky-500 text-white font-black text-sm shadow-sm shadow-sky-500/30">
              V
            </div>
            {!isCollapsed && (
              <span className="text-[15px] font-black tracking-tight text-slate-800 truncate" title={brandText}>
                {brandText}
              </span>
            )}
          </Link>
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-6">
          <div className="flex flex-col gap-1 relative">
            {visibleNav.map((item, idx) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              const prevItem = idx > 0 ? visibleNav[idx - 1] : null;
              const showSection = !isCollapsed && (!prevItem || prevItem.section !== item.section);

              return (
                <div key={item.href}>
                  {showSection && (
                    <div className="px-3 pt-4 pb-1.5 first:pt-0">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                        {item.section}
                      </span>
                    </div>
                  )}
                  <Link
                    href={item.href}
                    title={isCollapsed ? item.label : undefined}
                    className={`group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-all duration-200 ${
                      isActive
                        ? "font-semibold text-sky-600 bg-sky-50/70"
                        : "font-medium text-slate-600 hover:text-sky-600 hover:bg-sky-50/40"
                    } ${isCollapsed ? "justify-center" : ""}`}
                  >
                    {isActive && (
                      <span className="absolute left-0 top-1/2 -translate-y-1/2 h-5 w-1 rounded-r-full bg-sky-500" />
                    )}
                    <Icon
                      size={18}
                      className={`shrink-0 transition-colors ${
                        isActive ? "text-sky-600" : "text-slate-400 group-hover:text-sky-600"
                      }`}
                    />
                    {!isCollapsed && <span className="truncate">{item.label}</span>}
                  </Link>
                </div>
              );
            })}
          </div>
        </div>

        <div className="border-t border-slate-100 p-4 space-y-2">
          <Link
            href="/"
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-bold text-slate-700 hover:border-sky-300 hover:text-sky-600 hover:bg-sky-50/40 active:scale-95 transition-all shadow-xs"
          >
            <ExternalLink size={14} className="shrink-0" />
            {!isCollapsed && <span>Ke Katalog Publik</span>}
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-rose-200 bg-rose-50/50 px-3 py-2 text-xs font-bold text-rose-600 hover:bg-rose-100 active:scale-95 transition-all cursor-pointer"
          >
            <LogOut size={14} className="shrink-0" />
            {!isCollapsed && <span>Keluar</span>}
          </button>
        </div>
      </aside>

      {/* Mobile Sidebar Drawer */}
      {isMobileOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs lg:hidden">
          <div className="w-72 h-full bg-white flex flex-col justify-between p-5 shadow-2xl">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                <span className="text-[17px] font-black tracking-tight text-slate-800">
                  {brandText}
                </span>
                <button
                  type="button"
                  onClick={() => setIsMobileOpen(false)}
                  className="p-2 rounded-xl text-slate-500 hover:bg-slate-100 cursor-pointer"
                  aria-label="Tutup sidebar"
                >
                  <X size={20} />
                </button>
              </div>

              <nav className="mt-4 space-y-1">
                {visibleNav.map((item) => {
                  const Icon = item.icon;
                  const isActive = pathname === item.href;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setIsMobileOpen(false)}
                      className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all ${
                        isActive
                          ? "font-semibold bg-sky-50/70 text-sky-600"
                          : "font-medium text-slate-600 hover:bg-sky-50/40 hover:text-sky-600"
                      }`}
                    >
                      <Icon size={18} />
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </nav>
            </div>

            <div className="space-y-2">
              <Link
                href="/"
                onClick={() => setIsMobileOpen(false)}
                className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-sky-600 text-white text-xs font-bold"
              >
                <Store size={15} />
                Ke Katalog Publik
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl border border-rose-200 bg-rose-50 text-rose-600 text-xs font-bold cursor-pointer"
              >
                <LogOut size={15} />
                Keluar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Content Wrapper */}
      <div
        className={`flex-1 flex flex-col min-w-0 transition-all duration-300 ${
          isCollapsed ? "lg:pl-20" : "lg:pl-64"
        }`}
      >
        <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b border-slate-200 bg-white/80 px-4 backdrop-blur-md lg:px-8 transition-all duration-300">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setIsCollapsed(!isCollapsed)}
              className="hidden lg:flex items-center justify-center h-9 w-9 rounded-xl text-slate-500 hover:bg-slate-100 hover:text-slate-800 border border-slate-200/60 bg-white shadow-xs transition-all duration-200 cursor-pointer"
              title={isCollapsed ? "Perbesar Sidebar" : "Kecilkan Sidebar"}
            >
              <Menu className="h-[18px] w-[18px]" />
            </button>

            <button
              type="button"
              onClick={() => setIsMobileOpen(true)}
              aria-label="Buka navigasi"
              className="flex lg:hidden items-center justify-center h-9 w-9 rounded-xl text-slate-500 hover:bg-slate-100 hover:text-slate-800 border border-slate-200/60 bg-white shadow-xs transition-all duration-200 cursor-pointer"
            >
              <Menu className="h-[18px] w-[18px]" />
            </button>

            <h1 className="hidden text-xl font-bold text-slate-800 lg:block">{pageTitle}</h1>

            <span
              className={`hidden sm:inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                dbConnected
                  ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                  : "bg-amber-50 text-amber-700 border border-amber-200"
              }`}
            >
              {dbConnected ? "Supabase Live" : "Demo Local"}
            </span>
          </div>

          <div className="flex items-center gap-3">
            {currentRole === "SUPER_ADMIN" && (
              <select
                value={activeConvectionId}
                onChange={(e) => setActiveConvectionId(e.target.value)}
                className="hidden md:block px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-semibold bg-white text-slate-700 focus:outline-none focus:ring-2 focus:ring-sky-400 cursor-pointer"
                aria-label="Pilih toko vendor"
              >
                {convections.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.shop_name} ({c.city})
                  </option>
                ))}
              </select>
            )}

            {authUser && (
              <div className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 shadow-xs">
                <div className="h-7 w-7 rounded-lg bg-sky-100 text-sky-700 flex items-center justify-center text-xs font-black">
                  {authUser.name.charAt(0).toUpperCase()}
                </div>
                <div className="hidden sm:block leading-tight">
                  <p className="text-xs font-bold text-slate-800">{authUser.name}</p>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-sky-600">
                    {authUser.role}
                  </p>
                </div>
              </div>
            )}
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 max-w-7xl w-full mx-auto">
          {isRouteAllowed ? (
            children
          ) : (
            <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center space-y-3 shadow-xs max-w-md mx-auto mt-10">
              <h2 className="text-lg font-bold text-slate-900">Akses Dibatasi</h2>
              <p className="text-sm text-slate-500">
                Halaman ini tidak tersedia untuk role <b className="text-slate-800">{currentRole}</b>.
              </p>
              <Link
                href="/dashboard"
                className="inline-block rounded-xl bg-sky-600 px-5 py-2.5 text-xs font-bold text-white hover:bg-sky-700 transition-colors"
              >
                Kembali ke Beranda
              </Link>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
