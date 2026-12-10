"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";

const transitionEase = [0.22, 1, 0.36, 1] as const;

export default function HeroSection() {
  return (
    <section className="relative w-full min-h-screen bg-terra-blue pt-24 px-6 flex flex-col items-center overflow-hidden pb-0 md:pb-0">
      {/* 1. BACKGROUND GEOMETRIC LASER DRAW */}
      <div className="absolute inset-0 z-0 flex justify-center items-end opacity-15 pointer-events-none">
        <motion.div
          initial={{ scaleY: 0, opacity: 0 }}
          animate={{ scaleY: 1, opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.1, ease: transitionEase }}
          style={{ originY: 1 }}
          className="w-px h-full bg-terra-black rotate-45 transform origin-bottom-left -ml-[20%]"
        />
        <motion.div
          initial={{ scaleY: 0, opacity: 0 }}
          animate={{ scaleY: 1, opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.2, ease: transitionEase }}
          style={{ originY: 1 }}
          className="w-px h-full bg-terra-black rotate-45 transform origin-bottom-left ml-[20%]"
        />
        <motion.div
          initial={{ scaleY: 0, opacity: 0 }}
          animate={{ scaleY: 1, opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.15, ease: transitionEase }}
          style={{ originY: 1 }}
          className="w-px h-full bg-terra-black -rotate-45 transform origin-bottom-right mr-[20%]"
        />
        <motion.div
          initial={{ scaleY: 0, opacity: 0 }}
          animate={{ scaleY: 1, opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.25, ease: transitionEase }}
          style={{ originY: 1 }}
          className="w-px h-full bg-terra-black -rotate-45 transform origin-bottom-right -mr-[20%]"
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.4, delay: 0.1, ease: "easeOut" }}
          className="absolute top-1/3 w-[600px] h-[600px] bg-white/10 blur-[120px] rounded-full"
        />
      </div>

      {/* 2. HEADLINE DENGAN STAGGERED TEXT MASKING */}
      <div className="relative z-10 text-center mt-12 mb-38">
        <h1 className="font-display font-black text-5xl md:text-7xl uppercase tracking-tight leading-[1.1] text-terra-black">
          <span className="block overflow-hidden pb-1">
            <motion.span
              className="block"
              initial={{ y: "110%" }}
              animate={{ y: 0 }}
              transition={{ duration: 0.8, delay: 0.15, ease: transitionEase }}
            >
              Pesan Konveksi Dari
            </motion.span>
          </span>

          <span className="block overflow-hidden pt-1 pb-4 -mb-3">
            <motion.span
              className="inline-block"
              initial={{ y: "110%" }}
              animate={{ y: 0 }}
              transition={{ duration: 0.8, delay: 0.3, ease: transitionEase }}
            >
              Seluruh{" "}
              <span className="text-white drop-shadow-lg relative inline-block">
                Indonesia!
                <svg
                  className="absolute w-full h-4 -bottom-2 left-0 text-terra-black opacity-80"
                  viewBox="0 0 100 10"
                  preserveAspectRatio="none"
                >
                  <motion.path
                    d="M0 5 Q 50 15 100 5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="4"
                    strokeLinecap="round"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 0.8 }}
                    transition={{ duration: 0.7, delay: 0.85, ease: "easeInOut" }}
                  />
                </svg>
              </span>
            </motion.span>
          </span>
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5, ease: transitionEase }}
          className="mt-12"
        >
          <Link
            href="#catalog"
            className="inline-block bg-terra-black text-white px-10 py-4 rounded-full text-sm font-bold uppercase tracking-widest hover:bg-gray-800 hover:-translate-y-1 transition-all duration-300 shadow-[0_10px_30px_rgba(0,0,0,0.2)] font-sans cursor-pointer"
          >
            Order Now
          </Link>
        </motion.div>
      </div>

      {/* 3. LEFT CRAFT BADGE */}
      <motion.div
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, delay: 0.55, ease: transitionEase }}
        className="absolute left-10 bottom-32 z-20 hidden md:block backdrop-blur-md bg-white/5 p-5 rounded-2xl border border-white/10"
      >
        <motion.h3
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.65 }}
          className="font-display font-bold text-sm mb-4 uppercase tracking-wider text-terra-black"
        >
          Vexio Network Craft
        </motion.h3>

        <ul className="space-y-3 text-sm font-medium font-sans text-terra-black">
          <motion.li
            initial={{ opacity: 0, x: -15 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.75, ease: transitionEase }}
            className="flex items-center space-x-2"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            <span>Vendor Terverifikasi</span>
          </motion.li>

          <motion.li
            initial={{ opacity: 0, x: -15 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.85, ease: transitionEase }}
            className="flex items-center space-x-2"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
            </svg>
            <span>Pesan &amp; Lacak Mudah</span>
          </motion.li>

          <motion.li
            initial={{ opacity: 0, x: -15 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.95, ease: transitionEase }}
            className="flex items-center space-x-2"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"
              />
            </svg>
            <span>Konveksi Se-Indonesia</span>
          </motion.li>
        </ul>
      </motion.div>

      {/* RIGHT CALLOUT CARD */}
      <motion.div
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, delay: 0.7, ease: transitionEase }}
        className="absolute right-10 bottom-32 z-20 bg-terra-black text-white p-6 rounded-3xl max-w-xs shadow-2xl hidden md:block transition-transform hover:scale-105 duration-300"
      >
        <h4 className="font-display font-bold mb-2 text-sm uppercase">
          Pembukuan Otomatis
        </h4>
        <p className="text-xs text-gray-400 mb-4 leading-relaxed font-sans">
          Setiap pesanan dari katalog langsung menerbitkan invoice di dashboard vendor konveksi
          pilihanmu.
        </p>
        <Link
          href="/dashboard"
          className="inline-block bg-white/10 text-white border border-white/20 px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider hover:bg-white hover:text-terra-black transition font-sans cursor-pointer"
        >
          Dashboard Admin
        </Link>
      </motion.div>

      {/* 4. LAYERING DEPTH: ARCH FRAME & ATLET PORTRAIT */}
      <div className="relative z-10 flex-grow flex items-end justify-center w-full max-w-2xl mt-[-30px] md:mt-[-50px]">
        <motion.div
          initial={{ scaleY: 0, opacity: 0 }}
          animate={{ scaleY: 1, opacity: 1 }}
          transition={{ duration: 0.75, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          style={{ originY: 1 }}
          className="w-[85%] h-[250px] md:h-[550px] bg-gradient-to-t from-terra-black/10 to-transparent rounded-t-[200px] border-t border-terra-black/10 flex flex-col items-center justify-end overflow-visible"
        >
          <motion.img
            src="/images/terra-athlete.webp"
            alt="Vexio Apparel Portrait"
            initial={{ opacity: 0, y: 70 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.05 }}
            transition={{
              opacity: { duration: 0.85, delay: 0.45, ease: transitionEase },
              y: { duration: 0.85, delay: 0.45, ease: transitionEase },
              scale: { duration: 0.5, ease: "easeOut" },
            }}
            className="w-full h-[110%] relative z-10 object-contain object-bottom drop-shadow-2xl cursor-pointer"
          />
        </motion.div>
      </div>

      {/* 5. STAGGERED 3-LAYER WAVE DOME DIVIDER */}
      <div className="absolute bottom-[-1px] left-0 w-full overflow-hidden leading-[0] z-20 pointer-events-none">
        <svg
          className="relative block w-full h-[50px] md:h-[90px]"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1920 100"
          preserveAspectRatio="none"
        >
          <motion.path
            d="M0,100 C640,0 1280,0 1920,100 Z"
            className="fill-white/20"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5, ease: "easeOut" }}
          />
          <motion.path
            d="M0,100 C640,35 1280,35 1920,100 Z"
            className="fill-white/50"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.62, ease: "easeOut" }}
          />
          <motion.path
            d="M0,100 C640,70 1280,70 1920,100 Z"
            className="fill-white"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.74, ease: "easeOut" }}
          />
        </svg>
      </div>
    </section>
  );
}
