import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase-admin";
import { getServerSession } from "@/lib/session";

export async function POST(req: Request) {
  if (!supabaseAdmin) {
    return NextResponse.json({ error: "Supabase not configured" }, { status: 503 });
  }

  const session = await getServerSession();
  if (!session) {
    return NextResponse.json({ error: "Silakan login terlebih dahulu untuk memesan" }, { status: 401 });
  }

  const body = await req.json();
  const productId = body.productId as string;
  const quantity = Number(body.quantity);
  const sizeDetail = String(body.sizeDetail || "");
  const notes = String(body.notes || "");

  const { data: product, error: prodErr } = await supabaseAdmin
    .from("products")
    .select("*")
    .eq("id", productId)
    .single();

  if (prodErr || !product) {
    return NextResponse.json({ error: "Product not found" }, { status: 404 });
  }

  const totalAmount = product.price * quantity;
  const suffix = String(Date.now()).slice(-4);
  const orderCode = `ORD-202611-${suffix}`;
  const invoiceNumber = `INV-2026-${suffix}`;

  const { data: order, error: orderErr } = await supabaseAdmin
    .from("orders")
    .insert({
      order_code: orderCode,
      customer_id: session.userId,
      convection_id: product.convection_id,
      total_amount: totalAmount,
      notes,
      status: "PENDING",
    })
    .select()
    .single();

  if (orderErr || !order) {
    return NextResponse.json({ error: orderErr?.message || "Order insert failed" }, { status: 400 });
  }

  const { data: orderItem, error: itemErr } = await supabaseAdmin
    .from("order_items")
    .insert({
      order_id: order.id,
      product_id: product.id,
      size_detail: sizeDetail || `All Size: ${quantity}`,
      quantity,
      unit_price: product.price,
      subtotal: totalAmount,
    })
    .select()
    .single();

  if (itemErr) {
    return NextResponse.json({ error: itemErr.message }, { status: 400 });
  }

  // Auto-generate Invoice immediately
  const { data: invoice, error: invErr } = await supabaseAdmin
    .from("invoices")
    .insert({
      invoice_number: invoiceNumber,
      order_id: order.id,
      convection_id: product.convection_id,
      total_amount: totalAmount,
      payment_status: "UNPAID",
      payment_proof_url: null,
    })
    .select()
    .single();

  if (invErr) {
    return NextResponse.json({ error: invErr.message }, { status: 400 });
  }

  return NextResponse.json(
    {
      order: { ...order, customer_name: session.name },
      orderItem: { ...orderItem, product_name: product.name },
      invoice,
    },
    { status: 201 }
  );
}

export async function PATCH(req: Request) {
  if (!supabaseAdmin) {
    return NextResponse.json({ error: "Supabase not configured" }, { status: 503 });
  }

  const body = await req.json();
  const { data, error } = await supabaseAdmin
    .from("orders")
    .update({ status: body.status })
    .eq("id", body.id)
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
  return NextResponse.json({ data });
}
