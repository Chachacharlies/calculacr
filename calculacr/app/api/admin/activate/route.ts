import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { isValidToken, ADMIN_COOKIE_NAME } from "@/lib/adminAuth";
import { sql, ensureSchema } from "@/lib/db";

export async function POST(req: NextRequest) {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;

  if (!isValidToken(token)) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }

  const body = await req.json().catch(() => null);
  const email = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
  const newStatus = body?.action === "cancel" ? "cancelled" : "active";

  if (!email) {
    return NextResponse.json({ error: "Correo requerido" }, { status: 400 });
  }

  await ensureSchema();

  if (newStatus === "active") {
    await sql`UPDATE subscribers SET status = 'active', activated_at = now() WHERE email = ${email}`;
  } else {
    await sql`UPDATE subscribers SET status = 'cancelled' WHERE email = ${email}`;
  }

  return NextResponse.json({ ok: true });
}
