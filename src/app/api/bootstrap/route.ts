import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase-admin";

export async function GET() {
  if (!supabaseAdmin) {
    return NextResponse.json({ configured: false, reason: "missing_env" }, { status: 200 });
  }

  try {
    const [
      convectionsRes,
      categoriesRes,
      productsRes,
      ordersRes,
      orderItemsRes,
      invoicesRes,
      financeRes,
    ] = await Promise.all([
      supabaseAdmin.from("convections").select("*").order("created_at", { ascending: true }),
      supabaseAdmin.from("categories").select("*").order("name", { ascending: true }),
      supabaseAdmin.from("products").select("*").order("created_at", { ascending: false }),
      supabaseAdmin
        .from("orders")
        .select("*, users:customer_id(name)")
        .order("created_at", { ascending: false }),
      supabaseAdmin.from("order_items").select("*, products:product_id(name)"),
      supabaseAdmin.from("invoices").select("*").order("issued_at", { ascending: false }),
      supabaseAdmin
        .from("financial_records")
        .select("*")
        .order("record_date", { ascending: false }),
    ]);

    const firstError =
      convectionsRes.error ||
      categoriesRes.error ||
      productsRes.error ||
      ordersRes.error ||
      orderItemsRes.error ||
      invoicesRes.error ||
      financeRes.error;

    if (firstError) {
      return NextResponse.json(
        { configured: true, tablesReady: false, error: firstError.message },
        { status: 200 }
      );
    }

    const orders = (ordersRes.data || []).map((row: Record<string, unknown>) => {
      const userObj = row.users as { name?: string } | null;
      return {
        ...row,
        customer_name: userObj?.name || "Customer",
      };
    });

    const orderItems = (orderItemsRes.data || []).map((row: Record<string, unknown>) => {
      const prodObj = row.products as { name?: string } | null;
      return {
        ...row,
        product_name: prodObj?.name || "Produk Konveksi",
      };
    });

    return NextResponse.json({
      configured: true,
      tablesReady: true,
      data: {
        convections: convectionsRes.data || [],
        categories: categoriesRes.data || [],
        products: productsRes.data || [],
        orders,
        orderItems,
        invoices: invoicesRes.data || [],
        financialRecords: financeRes.data || [],
      },
    });
  } catch (err) {
    return NextResponse.json(
      {
        configured: true,
        tablesReady: false,
        error: err instanceof Error ? err.message : "Unknown error",
      },
      { status: 200 }
    );
  }
}
