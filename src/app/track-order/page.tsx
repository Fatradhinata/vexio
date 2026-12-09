"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import {
  ChevronLeft,
  Package,
  Truck,
  Clock,
  ClipboardList,
  MapPin,
  Receipt,
  MessageCircle,
  Loader2,
  Search,
} from "lucide-react";
import Navbar from "@/components/storefront/Navbar";
import { buildWhatsAppUrl } from "@/lib/format";

const formatRupiah = (number: number) => {
  return new Intl.NumberFormat("id-ID").format(number);
};

interface OrderDetail {
  orderId: string;
  date: string;
  status: string;
  invoiceNumber: string;
  statusOrder: string;
  notes: string;
  totalAmount: number;
  customer: {
    name: string;
    phone: string;
    address: string;
  };
  vendor: {
    shopName: string;
    city: string;
    province: string;
    address: string;
    phone: string;
  };
  items: Array<{
    id: string;
    name: string;
    price: number;
    qty: number;
    size: string;
    img: string;
  }>;
}

export default function TrackOrderPage() {
  const [order, setOrder] = useState<OrderDetail | null>(null);
  const [myOrders, setMyOrders] = useState<Array<{ order_code: string; status: string }>>([]);
  const [kodeInput, setKodeInput] = useState("");
  const [trackError, setTrackError] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  const fetchOrder = useCallback(async (kode: string) => {
    const clean = kode.trim().toUpperCase();
    if (!clean) {
      setIsLoading(false);
      return;
    }
    setTrackError("");
    setIsLoading(true);
    try {
      const res = await fetch(`/api/orders/track?code=${encodeURIComponent(clean)}`);
      const data = await res.json();
      if (Array.isArray(data.myOrders)) {
        setMyOrders(data.myOrders);
      }
      if (!res.ok) {
        setOrder(null);
        setTrackError(data.error || "Pesanan tidak ditemukan.");
        return;
      }
      if (data.order) {
        setOrder({
          ...data.order,
          date: new Date(data.order.date).toLocaleDateString("id-ID", {
            day: "numeric",
            month: "long",
            year: "numeric",
          }),
        });
      }
    } catch {
      setTrackError("Gagal terhubung ke server.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    const init = async () => {
      const params = new URLSearchParams(window.location.search);
      const kode = params.get("kode");

      if (kode) {
        setKodeInput(kode);
        await fetchOrder(kode);
        return;
      }

      try {
        const res = await fetch("/api/orders/track");
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data.myOrders)) {
            setMyOrders(data.myOrders);
            if (data.myOrders.length > 0) {
              const latestKode = data.myOrders[0].order_code;
              setKodeInput(latestKode);
              await fetchOrder(latestKode);
              return;
            }
          }
        }
      } catch {
        // ignore
      }
      setIsLoading(false);
    };

    init();
  }, [fetchOrder]);

  const currentOrderStatus = order?.statusOrder || "PENDING";
  const orderStages = ["PENDING", "PROCESSING", "SHIPPED", "COMPLETED"];
  const stageIdx = orderStages.indexOf(currentOrderStatus);
  const isDibatalkan = currentOrderStatus === "CANCELLED";

  const trackingSteps = [
    {
      id: "pending",
      title: "Pesanan Dibuat (Pending)",
      date: order?.date || "-",
      desc: isDibatalkan
        ? "Pesanan dibatalkan."
        : `Pesanan berhasil dibuat (${order?.status || "-"}). Menunggu diproses oleh vendor.`,
      icon: ClipboardList,
      isCompleted: !isDibatalkan && stageIdx >= 1,
      isActive: isDibatalkan || stageIdx === 0,
    },
    {
      id: "processing",
      title: "Sedang Diproses / Dikemas",
      date: stageIdx >= 1 ? order?.date || "-" : "-",
      desc: `Pesanan kamu sedang disiapkan dan diproduksi oleh ${order?.vendor.shopName || "vendor konveksi"}.`,
      icon: Clock,
      isCompleted: !isDibatalkan && stageIdx >= 2,
      isActive: !isDibatalkan && stageIdx === 1,
    },
    {
      id: "shipped",
      title: "Dikirim (Shipped)",
      date: stageIdx >= 2 ? order?.date || "-" : "-",
      desc: "Paket sudah diserahkan ke kurir dan sedang dalam perjalanan menuju alamatmu.",
      icon: Truck,
      isCompleted: !isDibatalkan && stageIdx >= 3,
      isActive: !isDibatalkan && stageIdx === 2,
    },
    {
      id: "completed",
      title: "Pesanan Selesai (Diterima)",
      date: stageIdx >= 3 ? order?.date || "-" : "-",
      desc: "Pesanan sudah diterima oleh pelanggan. Terima kasih telah memesan di Vexio!",
      icon: Package,
      isCompleted: !isDibatalkan && stageIdx >= 3,
      isActive: !isDibatalkan && stageIdx === 3,
    },
  ];

  const subTotal = order
    ? order.items.reduce((acc, item) => acc + item.price * item.qty, 0)
    : 0;

  return (
    <div className="min-h-screen bg-[#F9FBFC] text-terra-black font-sans pb-24">
      <Navbar />

      {/* HEADER */}
      <div className="bg-terra-blue border-b-4 border-terra-black pt-28 pb-12 shadow-sm rounded-b-[40px] relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-terra-black/60 hover:text-terra-black transition-colors mb-6 group"
          >
            <div className="w-8 h-8 rounded-full border-2 border-terra-black/40 flex items-center justify-center group-hover:border-terra-black group-hover:bg-terra-black group-hover:text-white transition-all">
              <ChevronLeft size={16} />
            </div>
            Kembali ke Beranda
          </Link>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h1 className="font-display font-black text-4xl md:text-5xl uppercase tracking-tight text-terra-black leading-none mb-2">
                Lacak Pesanan
              </h1>
              <p className="text-terra-black/70 font-bold uppercase tracking-widest text-sm">
                Order ID:{" "}
                <span className="text-terra-black">{order ? order.orderId : "-"}</span>
              </p>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  fetchOrder(kodeInput);
                }}
                className="mt-4 flex gap-2 max-w-sm"
              >
                <input
                  type="text"
                  value={kodeInput}
                  onChange={(e) => setKodeInput(e.target.value)}
                  placeholder="Masukkan kode (mis. ORD-202611-001)"
                  className="flex-1 bg-white border-2 border-terra-black rounded-xl px-4 py-2 text-xs font-bold text-terra-black outline-none"
                />
                <button
                  type="submit"
                  disabled={isLoading}
                  className="bg-terra-black text-white px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-gray-800 transition flex items-center gap-1.5 disabled:opacity-60 cursor-pointer"
                >
                  {isLoading ? (
                    <Loader2 size={14} className="animate-spin" />
                  ) : (
                    <Search size={14} />
                  )}
                  {isLoading ? "Mencari..." : "Cari"}
                </button>
              </form>

              {myOrders.length > 0 && (
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-terra-black/70">
                    Pesanan Kamu:
                  </span>
                  {myOrders.map((o) => (
                    <button
                      key={o.order_code}
                      type="button"
                      onClick={() => {
                        setKodeInput(o.order_code);
                        fetchOrder(o.order_code);
                      }}
                      className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider border transition cursor-pointer ${
                        order?.orderId === o.order_code
                          ? "bg-terra-black text-white border-terra-black"
                          : "bg-white/80 text-terra-black border-terra-black/30 hover:bg-white"
                      }`}
                    >
                      {o.order_code} ({o.status})
                    </button>
                  ))}
                </div>
              )}

              {trackError && (
                <p className="text-xs font-bold text-red-700 mt-2">{trackError}</p>
              )}
            </div>

            {order && (
              <div className="bg-white border-2 border-terra-black rounded-2xl px-5 py-3 shadow-[4px_4px_0px_0px_#1A1A1A] flex items-center gap-3 self-start md:self-auto">
                <div
                  className={`w-3 h-3 rounded-full animate-pulse ${
                    currentOrderStatus === "COMPLETED"
                      ? "bg-emerald-500"
                      : isDibatalkan
                      ? "bg-red-500"
                      : currentOrderStatus === "SHIPPED"
                      ? "bg-blue-500"
                      : "bg-yellow-400"
                  }`}
                />
                <div className="flex flex-col">
                  <span className="font-display font-bold text-sm uppercase tracking-wide leading-none">
                    {currentOrderStatus}
                  </span>
                  <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mt-1">
                    Invoice: {order.status}
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-6 py-10">
        {isLoading ? (
          <div className="bg-white border-2 border-terra-black rounded-3xl p-16 flex flex-col items-center justify-center shadow-[4px_4px_0px_0px_#1A1A1A]">
            <Loader2 size={44} className="text-terra-blue-dark animate-spin mb-4" />
            <p className="text-xs font-bold uppercase tracking-widest text-gray-400">
              Memuat Data Pesanan...
            </p>
          </div>
        ) : !order ? (
          <div className="bg-white border-2 border-terra-black rounded-3xl p-12 text-center shadow-[4px_4px_0px_0px_#1A1A1A]">
            <Package size={48} className="mx-auto text-gray-300 mb-4" />
            <h2 className="font-display font-black text-2xl uppercase text-terra-black mb-2">
              Masukkan Kode Pesanan
            </h2>
            <p className="text-sm text-gray-500 font-medium max-w-md mx-auto">
              Ketik kode pesanan kamu (misalnya{" "}
              <span className="font-bold text-terra-black">ORD-202611-001</span>) pada kolom
              pencarian di atas, atau login sebagai pelanggan untuk melihat pesananmu otomatis.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            {/* KIRI: TIMELINE PELACAKAN */}
            <div className="lg:col-span-7">
              <div className="bg-white border-2 border-terra-black rounded-3xl p-6 sm:p-8 shadow-[4px_4px_0px_0px_#1A1A1A]">
                <h2 className="font-display font-black text-2xl uppercase tracking-tight text-terra-black mb-8 flex items-center gap-3 border-b-2 border-gray-100 pb-4">
                  <Truck size={24} className="text-terra-blue-dark" /> Status Pengiriman
                </h2>

                <div className="relative border-l-2 border-gray-200 ml-4 md:ml-6 space-y-8 pb-4">
                  {trackingSteps.map((step) => {
                    const Icon = step.icon;

                    let badgeColor = "bg-white border-gray-300 text-gray-400";
                    if (step.isCompleted)
                      badgeColor = "bg-[#25D366] border-[#25D366] text-white";
                    if (step.isActive)
                      badgeColor =
                        "bg-terra-blue border-terra-black text-terra-black shadow-[2px_2px_0px_0px_#1A1A1A]";

                    return (
                      <div key={step.id} className="relative pl-8 md:pl-10">
                        <div
                          className={`absolute -left-[17px] top-0 w-8 h-8 rounded-full border-2 flex items-center justify-center z-10 transition-all ${badgeColor}`}
                        >
                          <Icon
                            size={14}
                            className={step.isCompleted || step.isActive ? "stroke-[3]" : ""}
                          />
                        </div>

                        <div
                          className={`flex flex-col ${
                            step.isCompleted || step.isActive ? "opacity-100" : "opacity-50"
                          }`}
                        >
                          <h3
                            className={`font-display font-bold text-base uppercase tracking-tight mb-1 ${
                              step.isActive ? "text-terra-blue-dark" : "text-terra-black"
                            }`}
                          >
                            {step.title}
                          </h3>
                          <span className="text-xs font-bold text-gray-500 mb-2 uppercase tracking-widest">
                            {step.date}
                          </span>
                          <p className="text-sm text-gray-600 font-medium leading-relaxed bg-gray-50 p-3 rounded-xl border border-gray-100">
                            {step.desc}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Bantuan Support */}
                <div className="mt-10 bg-terra-blue/15 border-2 border-terra-blue rounded-2xl p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div>
                    <h4 className="font-bold text-sm uppercase tracking-wide text-terra-black mb-1">
                      Butuh Bantuan?
                    </h4>
                    <p className="text-xs text-gray-600 font-medium">
                      Hubungi {order.vendor.shopName} jika ada kendala dengan pesananmu.
                    </p>
                  </div>
                  <a
                    href={buildWhatsAppUrl(
                      order.vendor.phone,
                      `Halo ${order.vendor.shopName}, saya mau tanya status pesanan dengan ID ${order.orderId}.`
                    )}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full sm:w-auto bg-terra-black text-white px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-gray-800 transition-colors shadow-md shrink-0"
                  >
                    <MessageCircle size={16} /> Hubungi Vendor
                  </a>
                </div>
              </div>
            </div>

            {/* KANAN: RINGKASAN PESANAN */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-white border-2 border-terra-black rounded-3xl p-6 shadow-[4px_4px_0px_0px_#1A1A1A]">
                <h3 className="font-display font-black text-lg uppercase tracking-tight text-terra-black mb-5 flex items-center gap-2 border-b-2 border-gray-100 pb-3">
                  <MapPin size={20} className="text-terra-blue-dark" /> Info Konveksi &amp; Pemesan
                </h3>
                <div className="space-y-3 font-medium text-sm text-gray-700">
                  <div>
                    <span className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-0.5">
                      Pemesan
                    </span>
                    <span className="font-bold text-terra-black text-base">
                      {order.customer.name}
                    </span>{" "}
                    <span className="text-gray-500">({order.customer.phone})</span>
                  </div>
                  <div>
                    <span className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-0.5">
                      Vendor Konveksi
                    </span>
                    <p className="font-bold text-terra-black">{order.vendor.shopName}</p>
                    <p className="text-xs text-gray-500">
                      {order.vendor.address}, {order.vendor.city}, {order.vendor.province}
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-terra-black text-white rounded-3xl p-6 shadow-[4px_4px_0px_0px_#BDE0FF]">
                <h3 className="font-display font-black text-lg uppercase tracking-tight text-white mb-5 flex items-center gap-2 border-b-2 border-white/20 pb-3">
                  <Receipt size={20} className="text-terra-blue" /> Rincian Item
                </h3>

                <div className="space-y-4 mb-6">
                  {order.items.map((item) => (
                    <div
                      key={item.id}
                      className="flex gap-4 border-b border-white/10 pb-4 last:border-0 last:pb-0"
                    >
                      <div className="w-16 h-16 bg-white/10 rounded-xl overflow-hidden flex-shrink-0 border border-white/20">
                        <img
                          src={item.img}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-grow flex flex-col justify-center">
                        <h4 className="font-display font-bold text-sm uppercase tracking-wide truncate mb-1">
                          {item.name}
                        </h4>
                        <div className="text-[10px] text-gray-400 mb-2 uppercase tracking-wide">
                          Size: <span className="text-white font-bold">{item.size}</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-gray-400 text-xs font-bold">Qty: {item.qty}</span>
                          <span className="font-bold text-sm">
                            Rp {formatRupiah(item.price * item.qty)}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="space-y-3 text-sm font-medium border-t-2 border-white/20 pt-5 mb-5">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Nomor Invoice</span>
                    <span className="font-bold uppercase tracking-wider text-terra-blue">
                      {order.invoiceNumber}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Status Pembayaran</span>
                    <span className="font-bold uppercase tracking-wider">{order.status}</span>
                  </div>
                </div>

                <div className="flex justify-between items-end bg-white/10 p-4 rounded-2xl border border-white/20">
                  <span className="text-gray-300 font-bold uppercase tracking-widest text-[10px]">
                    Total Tagihan
                  </span>
                  <span className="font-display font-black text-xl text-terra-blue">
                    Rp {formatRupiah(subTotal)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
