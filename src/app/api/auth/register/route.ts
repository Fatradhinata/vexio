import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase-admin";
import { encodeSession, SESSION_COOKIE_NAME, type SessionPayload } from "@/lib/session";

export async function POST(req: Request) {
  if (!supabaseAdmin) {
    return NextResponse.json({ error: "Supabase belum terkonfigurasi" }, { status: 503 });
  }

  const body = await req.json();
  const name = String(body.name || "").trim();
  const email = String(body.email || "").trim().toLowerCase();
  const password = String(body.password || "");
  const phone = String(body.phone || "").trim();
  const role = body.role === "VENDOR" ? "VENDOR" : "CUSTOMER";

  if (!name || !email || !password || !phone) {
    return NextResponse.json({ error: "Semua field akun wajib diisi" }, { status: 400 });
  }

  const { data: existing } = await supabaseAdmin
    .from("users")
    .select("id")
    .eq("email", email)
    .maybeSingle();

  if (existing) {
    return NextResponse.json({ error: "Email sudah terdaftar" }, { status: 409 });
  }

  const { data: createdUser, error: userErr } = await supabaseAdmin
    .from("users")
    .insert({
      name,
      email,
      password_hash: password,
      phone,
      role,
    })
    .select("id, name, email, role")
    .single();

  if (userErr || !createdUser) {
    return NextResponse.json(
      { error: userErr?.message || "Gagal mendaftarkan user" },
      { status: 400 }
    );
  }

  let convectionId: string | null = null;
  let convectionRow = null;

  if (role === "VENDOR") {
    const shopName = String(body.shop_name || "").trim();
    const province = String(body.province || "").trim();
    const city = String(body.city || "").trim();
    const address = String(body.address || "").trim();
    const description = String(body.description || "").trim();
    const bankAccount = String(body.bank_account || "").trim();

    if (!shopName || !province || !city || !address || !bankAccount) {
      await supabaseAdmin.from("users").delete().eq("id", createdUser.id);
      return NextResponse.json(
        { error: "Data profil konveksi wajib dilengkapi untuk akun Vendor" },
        { status: 400 }
      );
    }

    const { data: conv, error: convErr } = await supabaseAdmin
      .from("convections")
      .insert({
        user_id: createdUser.id,
        shop_name: shopName,
        province,
        city,
        address,
        description: description || `Layanan konveksi ${shopName} di ${city}.`,
        bank_account: bankAccount,
        is_verified: false,
      })
      .select("*")
      .single();

    if (convErr || !conv) {
      await supabaseAdmin.from("users").delete().eq("id", createdUser.id);
      return NextResponse.json(
        { error: convErr?.message || "Gagal membuat profil konveksi" },
        { status: 400 }
      );
    }

    convectionId = conv.id;
    convectionRow = conv;
  }

  const payload: SessionPayload = {
    userId: createdUser.id,
    name: createdUser.name,
    email: createdUser.email,
    role: createdUser.role,
    convectionId,
  };

  const res = NextResponse.json({ user: payload, convection: convectionRow }, { status: 201 });
  res.cookies.set(SESSION_COOKIE_NAME, encodeSession(payload), {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
  return res;
}
