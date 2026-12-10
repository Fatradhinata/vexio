import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase-admin";

export async function PATCH(req: Request) {
  if (!supabaseAdmin) {
    return NextResponse.json({ error: "Supabase not configured" }, { status: 503 });
  }

  const body = await req.json();
  const { id, action, payment_proof_url } = body as {
    id: string;
    action: "upload_proof" | "verify_paid";
    payment_proof_url?: string;
  };

  if (action === "upload_proof") {
    const proofUrl = String(payment_proof_url || "").trim();
    if (!proofUrl) {
      return NextResponse.json({ error: "URL bukti pembayaran wajib diisi" }, { status: 400 });
    }
    const { data, error } = await supabaseAdmin
      .from("invoices")
      .update({
        payment_status: "WAITING_VERIFICATION",
        payment_proof_url: proofUrl,
      })
      .eq("id", id)
      .select()
      .single();

    if (error) return NextResponse.json({ error: error.message }, { status: 400 });
    return NextResponse.json({ invoice: data });
  }

  if (action === "verify_paid") {
    const { data: currentInv, error: fetchErr } = await supabaseAdmin
      .from("invoices")
      .select("*")
      .eq("id", id)
      .single();

    if (fetchErr || !currentInv) {
      return NextResponse.json({ error: "Invoice not found" }, { status: 404 });
    }

    const now = new Date().toISOString();
    const { data: updatedInv, error: updErr } = await supabaseAdmin
      .from("invoices")
      .update({ payment_status: "PAID", paid_at: now })
      .eq("id", id)
      .select()
      .single();

    if (updErr) return NextResponse.json({ error: updErr.message }, { status: 400 });

    // Move order from PENDING to PROCESSING
    await supabaseAdmin
      .from("orders")
      .update({ status: "PROCESSING" })
      .eq("id", currentInv.order_id)
      .eq("status", "PENDING");

    // Auto-insert INCOME into financial_records if not already recorded
    const { data: existingFin } = await supabaseAdmin
      .from("financial_records")
      .select("id")
      .eq("invoice_id", id)
      .maybeSingle();

    let financialRecord = null;
    if (!existingFin) {
      const { data: finData } = await supabaseAdmin
        .from("financial_records")
        .insert({
          convection_id: currentInv.convection_id,
          invoice_id: currentInv.id,
          type: "INCOME",
          category: "Penjualan",
          amount: currentInv.total_amount,
          description: `Pelunasan otomatis ${currentInv.invoice_number}`,
          record_date: now.slice(0, 10),
        })
        .select()
        .single();
      financialRecord = finData;
    }

    return NextResponse.json({ invoice: updatedInv, financialRecord });
  }

  return NextResponse.json({ error: "Invalid action" }, { status: 400 });
}
