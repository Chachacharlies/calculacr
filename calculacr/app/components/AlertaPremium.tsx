"use client";

import { useState } from "react";

type Status = "idle" | "sending" | "ok" | "error";

const SINPE_PHONE = process.env.NEXT_PUBLIC_SINPE_PHONE || "(pendiente de configurar)";
const SINPE_NAME = process.env.NEXT_PUBLIC_SINPE_NAME || "CalculaCR";

export default function AlertaPremium() {
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [ccssDay, setCcssDay] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<"sinpe" | "card">("sinpe");
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.includes("@")) return;
    setStatus("sending");
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          phone: phone || undefined,
          ccssDay: ccssDay ? Number(ccssDay) : undefined,
          paymentMethod,
        }),
      });
      setStatus(res.ok ? "ok" : "error");
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="rounded-2xl border border-amber-200 bg-amber-50 p-6 sm:p-8">
      <p className="text-sm font-semibold text-amber-900">
        Alertas automáticas + historial (premium, ₡1,500/mes)
      </p>
      <p className="mt-1 text-sm text-amber-800">
        Te avisamos por correo antes de la fecha límite de tu pago a la CCSS. Suscribite abajo —
        el pago con tarjeta llega muy pronto, mientras tanto podés pagar por SINPE.
      </p>

      {status === "ok" ? (
        paymentMethod === "sinpe" ? (
          <div className="mt-4 rounded-lg bg-white p-4 text-sm text-zinc-700">
            <p className="font-semibold text-teal-800">¡Ya casi! Para activar tu suscripción:</p>
            <ol className="mt-2 list-decimal space-y-1 pl-5">
              <li>
                Hacé un SINPE Móvil de ₡1,500 al <strong>{SINPE_PHONE}</strong> ({SINPE_NAME})
              </li>
              <li>
                Poné tu correo (<strong>{email}</strong>) en el detalle del SINPE
              </li>
              <li>Te activamos en menos de 24 horas y empezás a recibir las alertas</li>
            </ol>
          </div>
        ) : (
          <p className="mt-4 text-sm font-medium text-teal-800">
            ¡Listo! Te avisamos por correo apenas el pago con tarjeta esté disponible.
          </p>
        )
      ) : (
        <form onSubmit={onSubmit} className="mt-4 space-y-3">
          <div className="flex flex-col gap-2 sm:flex-row">
            <input
              type="email"
              required
              placeholder="tu@correo.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-lg border border-amber-300 px-4 py-2.5 text-sm focus:border-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-100 sm:max-w-xs"
            />
            <input
              type="tel"
              placeholder="Teléfono (opcional)"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full rounded-lg border border-amber-300 px-4 py-2.5 text-sm focus:border-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-100 sm:max-w-xs"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-amber-900">
              ¿Qué día del mes te corresponde pagar la CCSS? (según tu Oficina Virtual — si no lo
              sabés, dejalo en blanco y lo ajustás después)
            </label>
            <input
              type="number"
              min={1}
              max={31}
              placeholder="Ej: 20"
              value={ccssDay}
              onChange={(e) => setCcssDay(e.target.value)}
              className="w-full max-w-[120px] rounded-lg border border-amber-300 px-4 py-2 text-sm focus:border-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-100"
            />
          </div>

          <div className="flex gap-4 text-sm">
            <label className="flex items-center gap-2">
              <input
                type="radio"
                checked={paymentMethod === "sinpe"}
                onChange={() => setPaymentMethod("sinpe")}
              />
              Pagar con SINPE Móvil
            </label>
            <label className="flex items-center gap-2 text-zinc-400">
              <input
                type="radio"
                checked={paymentMethod === "card"}
                onChange={() => setPaymentMethod("card")}
              />
              Pagar con tarjeta (próximamente)
            </label>
          </div>

          <button
            type="submit"
            disabled={status === "sending"}
            className="rounded-lg bg-teal-800 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-900 disabled:opacity-60"
          >
            {status === "sending" ? "Enviando…" : "Suscribirme"}
          </button>
        </form>
      )}

      {status === "error" && (
        <p className="mt-2 text-xs text-red-700">
          Hubo un problema guardando tu correo — intenta de nuevo en un momento.
        </p>
      )}
    </div>
  );
}
