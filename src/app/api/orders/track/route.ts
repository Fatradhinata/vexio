import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase-admin";
import { getServerSession } from "@/lib/session";

export async function GET(req: Request) {
  if (!supabaseAdmin) {
    return NextResponse.json({ error: "Supabase not configured" }, { status: 503 });
  }

  const { searchParams } = new URL(req.url);
  const code = (searchParams.get("code") || "").trim().toUpperCase();
  const session = await getServerSession();

  let myOrders: Array<{ order_code: string; status: string }> = [];
  if (session) {
    const myQuery = supabaseAdmin
      .from("orders")
      .select("order_code, status")
      .order("created_at", { ascending: false })
      .limit(10);

    if (session.role === "CUSTOMER") {
      myQuery.eq("customer_id", session.userId);
    } else if (session.role === "VENDOR" && session.convectionId) {
      myQuery.eq("convection_id", session.convectionId);
    }

    const { data: list } = await myQuery;
    if (Array.isArray(list)) {
      myOrders = list;
    }
  }

  if (!code) {
    return NextResponse.json({ order: null, myOrders });
  }

  const { data: order, error } = await supabaseAdmin
    .from("orders")
    .select(
      "*, users:customer_id(name, phone), convections:convection_id(shop_name, city, province, address, users:user_id(phone))"
    )
    .eq("order_code", code)
    .maybeSingle();

  if (error || !order) {
    return NextResponse.json(
      { error: "Pesanan dengan kode tersebut tidak ditemukan.", myOrders },
      { status: 404 }
    );
  }

  const [{ data: items }, { data: invoice }] = await Promise.all([
    supabaseAdmin
      .from("order_items")
      .select("*, products:product_id(name, image_url)")
      .eq("order_id", order.id),
    supabaseAdmin
      .from("invoices")
      .select("invoice_number, payment_status, total_amount")
      .eq("order_id", order.id)
      .maybeSingle(),
  ]);

  const cust = order.users as { name?: string; phone?: string } | null;
  const conv = order.convections as {
    shop_name?: string;
    city?: string;
    province?: string;
    address?: string;
    users?: { phone?: string } | null;
  } | null;

  return NextResponse.json({
    myOrders,
    order: {
      orderId: order.order_code,
      date: order.created_at,
      status: invoice?.payment_status || "UNPAID",
      invoiceNumber: invoice?.invoice_number || "-",
      statusOrder: order.status,
      notes: order.notes || "",
      totalAmount: order.total_amount,
      customer: {
        name: cust?.name || "Pelanggan",
        phone: cust?.phone || "-",
        address: conv
          ? `${conv.shop_name} (${conv.city}, ${conv.province})`
          : "-",
      },
      vendor: {
        shopName: conv?.shop_name || "Vendor Vexio",
        city: conv?.city || "",
        province: conv?.province || "",
        address: conv?.address || "",
        phone: conv?.users?.phone || "081234567890",
      },
      items: (items || []).map((it: Record<string, unknown>) => {
        const prod = it.products as { name?: string; image_url?: string } | null;
        return {
          id: it.id,
          name: prod?.name || "Produk Konveksi",
          price: it.unit_price,
          qty: it.quantity,
          size: it.size_detail,
          img: prod?.image_url || "/images/online-jersey-1.webp",
        };
      }),
    },
  });
}
