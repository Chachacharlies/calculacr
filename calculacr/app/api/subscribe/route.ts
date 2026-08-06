import { NextRequest, NextResponse } from "next/server";
import { sql, ensureSchema } from "@/lib/db";

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  const email = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
  const phone = typeof body?.phone === "string" && body.phone.trim() ? body.phone.trim() : null;
  const paymentMethod = body?.paymentMethod === "card" ? "card" : "sinpe";
  let ccssDay: number | null = null;
  if (typeof body?.ccssDay === "number" && body.ccssDay >= 1 && body.ccssDay <= 31) {
    ccssDay = Math.round(body.ccssDay);
  }

  if (!email || !email.includes("@")) {
    return NextResponse.json({ error: "Correo inválido" }, { status: 400 });
  }

  try {
    await ensureSchema();

    await sql`
      INSERT INTO subscribers (email, phone, ccss_payment_day, payment_method)
      VALUES (${email}, ${phone}, ${ccssDay}, ${paymentMethod})
      ON CONFLICT (email) DO UPDATE SET
        phone = COALESCE(EXCLUDED.phone, subscribers.phone),
        ccss_payment_day = COALESCE(EXCLUDED.ccss_payment_day, subscribers.ccss_payment_day),
        payment_method = EXCLUDED.payment_method
    `;

    return NextResponse.json({ ok: true, paymentMethod });
  } catch (err) {
    console.error("Error en /api/subscribe:", err);
    return NextResponse.json({ error: "Error guardando tu registro" }, { status: 500 });
  }
}
