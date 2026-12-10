"use client";

import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Upload, FileText, Clock, CheckCheck, AlertCircle, ExternalLink, Loader2 } from "lucide-react";
import { useVexio } from "@/lib/vexio-store";
import { formatDateShort, formatRupiah } from "@/lib/format";
import { PageHeaderBanner } from "@/components/ui/PageHeaderBanner";
import { StatsCard } from "@/components/ui/StatsCard";
import type { OrderStatus, PaymentStatus } from "@/types/vexio";

export default function OrdersAndInvoicesPage() {
  const {
    currentRole,
    activeConvectionId,
    orders,
    orderItems,
    invoices,
    convections,
    uploadPaymentProof,
    verifyInvoicePaid,
    updateOrderStatus,
  } = useVexio();

  const [paymentTab, setPaymentTab] = useState<"ALL" | PaymentStatus>("ALL");
  const [uploadingInvoiceId, setUploadingInvoiceId] = useState<string | null>(null);
  const [uploadError, setUploadError] = useState("");
  const proofInputRef = useRef<HTMLInputElement | null>(null);
  const pendingInvoiceIdRef = useRef<string | null>(null);

  const handleProofPick = (invoiceId: string) => {
    setUploadError("");
    pendingInvoiceIdRef.current = invoiceId;
    proofInputRef.current?.click();
  };

  const handleProofFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    const invoiceId = pendingInvoiceIdRef.current;
    if (!file || !invoiceId) return;

    setUploadingInvoiceId(invoiceId);
    setUploadError("");
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok || !data.url) {
        setUploadError(data.error || "Gagal mengupload bukti pembayaran.");
        return;
      }
      await uploadPaymentProof(invoiceId, data.url);
    } catch {
      setUploadError("Terjadi kesalahan jaringan saat upload bukti pembayaran.");
    } finally {
      setUploadingInvoiceId(null);
      pendingInvoiceIdRef.current = null;
      if (proofInputRef.current) proofInputRef.current.value = "";
    }
  };

  const scopedOrders =
    currentRole === "VENDOR"
      ? orders.filter((o) => o.convection_id === activeConvectionId)
      : orders;

  const scopedInvoices =
    currentRole === "VENDOR"
      ? invoices.filter((i) => i.convection_id === activeConvectionId)
      : invoices;

  const unpaidCount = scopedInvoices.filter((i) => i.payment_status === "UNPAID").length;
  const waitingCount = scopedInvoices.filter(
    (i) => i.payment_status === "WAITING_VERIFICATION"
  ).length;
  const paidCount = scopedInvoices.filter((i) => i.payment_status === "PAID").length;

  const filteredOrders = scopedOrders.filter((order) => {
    if (paymentTab === "ALL") return true;
    const inv = invoices.find((i) => i.order_id === order.id);
    return inv?.payment_status === paymentTab;
  });

  const tabs: { key: "ALL" | PaymentStatus; label: string; count: number; activeClass: string }[] = [
    {
      key: "ALL",
      label: "Semua",
      count: scopedOrders.length,
      activeClass: "border-[#1A1A1A] text-[#1A1A1A] bg-[#BDE0FF]/35",
    },
    {
      key: "UNPAID",
      label: "Unpaid",
      count: unpaidCount,
      activeClass: "border-amber-600 text-amber-700 bg-amber-50",
    },
    {
      key: "WAITING_VERIFICATION",
      label: "Menunggu Verifikasi",
      count: waitingCount,
      activeClass: "border-blue-600 text-blue-700 bg-blue-50",
    },
    {
      key: "PAID",
      label: "Lunas (Paid)",
      count: paidCount,
      activeClass: "border-emerald-600 text-emerald-700 bg-emerald-50",
    },
  ];

  return (
    <div className="space-y-5 pb-10">
      <input
        ref={proofInputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/gif"
        onChange={handleProofFileChange}
        className="hidden"
      />
      <PageHeaderBanner
        icon={FileText}
        title={currentRole === "SUPER_ADMIN" ? "Monitoring Pesanan Platform" : "Pesanan & Invoice Otomatis"}
        badgeText={`${scopedOrders.length} Total`}
        description={
          currentRole === "SUPER_ADMIN"
            ? "Pantau seluruh pesanan lintas konveksi se-Indonesia tanpa data keuangan vendor."
            : "Setiap pesanan dari katalog otomatis menerbitkan invoice. Verifikasi pelunasan langsung mencatat pemasukan ke pembukuan vendor."
        }
        variant="terra"
      />
      {uploadError && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-bold text-rose-700">
          {uploadError}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatsCard
          label="Belum Dibayar (Unpaid)"
          value={`${unpaidCount} Invoice`}
          Icon={AlertCircle}
          color="text-amber-600"
          bgColor="bg-amber-50"
          iconBg="bg-amber-200"
          alert={unpaidCount > 0}
        />
        <StatsCard
          label="Menunggu Verifikasi"
          value={`${waitingCount} Invoice`}
          Icon={Clock}
          color="text-blue-600"
          bgColor="bg-blue-50"
          iconBg="bg-blue-200"
        />
        <StatsCard
          label="Lunas (Paid)"
          value={`${paidCount} Invoice`}
          Icon={CheckCheck}
          color="text-emerald-600"
          bgColor="bg-emerald-50"
          iconBg="bg-emerald-200"
        />
      </div>

      {/* Tab Navigasi Status (style_vexio.md §11) */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="flex overflow-x-auto border-b border-slate-200 px-4">
          {tabs.map((tab) => {
            const isActive = paymentTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setPaymentTab(tab.key)}
                className={`flex items-center gap-2 px-4 py-3.5 text-xs font-extrabold uppercase tracking-wider border-b-2 transition-all whitespace-nowrap cursor-pointer ${
                  isActive ? tab.activeClass : "border-transparent text-slate-500 hover:text-slate-800"
                }`}
              >
                <span>{tab.label}</span>
                <span className="px-2 py-0.5 rounded-full text-[10px] bg-slate-100 text-slate-700 font-black">
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="p-4 sm:p-5 space-y-4">
          {filteredOrders.map((order, idx) => {
            const invoice = invoices.find((i) => i.order_id === order.id);
            const items = orderItems.filter((oi) => oi.order_id === order.id);
            const vendor = convections.find((c) => c.id === order.convection_id);

            return (
              <motion.div
                key={order.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, delay: idx * 0.04 }}
                className="rounded-2xl bg-white border border-slate-200 p-5 shadow-xs space-y-4"
              >
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-slate-100">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-black text-base text-slate-900">
                        {order.order_code}
                      </span>
                      {invoice && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-[#BDE0FF]/50 text-[#1A1A1A] text-[11px] font-black uppercase">
                          <FileText className="w-3 h-3" />
                          {invoice.invoice_number}
                        </span>
                      )}
                      <span
                        className={`px-2.5 py-0.5 rounded-md text-[10px] font-black uppercase border ${
                          order.status === "COMPLETED"
                            ? "bg-emerald-100 text-emerald-700 border-emerald-200"
                            : order.status === "SHIPPED"
                            ? "bg-sky-100 text-sky-700 border-sky-200"
                            : order.status === "PROCESSING"
                            ? "bg-blue-100 text-blue-700 border-blue-200"
                            : order.status === "CANCELLED"
                            ? "bg-rose-100 text-rose-700 border-rose-200"
                            : "bg-amber-100 text-amber-700 border-amber-200"
                        }`}
                      >
                        {order.status}
                      </span>
                    </div>
                    <p className="text-xs font-semibold text-slate-500 mt-1.5">
                      Pemesan: <b className="text-slate-800">{order.customer_name}</b> • Vendor:{" "}
                      <b className="text-slate-800">{vendor?.shop_name}</b> •{" "}
                      {formatDateShort(order.created_at)}
                    </p>
                  </div>

                  {currentRole !== "SUPER_ADMIN" && (
                    <div className="text-left lg:text-right">
                      <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                        Total Tagihan
                      </p>
                      <p className="font-black text-xl text-slate-900 tabular-nums">
                        {formatRupiah(order.total_amount)}
                      </p>
                    </div>
                  )}
                </div>

                <div className="space-y-2">
                  {items.map((item) => (
                    <div
                      key={item.id}
                      className="rounded-xl bg-slate-50 border border-slate-100 px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm"
                    >
                      <div>
                        <p className="font-extrabold text-slate-900">{item.product_name}</p>
                        <p className="text-xs font-semibold text-slate-500">
                          Ukuran: {item.size_detail} • {item.quantity} pcs
                          {currentRole !== "SUPER_ADMIN" ? ` x ${formatRupiah(item.unit_price)}` : ""}
                        </p>
                      </div>
                      {currentRole !== "SUPER_ADMIN" && (
                        <span className="font-black text-slate-900 tabular-nums">
                          {formatRupiah(item.subtotal)}
                        </span>
                      )}
                    </div>
                  ))}
                  {order.notes && (
                    <p className="text-xs font-medium text-slate-500 italic px-1">
                      Catatan: &ldquo;{order.notes}&rdquo;
                    </p>
                  )}
                </div>

                {invoice && (
                  <div className="pt-3 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-center gap-2 text-xs">
                      <span className="font-bold uppercase tracking-wider text-slate-500">
                        Status Invoice:
                      </span>
                      <span
                        className={`px-2.5 py-0.5 rounded-md font-black uppercase border ${
                          invoice.payment_status === "PAID"
                            ? "bg-emerald-100 text-emerald-700 border-emerald-200"
                            : invoice.payment_status === "WAITING_VERIFICATION"
                            ? "bg-blue-100 text-blue-700 border-blue-200"
                            : "bg-amber-100 text-amber-700 border-amber-200"
                        }`}
                      >
                        {invoice.payment_status}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {invoice.payment_proof_url && currentRole !== "SUPER_ADMIN" && (
                        <a
                          href={invoice.payment_proof_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 bg-white text-slate-700 text-xs font-bold hover:border-sky-300 hover:text-sky-600 transition-colors"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          Lihat Bukti Bayar
                        </a>
                      )}

                      {invoice.payment_status === "UNPAID" && currentRole === "CUSTOMER" && (
                        <button
                          type="button"
                          disabled={uploadingInvoiceId === invoice.id}
                          onClick={() => handleProofPick(invoice.id)}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#BDE0FF] text-[#1A1A1A] text-xs font-extrabold uppercase tracking-wider hover:bg-[#57B0FF] hover:text-white active:scale-95 transition-all cursor-pointer disabled:opacity-60"
                        >
                          {uploadingInvoiceId === invoice.id ? (
                            <>
                              <Loader2 className="w-3.5 h-3.5 animate-spin" />
                              Mengupload...
                            </>
                          ) : (
                            <>
                              <Upload className="w-3.5 h-3.5" />
                              Upload Bukti Bayar
                            </>
                          )}
                        </button>
                      )}

                      {currentRole === "VENDOR" &&
                        invoice.payment_status !== "PAID" && (
                          <button
                            type="button"
                            onClick={() => verifyInvoicePaid(invoice.id)}
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-extrabold uppercase tracking-wider hover:bg-emerald-700 active:scale-95 transition-all cursor-pointer shadow-sm"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            Verifikasi Lunas (PAID)
                          </button>
                        )}

                      {(currentRole === "VENDOR" || currentRole === "SUPER_ADMIN") && (
                        <select
                          value={order.status}
                          onChange={(e) =>
                            updateOrderStatus(order.id, e.target.value as OrderStatus)
                          }
                          className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold bg-white text-slate-800 focus:ring-2 focus:ring-[#57B0FF] outline-none cursor-pointer"
                          aria-label="Ubah status pesanan"
                        >
                          <option value="PENDING">PENDING</option>
                          <option value="PROCESSING">PROCESSING</option>
                          <option value="SHIPPED">SHIPPED (Dikirim)</option>
                          <option value="COMPLETED">COMPLETED</option>
                          <option value="CANCELLED">CANCELLED</option>
                        </select>
                      )}
                    </div>
                  </div>
                )}
              </motion.div>
            );
          })}

          {filteredOrders.length === 0 && (
            <div className="rounded-2xl border-2 border-dashed border-slate-200 p-10 text-center text-sm font-semibold text-slate-500">
              Belum ada pesanan pada tab status ini.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
