import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { isValidToken, ADMIN_COOKIE_NAME } from "@/lib/adminAuth";
import { sql, ensureSchema } from "@/lib/db";

export async function GET() {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;

  if (!isValidToken(token)) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }

  await ensureSchema();

  const rows = await sql`
    SELECT id, email, phone, ccss_payment_day, payment_method, status, created_at, activated_at
    FROM subscribers
    ORDER BY created_at DESC
  `;

  return NextResponse.json({ subscribers: rows });
}
