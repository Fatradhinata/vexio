"use client";

import Link from "next/link";
import { ArrowRight, MapPin, ShieldCheck, FileText } from "lucide-react";
import { useVexio } from "@/lib/vexio-store";

export default function HeroSection() {
  const { convections, products } = useVexio();
  const verifiedCount = convections.filter((c) => c.is_verified).length;

  return (
    <section className="relative w-full bg-terra-blue pt-28 pb-24 px-6 flex flex-col items-center overflow-hidden">
      {/* Geometric Diagonal Lines (Terra DNA) */}
      <div className="absolute inset-0 z-0 flex justify-center items-end opacity-15 pointer-events-none">
        <div className="w-px h-full bg-terra-black rotate-45 transform origin-bottom-left -ml-[20%]" />
        <div className="w-px h-full bg-terra-black rotate-45 transform origin-bottom-left ml-[20%]" />
        <div className="w-px h-full bg-terra-black -rotate-45 transform origin-bottom-right mr-[20%]" />
        <div className="w-px h-full bg-terra-black -rotate-45 transform origin-bottom-right -mr-[20%]" />
      </div>

      {/* Dot Matrix Grid */}
      <div className="absolute top-24 left-8 opacity-[0.08] pointer-events-none select-none hidden md:block">
        <svg width="200" height="200" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="heroDotGrid" width="22" height="22" patternUnits="userSpaceOnUse">
              <circle cx="3" cy="3" r="2.5" fill="currentColor" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#heroDotGrid)" className="text-terra-black" />
        </svg>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto text-center mt-8">
        <p className="text-xs font-bold uppercase tracking-[0.25em] text-terra-black/70 mb-5">
          Platform Katalog &amp; Pembukuan Konveksi Se-Indonesia
        </p>

        <h1 className="font-display font-black text-4xl sm:text-5xl md:text-7xl uppercase tracking-tight leading-[1.08] text-terra-black">
          Pesan Konveksi
          <br />
          <span className="text-white drop-shadow-[0_4px_20px_rgba(26,26,26,0.18)] relative inline-block mt-1">
            Seluruh Indonesia
          </span>
        </h1>

        <p className="max-w-2xl mx-auto mt-6 text-sm sm:text-base font-medium text-terra-black/80 leading-relaxed">
          Temukan vendor konveksi terverifikasi dari Bandung hingga Makassar. Checkout langsung dari
          katalog, invoice otomatis terbit di dashboard vendor dan terhubung ke pembukuan.
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="#catalog"
            className="inline-flex items-center gap-2.5 bg-terra-black text-white px-8 py-4 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-white hover:text-terra-black border border-terra-black hover:-translate-y-0.5 transition-all duration-300 shadow-[0_10px_30px_rgba(0,0,0,0.16)]"
          >
            Eksplor Katalog
            <ArrowRight size={16} />
          </Link>
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm text-terra-black px-8 py-4 rounded-full text-xs font-bold uppercase tracking-widest border border-terra-black/20 hover:bg-white hover:-translate-y-0.5 transition-all duration-300"
          >
            Buka Dashboard Vendor
          </Link>
        </div>

        {/* Quick Platform Stats */}
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto">
          <div className="bg-white/80 backdrop-blur-sm border border-terra-black/10 rounded-3xl p-5 text-left">
            <div className="flex items-center gap-2 text-terra-black/70 text-xs font-bold uppercase tracking-wider">
              <MapPin size={15} />
              Jangkauan Nasional
            </div>
            <p className="font-display font-black text-2xl text-terra-black mt-2">
              {convections.length} Vendor
            </p>
            <p className="text-xs text-terra-black/70 mt-1">Tersebar di berbagai provinsi</p>
          </div>

          <div className="bg-white/80 backdrop-blur-sm border border-terra-black/10 rounded-3xl p-5 text-left">
            <div className="flex items-center gap-2 text-terra-black/70 text-xs font-bold uppercase tracking-wider">
              <ShieldCheck size={15} />
              Terverifikasi
            </div>
            <p className="font-display font-black text-2xl text-terra-black mt-2">
              {verifiedCount} Aktif
            </p>
            <p className="text-xs text-terra-black/70 mt-1">{products.length} produk siap order</p>
          </div>

          <div className="bg-white/80 backdrop-blur-sm border border-terra-black/10 rounded-3xl p-5 text-left">
            <div className="flex items-center gap-2 text-terra-black/70 text-xs font-bold uppercase tracking-wider">
              <FileText size={15} />
              Auto Invoice
            </div>
            <p className="font-display font-black text-2xl text-terra-black mt-2">Instan</p>
            <p className="text-xs text-terra-black/70 mt-1">Langsung masuk pembukuan vendor</p>
          </div>
        </div>
      </div>

      {/* Angled Marquee Ribbon */}
      <div className="w-full overflow-hidden border-y-4 border-terra-black py-3 bg-terra-black text-terra-blue transform -rotate-1 scale-105 mt-16 select-none">
        <div className="animate-marquee inline-flex items-center whitespace-nowrap font-display font-black text-sm sm:text-base uppercase tracking-widest">
          <span className="mx-6">KATALOG KONVEKSI SE-INDONESIA</span>
          <span className="mx-6">AUTO-GENERATE INVOICE</span>
          <span className="mx-6">PEMBUKUAN VENDOR TERINTEGRASI</span>
          <span className="mx-6">BANDUNG • SURABAYA • YOGYAKARTA • MEDAN • MAKASSAR</span>
          <span className="mx-6">KATALOG KONVEKSI SE-INDONESIA</span>
          <span className="mx-6">AUTO-GENERATE INVOICE</span>
          <span className="mx-6">PEMBUKUAN VENDOR TERINTEGRASI</span>
          <span className="mx-6">BANDUNG • SURABAYA • YOGYAKARTA • MEDAN • MAKASSAR</span>
        </div>
      </div>
    </section>
  );
}
