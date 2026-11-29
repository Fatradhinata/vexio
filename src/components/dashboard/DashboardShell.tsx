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
  ChevronLeft,
  ChevronRight,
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

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-terra-black flex">
      {/* Desktop Sidebar (Konvexi Layout, Terra Colors) */}
      <aside
        className={`hidden lg:flex flex-col fixed inset-y-0 left-0 z-30 bg-terra-black text-white transition-all duration-300 border-r border-terra-black ${
          isCollapsed ? "w-20" : "w-64"
        }`}
      >
        <div className="h-16 px-4 flex items-center justify-between border-b border-white/10">
          {!isCollapsed && (
            <Link
              href="/"
              className="font-display font-black text-xl uppercase tracking-tighter text-terra-blue"
            >
              VEXIO
            </Link>
          )}
          <button
            type="button"
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="p-2 rounded-xl bg-white/10 hover:bg-terra-blue hover:text-terra-black text-white transition-colors cursor-pointer mx-auto lg:mx-0"
            aria-label="Toggle sidebar"
          >
            {isCollapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
          </button>
        </div>

        {/* Active Context Pill */}
        {!isCollapsed && (
          <div className="px-4 py-4 border-b border-white/10">
            <p className="text-[10px] font-bold uppercase tracking-widest text-white/50">
              Mode Aktif
            </p>
            <p className="font-display font-bold text-xs text-terra-blue mt-1 truncate">
              {currentRole === "VENDOR"
                ? activeVendor?.shop_name || "Vendor Konveksi"
                : currentRole === "SUPER_ADMIN"
                ? "Super Admin Platform"
                : "Customer / Pemesan"}
            </p>
          </div>
        )}

        <nav className="flex-1 px-3 py-5 space-y-1.5 overflow-y-auto">
          {visibleNav.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-3.5 py-3 rounded-2xl text-xs font-bold uppercase tracking-wider transition-all ${
                  isActive
                    ? "bg-terra-blue text-terra-black shadow-sm"
                    : "text-white/75 hover:bg-white/10 hover:text-white"
                }`}
              >
                <Icon size={18} className="shrink-0" />
                {!isCollapsed && <span className="truncate">{item.label}</span>}
              </Link>
            );
          })}
        </nav>

        <div className="p-3 border-t border-white/10 space-y-2">
          <Link
            href="/"
            className="flex items-center justify-center gap-2 w-full py-2.5 px-3 rounded-full bg-white/10 hover:bg-terra-blue hover:text-terra-black text-xs font-bold uppercase tracking-wider transition-colors"
          >
            <ExternalLink size={14} className="shrink-0" />
            {!isCollapsed && <span>Katalog Publik</span>}
          </Link>
        </div>
      </aside>

      {/* Mobile Sidebar Drawer */}
      {isMobileOpen && (
        <div className="fixed inset-0 z-50 bg-terra-black/60 backdrop-blur-sm lg:hidden">
          <div className="w-72 h-full bg-terra-black text-white p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <span className="font-display font-black text-xl uppercase tracking-tighter text-terra-blue">
                  VEXIO
                </span>
                <button
                  type="button"
                  onClick={() => setIsMobileOpen(false)}
                  className="p-2 text-white cursor-pointer"
                  aria-label="Tutup sidebar"
                >
                  <X size={20} />
                </button>
              </div>

              <nav className="mt-5 space-y-1.5">
                {visibleNav.map((item) => {
                  const Icon = item.icon;
                  const isActive = pathname === item.href;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setIsMobileOpen(false)}
                      className={`flex items-center gap-3 px-4 py-3 rounded-2xl text-xs font-bold uppercase tracking-wider transition-all ${
                        isActive
                          ? "bg-terra-blue text-terra-black"
                          : "text-white/75 hover:bg-white/10 hover:text-white"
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
              className="flex items-center justify-center gap-2 w-full py-3 rounded-full bg-terra-blue text-terra-black text-xs font-bold uppercase tracking-wider"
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
        {/* Top Header */}
        <header className="sticky top-0 z-20 h-16 bg-white/90 backdrop-blur-md border-b border-terra-black/10 px-4 sm:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setIsMobileOpen(true)}
              className="lg:hidden p-2 rounded-xl border border-terra-black/15 text-terra-black cursor-pointer"
              aria-label="Buka navigasi"
            >
              <Menu size={20} />
            </button>
            <div className="flex items-center gap-2.5">
              <h1 className="font-display font-black text-sm sm:text-base uppercase tracking-tight text-terra-black">
                Vexio Workspace
              </h1>
              <span
                className={`hidden md:inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                  dbConnected
                    ? "bg-emerald-100 text-emerald-800"
                    : "bg-amber-100 text-amber-800"
                }`}
              >
                {dbConnected ? "Supabase Live" : "Demo Local"}
              </span>
            </div>
          </div>

          {/* Fixed Multi-Role Switcher + Vendor Selector */}
          <div className="flex items-center gap-2 sm:gap-3 flex-wrap justify-end">
            {currentRole === "VENDOR" && (
              <select
                value={activeConvectionId}
                onChange={(e) => setActiveConvectionId(e.target.value)}
                className="hidden sm:block px-3 py-1.5 rounded-full border border-terra-black/20 text-xs font-bold bg-white focus:outline-none cursor-pointer"
                aria-label="Pilih toko vendor"
              >
                {convections.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.shop_name} ({c.city})
                  </option>
                ))}
              </select>
            )}

            <div className="inline-flex rounded-full bg-slate-100 p-1 border border-terra-black/10">
              {(["CUSTOMER", "VENDOR", "SUPER_ADMIN"] as UserRole[]).map((role) => (
                <button
                  key={role}
                  type="button"
                  onClick={() => setCurrentRole(role)}
                  className={`px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider transition-all cursor-pointer ${
                    currentRole === role
                      ? "bg-terra-black text-terra-blue"
                      : "text-terra-black/65 hover:text-terra-black"
                  }`}
                >
                  {role === "SUPER_ADMIN" ? "Admin" : role}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={resetDemoData}
              title="Reset data dummy"
              className="p-2 rounded-full border border-terra-black/15 hover:bg-terra-blue/40 text-terra-black transition-colors cursor-pointer"
              aria-label="Reset data dummy"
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
