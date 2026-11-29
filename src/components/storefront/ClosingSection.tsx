"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";

const easeTransition = [0.22, 1, 0.36, 1] as const;

export default function ClosingSection() {
  return (
    <section
      id="vendors"
      className="relative w-full bg-terra-blue overflow-hidden flex flex-col justify-center pt-32 pb-24"
    >
      {/* Slanted edge divider */}
      <div className="absolute top-[-1px] left-0 w-full overflow-hidden leading-[0] z-20 pointer-events-none">
        <svg
          className="relative block w-full h-[40px] md:h-[90px]"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path d="M0,0 L1200,0 L0,120 Z" className="fill-white" />
        </svg>
      </div>

      {/* Kinetic Marquee Ribbon */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: -20 }}
        whileInView={{ opacity: 1, scale: 1.1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.85, ease: easeTransition }}
        className="absolute top-20 md:top-28 left-0 w-full overflow-hidden border-y-4 border-terra-black py-3.5 bg-terra-black text-terra-blue transform -rotate-2 z-10 shadow-xl select-none whitespace-nowrap"
      >
        <div className="animate-marquee inline-flex items-center whitespace-nowrap font-display font-black text-xl md:text-3xl uppercase tracking-widest">
          <span className="inline-flex items-center shrink-0 pr-8 whitespace-nowrap">
            VEXIO INDONESIA <span className="mx-6 text-white">•</span> KATALOG
            KONVEKSI NASIONAL <span className="mx-6 text-white">•</span> AUTO
            INVOICE <span className="mx-6 text-white">•</span> PEMBUKUAN VENDOR{" "}
            <span className="mx-6 text-white">•</span>
          </span>
          <span className="inline-flex items-center shrink-0 pr-8 whitespace-nowrap">
            VEXIO INDONESIA <span className="mx-6 text-white">•</span> KATALOG
            KONVEKSI NASIONAL <span className="mx-6 text-white">•</span> AUTO
            INVOICE <span className="mx-6 text-white">•</span> PEMBUKUAN VENDOR{" "}
            <span className="mx-6 text-white">•</span>
          </span>
        </div>
      </motion.div>

      {/* Architectural closing callout */}
      <div className="max-w-7xl mx-auto px-6 mt-40 md:mt-48 grid grid-cols-1 md:grid-cols-12 gap-12 items-center relative z-0">
        <div className="md:col-span-7">
          <h2 className="font-display font-black text-7xl md:text-[9rem] leading-[0.85] tracking-tighter text-terra-black uppercase mix-blend-multiply">
            <motion.span
              initial={{ opacity: 0, x: -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.75, ease: easeTransition }}
              className="block"
            >
              Built
            </motion.span>

            <motion.span
              initial={{ opacity: 0, scale: 0.85 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.75, delay: 0.12, ease: easeTransition }}
              className="text-transparent block"
              style={{ WebkitTextStroke: "3px #1A1A1A" }}
            >
              To
            </motion.span>

            <motion.span
              initial={{ opacity: 0, x: -40, y: 25 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.75, delay: 0.24, ease: easeTransition }}
              className="block"
            >
              Scale.
            </motion.span>
          </h2>
        </div>

        <div className="md:col-span-5 flex flex-col space-y-8">
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            whileInView={{ scaleX: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: easeTransition }}
            style={{ originX: 0 }}
            className="w-full h-1.5 bg-terra-black"
          />

          <div className="space-y-5">
            <h3 className="font-display font-bold text-xl uppercase tracking-widest text-terra-black">
              Satu Platform Se-Indonesia
            </h3>
            <p className="text-sm md:text-base font-medium text-terra-black/80 leading-relaxed font-sans">
              Dari Bandung, Surabaya, Yogyakarta, Medan hingga Makassar. Pelanggan pesan dari
              katalog, vendor konveksi langsung terima invoice dan pembukuan otomatis.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="#catalog"
                className="inline-block bg-terra-black text-white px-7 py-3.5 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-white hover:text-terra-black transition-colors shadow-lg"
              >
                Eksplor Katalog
              </Link>
              <Link
                href="/dashboard"
                className="inline-block bg-white text-terra-black px-7 py-3.5 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-terra-black hover:text-white transition-colors border border-terra-black/20"
              >
                Masuk Dashboard
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
