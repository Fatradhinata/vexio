import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase-admin";
import { getServerSession } from "@/lib/session";

export async function GET() {
  const session = await getServerSession();
  if (!session || session.role !== "SUPER_ADMIN") {
    return NextResponse.json(
      { error: "Akses ditolak. Khusus Super Admin." },
      { status: 403 }
    );
  }

  if (!supabaseAdmin) {
    return NextResponse.json({ users: [] });
  }

  const [usersRes, convsRes, ordersRes] = await Promise.all([
    supabaseAdmin
      .from("users")
      .select("id, name, email, phone, role, created_at")
      .order("created_at", { ascending: false }),
    supabaseAdmin
      .from("convections")
      .select("id, user_id, shop_name, province, city, address, is_verified"),
    supabaseAdmin
      .from("orders")
      .select("id, customer_id, convection_id"),
  ]);

  if (usersRes.error) {
    return NextResponse.json({ error: usersRes.error.message }, { status: 400 });
  }

  const convByUserId = new Map(
    (convsRes.data || []).map((c) => [c.user_id, c])
  );

  const customerOrderCount = new Map<string, number>();
  const vendorOrderCount = new Map<string, number>();
  for (const o of ordersRes.data || []) {
    if (o.customer_id) {
      customerOrderCount.set(o.customer_id, (customerOrderCount.get(o.customer_id) || 0) + 1);
    }
    if (o.convection_id) {
      vendorOrderCount.set(o.convection_id, (vendorOrderCount.get(o.convection_id) || 0) + 1);
    }
  }

  const users = (usersRes.data || []).map((u) => {
    const conv = convByUserId.get(u.id) || null;
    const orderCount =
      u.role === "VENDOR" && conv
        ? vendorOrderCount.get(conv.id) || 0
        : customerOrderCount.get(u.id) || 0;

    return {
      ...u,
      convection: conv,
      order_count: orderCount,
    };
  });

  return NextResponse.json({ users });
}
