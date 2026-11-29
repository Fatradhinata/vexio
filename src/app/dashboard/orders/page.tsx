"use client";

import { CheckCircle2, Upload, FileText } from "lucide-react";
import { useVexio } from "@/lib/vexio-store";
import { formatDateShort, formatRupiah } from "@/lib/format";
import type { OrderStatus } from "@/types/vexio";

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

  const scopedOrders =
    currentRole === "VENDOR"
      ? orders.filter((o) => o.convection_id === activeConvectionId)
      : orders;

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-terra-blue-dark">
          Transaksi &amp; Penagihan
        </p>
        <h2 className="font-display font-black text-2xl uppercase tracking-tight text-terra-black mt-1">
          Pesanan &amp; Invoice Otomatis
        </h2>
        <p className="text-sm text-terra-black/65 mt-1">
          Setiap pesanan dari katalog otomatis menghasilkan invoice. Pelunasan invoice otomatis
          tercatat ke pembukuan vendor.
        </p>
      </div>

      <div className="space-y-4">
        {scopedOrders.map((order) => {
          const invoice = invoices.find((i) => i.order_id === order.id);
          const items = orderItems.filter((oi) => oi.order_id === order.id);
          const vendor = convections.find((c) => c.id === order.convection_id);

          return (
            <div
              key={order.id}
              className="rounded-3xl bg-white border border-terra-black/10 p-6 space-y-4"
            >
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-terra-black/8">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-display font-black text-base text-terra-black">
                      {order.order_code}
                    </span>
                    {invoice && (
                      <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-terra-blue/45 text-terra-black text-xs font-bold">
                        <FileText size={12} />
                        {invoice.invoice_number}
                      </span>
                    )}
                    <span
                      className={`px-3 py-1 rounded-full text-[11px] font-bold uppercase ${
                        order.status === "COMPLETED"
                          ? "bg-emerald-100 text-emerald-800"
                          : order.status === "PROCESSING"
                          ? "bg-sky-100 text-sky-800"
                          : order.status === "CANCELLED"
                          ? "bg-rose-100 text-rose-800"
                          : "bg-amber-100 text-amber-800"
                      }`}
                    >
                      {order.status}
                    </span>
                  </div>
                  <p className="text-xs text-terra-black/65 mt-1.5">
                    Pemesan: <b>{order.customer_name}</b> • Vendor: <b>{vendor?.shop_name}</b> •{" "}
                    {formatDateShort(order.created_at)}
                  </p>
                </div>

                <div className="text-left lg:text-right">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-terra-black/55">
                    Total Tagihan
                  </p>
                  <p className="font-display font-black text-xl text-terra-black">
                    {formatRupiah(order.total_amount)}
                  </p>
                </div>
              </div>

              {/* Order Items */}
              <div className="space-y-2">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-2xl bg-slate-50 px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm"
                  >
                    <div>
                      <p className="font-bold text-terra-black">{item.product_name}</p>
                      <p className="text-xs text-terra-black/60">
                        Ukuran: {item.size_detail} • {item.quantity} pcs x{" "}
                        {formatRupiah(item.unit_price)}
                      </p>
                    </div>
                    <span className="font-bold text-terra-black">
                      {formatRupiah(item.subtotal)}
                    </span>
                  </div>
                ))}
                {order.notes && (
                  <p className="text-xs text-terra-black/65 italic px-1">
                    Catatan: &ldquo;{order.notes}&rdquo;
                  </p>
                )}
              </div>

              {/* Invoice & Status Actions */}
              {invoice && (
                <div className="pt-3 border-t border-terra-black/8 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-2 text-xs">
                    <span className="font-bold uppercase tracking-wider text-terra-black/60">
                      Status Invoice:
                    </span>
                    <span
                      className={`px-3 py-1 rounded-full font-bold uppercase ${
                        invoice.payment_status === "PAID"
                          ? "bg-emerald-100 text-emerald-800"
                          : invoice.payment_status === "WAITING_VERIFICATION"
                          ? "bg-terra-blue text-terra-black"
                          : "bg-amber-100 text-amber-800"
                      }`}
                    >
                      {invoice.payment_status}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    {invoice.payment_status === "UNPAID" && (
                      <button
                        type="button"
                        onClick={() => uploadPaymentProof(invoice.id)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-terra-blue text-terra-black text-xs font-bold uppercase tracking-wider hover:bg-terra-blue-dark hover:text-white transition-colors cursor-pointer"
                      >
                        <Upload size={13} />
                        Upload Bukti Bayar
                      </button>
                    )}

                    {(currentRole === "VENDOR" || currentRole === "SUPER_ADMIN") &&
                      invoice.payment_status !== "PAID" && (
                        <button
                          type="button"
                          onClick={() => verifyInvoicePaid(invoice.id)}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-terra-black text-white text-xs font-bold uppercase tracking-wider hover:bg-emerald-600 transition-colors cursor-pointer"
                        >
                          <CheckCircle2 size={13} />
                          Verifikasi Lunas (PAID)
                        </button>
                      )}

                    {(currentRole === "VENDOR" || currentRole === "SUPER_ADMIN") && (
                      <select
                        value={order.status}
                        onChange={(e) =>
                          updateOrderStatus(order.id, e.target.value as OrderStatus)
                        }
                        className="px-3 py-2 rounded-full border border-terra-black/20 text-xs font-bold bg-white cursor-pointer"
                        aria-label="Ubah status pesanan"
                      >
                        <option value="PENDING">PENDING</option>
                        <option value="PROCESSING">PROCESSING</option>
                        <option value="COMPLETED">COMPLETED</option>
                        <option value="CANCELLED">CANCELLED</option>
                      </select>
                    )}
                  </div>
                </div>
              )}
            </div>
          );
        })}

        {scopedOrders.length === 0 && (
          <div className="rounded-3xl bg-white border border-terra-black/10 p-10 text-center text-sm text-terra-black/60">
            Belum ada pesanan masuk. Silakan coba checkout dari halaman katalog publik!
          </div>
        )}
      </div>
    </div>
  );
}
