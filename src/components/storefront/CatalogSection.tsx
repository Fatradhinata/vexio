"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Search, MapPin, ShieldCheck, X, CheckCircle2, ArrowRight, MessageCircle } from "lucide-react";
import { useVexio } from "@/lib/vexio-store";
import { buildWhatsAppUrl, formatRupiah } from "@/lib/format";
import type { Invoice, Order, Product } from "@/types/vexio";

const easeTransition = [0.22, 1, 0.36, 1] as const;

export default function CatalogSection() {
  const { authUser, products, categories, convections, placeOrder } = useVexio();

  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("ALL");
  const [selectedProvince, setSelectedProvince] = useState("ALL");

  const [checkoutProduct, setCheckoutProduct] = useState<Product | null>(null);
  const [customerName, setCustomerName] = useState("");
  const [quantity, setQuantity] = useState(12);
  const [sizeDetail, setSizeDetail] = useState("M: 5, L: 5, XL: 2");
  const [notes, setNotes] = useState("");
  const [checkoutError, setCheckoutError] = useState("");
  const [createdResult, setCreatedResult] = useState<{
    order: Order;
    invoice: Invoice;
  } | null>(null);

  useEffect(() => {
    const onFilter = (ev: Event) => {
      const custom = ev as CustomEvent<{ query?: string }>;
      const q = custom.detail?.query || "";
      if (!q) return;
      const lower = q.toLowerCase();
      const matchedCategory = categories.find(
        (c) => lower.includes(c.name.toLowerCase()) || c.name.toLowerCase().includes(lower)
      );
      if (matchedCategory) {
        setSelectedCategory(matchedCategory.id);
        setSearch("");
      } else {
        setSelectedCategory("ALL");
        setSearch(q.split(" ")[0]);
      }
    };
    window.addEventListener("vexio:filter-catalog", onFilter);
    return () => window.removeEventListener("vexio:filter-catalog", onFilter);
  }, [categories]);

  const provinces = useMemo(() => {
    const unique = Array.from(new Set(convections.map((c) => c.province)));
    return unique.sort();
  }, [convections]);

  const activeProducts = useMemo(() => {
    return products.filter((prod) => {
      if (!prod.is_active) return false;
      const vendor = convections.find((c) => c.id === prod.convection_id);
      if (!vendor) return false;

      const matchesSearch =
        prod.name.toLowerCase().includes(search.toLowerCase()) ||
        vendor.shop_name.toLowerCase().includes(search.toLowerCase()) ||
        vendor.city.toLowerCase().includes(search.toLowerCase());

      const matchesCat =
        selectedCategory === "ALL" || prod.category_id === selectedCategory;

      const matchesProv =
        selectedProvince === "ALL" || vendor.province === selectedProvince;

      return matchesSearch && matchesCat && matchesProv;
    });
  }, [products, convections, search, selectedCategory, selectedProvince]);

  const openCheckout = (product: Product) => {
    setCheckoutProduct(product);
    setCustomerName(authUser?.name || "");
    setQuantity(product.min_order);
    setSizeDetail(
      `M: ${Math.ceil(product.min_order / 2)}, L: ${Math.floor(product.min_order / 2)}`
    );
    setNotes("");
    setCheckoutError("");
    setCreatedResult(null);
  };

  const handleCheckoutSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!checkoutProduct) return;
    setCheckoutError("");
    const safeQty = Math.max(checkoutProduct.min_order, quantity);
    const result = await placeOrder({
      productId: checkoutProduct.id,
      customerName: authUser?.name || customerName,
      quantity: safeQty,
      sizeDetail,
      notes,
    });
    if (result) {
      setCreatedResult(result);
    } else {
      setCheckoutError("Gagal membuat pesanan. Pastikan Anda sudah login.");
    }
  };

  return (
    <>
      <section
        id="catalog"
        className="relative w-full bg-white py-16 md:py-24 px-6 md:px-12 border-b border-gray-100 overflow-hidden scroll-mt-20"
      >
        {/* Terra Background Shapes & Decorative Patterns */}
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden flex justify-center items-center">
          <div className="absolute top-10 left-10 opacity-[0.03] md:opacity-[0.1]">
            <svg width="300" height="300" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="dotGrid" width="25" height="25" patternUnits="userSpaceOnUse">
                  <circle cx="3" cy="3" r="3" fill="currentColor" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#dotGrid)" className="text-terra-black" />
            </svg>
          </div>

          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 opacity-[0.02] select-none flex w-full justify-center">
            <span className="font-display font-black text-[6rem] sm:text-[10rem] md:text-[14rem] lg:text-[20rem] leading-none uppercase tracking-tighter text-terra-black whitespace-nowrap">
              GEAR UP
            </span>
          </div>

          <div className="absolute bottom-4 right-4 sm:bottom-8 sm:right-8 md:bottom-10 md:right-10 w-64 h-64 sm:w-80 sm:h-80 md:w-[450px] md:h-[450px] opacity-[0.03] md:opacity-[0.04]">
            <svg viewBox="0 0 100 100" fill="none" className="w-full h-full">
              <circle cx="50" cy="50" r="45" stroke="currentColor" strokeWidth="0.5" className="text-terra-black" strokeDasharray="2 2" />
              <circle cx="50" cy="50" r="35" stroke="currentColor" strokeWidth="1" className="text-terra-black" />
              <circle cx="50" cy="50" r="20" stroke="currentColor" strokeWidth="2" className="text-terra-black" />
              <path d="M0,50 L100,50 M50,0 L50,100" stroke="currentColor" strokeWidth="0.5" className="text-terra-black" />
            </svg>
          </div>
        </div>

        {/* Main Catalog Content */}
        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 md:mb-12 gap-6">
            <div className="max-w-2xl">
              <motion.h2
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7, ease: easeTransition }}
                className="font-display font-black text-3xl sm:text-4xl text-terra-black uppercase tracking-tight mb-3 md:mb-4"
              >
                Featured Catalog
              </motion.h2>
              <p className="text-gray-500 text-sm md:text-base font-medium leading-relaxed font-sans">
                Katalog produk konveksi pilihan dari vendor terverifikasi di seluruh Indonesia.
                Checkout langsung atau pesan lewat WhatsApp.
              </p>
              <Link
                href="/katalog"
                className="inline-flex items-center gap-2 mt-4 text-xs font-black uppercase tracking-widest text-terra-black border-b-2 border-terra-black pb-1 hover:text-terra-blue-dark hover:border-terra-blue-dark transition-colors"
              >
                <span>Buka Marketplace Katalog (/katalog)</span>
                <ArrowRight size={14} />
              </Link>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
              <div className="relative flex-1 sm:w-64">
                <Search
                  size={16}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-terra-black/45"
                />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Cari produk, kota, vendor..."
                  className="w-full pl-10 pr-4 py-3 rounded-full border border-gray-200 text-sm font-medium bg-white focus:outline-none focus:border-terra-black transition-colors"
                />
              </div>

              <select
                value={selectedProvince}
                onChange={(e) => setSelectedProvince(e.target.value)}
                className="px-4 py-3 rounded-full border border-gray-200 text-sm font-semibold bg-white focus:outline-none focus:border-terra-black cursor-pointer"
              >
                <option value="ALL">Semua Provinsi</option>
                {provinces.map((prov) => (
                  <option key={prov} value={prov}>
                    {prov}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2.5 mb-10">
            <button
              type="button"
              onClick={() => setSelectedCategory("ALL")}
              className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest transition-all cursor-pointer ${
                selectedCategory === "ALL"
                  ? "bg-terra-black text-white"
                  : "bg-gray-100 text-terra-black/75 hover:bg-terra-blue/50"
              }`}
            >
              Semua Kategori
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest transition-all cursor-pointer ${
                  selectedCategory === cat.id
                    ? "bg-terra-black text-white"
                    : "bg-gray-100 text-terra-black/75 hover:bg-terra-blue/50"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {/* Terra Product Cards Grid */}
          {activeProducts.length === 0 ? (
            <div className="rounded-3xl border border-gray-200 bg-gray-50 p-12 text-center">
              <p className="font-display font-bold text-lg text-terra-black">
                Produk tidak ditemukan
              </p>
              <p className="text-sm text-gray-500 mt-1">
                Coba ubah filter provinsi, kategori, atau kata kunci pencarian.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10">
              {activeProducts.map((prod, index) => {
                const vendor = convections.find((c) => c.id === prod.convection_id);
                const cat = categories.find((c) => c.id === prod.category_id);

                return (
                  <motion.div
                    key={prod.id}
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{
                      duration: 0.65,
                      delay: index * 0.08,
                      ease: easeTransition,
                    }}
                    className="group flex flex-col bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgb(0,0,0,0.12)] hover:-translate-y-2 transition-all duration-500 font-sans"
                  >
                    {/* Product Thumbnail (4:5 Terra Aspect) */}
                    <div className="w-full aspect-[4/5] bg-gray-50 relative overflow-hidden flex items-center justify-center">
                      <img
                        src={prod.image_url}
                        alt={prod.name}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />

                      {cat && (
                        <div className="absolute top-4 left-4 z-10">
                          <span className="bg-white/90 backdrop-blur-md text-terra-black px-4 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest shadow-sm">
                            {cat.name}
                          </span>
                        </div>
                      )}

                      {vendor && (
                        <div className="absolute bottom-4 left-4 right-4 z-10 flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1.5 bg-terra-black/85 backdrop-blur-md text-white px-3.5 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider truncate">
                            <MapPin size={11} className="text-terra-blue shrink-0" />
                            {vendor.city}
                          </span>
                          {vendor.is_verified && (
                            <span className="inline-flex items-center gap-1 bg-white/90 backdrop-blur-md text-emerald-700 px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider shrink-0">
                              <ShieldCheck size={12} />
                              Verified
                            </span>
                          )}
                        </div>
                      )}

                      <div className="absolute inset-0 bg-terra-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </div>

                    {/* Product Info & Action */}
                    <div className="p-5 md:p-8 flex flex-col flex-grow bg-white relative z-20">
                      <div className="mb-4 md:mb-6">
                        <h3 className="text-lg md:text-xl font-display font-black text-terra-black uppercase tracking-tight mb-1">
                          {prod.name}
                        </h3>
                        <p className="text-xs md:text-sm text-gray-500 font-medium">
                          {vendor?.shop_name} • Min. {prod.min_order} pcs
                        </p>
                      </div>

                      <div className="mt-auto flex items-center justify-between gap-2">
                        <span className="text-xl md:text-2xl font-black text-terra-black font-display">
                          {formatRupiah(prod.price)}
                        </span>

                        <div className="flex items-center gap-2 shrink-0">
                          <a
                            href={buildWhatsAppUrl(
                              vendor?.phone,
                              `Halo ${vendor?.shop_name || "Admin"}, saya ingin memesan "${prod.name}" (${formatRupiah(prod.price)}/pcs, min. order ${prod.min_order} pcs) dari Vexio.`
                            )}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-emerald-600 text-white w-10 h-10 md:w-11 md:h-11 rounded-full flex items-center justify-center hover:bg-emerald-700 transition-colors duration-300 shadow-lg active:scale-95"
                            aria-label={`Pesan ${prod.name} lewat WhatsApp`}
                            title="Pesan via WhatsApp"
                          >
                            <MessageCircle size={18} />
                          </a>

                          <button
                            type="button"
                            onClick={() => openCheckout(prod)}
                            className="bg-terra-black text-white w-10 h-10 md:w-11 md:h-11 rounded-full flex items-center justify-center hover:bg-terra-blue hover:text-terra-black transition-colors duration-300 shadow-lg cursor-pointer active:scale-95"
                            aria-label={`Pesan ${prod.name}`}
                            title="Pesan Langsung (Auto-Invoice)"
                          >
                            <svg
                              className="w-4 h-4 md:w-5 md:h-5"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                              />
                            </svg>
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Checkout & Auto-Invoice Modal */}
      {checkoutProduct && (
        <div className="fixed inset-0 z-50 bg-terra-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border border-terra-black/15 w-full max-w-lg overflow-hidden shadow-2xl">
            <div className="bg-terra-blue px-6 py-5 flex items-center justify-between border-b border-terra-black/10">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-widest text-terra-black/70">
                  Checkout Katalog Vexio
                </p>
                <h3 className="font-display font-black text-lg text-terra-black uppercase">
                  {createdResult ? "Invoice Otomatis Terbit" : checkoutProduct.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setCheckoutProduct(null)}
                className="p-2 rounded-full bg-white/70 hover:bg-white text-terra-black cursor-pointer"
                aria-label="Tutup modal"
              >
                <X size={18} />
              </button>
            </div>

            {!authUser ? (
              <div className="p-6 space-y-4 text-center">
                <p className="text-sm font-semibold text-terra-black">
                  Silakan masuk terlebih dahulu agar pesanan &amp; invoice tercatat atas akun Anda.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <Link
                    href="/login"
                    className="flex-1 bg-terra-black text-white py-3.5 px-5 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-terra-blue hover:text-terra-black border border-terra-black transition-colors"
                  >
                    Masuk Sekarang
                  </Link>
                  <Link
                    href="/register"
                    className="flex-1 py-3.5 px-5 rounded-full border border-terra-black/20 text-xs font-bold uppercase tracking-widest hover:bg-slate-100"
                  >
                    Daftar Akun
                  </Link>
                </div>
              </div>
            ) : createdResult ? (
              <div className="p-6 space-y-5">
                <div className="flex items-start gap-3 rounded-2xl bg-emerald-50 border border-emerald-200 p-4">
                  <CheckCircle2 className="text-emerald-600 shrink-0 mt-0.5" size={20} />
                  <div>
                    <p className="font-bold text-sm text-emerald-950">
                      Pesanan berhasil dibuat &amp; Invoice otomatis ter-generate!
                    </p>
                    <p className="text-xs text-emerald-800 mt-1">
                      Invoice langsung masuk ke dashboard Vendor konveksi dan siap diverifikasi.
                    </p>
                  </div>
                </div>

                <div className="rounded-2xl border border-terra-black/10 bg-slate-50 p-4 space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-terra-black/60">Nomor Invoice</span>
                    <span className="font-display font-bold text-terra-black">
                      {createdResult.invoice.invoice_number}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-terra-black/60">Kode Pesanan</span>
                    <span className="font-bold text-terra-black">
                      {createdResult.order.order_code}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-terra-black/60">Status Pembayaran</span>
                    <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">
                      {createdResult.invoice.payment_status}
                    </span>
                  </div>
                  <div className="flex justify-between pt-2 border-t border-terra-black/10">
                    <span className="font-bold text-terra-black">Total Tagihan</span>
                    <span className="font-display font-black text-base text-terra-black">
                      {formatRupiah(createdResult.invoice.total_amount)}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <Link
                    href="/dashboard/orders"
                    className="flex-1 inline-flex items-center justify-center gap-2 bg-terra-black text-white py-3.5 px-5 rounded-full text-xs font-bold uppercase tracking-wider hover:bg-terra-blue hover:text-terra-black transition-colors"
                  >
                    Lihat di Dashboard Invoice
                    <ArrowRight size={14} />
                  </Link>
                  <button
                    type="button"
                    onClick={() => setCheckoutProduct(null)}
                    className="py-3.5 px-5 rounded-full border border-terra-black/20 text-xs font-bold uppercase tracking-wider hover:bg-slate-100 cursor-pointer"
                  >
                    Tutup
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleCheckoutSubmit} className="p-6 space-y-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-terra-black/70 mb-1.5">
                    Nama Pemesan / Komunitas
                  </label>
                  <input
                    type="text"
                    required
                    readOnly
                    value={customerName}
                    className="w-full px-4 py-2.5 rounded-xl border border-terra-black/15 bg-slate-50 text-sm font-bold text-terra-black/80"
                  />
                </div>
                {checkoutError && (
                  <p className="text-xs font-bold text-rose-600">{checkoutError}</p>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-terra-black/70 mb-1.5">
                      Jumlah (Min. {checkoutProduct.min_order} pcs)
                    </label>
                    <input
                      type="number"
                      min={checkoutProduct.min_order}
                      required
                      value={quantity}
                      onChange={(e) => setQuantity(Number(e.target.value))}
                      className="w-full px-4 py-2.5 rounded-xl border border-terra-black/20 text-sm font-bold focus:outline-none focus:border-terra-black"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-terra-black/70 mb-1.5">
                      Rincian Ukuran
                    </label>
                    <input
                      type="text"
                      required
                      value={sizeDetail}
                      onChange={(e) => setSizeDetail(e.target.value)}
                      placeholder="M: 10, L: 15"
                      className="w-full px-4 py-2.5 rounded-xl border border-terra-black/20 text-sm font-medium focus:outline-none focus:border-terra-black"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-terra-black/70 mb-1.5">
                    Catatan Pesanan (Opsional)
                  </label>
                  <textarea
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Contoh: Warna navy kombinasi biru muda, logo di dada kiri"
                    className="w-full px-4 py-2.5 rounded-xl border border-terra-black/20 text-sm font-medium focus:outline-none focus:border-terra-black"
                  />
                </div>

                <div className="rounded-2xl bg-terra-blue/35 border border-terra-black/10 p-4 flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-terra-black/75">
                    Estimasi Total Invoice
                  </span>
                  <span className="font-display font-black text-lg text-terra-black">
                    {formatRupiah(
                      checkoutProduct.price * Math.max(checkoutProduct.min_order, quantity || 0)
                    )}
                  </span>
                </div>

                <button
                  type="submit"
                  className="w-full bg-terra-black text-white py-3.5 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-terra-blue hover:text-terra-black border border-terra-black transition-colors cursor-pointer"
                >
                  Buat Pesanan &amp; Generate Invoice
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
