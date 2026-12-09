import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase-admin";
import { encodeSession, SESSION_COOKIE_NAME, type SessionPayload } from "@/lib/session";

export async function POST(req: Request) {
  if (!supabaseAdmin) {
    return NextResponse.json({ error: "Supabase belum terkonfigurasi" }, { status: 503 });
  }

  const body = await req.json();
  const email = String(body.email || "").trim().toLowerCase();
  const password = String(body.password || "");

  if (!email || !password) {
    return NextResponse.json({ error: "Email dan password wajib diisi" }, { status: 400 });
  }

  const { data: user, error } = await supabaseAdmin
    .from("users")
    .select("id, name, email, password_hash, phone, role")
    .eq("email", email)
    .maybeSingle();

  if (error || !user) {
    return NextResponse.json({ error: "Email atau password salah" }, { status: 401 });
  }

  if (user.password_hash !== password) {
    return NextResponse.json({ error: "Email atau password salah" }, { status: 401 });
  }

  let convectionId: string | null = null;
  if (user.role === "VENDOR") {
    const { data: conv } = await supabaseAdmin
      .from("convections")
      .select("id")
      .eq("user_id", user.id)
      .maybeSingle();
    convectionId = conv?.id || null;
  }

  const payload: SessionPayload = {
    userId: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    convectionId,
  };

  const res = NextResponse.json({ user: payload });
  res.cookies.set(SESSION_COOKIE_NAME, encodeSession(payload), {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
  return res;
}
