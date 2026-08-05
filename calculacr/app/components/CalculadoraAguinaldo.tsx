"use client";

import { useMemo, useState } from "react";
import { calcularAguinaldo, formatColones } from "@/lib/labor-data";

function parseNumero(input: string): number {
  const digits = input.replace(/[^\d]/g, "");
  return digits ? parseInt(digits, 10) : 0;
}

export default function CalculadoraAguinaldo() {
  const [salarioRaw, setSalarioRaw] = useState("");
  const [meses, setMeses] = useState(12);

  const salario = parseNumero(salarioRaw);

  const resultado = useMemo(() => {
    if (!salario) return null;
    return calcularAguinaldo(salario, meses);
  }, [salario, meses]);

  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm sm:p-8">
      <label htmlFor="salario" className="mb-2 block text-sm font-semibold text-zinc-700">
        ¿Cuál es tu salario mensual bruto promedio? (en colones)
      </label>
      <p className="mb-4 text-xs text-zinc-500">
        Incluye salario base, horas extra, comisiones y cualquier otro ingreso salarial —
        promedia los meses del periodo si tu ingreso varía.
      </p>
      <div className="flex items-center gap-2">
        <span className="text-lg font-semibold text-zinc-400">₡</span>
        <input
          id="salario"
          inputMode="numeric"
          placeholder="Ej: 500000"
          value={salario ? salario.toLocaleString("es-CR") : ""}
          onChange={(e) => setSalarioRaw(e.target.value)}
          className="w-full rounded-lg border border-zinc-300 px-4 py-3 text-xl font-semibold tracking-tight text-zinc-900 focus:border-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-100"
        />
      </div>

      <label htmlFor="meses" className="mt-5 mb-2 block text-sm font-semibold text-zinc-700">
        ¿Cuántos meses trabajaste entre el 1° de diciembre y el 30 de noviembre?
      </label>
      <input
        id="meses"
        type="range"
        min={1}
        max={12}
        value={meses}
        onChange={(e) => setMeses(Number(e.target.value))}
        className="w-full accent-teal-800"
      />
      <p className="text-sm font-medium text-zinc-700">{meses} de 12 meses</p>

      {resultado !== null && salario > 0 && (
        <div className="mt-6 rounded-xl bg-teal-50 p-5">
          <p className="text-xs uppercase tracking-wide text-teal-800">
            Aguinaldo estimado a recibir
          </p>
          <p className="text-3xl font-bold text-teal-900">{formatColones(resultado)}</p>
          <p className="mt-3 text-xs text-teal-800">
            Fórmula: (salario mensual promedio × meses trabajados) ÷ 12. El aguinaldo está
            exento de CCSS e impuesto sobre la renta, y debe pagarse entre el 1 y el 20 de
            diciembre (Ley N.° 2412).
          </p>
        </div>
      )}
    </div>
  );
}
