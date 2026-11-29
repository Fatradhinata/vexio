"use client";

import { MapPin, ShieldCheck, ShieldAlert } from "lucide-react";
import { useVexio } from "@/lib/vexio-store";

export default function SuperAdminPage() {
  const { convections, products, orders, toggleConvectionVerified } = useVexio();

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-terra-blue-dark">
          Super Admin Platform
        </p>
        <h2 className="font-display font-black text-2xl uppercase tracking-tight text-terra-black mt-1">
          Moderasi Vendor Se-Indonesia
        </h2>
        <p className="text-sm text-terra-black/65 mt-1">
          Verifikasi akun konveksi dari seluruh Indonesia agar tampil terpercaya di katalog publik.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {convections.map((conv) => {
          const productCount = products.filter((p) => p.convection_id === conv.id).length;
          const orderCount = orders.filter((o) => o.convection_id === conv.id).length;

          return (
            <div
              key={conv.id}
              className="rounded-3xl bg-white border border-terra-black/10 p-6 flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h3 className="font-display font-bold text-base text-terra-black">
                    {conv.shop_name}
                  </h3>
                  <span
                    className={`inline-flex items-center gap-1 px-3 py-0.5 rounded-full text-[11px] font-bold uppercase ${
                      conv.is_verified
                        ? "bg-emerald-100 text-emerald-800"
                        : "bg-amber-100 text-amber-800"
                    }`}
                  >
                    {conv.is_verified ? <ShieldCheck size={12} /> : <ShieldAlert size={12} />}
                    {conv.is_verified ? "Verified" : "Pending"}
                  </span>
                </div>

                <p className="text-xs font-semibold text-terra-black/65 flex items-center gap-1.5">
                  <MapPin size={13} />
                  {conv.city}, {conv.province} • {conv.address}
                </p>

                <p className="text-xs text-terra-black/55">
                  Rekening: {conv.bank_account} • {productCount} Produk • {orderCount} Pesanan
                </p>
              </div>

              <button
                type="button"
                onClick={() => toggleConvectionVerified(conv.id)}
                className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer shrink-0 ${
                  conv.is_verified
                    ? "border border-terra-black/20 text-terra-black hover:bg-rose-50 hover:text-rose-700"
                    : "bg-terra-black text-white hover:bg-terra-blue hover:text-terra-black"
                }`}
              >
                {conv.is_verified ? "Cabut Verifikasi" : "Verifikasi Vendor"}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
