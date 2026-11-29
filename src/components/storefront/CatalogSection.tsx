"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Search,
  MapPin,
  ShieldCheck,
  ShoppingBag,
  X,
  CheckCircle2,
  ArrowRight,
  Store,
} from "lucide-react";
import { useVexio } from "@/lib/vexio-store";
import { formatRupiah } from "@/lib/format";
import type { Invoice, Order, Product } from "@/types/vexio";

export default function CatalogSection() {
  const { products, categories, convections, placeOrder } = useVexio();

  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("ALL");
  const [selectedProvince, setSelectedProvince] = useState("ALL");

  const [checkoutProduct, setCheckoutProduct] = useState<Product | null>(null);
  const [customerName, setCustomerName] = useState("Andi Pratama");
  const [quantity, setQuantity] = useState(12);
  const [sizeDetail, setSizeDetail] = useState("M: 5, L: 5, XL: 2");
  const [notes, setNotes] = useState("");
  const [createdResult, setCreatedResult] = useState<{
    order: Order;
    invoice: Invoice;
  } | null>(null);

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
    setQuantity(product.min_order);
    setSizeDetail(`M: ${Math.ceil(product.min_order / 2)}, L: ${Math.floor(product.min_order / 2)}`);
    setNotes("");
    setCreatedResult(null);
  };

  const handleCheckoutSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!checkoutProduct) return;
    const safeQty = Math.max(checkoutProduct.min_order, quantity);
    const result = await placeOrder({
      productId: checkoutProduct.id,
      customerName,
      quantity: safeQty,
      sizeDetail,
      notes,
    });
    if (result) {
      setCreatedResult(result);
    }
  };

  return (
    <>
      <section id="catalog" className="relative py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-terra-blue-dark mb-2">
                Marketplace Katalog Nasional
              </p>
              <h2 className="font-display font-black text-3xl sm:text-4xl uppercase tracking-tight text-terra-black">
                Katalog Produk Konveksi
              </h2>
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
                  className="w-full pl-10 pr-4 py-3 rounded-full border border-terra-black/15 text-sm font-medium focus:outline-none focus:border-terra-black transition-colors"
                />
              </div>

              <select
                value={selectedProvince}
                onChange={(e) => setSelectedProvince(e.target.value)}
                className="px-4 py-3 rounded-full border border-terra-black/15 text-sm font-semibold bg-white focus:outline-none focus:border-terra-black cursor-pointer"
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
              className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                selectedCategory === "ALL"
                  ? "bg-terra-black text-white"
                  : "bg-slate-100 text-terra-black/75 hover:bg-terra-blue/40"
              }`}
            >
              Semua Kategori
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  selectedCategory === cat.id
                    ? "bg-terra-black text-white"
                    : "bg-slate-100 text-terra-black/75 hover:bg-terra-blue/40"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {/* Product Grid */}
          {activeProducts.length === 0 ? (
            <div className="rounded-3xl border border-terra-black/10 bg-slate-50 p-12 text-center">
              <p className="font-display font-bold text-lg text-terra-black">
                Produk tidak ditemukan
              </p>
              <p className="text-sm text-terra-black/65 mt-1">
                Coba ubah filter provinsi, kategori, atau kata kunci pencarian.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {activeProducts.map((product) => {
                const vendor = convections.find((c) => c.id === product.convection_id);
                const category = categories.find((c) => c.id === product.category_id);

                return (
                  <article
                    key={product.id}
                    className="group rounded-3xl border border-terra-black/12 bg-white overflow-hidden flex flex-col justify-between hover:border-terra-black hover:shadow-[0_14px_40px_rgba(26,26,26,0.08)] transition-all duration-300"
                  >
                    <div>
                      <div className="relative h-56 bg-terra-blue/30 overflow-hidden">
                        <img
                          src={product.image_url}
                          alt={product.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        {category && (
                          <span className="absolute top-4 left-4 bg-terra-black text-white px-3.5 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-wider">
                            {category.name}
                          </span>
                        )}
                      </div>

                      <div className="p-6">
                        {vendor && (
                          <div className="flex items-center justify-between gap-2 text-xs font-semibold text-terra-black/65 mb-2">
                            <span className="inline-flex items-center gap-1.5 truncate">
                              <MapPin size={13} className="shrink-0 text-terra-blue-dark" />
                              {vendor.city}, {vendor.province}
                            </span>
                            {vendor.is_verified && (
                              <span className="inline-flex items-center gap-1 text-emerald-700 font-bold shrink-0">
                                <ShieldCheck size={14} />
                                Verified
                              </span>
                            )}
                          </div>
                        )}

                        <h3 className="font-display font-bold text-lg text-terra-black leading-snug">
                          {product.name}
                        </h3>

                        {vendor && (
                          <p className="text-xs font-bold text-terra-black/55 mt-1">
                            {vendor.shop_name}
                          </p>
                        )}

                        <p className="text-sm text-terra-black/70 mt-3 line-clamp-2 leading-relaxed">
                          {product.description}
                        </p>
                      </div>
                    </div>

                    <div className="px-6 pb-6 pt-3 border-t border-terra-black/8 flex items-center justify-between gap-3">
                      <div>
                        <p className="font-display font-black text-lg text-terra-black">
                          {formatRupiah(product.price)}
                        </p>
                        <p className="text-xs font-semibold text-terra-black/55">
                          Min. order {product.min_order} pcs
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => openCheckout(product)}
                        className="inline-flex items-center gap-2 bg-terra-black text-white px-5 py-3 rounded-full text-xs font-bold uppercase tracking-wider hover:bg-terra-blue hover:text-terra-black transition-colors cursor-pointer"
                      >
                        <ShoppingBag size={14} />
                        Pesan
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Vendor Directory Section */}
      <section id="vendors" className="py-16 px-6 bg-slate-50 border-t border-terra-black/10">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-terra-blue-dark mb-2">
              Jaringan Mitra
            </p>
            <h2 className="font-display font-black text-2xl sm:text-3xl uppercase tracking-tight text-terra-black">
              Konveksi Terdaftar Se-Indonesia
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {convections.map((conv) => (
              <div
                key={conv.id}
                className="rounded-3xl bg-white border border-terra-black/10 p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="w-10 h-10 rounded-2xl bg-terra-blue flex items-center justify-center text-terra-black shrink-0">
                      <Store size={18} />
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider ${
                        conv.is_verified
                          ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                          : "bg-amber-50 text-amber-700 border border-amber-200"
                      }`}
                    >
                      {conv.is_verified ? "Terverifikasi" : "Menunggu Verifikasi"}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-base text-terra-black mt-4">
                    {conv.shop_name}
                  </h3>
                  <p className="text-xs font-semibold text-terra-black/60 mt-1 flex items-center gap-1">
                    <MapPin size={13} />
                    {conv.city}, {conv.province}
                  </p>
                  <p className="text-sm text-terra-black/70 mt-3 leading-relaxed">
                    {conv.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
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
                <h3 className="font-display font-black text-lg text-terra-black">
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

            {createdResult ? (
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
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-terra-black/20 text-sm font-medium focus:outline-none focus:border-terra-black"
                  />
                </div>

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
