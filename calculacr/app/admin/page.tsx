"use client";

import { useEffect, useState } from "react";

type Subscriber = {
  id: number;
  email: string;
  phone: string | null;
  ccss_payment_day: number | null;
  payment_method: string;
  status: "pending" | "active" | "cancelled";
  created_at: string;
  activated_at: string | null;
};

export default function AdminPage() {
  const [authorized, setAuthorized] = useState<boolean | null>(null);
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [subscribers, setSubscribers] = useState<Subscriber[]>([]);
  const [busyEmail, setBusyEmail] = useState<string | null>(null);

  async function loadSubscribers() {
    const res = await fetch("/api/admin/subscribers");
    if (res.status === 401) {
      setAuthorized(false);
      return;
    }
    const data = await res.json();
    setSubscribers(data.subscribers || []);
    setAuthorized(true);
  }

  useEffect(() => {
    loadSubscribers();
  }, []);

  async function onLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoginError("");
    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    if (res.ok) {
      await loadSubscribers();
    } else {
      setLoginError("Contraseña incorrecta");
    }
  }

  async function setStatus(email: string, action: "activate" | "cancel") {
    setBusyEmail(email);
    await fetch("/api/admin/activate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, action }),
    });
    await loadSubscribers();
    setBusyEmail(null);
  }

  if (authorized === null) {
    return <div className="mx-auto max-w-4xl px-5 py-10 text-sm text-zinc-500">Cargando…</div>;
  }

  if (!authorized) {
    return (
      <div className="mx-auto max-w-sm px-5 py-16">
        <h1 className="mb-4 text-xl font-bold text-zinc-900">Acceso admin</h1>
        <form onSubmit={onLogin} className="space-y-3">
          <input
            type="password"
            placeholder="Contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-lg border border-zinc-300 px-4 py-2.5 text-sm focus:border-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-100"
          />
          <button
            type="submit"
            className="w-full rounded-lg bg-teal-800 px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-900"
          >
            Entrar
          </button>
          {loginError && <p className="text-sm text-red-700">{loginError}</p>}
        </form>
      </div>
    );
  }

  const pending = subscribers.filter((s) => s.status === "pending");
  const active = subscribers.filter((s) => s.status === "active");
  const cancelled = subscribers.filter((s) => s.status === "cancelled");

  function Row({ s }: { s: Subscriber }) {
    return (
      <tr className="border-b border-zinc-100">
        <td className="py-2 pr-4">
          <div className="font-medium text-zinc-900">{s.email}</div>
          <div className="text-xs text-zinc-500">
            {s.payment_method === "sinpe" ? "SINPE" : "Tarjeta"}
            {s.ccss_payment_day ? ` · paga CCSS día ${s.ccss_payment_day}` : ""}
            {s.phone ? ` · ${s.phone}` : ""}
          </div>
        </td>
        <td className="py-2 pr-4 text-xs text-zinc-500">
          {new Date(s.created_at).toLocaleDateString("es-CR")}
        </td>
        <td className="py-2 text-right">
          {s.status !== "active" && (
            <button
              disabled={busyEmail === s.email}
              onClick={() => setStatus(s.email, "activate")}
              className="mr-2 rounded-md bg-teal-800 px-3 py-1.5 text-xs font-semibold text-white hover:bg-teal-900 disabled:opacity-50"
            >
              Activar
            </button>
          )}
          {s.status !== "cancelled" && (
            <button
              disabled={busyEmail === s.email}
              onClick={() => setStatus(s.email, "cancel")}
              className="rounded-md border border-zinc-300 px-3 py-1.5 text-xs font-semibold text-zinc-700 hover:bg-zinc-50 disabled:opacity-50"
            >
              Cancelar
            </button>
          )}
        </td>
      </tr>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-5 py-10">
      <h1 className="mb-6 text-xl font-bold text-zinc-900">Suscriptores CalculaCR Premium</h1>

      <section className="mb-8">
        <h2 className="mb-2 text-sm font-bold uppercase tracking-wide text-amber-700">
          Pendientes de activar ({pending.length})
        </h2>
        <table className="w-full text-sm">
          <tbody>
            {pending.map((s) => (
              <Row key={s.id} s={s} />
            ))}
            {pending.length === 0 && (
              <tr>
                <td className="py-3 text-sm text-zinc-400">No hay pendientes.</td>
              </tr>
            )}
          </tbody>
        </table>
      </section>

      <section className="mb-8">
        <h2 className="mb-2 text-sm font-bold uppercase tracking-wide text-teal-700">
          Activos ({active.length})
        </h2>
        <table className="w-full text-sm">
          <tbody>
            {active.map((s) => (
              <Row key={s.id} s={s} />
            ))}
            {active.length === 0 && (
              <tr>
                <td className="py-3 text-sm text-zinc-400">Todavía ninguno.</td>
              </tr>
            )}
          </tbody>
        </table>
      </section>

      {cancelled.length > 0 && (
        <section>
          <h2 className="mb-2 text-sm font-bold uppercase tracking-wide text-zinc-500">
            Cancelados ({cancelled.length})
          </h2>
          <table className="w-full text-sm">
            <tbody>
              {cancelled.map((s) => (
                <Row key={s.id} s={s} />
              ))}
            </tbody>
          </table>
        </section>
      )}
    </div>
  );
}
