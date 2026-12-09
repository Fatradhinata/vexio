"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Search,
  MapPin,
  ShieldCheck,
  Store,
  ShoppingBag,
  MessageCircle,
  X,
  CheckCircle2,
  ArrowRight,
  SlidersHorizontal,
} from "lucide-react";
import Navbar from "@/components/storefront/Navbar";
import FooterSection from "@/components/storefront/FooterSection";
import { useVexio } from "@/lib/vexio-store";
import { buildWhatsAppUrl, formatRupiah } from "@/lib/format";
import type { Invoice, Order, Product } from "@/types/vexio";

type SortMode = "NEWEST" | "PRICE_ASC" | "PRICE_DESC" | "MOQ_ASC";

export default function KatalogMarketplacePage() {
  const { authUser, products, categories, convections, placeOrder } = useVexio();

  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("ALL");
  const [selectedProvince, setSelectedProvince] = useState("ALL");
  const [selectedCity, setSelectedCity] = useState("ALL");
  const [selectedVendor, setSelectedVendor] = useState("ALL");
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [sortBy, setSortBy] = useState<SortMode>("NEWEST");

  const [checkoutProduct, setCheckoutProduct] = useState<Product | null>(null);
  const [quantity, setQuantity] = useState(12);
  const [sizeDetail, setSizeDetail] = useState("M: 5, L: 5, XL: 2");
  const [notes, setNotes] = useState("");
  const [checkoutError, setCheckoutError] = useState("");
  const [createdResult, setCreatedResult] = useState<{
    order: Order;
    invoice: Invoice;
  } | null>(null);

  const provinces = useMemo(
    () => Array.from(new Set(convections.map((c) => c.province))).sort(),
    [convections]
  );

  const cities = useMemo(() => {
    const base =
      selectedProvince === "ALL"
        ? convections
        : convections.filter((c) => c.province === selectedProvince);
    return Array.from(new Set(base.map((c) => c.city))).sort();
  }, [convections, selectedProvince]);

  const filteredProducts = useMemo(() => {
    const list = products.filter((prod) => {
      if (!prod.is_active) return false;
      const vendor = convections.find((c) => c.id === prod.convection_id);
      if (!vendor) return false;

      if (verifiedOnly && !vendor.is_verified) return false;
      if (selectedCategory !== "ALL" && prod.category_id !== selectedCategory) return false;
      if (selectedProvince !== "ALL" && vendor.province !== selectedProvince) return false;
      if (selectedCity !== "ALL" && vendor.city !== selectedCity) return false;
      if (selectedVendor !== "ALL" && vendor.id !== selectedVendor) return false;

      const q = search.trim().toLowerCase();
      if (q) {
        const hit =
          prod.name.toLowerCase().includes(q) ||
          prod.description.toLowerCase().includes(q) ||
          vendor.shop_name.toLowerCase().includes(q) ||
          vendor.city.toLowerCase().includes(q) ||
          vendor.province.toLowerCase().includes(q);
        if (!hit) return false;
      }

      return true;
    });

    if (sortBy === "PRICE_ASC") return [...list].sort((a, b) => a.price - b.price);
    if (sortBy === "PRICE_DESC") return [...list].sort((a, b) => b.price - a.price);
    if (sortBy === "MOQ_ASC") return [...list].sort((a, b) => a.min_order - b.min_order);
    return list;
  }, [
    products,
    convections,
    verifiedOnly,
    selectedCategory,
    selectedProvince,
    selectedCity,
    selectedVendor,
    search,
    sortBy,
  ]);

  const openCheckout = (product: Product) => {
    setCheckoutProduct(product);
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
      customerName: authUser?.name || "",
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

  const resetFilters = () => {
    setSearch("");
    setSelectedCategory("ALL");
    setSelectedProvince("ALL");
    setSelectedCity("ALL");
    setSelectedVendor("ALL");
    setVerifiedOnly(false);
    setSortBy("NEWEST");
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-terra-black">
      <Navbar />

      {/* Top Marketplace Header */}
      <section className="bg-terra-blue pt-28 pb-12 px-6 border-b border-terra-black/10">
        <div className="max-w-7xl mx-auto space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-terra-black/70 mb-2">
                Marketplace Konveksi Se-Indonesia
              </p>
              <h1 className="font-display font-black text-3xl sm:text-5xl uppercase tracking-tight text-terra-black">
                Katalog Nasional Vexio
              </h1>
            </div>
            <p className="text-sm font-medium text-terra-black/75 max-w-md">
              Bandingkan produk dari {convections.length} konveksi di berbagai kota Indonesia. Bisa
              pesan langsung (auto-invoice) atau konsultasi lewat WhatsApp.
            </p>
          </div>

          {/* Search Bar */}
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-terra-black/50"
              />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Cari jersey, kaos, jaket, nama konveksi, atau kota (misal: Bandung, Surabaya)..."
                className="w-full pl-11 pr-4 py-3.5 rounded-full bg-white border border-terra-black/15 text-sm font-semibold focus:outline-none focus:border-terra-black shadow-sm"
              />
            </div>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortMode)}
              className="px-5 py-3.5 rounded-full bg-white border border-terra-black/15 text-xs font-bold uppercase tracking-wider focus:outline-none cursor-pointer"
              aria-label="Urutkan produk"
            >
              <option value="NEWEST">Urutkan: Terbaru</option>
              <option value="PRICE_ASC">Harga Terendah</option>
              <option value="PRICE_DESC">Harga Tertinggi</option>
              <option value="MOQ_ASC">Min. Order Terendah</option>
            </select>
          </div>

          {/* Vendor Strip Se-Indonesia */}
          <div className="flex gap-2.5 overflow-x-auto pb-1">
            <button
              type="button"
              onClick={() => setSelectedVendor("ALL")}
              className={`shrink-0 inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                selectedVendor === "ALL"
                  ? "bg-terra-black text-white"
                  : "bg-white/80 text-terra-black hover:bg-white"
              }`}
            >
              <Store size={13} />
              Semua Konveksi ({convections.length})
            </button>
            {convections.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setSelectedVendor(selectedVendor === c.id ? "ALL" : c.id)}
                className={`shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  selectedVendor === c.id
                    ? "bg-terra-black text-terra-blue"
                    : "bg-white/80 text-terra-black hover:bg-white"
                }`}
              >
                <span>{c.shop_name}</span>
                <span className="opacity-65">({c.city})</span>
                {c.is_verified && <ShieldCheck size={12} className="text-emerald-600" />}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Main Marketplace Body */}
      <main className="flex-grow py-12 px-6 max-w-7xl w-full mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Filter Sidebar */}
          <aside className="lg:col-span-3 space-y-6">
            <div className="rounded-3xl border border-gray-200 bg-white p-6 space-y-5 sticky top-24">
              <div className="flex items-center justify-between pb-3 border-b border-gray-100">
                <span className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-terra-black">
                  <SlidersHorizontal size={14} />
                  Filter Lokasi &amp; Produk
                </span>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="text-[11px] font-bold text-terra-blue-dark hover:underline cursor-pointer"
                >
                  Reset
                </button>
              </div>

              {/* Provinsi */}
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-1.5">
                  Provinsi
                </label>
                <select
                  value={selectedProvince}
                  onChange={(e) => {
                    setSelectedProvince(e.target.value);
                    setSelectedCity("ALL");
                  }}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm font-semibold bg-white focus:outline-none focus:border-terra-black cursor-pointer"
                >
                  <option value="ALL">Semua Provinsi</option>
                  {provinces.map((p) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  ))}
                </select>
              </div>

              {/* Kota */}
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-1.5">
                  Kota / Kabupaten
                </label>
                <select
                  value={selectedCity}
                  onChange={(e) => setSelectedCity(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm font-semibold bg-white focus:outline-none focus:border-terra-black cursor-pointer"
                >
                  <option value="ALL">Semua Kota</option>
                  {cities.map((city) => (
                    <option key={city} value={city}>
                      {city}
                    </option>
                  ))}
                </select>
              </div>

              {/* Kategori */}
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-2">
                  Kategori
                </label>
                <div className="flex flex-col gap-1.5">
                  <button
                    type="button"
                    onClick={() => setSelectedCategory("ALL")}
                    className={`text-left px-3.5 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                      selectedCategory === "ALL"
                        ? "bg-terra-black text-white"
                        : "bg-gray-50 text-terra-black/75 hover:bg-terra-blue/30"
                    }`}
                  >
                    Semua Kategori
                  </button>
                  {categories.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setSelectedCategory(cat.id)}
                      className={`text-left px-3.5 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                        selectedCategory === cat.id
                          ? "bg-terra-black text-white"
                          : "bg-gray-50 text-terra-black/75 hover:bg-terra-blue/30"
                      }`}
                    >
                      {cat.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Verified Toggle */}
              <label className="flex items-center gap-2.5 pt-2 border-t border-gray-100 cursor-pointer">
                <input
                  type="checkbox"
                  checked={verifiedOnly}
                  onChange={(e) => setVerifiedOnly(e.target.checked)}
                  className="h-4 w-4 rounded border-gray-300 accent-terra-black cursor-pointer"
                />
                <span className="text-xs font-bold text-terra-black">
                  Hanya Vendor Terverifikasi
                </span>
              </label>
            </div>
          </aside>

          {/* Right Product Grid */}
          <div className="lg:col-span-9 space-y-5">
            <div className="flex items-center justify-between text-xs font-bold text-gray-500 uppercase tracking-wider">
              <span>Menampilkan {filteredProducts.length} produk konveksi</span>
            </div>

            {filteredProducts.length === 0 ? (
              <div className="rounded-3xl border border-gray-200 bg-gray-50 p-12 text-center space-y-3">
                <p className="font-display font-bold text-lg text-terra-black">
                  Produk tidak ditemukan
                </p>
                <p className="text-sm text-gray-500">
                  Coba ubah filter provinsi, kota, atau kategori yang dipilih.
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="px-6 py-2.5 rounded-full bg-terra-black text-white text-xs font-bold uppercase tracking-wider cursor-pointer"
                >
                  Reset Filter
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredProducts.map((prod) => {
                  const vendor = convections.find((c) => c.id === prod.convection_id);
                  const cat = categories.find((c) => c.id === prod.category_id);
                  const waMessage = `Halo ${vendor?.shop_name || "Admin"}, saya tertarik memesan produk "${prod.name}" (${formatRupiah(prod.price)}/pcs, min. order ${prod.min_order} pcs) dari katalog Vexio.`;
                  const waUrl = buildWhatsAppUrl(vendor?.phone, waMessage);

                  return (
                    <article
                      key={prod.id}
                      className="group flex flex-col bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgb(0,0,0,0.1)] hover:-translate-y-1 transition-all duration-300"
                    >
                      <div className="w-full aspect-[4/5] bg-gray-50 relative overflow-hidden">
                        <img
                          src={prod.image_url}
                          alt={prod.name}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        {cat && (
                          <span className="absolute top-3.5 left-3.5 bg-white/90 backdrop-blur-md text-terra-black px-3.5 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest shadow-sm">
                            {cat.name}
                          </span>
                        )}
                        {vendor && (
                          <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-1 bg-terra-black/85 backdrop-blur-md text-white px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider truncate">
                              <MapPin size={11} className="text-terra-blue shrink-0" />
                              {vendor.city}, {vendor.province}
                            </span>
                            {vendor.is_verified && (
                              <span className="inline-flex items-center gap-1 bg-white/90 text-emerald-700 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase shrink-0">
                                <ShieldCheck size={11} />
                                Verified
                              </span>
                            )}
                          </div>
                        )}
                      </div>

                      <div className="p-5 flex flex-col flex-grow">
                        <p className="text-[11px] font-bold text-terra-blue-dark uppercase tracking-wider">
                          {vendor?.shop_name}
                        </p>
                        <h2 className="font-display font-black text-base text-terra-black uppercase tracking-tight mt-1">
                          {prod.name}
                        </h2>
                        <p className="text-xs text-gray-500 mt-1.5 line-clamp-2 flex-grow">
                          {prod.description}
                        </p>

                        <div className="mt-4 pt-3 border-t border-gray-100 flex items-baseline justify-between">
                          <span className="font-display font-black text-lg text-terra-black">
                            {formatRupiah(prod.price)}
                          </span>
                          <span className="text-[11px] font-bold text-gray-400">
                            Min. {prod.min_order} pcs
                          </span>
                        </div>

                        <div className="mt-4 grid grid-cols-2 gap-2">
                          <button
                            type="button"
                            onClick={() => openCheckout(prod)}
                            className="inline-flex items-center justify-center gap-1.5 bg-terra-black text-white py-2.5 px-3 rounded-full text-[11px] font-bold uppercase tracking-wider hover:bg-terra-blue hover:text-terra-black transition-colors cursor-pointer"
                          >
                            <ShoppingBag size={13} />
                            Pesan
                          </button>
                          <a
                            href={waUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-1.5 bg-emerald-600 text-white py-2.5 px-3 rounded-full text-[11px] font-bold uppercase tracking-wider hover:bg-emerald-700 transition-colors"
                          >
                            <MessageCircle size={13} />
                            Via WA
                          </a>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </main>

      <FooterSection />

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
                    readOnly
                    value={authUser.name}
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
    </div>
  );
}
