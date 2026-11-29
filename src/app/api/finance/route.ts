import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase-admin";

export async function POST(req: Request) {
  if (!supabaseAdmin) {
    return NextResponse.json({ error: "Supabase not configured" }, { status: 503 });
  }

  const body = await req.json();
  const { data, error } = await supabaseAdmin
    .from("financial_records")
    .insert({
      convection_id: body.convection_id,
      invoice_id: null,
      type: body.type,
      category: body.category,
      amount: Number(body.amount),
      description: body.description,
      record_date: body.record_date,
    })
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
  return NextResponse.json({ data }, { status: 201 });
}
