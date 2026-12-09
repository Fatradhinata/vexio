"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Check } from "lucide-react";

export default function FooterSection() {
  const pathname = usePathname();
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const transitionBg = pathname === "/" ? "bg-terra-blue" : "bg-white";

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };
  return (
    <footer
      id="contact"
      className="relative w-full bg-terra-black text-white pt-24 md:pt-32 pb-10 md:pb-12 overflow-hidden scroll-mt-20"
    >
      {/* SVG Curve Divider (U-Shape Layering matching preceding section) */}
      <div
        className={`absolute top-0 left-0 w-full h-[40px] sm:h-[60px] md:h-[120px] pointer-events-none overflow-hidden z-20 ${transitionBg}`}
      >
        <svg
          className="absolute bottom-0 w-full h-full"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
        >
          <path
            d="M0,0 C480,120 960,120 1440,0 L1440,120 L0,120 Z"
            className="fill-terra-black/30"
          />
          <path
            d="M0,40 C480,120 960,120 1440,40 L1440,120 L0,120 Z"
            className="fill-terra-black/60"
          />
          <path
            d="M0,80 C480,120 960,120 1440,80 L1440,120 L0,120 Z"
            className="fill-terra-black"
          />
        </svg>
      </div>

      {/* Background shapes & decorations */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[50%] left-1/2 transform -translate-x-1/2 -translate-y-1/2 opacity-[0.02] text-white w-full text-center flex justify-center">
          <span className="font-display font-black text-[6rem] sm:text-[12rem] lg:text-[25rem] leading-none uppercase tracking-tighter whitespace-nowrap">
            VEXIO
          </span>
        </div>

        <div className="absolute top-40 right-10 opacity-10 hidden md:block">
          <svg width="120" height="120" viewBox="0 0 120 120">
            <pattern
              id="footerDots"
              x="0"
              y="0"
              width="15"
              height="15"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="2" cy="2" r="2" fill="#BDE0FF" />
            </pattern>
            <rect width="120" height="120" fill="url(#footerDots)" />
          </svg>
        </div>

        <div className="absolute bottom-20 left-[-50px] opacity-10 hidden md:block">
          <svg width="200" height="200" viewBox="0 0 200 200" fill="none">
            <circle cx="100" cy="100" r="90" stroke="#BDE0FF" strokeWidth="2" strokeDasharray="4 8" />
            <circle cx="100" cy="100" r="60" stroke="#BDE0FF" strokeWidth="4" />
          </svg>
        </div>
      </div>

      {/* Main Content Layout */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 lg:px-8 mt-10 md:mt-16 flex flex-col gap-16 md:gap-24">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8 pb-12 border-b border-white/10 font-sans w-full">
          <div className="max-w-xl">
            <h2 className="font-display font-black text-3xl md:text-5xl uppercase tracking-tight text-white mb-4">
              Join The <span className="text-sky-300">Network.</span>
            </h2>
            <p className="text-gray-400 text-sm md:text-base leading-relaxed mb-4">
              Gabung jaringan konveksi se-Indonesia di Vexio. Kelola katalog produk, terima
              invoice otomatis, dan pantau pembukuan usaha dalam satu platform.
            </p>
            <ul className="flex flex-wrap items-center gap-4 text-[10px] md:text-xs text-gray-500 font-bold uppercase tracking-widest">
              <li className="flex items-center gap-1.5">
                <Check size={14} className="text-sky-300 shrink-0" strokeWidth={2.5} /> Auto Invoice
              </li>
              <li className="flex items-center gap-1.5">
                <Check size={14} className="text-sky-300 shrink-0" strokeWidth={2.5} /> Katalog Nasional
              </li>
              <li className="flex items-center gap-1.5">
                <Check size={14} className="text-sky-300 shrink-0" strokeWidth={2.5} /> Pembukuan Mudah
              </li>
            </ul>
          </div>

          <div className="w-full lg:w-[450px]">
            <form className="relative flex w-full" onSubmit={handleSubscribe}>
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (subscribed) setSubscribed(false);
                }}
                placeholder="Masukkan email konveksi kamu"
                className="w-full bg-white/5 border border-white/20 text-white placeholder-gray-500 text-sm pl-6 pr-[120px] py-4 rounded-full focus:outline-none focus:border-sky-300 focus:bg-white/10 transition-colors"
                required
              />
              <button
                type="submit"
                className="absolute right-1 top-1 bottom-1 bg-terra-blue text-terra-black px-5 md:px-6 rounded-full font-bold uppercase text-[10px] md:text-xs tracking-widest hover:bg-white transition-colors shadow-lg cursor-pointer"
              >
                Daftar
              </button>
            </form>
            {subscribed && (
              <p className="text-xs font-semibold text-sky-300 mt-2.5 pl-4">
                Terima kasih! Email Anda tercatat untuk update jaringan Vexio.
              </p>
            )}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-gray-500 font-sans">
          <div className="flex items-center gap-6 font-bold uppercase tracking-widest text-white/80">
            <Link href="#catalog" className="hover:text-terra-blue transition-colors">
              Catalog
            </Link>
            <Link href="#vendors" className="hover:text-terra-blue transition-colors">
              Network
            </Link>
            <Link href="/dashboard" className="hover:text-terra-blue transition-colors">
              Admin Panel
            </Link>
          </div>
          <span>&copy; 2026 Vexio Indonesia. All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
}
