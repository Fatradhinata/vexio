"use client";

import Link from "next/link";

export default function GallerySection() {
  return (
    <section
      id="gallery"
      className="relative w-full bg-terra-black text-white py-24 px-6 md:px-12 overflow-hidden"
    >
      {/* SHAPE DIVIDER (Angled Cut dari atas) */}
      <div className="absolute top-[-1px] left-0 w-full overflow-hidden leading-[0] z-20 pointer-events-none">
        <svg
          className="relative block w-full h-[60px] md:h-[100px]"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path d="M1200 120L0 16.48V0h1200v120z" className="fill-white" />
        </svg>
      </div>

      {/* BACKGROUND SHAPES & PATTERNS */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-10 -left-20 opacity-[0.03] md:opacity-[0.05] text-terra-blue">
          <svg width="600" height="600" viewBox="0 0 100 100">
            <line x1="0" y1="100" x2="100" y2="0" stroke="currentColor" strokeWidth="0.5" strokeDasharray="4 4" />
            <line x1="10" y1="110" x2="110" y2="10" stroke="currentColor" strokeWidth="0.5" strokeDasharray="4 4" />
            <line x1="20" y1="120" x2="120" y2="20" stroke="currentColor" strokeWidth="0.5" strokeDasharray="4 4" />
          </svg>
        </div>
        <div className="absolute -bottom-20 -right-20 opacity-[0.02] md:opacity-[0.04] text-white">
          <span className="font-display font-black text-[30rem] leading-none select-none">
            V
          </span>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div className="relative z-10 max-w-7xl mx-auto pt-10 md:pt-16">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-terra-blue text-sm font-bold uppercase tracking-widest mb-4 block font-sans">
            Jejak Mitra Se-Indonesia
          </span>
          <h2 className="font-display font-black text-4xl md:text-5xl uppercase tracking-tight mb-6 leading-tight">
            Karya{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-terra-blue to-white drop-shadow-[0_0_10px_rgba(189,224,255,0.3)]">
              Terbaik
            </span>{" "}
            Mitra
          </h2>
          <p className="text-gray-400 text-lg leading-relaxed font-sans">
            Intip proses produksi dan para atlet yang menggunakan jersey dari jaringan konveksi
            Vexio. Dari Bandung, Surabaya, Yogyakarta, Medan hingga Makassar dengan standar
            kualitas terbaik.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 auto-rows-[280px] md:auto-rows-[250px]">
          {/* BOX 1: MAIN IMAGE */}
          <div className="md:col-span-8 md:row-span-2 relative group overflow-hidden rounded-3xl bg-terra-black border-t border-l border-white/10 backdrop-blur-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_0_40px_rgba(189,224,255,0.1)] flex items-center justify-center">
            <img
              src="/images/athlete-action.webp"
              alt="Produksi Konveksi Vexio"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.1] scale-105 object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-terra-black/95 via-terra-black/40 to-transparent p-6 md:p-8 flex items-end md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-300">
              <div className="font-sans">
                <h4 className="font-display font-bold text-2xl md:text-3xl mb-2 uppercase text-white">
                  Siap Bertanding
                </h4>
                <p className="text-gray-300 text-sm md:text-base leading-relaxed">
                  Kualitas printing tajam dan jahitan presisi dari vendor konveksi terverifikasi.
                </p>
              </div>
            </div>
          </div>

          {/* BOX 2: STATS */}
          <div className="md:col-span-4 md:row-span-2 relative group overflow-hidden rounded-3xl bg-terra-blue text-terra-black p-8 md:p-10 flex flex-col justify-center transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_0_50px_rgba(189,224,255,0.4)] border border-terra-blue">
            <div className="absolute inset-0 border-t border-l border-white/30 rounded-3xl pointer-events-none" />
            <div className="mb-4 md:mb-6">
              <svg className="w-12 h-12 md:w-16 md:h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.5"
                  d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                />
              </svg>
            </div>
            <h4 className="font-display font-black text-5xl md:text-7xl mb-2 md:mb-4 italic tracking-tighter leading-none">
              50+
            </h4>
            <p className="text-base md:text-xl font-bold leading-tight font-sans">
              Mitra konveksi dan penjahit lokal yang terhubung di seluruh Indonesia.
            </p>
          </div>

          {/* BOX 3: WORKSHOP */}
          <div className="md:col-span-6 md:row-span-1 relative group overflow-hidden rounded-3xl bg-terra-black border-t border-l border-white/10 backdrop-blur-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_0_40px_rgba(189,224,255,0.1)] flex items-center justify-center">
            <img
              src="/images/workshop-craft.webp"
              alt="Workshop Mitra Vexio"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.1] scale-105"
            />
            <div className="absolute inset-0 bg-terra-black/70 flex items-center justify-center p-6 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-300">
              <Link
                href="#catalog"
                className="border-2 border-white px-8 py-3 rounded-full text-sm font-bold uppercase tracking-widest hover:bg-white hover:text-terra-black transition font-sans shadow-lg transform scale-90 md:scale-100"
              >
                Lihat Katalog
              </Link>
            </div>
          </div>

          {/* BOX 4: TESTIMONIAL */}
          <div className="md:col-span-6 md:row-span-1 relative group overflow-hidden rounded-3xl bg-terra-black border-t border-l border-white/10 backdrop-blur-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_0_40px_rgba(189,224,255,0.1)] flex items-center justify-center">
            <img
              src="/images/masked-athlete.webp"
              alt="Testimoni Pelanggan"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.1] scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-terra-black/95 via-terra-black/60 to-transparent flex items-end p-6 md:p-8 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-300">
              <p className="text-white italic font-sans text-sm md:text-base leading-relaxed">
                &ldquo;Kualitas printing sangat tajam, kainnya nyaman dipakai bertanding, dan
                invoice-nya langsung terbit otomatis!&rdquo; - Kapten Liga Lokal
              </p>
            </div>
          </div>
        </div>

        <div className="mt-16 text-center">
          <Link
            href="#catalog"
            className="inline-block bg-transparent border border-gray-600 text-gray-300 px-10 py-4 rounded-full text-sm font-bold uppercase tracking-widest hover:bg-white hover:text-terra-black hover:border-white transition-all duration-300 font-sans hover:-translate-y-1 shadow-md hover:shadow-xl"
          >
            Eksplor Semua Produk
          </Link>
        </div>
      </div>
    </section>
  );
}
