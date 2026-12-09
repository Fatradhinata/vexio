import { NextResponse } from "next/server";
import { getServerSession } from "@/lib/session";
import { supabaseAdmin } from "@/lib/supabase-admin";

export async function GET() {
  const session = await getServerSession();
  if (!session) {
    return NextResponse.json({ user: null }, { status: 200 });
  }

  if (supabaseAdmin) {
    const { data: user } = await supabaseAdmin
      .from("users")
      .select("id, name, email, role")
      .eq("id", session.userId)
      .maybeSingle();

    if (!user) {
      return NextResponse.json({ user: null }, { status: 200 });
    }

    let convectionId = session.convectionId;
    if (user.role === "VENDOR" && !convectionId) {
      const { data: conv } = await supabaseAdmin
        .from("convections")
        .select("id")
        .eq("user_id", user.id)
        .maybeSingle();
      convectionId = conv?.id || null;
    }

    return NextResponse.json({
      user: {
        userId: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        convectionId,
      },
    });
  }

  return NextResponse.json({ user: session });
}
