"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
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
  RotateCcw,
} from "lucide-react";
import { useVexio } from "@/lib/vexio-store";
import type { UserRole } from "@/types/vexio";

const NAV_ITEMS = [
  {
    label: "Ringkasan",
    href: "/dashboard",
    icon: LayoutDashboard,
    roles: ["CUSTOMER", "VENDOR", "SUPER_ADMIN"] as UserRole[],
  },
  {
    label: "Katalog Produk",
    href: "/dashboard/catalog",
    icon: Package,
    roles: ["VENDOR", "SUPER_ADMIN"] as UserRole[],
  },
  {
    label: "Pesanan & Invoice",
    href: "/dashboard/orders",
    icon: FileText,
    roles: ["CUSTOMER", "VENDOR", "SUPER_ADMIN"] as UserRole[],
  },
  {
    label: "Pembukuan",
    href: "/dashboard/finance",
    icon: Wallet,
    roles: ["VENDOR", "SUPER_ADMIN"] as UserRole[],
  },
  {
    label: "Moderasi Vendor",
    href: "/dashboard/admin",
    icon: ShieldCheck,
    roles: ["SUPER_ADMIN"] as UserRole[],
  },
];

export default function DashboardShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const {
    currentRole,
    setCurrentRole,
    dbConnected,
    convections,
    activeConvectionId,
    setActiveConvectionId,
    resetDemoData,
  } = useVexio();

  const visibleNav = NAV_ITEMS.filter((item) => item.roles.includes(currentRole));
  const activeVendor = convections.find((c) => c.id === activeConvectionId);
  const currentNav = NAV_ITEMS.find((item) => item.href === pathname);
  const pageTitle = currentNav ? currentNav.label : "Ringkasan";

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-terra-black flex">
      {/* Desktop Sidebar (Konvexi White Sidebar Layout + Terra Colors & Fonts) */}
      <aside
        className={`hidden lg:flex flex-col fixed inset-y-0 left-0 z-30 bg-white border-r border-slate-200 transition-all duration-300 ${
          isCollapsed ? "w-20" : "w-64"
        }`}
      >
        {/* Brand Header */}
        <div className="h-16 px-4 flex items-center justify-between border-b border-slate-200">
          <Link href="/" className="flex items-center gap-2.5 min-w-0">
            <div className="h-9 w-9 rounded-xl bg-terra-black text-terra-blue flex items-center justify-center font-display font-black text-sm shrink-0">
              V
            </div>
            {!isCollapsed && (
              <div className="min-w-0">
                <span className="font-display font-black text-base uppercase tracking-tighter text-terra-black block leading-none">
                  VEXIO
                </span>
                <span className="text-[11px] font-semibold text-slate-500 truncate block mt-0.5">
                  {currentRole === "VENDOR"
                    ? activeVendor?.shop_name || "Vendor Konveksi"
                    : currentRole === "SUPER_ADMIN"
                    ? "Platform Admin"
                    : "Customer Portal"}
                </span>
              </div>
            )}
          </Link>
        </div>

        {/* Navigation Menu */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {!isCollapsed && (
            <p className="px-3 pb-2 text-[10px] font-bold uppercase tracking-widest text-slate-400">
              Menu Utama
            </p>
          )}
          {visibleNav.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                title={isCollapsed ? item.label : undefined}
                className={`relative flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all ${
                  isActive
                    ? "font-semibold text-terra-black bg-terra-blue/40"
                    : "font-medium text-slate-600 hover:text-terra-black hover:bg-terra-blue/15"
                }`}
              >
                {isActive && (
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-5 rounded-r-full bg-terra-black" />
                )}
                <Icon
                  size={18}
                  className={`shrink-0 ${
                    isActive ? "text-terra-black" : "text-slate-400"
                  }`}
                />
                {!isCollapsed && <span className="truncate">{item.label}</span>}
              </Link>
            );
          })}
        </nav>

        {/* Bottom Storefront Link */}
        <div className="p-3 border-t border-slate-200">
          <Link
            href="/"
            className="flex items-center justify-center gap-2 w-full py-2.5 px-3 rounded-xl border border-slate-200 bg-slate-50 hover:bg-terra-blue/35 text-terra-black text-xs font-bold uppercase tracking-wider transition-colors"
          >
            <ExternalLink size={14} className="shrink-0" />
            {!isCollapsed && <span>Katalog Publik</span>}
          </Link>
        </div>
      </aside>

      {/* Mobile Sidebar Drawer */}
      {isMobileOpen && (
        <div className="fixed inset-0 z-50 bg-terra-black/50 backdrop-blur-xs lg:hidden">
          <div className="w-72 h-full bg-white border-r border-slate-200 p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-slate-200">
                <span className="font-display font-black text-lg uppercase tracking-tighter text-terra-black">
                  VEXIO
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
                      className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm transition-all ${
                        isActive
                          ? "font-semibold bg-terra-blue/40 text-terra-black"
                          : "font-medium text-slate-600 hover:bg-terra-blue/15"
                      }`}
                    >
                      <Icon size={18} />
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </nav>
            </div>

            <Link
              href="/"
              onClick={() => setIsMobileOpen(false)}
              className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-terra-black text-white text-xs font-bold uppercase tracking-wider"
            >
              <Store size={15} />
              Ke Katalog Publik
            </Link>
          </div>
        </div>
      )}

      {/* Main Content Wrapper */}
      <div
        className={`flex-1 flex flex-col min-w-0 transition-all duration-300 ${
          isCollapsed ? "lg:pl-20" : "lg:pl-64"
        }`}
      >
        {/* Konvexi-style Sticky Top Header */}
        <header className="sticky top-0 z-20 flex h-16 w-full items-center justify-between border-b border-slate-200 bg-white/85 px-4 backdrop-blur-md lg:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setIsCollapsed(!isCollapsed)}
              className="hidden lg:flex items-center justify-center h-9 w-9 rounded-xl text-slate-500 hover:bg-slate-100 hover:text-terra-black border border-slate-200/80 bg-white shadow-xs transition-all cursor-pointer"
              title={isCollapsed ? "Perbesar Sidebar" : "Kecilkan Sidebar"}
            >
              <Menu className="h-[18px] w-[18px]" />
            </button>

            <button
              type="button"
              onClick={() => setIsMobileOpen(true)}
              className="flex lg:hidden items-center justify-center h-9 w-9 rounded-xl text-slate-500 hover:bg-slate-100 border border-slate-200/80 bg-white shadow-xs cursor-pointer"
              aria-label="Buka navigasi"
            >
              <Menu className="h-[18px] w-[18px]" />
            </button>

            <div className="flex items-center gap-2.5">
              <h1 className="font-display font-bold text-base sm:text-lg text-terra-black tracking-tight">
                {pageTitle}
              </h1>
              <span
                className={`hidden md:inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                  dbConnected
                    ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                    : "bg-amber-50 text-amber-700 border border-amber-200"
                }`}
              >
                {dbConnected ? "Supabase Live" : "Demo Local"}
              </span>
            </div>
          </div>

          {/* Right: Vendor Switcher & Fixed Role Switcher */}
          <div className="flex items-center gap-2 sm:gap-3">
            {currentRole === "VENDOR" && (
              <select
                value={activeConvectionId}
                onChange={(e) => setActiveConvectionId(e.target.value)}
                className="hidden sm:block px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-semibold bg-white text-terra-black focus:outline-none cursor-pointer"
                aria-label="Pilih toko vendor"
              >
                {convections.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.shop_name} ({c.city})
                  </option>
                ))}
              </select>
            )}

            <div className="inline-flex rounded-xl bg-slate-100 p-1 border border-slate-200">
              {(["CUSTOMER", "VENDOR", "SUPER_ADMIN"] as UserRole[]).map((role) => (
                <button
                  key={role}
                  type="button"
                  onClick={() => setCurrentRole(role)}
                  className={`px-2.5 sm:px-3 py-1 rounded-lg text-[11px] font-bold uppercase tracking-wider transition-all cursor-pointer ${
                    currentRole === role
                      ? "bg-terra-black text-terra-blue shadow-xs"
                      : "text-slate-600 hover:text-terra-black"
                  }`}
                >
                  {role === "SUPER_ADMIN" ? "Admin" : role}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={resetDemoData}
              title="Reset data"
              className="h-9 w-9 flex items-center justify-center rounded-xl border border-slate-200 bg-white hover:bg-terra-blue/30 text-slate-600 hover:text-terra-black transition-colors cursor-pointer"
              aria-label="Reset data"
            >
              <RotateCcw size={15} />
            </button>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">{children}</main>
      </div>
    </div>
  );
}
