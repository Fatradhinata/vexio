"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, LayoutDashboard, ShoppingBag, LogIn } from "lucide-react";
import { useVexio } from "@/lib/vexio-store";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { invoices, authUser } = useVexio();

  const unpaidCount = invoices.filter((i) => i.payment_status === "UNPAID").length;

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Katalog", href: "/katalog" },
    { name: "Kategori", href: "/#categories" },
    { name: "Dashboard", href: authUser ? "/dashboard" : "/login" },
  ];

  return (
    <>
      <nav
        className={`w-full fixed top-0 left-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-white/85 backdrop-blur-md border-b border-terra-black/10 py-3 shadow-[0_4px_30px_rgb(0,0,0,0.04)]"
            : "bg-terra-blue border-b border-terra-black/10 py-4 md:py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex justify-between items-center">
          <div className="flex-1 flex items-center justify-start">
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(true)}
              className="md:hidden p-2 -ml-2 text-terra-black hover:opacity-70 transition-opacity cursor-pointer"
              aria-label="Buka menu navigasi"
            >
              <Menu size={24} />
            </button>

            <div className="hidden md:flex space-x-8">
              {navLinks.slice(0, 2).map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-xs font-bold uppercase tracking-widest transition-all duration-200 relative group text-terra-black/75 hover:text-terra-black"
                >
                  {link.name}
                  <span className="absolute -bottom-1.5 left-0 h-[2px] bg-terra-black transition-all duration-300 w-0 group-hover:w-full" />
                </Link>
              ))}
            </div>
          </div>

          <div className="flex-shrink-0 flex items-center justify-center">
            <Link
              href="/"
              className="text-xl md:text-2xl font-display font-black tracking-tighter uppercase whitespace-nowrap text-terra-black hover:opacity-80 transition-opacity"
            >
              VEXIO
            </Link>
          </div>

          <div className="flex-1 flex items-center justify-end gap-4 md:gap-6">
            <div className="hidden md:flex space-x-8 mr-2">
              {navLinks.slice(2, 4).map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-xs font-bold uppercase tracking-widest transition-all duration-200 relative group text-terra-black/75 hover:text-terra-black"
                >
                  {link.name}
                  <span className="absolute -bottom-1.5 left-0 h-[2px] bg-terra-black transition-all duration-300 w-0 group-hover:w-full" />
                </Link>
              ))}
            </div>

            <div className="flex items-center gap-3">
              {authUser ? (
                <Link
                  href="/dashboard"
                  className="hidden sm:inline-flex items-center gap-2 bg-terra-black text-white px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-white hover:text-terra-black border border-terra-black transition-all shadow-[0_4px_15px_rgb(0,0,0,0.1)] hover:-translate-y-0.5"
                >
                  <LayoutDashboard size={14} />
                  {authUser.name.split(" ")[0]}
                </Link>
              ) : (
                <Link
                  href="/login"
                  className="hidden sm:inline-flex items-center gap-2 bg-terra-black text-white px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-white hover:text-terra-black border border-terra-black transition-all shadow-[0_4px_15px_rgb(0,0,0,0.1)] hover:-translate-y-0.5"
                >
                  <LogIn size={14} />
                  Masuk
                </Link>
              )}

              <Link
                href={authUser ? "/dashboard/orders" : "/login"}
                className="relative p-2 text-terra-black/80 hover:text-terra-black transition-colors"
                aria-label="Lihat invoice dan pesanan"
              >
                <ShoppingBag size={20} strokeWidth={2.5} />
                {unpaidCount > 0 && (
                  <span className="absolute top-1 right-0.5 min-w-[16px] h-4 px-1 rounded-full bg-terra-black text-terra-blue text-[10px] font-bold flex items-center justify-center">
                    {unpaidCount}
                  </span>
                )}
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 bg-terra-black/50 backdrop-blur-sm md:hidden">
          <div className="w-72 h-full bg-white p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-terra-black/10">
                <span className="font-display font-black text-xl uppercase tracking-tighter text-terra-black">
                  VEXIO
                </span>
                <button
                  type="button"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-2 text-terra-black cursor-pointer"
                  aria-label="Tutup menu"
                >
                  <X size={22} />
                </button>
              </div>
              <div className="mt-6 flex flex-col space-y-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="font-display font-bold text-sm uppercase tracking-wider text-terra-black py-2"
                  >
                    {link.name}
                  </Link>
                ))}
              </div>
            </div>
            <Link
              href={authUser ? "/dashboard" : "/login"}
              onClick={() => setIsMobileMenuOpen(false)}
              className="w-full text-center bg-terra-black text-white py-3.5 rounded-full text-xs font-bold uppercase tracking-widest"
            >
              {authUser ? "Masuk Dashboard" : "Masuk / Daftar"}
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
