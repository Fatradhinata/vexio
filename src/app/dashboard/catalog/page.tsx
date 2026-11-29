"use client";

import { useState } from "react";
import { Plus, Trash2, Eye, EyeOff, X } from "lucide-react";
import { useVexio } from "@/lib/vexio-store";
import { formatRupiah } from "@/lib/format";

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
    toggleProductActive,
    deleteProduct,
  } = useVexio();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [name, setName] = useState("");
  const [categoryId, setCategoryId] = useState(categories[0]?.id || "cat-1");
  const [price, setPrice] = useState(95000);
  const [minOrder, setMinOrder] = useState(12);
  const [description, setDescription] = useState("");
  const [imageUrl, setImageUrl] = useState(IMAGE_PRESETS[0].url);

  const visibleProducts =
    currentRole === "VENDOR"
      ? products.filter((p) => p.convection_id === activeConvectionId)
      : products;

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    addProduct({
      name: name.trim(),
      category_id: categoryId,
      price: Number(price),
      min_order: Number(minOrder),
      description: description.trim() || "Produk konveksi custom berkualitas.",
      image_url: imageUrl,
    });
    setName("");
    setDescription("");
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-terra-blue-dark">
            Manajemen Etalase
          </p>
          <h2 className="font-display font-black text-2xl uppercase tracking-tight text-terra-black mt-1">
            Katalog Produk Konveksi
          </h2>
        </div>

        <button
          type="button"
          onClick={() => setIsModalOpen(true)}
          className="inline-flex items-center gap-2 bg-terra-black text-white px-5 py-3 rounded-full text-xs font-bold uppercase tracking-wider hover:bg-terra-blue hover:text-terra-black transition-colors cursor-pointer self-start"
        >
          <Plus size={15} />
          Tambah Produk
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {visibleProducts.map((prod) => {
          const cat = categories.find((c) => c.id === prod.category_id);
          const vendor = convections.find((c) => c.id === prod.convection_id);

          return (
            <div
              key={prod.id}
              className="rounded-3xl bg-white border border-terra-black/10 overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="h-44 bg-terra-blue/25 relative overflow-hidden">
                  <img
                    src={prod.image_url}
                    alt={prod.name}
                    className="w-full h-full object-cover"
                  />
                  <span
                    className={`absolute top-3 right-3 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                      prod.is_active
                        ? "bg-terra-black text-terra-blue"
                        : "bg-slate-200 text-slate-700"
                    }`}
                  >
                    {prod.is_active ? "Aktif" : "Nonaktif"}
                  </span>
                </div>

                <div className="p-5">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-terra-blue-dark">
                    {cat?.name} • {vendor?.city}
                  </p>
                  <h3 className="font-display font-bold text-base text-terra-black mt-1">
                    {prod.name}
                  </h3>
                  <p className="text-xs text-terra-black/65 mt-2 line-clamp-2">
                    {prod.description}
                  </p>
                  <div className="mt-4 flex items-baseline justify-between">
                    <span className="font-display font-black text-base text-terra-black">
                      {formatRupiah(prod.price)}
                    </span>
                    <span className="text-xs font-semibold text-terra-black/55">
                      MOQ {prod.min_order} pcs
                    </span>
                  </div>
                </div>
              </div>

              <div className="px-5 py-3.5 border-t border-terra-black/8 flex items-center justify-between gap-2 bg-slate-50/70">
                <button
                  type="button"
                  onClick={() => toggleProductActive(prod.id)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-terra-black/75 hover:text-terra-black cursor-pointer"
                >
                  {prod.is_active ? <EyeOff size={14} /> : <Eye size={14} />}
                  {prod.is_active ? "Sembunyikan" : "Tampilkan"}
                </button>
                <button
                  type="button"
                  onClick={() => deleteProduct(prod.id)}
                  className="inline-flex items-center gap-1 text-xs font-bold text-rose-600 hover:text-rose-700 cursor-pointer"
                >
                  <Trash2 size={14} />
                  Hapus
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-terra-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border border-terra-black/15 w-full max-w-lg overflow-hidden shadow-2xl">
            <div className="bg-terra-blue px-6 py-4 flex items-center justify-between border-b border-terra-black/10">
              <h3 className="font-display font-black text-base uppercase text-terra-black">
                Tambah Produk Katalog
              </h3>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="p-1.5 rounded-full bg-white/70 hover:bg-white cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            <form onSubmit={handleCreate} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-terra-black/70 mb-1.5">
                  Nama Produk
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Contoh: Kaos Polo Lacoste Bordir"
                  className="w-full px-4 py-2.5 rounded-xl border border-terra-black/20 text-sm focus:outline-none focus:border-terra-black"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-terra-black/70 mb-1.5">
                    Kategori
                  </label>
                  <select
                    value={categoryId}
                    onChange={(e) => setCategoryId(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-terra-black/20 text-sm bg-white focus:outline-none"
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-terra-black/70 mb-1.5">
                    Harga (IDR)
                  </label>
                  <input
                    type="number"
                    min={1000}
                    required
                    value={price}
                    onChange={(e) => setPrice(Number(e.target.value))}
                    className="w-full px-3 py-2.5 rounded-xl border border-terra-black/20 text-sm font-bold focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-terra-black/70 mb-1.5">
                    Min. Order
                  </label>
                  <input
                    type="number"
                    min={1}
                    required
                    value={minOrder}
                    onChange={(e) => setMinOrder(Number(e.target.value))}
                    className="w-full px-3 py-2.5 rounded-xl border border-terra-black/20 text-sm font-bold focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-terra-black/70 mb-1.5">
                  Pilih Foto Preset
                </label>
                <select
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl border border-terra-black/20 text-sm bg-white focus:outline-none"
                >
                  {IMAGE_PRESETS.map((img) => (
                    <option key={img.url} value={img.url}>
                      {img.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-terra-black/70 mb-1.5">
                  Deskripsi / Spesifikasi Bahan
                </label>
                <textarea
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Jelaskan jenis kain, teknik sablon/bordir, dan estimasi pengerjaan..."
                  className="w-full px-4 py-2.5 rounded-xl border border-terra-black/20 text-sm focus:outline-none focus:border-terra-black"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-terra-black text-white py-3.5 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-terra-blue hover:text-terra-black border border-terra-black transition-colors cursor-pointer"
              >
                Simpan ke Katalog
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
