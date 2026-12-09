import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase-admin";
import { getServerSession } from "@/lib/session";

export async function GET() {
  if (!supabaseAdmin) {
    return NextResponse.json({ configured: false, reason: "missing_env" }, { status: 200 });
  }

  try {
    const session = await getServerSession();

    const ordersQuery = supabaseAdmin
      .from("orders")
      .select("*, users:customer_id(name)")
      .order("created_at", { ascending: false });

    const invoicesQuery = supabaseAdmin
      .from("invoices")
      .select("*")
      .order("issued_at", { ascending: false });

    const financeQuery = supabaseAdmin
      .from("financial_records")
      .select("*")
      .order("record_date", { ascending: false });

    if (session?.role === "CUSTOMER") {
      ordersQuery.eq("customer_id", session.userId);
    } else if (session?.role === "VENDOR" && session.convectionId) {
      ordersQuery.eq("convection_id", session.convectionId);
      invoicesQuery.eq("convection_id", session.convectionId);
      financeQuery.eq("convection_id", session.convectionId);
    }

    const [
      convectionsRes,
      categoriesRes,
      productsRes,
      ordersRes,
      orderItemsRes,
      invoicesRes,
      financeRes,
    ] = await Promise.all([
      supabaseAdmin
        .from("convections")
        .select("*, users:user_id(phone)")
        .order("created_at", { ascending: true }),
      supabaseAdmin.from("categories").select("*").order("name", { ascending: true }),
      supabaseAdmin.from("products").select("*").order("created_at", { ascending: false }),
      session ? ordersQuery : Promise.resolve({ data: [], error: null }),
      session
        ? supabaseAdmin.from("order_items").select("*, products:product_id(name)")
        : Promise.resolve({ data: [], error: null }),
      session ? invoicesQuery : Promise.resolve({ data: [], error: null }),
      session && session.role !== "CUSTOMER"
        ? financeQuery
        : Promise.resolve({ data: [], error: null }),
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

    const allowedOrderIds = new Set(orders.map((o: Record<string, unknown>) => String(o.id)));

    const filteredInvoices =
      session?.role === "CUSTOMER"
        ? (invoicesRes.data || []).filter((inv: Record<string, unknown>) =>
            allowedOrderIds.has(String(inv.order_id))
          )
        : invoicesRes.data || [];

    const orderItems = (orderItemsRes.data || [])
      .filter((row: Record<string, unknown>) =>
        session?.role === "CUSTOMER" ? allowedOrderIds.has(String(row.order_id)) : true
      )
      .map((row: Record<string, unknown>) => {
        const prodObj = row.products as { name?: string } | null;
        return {
          ...row,
          product_name: prodObj?.name || "Produk Konveksi",
        };
      });

    const convections = (convectionsRes.data || []).map((row: Record<string, unknown>) => {
      const userObj = row.users as { phone?: string } | null;
      return {
        ...row,
        phone: userObj?.phone || "081234567890",
      };
    });

    return NextResponse.json({
      configured: true,
      tablesReady: true,
      data: {
        convections,
        categories: categoriesRes.data || [],
        products: productsRes.data || [],
        orders,
        orderItems,
        invoices: filteredInvoices,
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
