import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase-admin";

export async function PATCH(req: Request) {
  if (!supabaseAdmin) {
    return NextResponse.json({ error: "Supabase not configured" }, { status: 503 });
  }

  const body = await req.json();
  const { data, error } = await supabaseAdmin
    .from("convections")
    .update({ is_verified: body.is_verified })
    .eq("id", body.id)
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
  return NextResponse.json({ data });
}

export async function PUT(req: Request) {
  if (!supabaseAdmin) {
    return NextResponse.json({ error: "Supabase not configured" }, { status: 503 });
  }

  const body = await req.json();
  const { data, error } = await supabaseAdmin
    .from("convections")
    .update({
      shop_name: String(body.shop_name || "").trim(),
      province: String(body.province || "").trim(),
      city: String(body.city || "").trim(),
      address: String(body.address || "").trim(),
      description: String(body.description || "").trim(),
      bank_account: String(body.bank_account || "").trim(),
    })
    .eq("id", body.id)
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
  return NextResponse.json({ data });
}
