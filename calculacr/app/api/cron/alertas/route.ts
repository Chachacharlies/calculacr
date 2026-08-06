import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { sql, ensureSchema, Subscriber } from "@/lib/db";

const REMIND_DAYS_BEFORE = 3;

export async function GET(req: NextRequest) {
  const authHeader = req.headers.get("authorization");
  if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }

  if (!process.env.RESEND_API_KEY) {
    return NextResponse.json({ error: "RESEND_API_KEY no configurada" }, { status: 500 });
  }

  await ensureSchema();

  const today = new Date();
  const todayDay = today.getDate();
  const daysInMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate();

  const rows = (await sql`
    SELECT * FROM subscribers WHERE status = 'active' AND ccss_payment_day IS NOT NULL
  `) as unknown as Subscriber[];

  const resend = new Resend(process.env.RESEND_API_KEY);
  const fromEmail = process.env.RESEND_FROM_EMAIL || "onboarding@resend.dev";

  let sent = 0;
  const errors: string[] = [];

  for (const sub of rows) {
    const day = sub.ccss_payment_day as number;
    const effectiveDay = Math.min(day, daysInMonth);
    const diff = effectiveDay - todayDay;

    const alreadySentThisMonth =
      sub.last_reminder_sent_at &&
      new Date(sub.last_reminder_sent_at).getMonth() === today.getMonth() &&
      new Date(sub.last_reminder_sent_at).getFullYear() === today.getFullYear();

    if (diff === REMIND_DAYS_BEFORE && !alreadySentThisMonth) {
      try {
        await resend.emails.send({
          from: `CalculaCR <${fromEmail}>`,
          to: sub.email,
          subject: `Recordatorio: tu pago de CCSS vence en ${REMIND_DAYS_BEFORE} días`,
          html: `
            <p>Hola,</p>
            <p>Este es un recordatorio de CalculaCR: según lo que nos indicaste, tu pago mensual
            a la CCSS vence el día ${day}. Faltan ${REMIND_DAYS_BEFORE} días.</p>
            <p>Podés pagar desde la app CCSSmóvil o la Oficina Virtual de la CCSS.</p>
            <p>— CalculaCR</p>
          `,
        });
        await sql`UPDATE subscribers SET last_reminder_sent_at = now() WHERE id = ${sub.id}`;
        sent++;
      } catch (err) {
        errors.push(`${sub.email}: ${err instanceof Error ? err.message : String(err)}`);
      }
    }
  }

  return NextResponse.json({ ok: true, checked: rows.length, sent, errors });
}
