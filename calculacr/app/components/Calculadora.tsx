"use client";

import { useMemo, useState } from "react";
import { CATEGORIAS, calcularCuota, formatColones } from "@/lib/ccss-data";

function parseColones(input: string): number {
  const digits = input.replace(/[^\d]/g, "");
  return digits ? parseInt(digits, 10) : 0;
}

export default function Calculadora() {
  const [raw, setRaw] = useState("");
  const ingreso = parseColones(raw);

  const resultado = useMemo(() => {
    if (!ingreso || ingreso <= 0) return null;
    return calcularCuota(ingreso);
  }, [ingreso]);

  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm sm:p-8">
      <label htmlFor="ingreso" className="mb-2 block text-sm font-semibold text-zinc-700">
        ¿Cuál es tu ingreso neto mensual promedio? (en colones)
      </label>
      <p className="mb-4 text-xs text-zinc-500">
        Ingreso neto = lo que te queda de tu actividad independiente después de restar los gastos
        necesarios, razonables y congruentes con tu trabajo (no tu ingreso bruto/facturado).
      </p>
      <div className="flex items-center gap-2">
        <span className="text-lg font-semibold text-zinc-400">₡</span>
        <input
          id="ingreso"
          inputMode="numeric"
          placeholder="Ej: 600000"
          value={raw ? Number(parseColones(raw)).toLocaleString("es-CR") : ""}
          onChange={(e) => setRaw(e.target.value)}
          className="w-full rounded-lg border border-zinc-300 px-4 py-3 text-xl font-semibold tracking-tight text-zinc-900 focus:border-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-100"
        />
      </div>

      {resultado && (
        <div className="mt-6 rounded-xl bg-teal-50 p-5">
          <p className="text-sm font-medium text-teal-900">
            Estás en la <strong>categoría {resultado.categoria.id}</strong> (
            {resultado.categoria.porcentaje}% sobre tu ingreso neto)
          </p>
          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="rounded-lg bg-white p-4">
              <p className="text-xs uppercase tracking-wide text-zinc-500">Cuota mensual estimada</p>
              <p className="text-2xl font-bold text-teal-900">
                {formatColones(resultado.cuotaMensual)}
              </p>
            </div>
            <div className="rounded-lg bg-white p-4">
              <p className="text-xs uppercase tracking-wide text-zinc-500">Estimado anual</p>
              <p className="text-2xl font-bold text-teal-900">
                {formatColones(resultado.cuotaAnual)}
              </p>
            </div>
          </div>
          <p className="mt-4 text-xs text-teal-800">
            Esto es una estimación con base en la escala contributiva vigente desde{" "}
            {"enero 2026"}. La CCSS puede ajustar tu categoría según ingreso por base presunta u
            otros factores — confirma tu caso específico con la CCSS.
          </p>
        </div>
      )}

      <div className="mt-8">
        <p className="mb-3 text-sm font-semibold text-zinc-700">
          Tabla completa de categorías (2026)
        </p>
        <div className="overflow-x-auto rounded-lg border border-zinc-200">
          <table className="w-full text-left text-sm">
            <thead className="bg-zinc-50 text-zinc-600">
              <tr>
                <th className="px-4 py-2 font-medium">Categoría</th>
                <th className="px-4 py-2 font-medium">Ingreso neto mensual</th>
                <th className="px-4 py-2 font-medium">% a pagar</th>
              </tr>
            </thead>
            <tbody>
              {CATEGORIAS.map((c) => (
                <tr
                  key={c.id}
                  className={`border-t border-zinc-100 ${
                    resultado?.categoria.id === c.id ? "bg-teal-50 font-semibold" : ""
                  }`}
                >
                  <td className="px-4 py-2">{c.id}</td>
                  <td className="px-4 py-2">
                    {c.hasta === null
                      ? `Más de ${formatColones(c.desde - 1)}`
                      : `${formatColones(c.desde)} – ${formatColones(c.hasta)}`}
                  </td>
                  <td className="px-4 py-2">{c.porcentaje}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
