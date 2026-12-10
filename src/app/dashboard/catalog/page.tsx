"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { Plus, Trash2, Eye, EyeOff, X, Package, CheckCircle2, Layers, Pencil, Upload, Loader2, Image as ImageIcon, Search, Store, MapPin, Phone } from "lucide-react";
import { useVexio } from "@/lib/vexio-store";
import { formatRupiah } from "@/lib/format";
import { PageHeaderBanner } from "@/components/ui/PageHeaderBanner";
import { StatsCard } from "@/components/ui/StatsCard";
import { SectionHeader } from "@/components/ui/SectionHeader";
import type { Product } from "@/types/vexio";

const IMAGE_PRESETS = [
  { label: "Jersey 1", url: "/images/online-jersey-1.webp" },
  { label: "Jersey 2", url: "/images/online-jersey-2.webp" },
  { label: "Kemeja / Jersey 3", url: "/images/online-jersey-3.webp" },
  { label: "Kaos Event", url: "/images/athlete-action.webp" },
  { label: "Jaket / Tracktop", url: "/images/masked-athlete.webp" },
];

export default function VendorCatalogPage() {
  const {
    currentRole,
    activeConvectionId,
    products,
    categories,
    convections,
    addProduct,
    updateProduct,
    toggleProductActive,
    deleteProduct,
  } = useVexio();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [categoryId, setCategoryId] = useState(categories[0]?.id || "cat-1");
  const [price, setPrice] = useState(95000);
  const [minOrder, setMinOrder] = useState(12);
  const [description, setDescription] = useState("");
  const [imageUrl, setImageUrl] = useState(IMAGE_PRESETS[0].url);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterVendorId, setFilterVendorId] = useState("ALL");
  const [filterCategoryId, setFilterCategoryId] = useState("ALL");
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const visibleProducts = products.filter((p) => {
    if (currentRole === "VENDOR" && p.convection_id !== activeConvectionId) {
      return false;
    }
    if (currentRole === "SUPER_ADMIN" && filterVendorId !== "ALL" && p.convection_id !== filterVendorId) {
      return false;
    }
    if (filterCategoryId !== "ALL" && p.category_id !== filterCategoryId) {
      return false;
    }
    const q = searchQuery.trim().toLowerCase();
    if (q) {
      const vendor = convections.find((c) => c.id === p.convection_id);
      const match =
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        (vendor?.shop_name || "").toLowerCase().includes(q) ||
        (vendor?.city || "").toLowerCase().includes(q);
      if (!match) return false;
    }
    return true;
  });

  const activeCount = visibleProducts.filter((p) => p.is_active).length;

  const openCreateModal = () => {
    setEditingId(null);
    setName("");
    setCategoryId(categories[0]?.id || "cat-1");
    setPrice(95000);
    setMinOrder(12);
    setDescription("");
    setImageUrl(IMAGE_PRESETS[0].url);
    setUploadError("");
    setIsModalOpen(true);
  };

  const openEditModal = (prod: Product) => {
    setEditingId(prod.id);
    setName(prod.name);
    setCategoryId(prod.category_id);
    setPrice(prod.price);
    setMinOrder(prod.min_order);
    setDescription(prod.description);
    setImageUrl(prod.image_url);
    setUploadError("");
    setIsModalOpen(true);
  };

  const uploadImageFile = useCallback(async (file: File) => {
    setUploadError("");
    setIsUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) {
        setUploadError(data.error || "Gagal mengupload foto");
        return;
      }
      if (data.url) {
        setImageUrl(data.url);
      }
    } catch {
      setUploadError("Terjadi kesalahan jaringan saat upload foto");
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  }, []);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    await uploadImageFile(file);
  };

  useEffect(() => {
    if (!isModalOpen) return;

    const handlePaste = (e: ClipboardEvent) => {
      const items = e.clipboardData?.items;
      if (!items) return;

      for (const item of Array.from(items)) {
        if (item.type.startsWith("image/")) {
          const file = item.getAsFile();
          if (file) {
            e.preventDefault();
            void uploadImageFile(file);
            return;
          }
        }
      }
    };

    window.addEventListener("paste", handlePaste);
    return () => window.removeEventListener("paste", handlePaste);
  }, [isModalOpen, uploadImageFile]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || isUploading || isSubmitting) return;
    setIsSubmitting(true);
    try {
      const payload = {
        name: name.trim(),
        category_id: categoryId || categories[0]?.id || "cat-1",
        price: Number(price),
        min_order: Number(minOrder),
        description: description.trim() || "Produk konveksi custom berkualitas.",
        image_url: imageUrl,
      };

      if (editingId) {
        await updateProduct(editingId, payload);
      } else {
        await addProduct(payload);
      }
      setIsModalOpen(false);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-5 pb-10">
      <PageHeaderBanner
        icon={Package}
        title="Katalog Produk Konveksi"
        badgeText={`${visibleProducts.length} Item`}
        description="Kelola etalase produk konveksi Anda. Produk aktif langsung tampil di marketplace publik Vexio."
        variant="blue"
        actionButton={
          currentRole !== "SUPER_ADMIN" ? (
            <button
              type="button"
              onClick={openCreateModal}
              className="inline-flex items-center gap-2 rounded-xl bg-[#BDE0FF] px-5 py-3 text-xs font-extrabold uppercase tracking-wider text-[#1A1A1A] hover:bg-white active:scale-95 transition-all cursor-pointer shadow-lg"
            >
              <Plus className="w-4 h-4" />
              Tambah Produk
            </button>
          ) : undefined
        }
      />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatsCard
          label="Total Produk"
          value={`${visibleProducts.length} Produk`}
          Icon={Package}
          color="text-[#57B0FF]"
          bgColor="bg-[#BDE0FF]/40"
          iconBg="bg-[#BDE0FF]"
        />
        <StatsCard
          label="Tayang di Katalog"
          value={`${activeCount} Aktif`}
          Icon={CheckCircle2}
          color="text-emerald-600"
          bgColor="bg-emerald-50"
          iconBg="bg-emerald-200"
        />
        <StatsCard
          label="Kategori Tersedia"
          value={`${categories.length} Kategori`}
          Icon={Layers}
          color="text-slate-700"
          bgColor="bg-slate-100"
          iconBg="bg-slate-200"
        />
      </div>

      <SectionHeader icon={Package} title={currentRole === "SUPER_ADMIN" ? "Semua Katalog Konveksi Se-Indonesia" : "Daftar Produk Etalase"} />

      <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs flex flex-col md:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari nama produk, deskripsi, konveksi, atau kota..."
            className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:bg-white focus:ring-2 focus:ring-sky-400 outline-none"
          />
        </div>
        {currentRole === "SUPER_ADMIN" && (
          <select
            value={filterVendorId}
            onChange={(e) => setFilterVendorId(e.target.value)}
            className="px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-700 outline-none"
          >
            <option value="ALL">Semua Konveksi ({convections.length})</option>
            {convections.map((c) => (
              <option key={c.id} value={c.id}>
                {c.shop_name} ({c.city})
              </option>
            ))}
          </select>
        )}
        <select
          value={filterCategoryId}
          onChange={(e) => setFilterCategoryId(e.target.value)}
          className="px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-700 outline-none"
        >
          <option value="ALL">Semua Kategori ({categories.length})</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.name}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {visibleProducts.map((prod, idx) => {
          const cat = categories.find((c) => c.id === prod.category_id);
          const vendor = convections.find((c) => c.id === prod.convection_id);

          return (
            <motion.div
              key={prod.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ y: -3 }}
              transition={{ duration: 0.2, delay: idx * 0.03 }}
              className="rounded-2xl bg-white border border-slate-200 shadow-sm overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="h-44 bg-[#BDE0FF]/25 relative overflow-hidden">
                  <img
                    src={prod.image_url}
                    alt={prod.name}
                    className="w-full h-full object-cover"
                  />
                  <span
                    className={`absolute top-3 right-3 px-2.5 py-1 rounded-md text-[10px] font-black uppercase tracking-wider border ${
                      prod.is_active
                        ? "bg-emerald-100 text-emerald-700 border-emerald-200"
                        : "bg-slate-100 text-slate-600 border-slate-200"
                    }`}
                  >
                    {prod.is_active ? "Aktif" : "Nonaktif"}
                  </span>
                </div>

                <div className="p-5">
                  <p className="text-[10px] font-black uppercase tracking-widest text-[#57B0FF]">
                    {cat?.name} • {vendor?.city}
                  </p>
                  <h3 className="font-black text-base text-slate-900 mt-1">
                    {prod.name}
                  </h3>
                  <p className={`text-xs font-medium text-slate-500 mt-2 ${currentRole === "SUPER_ADMIN" ? "" : "line-clamp-2"}`}>
                    {prod.description}
                  </p>
                  <div className="mt-4 flex items-baseline justify-between">
                    <span className="font-black text-base text-slate-900 tabular-nums">
                      {formatRupiah(prod.price)}
                    </span>
                    <span className="text-xs font-bold text-slate-400">
                      MOQ {prod.min_order} pcs
                    </span>
                  </div>
                  {currentRole === "SUPER_ADMIN" && vendor && (
                    <div className="mt-4 pt-3 border-t border-slate-100 space-y-1 text-[11px] text-slate-600">
                      <p className="font-bold text-slate-800 flex items-center gap-1.5">
                        <Store className="w-3.5 h-3.5 text-sky-500 shrink-0" />
                        <span>{vendor.shop_name}</span>
                      </p>
                      <p className="flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        <span>{vendor.city}, {vendor.province}</span>
                      </p>
                      {vendor.phone && (
                        <p className="flex items-center gap-1.5">
                          <Phone className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                          <span>{vendor.phone}</span>
                        </p>
                      )}
                    </div>
                  )}
                </div>
              </div>

              <div className="px-5 py-3 border-t border-slate-100 flex items-center justify-between gap-2 bg-slate-50/70">
                <button
                  type="button"
                  onClick={() => openEditModal(prod)}
                  className="inline-flex items-center gap-1 text-xs font-extrabold text-sky-600 hover:text-sky-700 active:scale-95 transition-all cursor-pointer"
                >
                  <Pencil className="w-3.5 h-3.5" />
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => toggleProductActive(prod.id)}
                  className="inline-flex items-center gap-1.5 text-xs font-extrabold text-slate-700 hover:text-slate-950 active:scale-95 transition-all cursor-pointer"
                >
                  {prod.is_active ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  {prod.is_active ? "Sembunyikan" : "Tampilkan"}
                </button>
                <button
                  type="button"
                  onClick={() => deleteProduct(prod.id)}
                  className="inline-flex items-center gap-1 text-xs font-extrabold text-rose-600 hover:text-rose-700 active:scale-95 transition-all cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Hapus
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-slate-200 w-full max-w-lg overflow-hidden shadow-2xl">
            <div className="bg-gradient-to-r from-[#1A1A1A] to-slate-900 px-6 py-4 flex items-center justify-between text-white">
              <h3 className="font-black text-base uppercase">
                {editingId ? "Edit Produk Katalog" : "Tambah Produk Katalog"}
              </h3>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-1.5">
                  Nama Produk
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Contoh: Kaos Polo Lacoste Bordir"
                  className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-semibold focus:ring-2 focus:ring-[#57B0FF] outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-1.5">
                    Kategori
                  </label>
                  <select
                    value={categoryId}
                    onChange={(e) => setCategoryId(e.target.value)}
                    className="w-full px-3 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-semibold outline-none"
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-1.5">
                    Harga (IDR)
                  </label>
                  <input
                    type="number"
                    min={1000}
                    required
                    value={price}
                    onChange={(e) => setPrice(Number(e.target.value))}
                    className="w-full px-3 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-black outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-1.5">
                    Min. Order
                  </label>
                  <input
                    type="number"
                    min={1}
                    required
                    value={minOrder}
                    onChange={(e) => setMinOrder(Number(e.target.value))}
                    className="w-full px-3 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-black outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-1.5">
                  Foto Produk
                </label>
                <div className="flex items-start gap-3">
                  <div className="w-20 h-20 rounded-xl border border-slate-200 bg-slate-50 overflow-hidden shrink-0 flex items-center justify-center">
                    {imageUrl ? (
                      <img src={imageUrl} alt="Preview" className="w-full h-full object-cover" />
                    ) : (
                      <ImageIcon className="w-6 h-6 text-slate-300" />
                    )}
                  </div>
                  <div className="flex-1 space-y-2">
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/jpeg,image/png,image/webp,image/gif,image/avif"
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                    <button
                      type="button"
                      disabled={isUploading}
                      onClick={() => fileInputRef.current?.click()}
                      className="w-full inline-flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl border border-dashed border-sky-400 bg-sky-50/70 hover:bg-sky-100 text-xs font-extrabold text-sky-700 transition-colors cursor-pointer disabled:opacity-60"
                    >
                      {isUploading ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          Mengupload Foto...
                        </>
                      ) : (
                        <>
                          <Upload className="w-4 h-4" />
                          Upload / Paste Foto (Ctrl+V, Max 5MB)
                        </>
                      )}
                    </button>
                    <select
                      value={IMAGE_PRESETS.some((p) => p.url === imageUrl) ? imageUrl : ""}
                      onChange={(e) => {
                        if (e.target.value) setImageUrl(e.target.value);
                      }}
                      className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-semibold text-slate-600 outline-none"
                    >
                      <option value="">-- Atau pilih foto preset bawaan --</option>
                      {IMAGE_PRESETS.map((img) => (
                        <option key={img.url} value={img.url}>
                          Preset: {img.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                {uploadError && (
                  <p className="mt-1.5 text-xs font-bold text-rose-600">{uploadError}</p>
                )}
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-1.5">
                  Deskripsi / Spesifikasi Bahan
                </label>
                <textarea
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Jelaskan jenis kain, teknik sablon/bordir, dan estimasi pengerjaan..."
                  className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-semibold focus:ring-2 focus:ring-[#57B0FF] outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={isUploading || isSubmitting}
                className="w-full bg-[#1A1A1A] text-[#BDE0FF] py-3.5 rounded-xl text-xs font-extrabold uppercase tracking-widest hover:bg-[#57B0FF] hover:text-white active:scale-95 transition-all cursor-pointer shadow-lg disabled:opacity-60"
              >
                {isSubmitting ? "Menyimpan..." : editingId ? "Simpan Perubahan" : "Simpan ke Katalog"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
