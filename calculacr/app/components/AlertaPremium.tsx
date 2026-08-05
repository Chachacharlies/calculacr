"use client";

import { useState } from "react";

export default function AlertaPremium() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error">("idle");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.includes("@")) return;
    setStatus("sending");
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      setStatus(res.ok ? "ok" : "error");
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="rounded-2xl border border-amber-200 bg-amber-50 p-6 sm:p-8">
      <p className="text-sm font-semibold text-amber-900">
        Próximamente: alertas automáticas + historial (premium, desde ₡1,500/mes)
      </p>
      <p className="mt-1 text-sm text-amber-800">
        Te avisamos por correo antes de la fecha límite de pago, guardamos tu historial de
        cotizaciones y te damos un reporte descargable en PDF. Deja tu correo para ser de los
        primeros en probarlo.
      </p>
      {status === "ok" ? (
        <p className="mt-4 text-sm font-medium text-teal-800">
          ¡Listo! Te avisamos apenas esté disponible.
        </p>
      ) : (
        <form onSubmit={onSubmit} className="mt-4 flex flex-col gap-2 sm:flex-row">
          <input
            type="email"
            required
            placeholder="tu@correo.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-lg border border-amber-300 px-4 py-2.5 text-sm focus:border-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-100 sm:max-w-xs"
          />
          <button
            type="submit"
            disabled={status === "sending"}
            className="rounded-lg bg-teal-800 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-900 disabled:opacity-60"
          >
            {status === "sending" ? "Enviando…" : "Avisarme"}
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
