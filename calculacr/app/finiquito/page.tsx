import type { Metadata } from "next";
import Link from "next/link";
import CalculadoraFiniquito from "../components/CalculadoraFiniquito";

export const metadata: Metadata = {
  title: "Calculadora de Finiquito y Liquidación Costa Rica 2026 | CalculaCR",
  description:
    "Calcula gratis tu liquidación laboral en Costa Rica: cesantía (Art. 29), preaviso (Art. 28), vacaciones y aguinaldo proporcional.",
  keywords: [
    "calculadora finiquito costa rica",
    "calculadora liquidacion costa rica",
    "cesantia costa rica calculo",
    "preaviso costa rica tabla",
  ],
};

export default function Finiquito() {
  return (
    <div className="mx-auto max-w-4xl px-5 py-10 sm:py-14">
      <div className="mb-8 max-w-2xl">
        <p className="mb-3 inline-block rounded-full bg-teal-100 px-3 py-1 text-xs font-semibold text-teal-800">
          Costa Rica · 2026
        </p>
        <h1 className="text-3xl font-extrabold tracking-tight text-zinc-900 sm:text-4xl">
          Calculadora de finiquito / liquidación
        </h1>
        <p className="mt-3 text-lg text-zinc-600">
          Estima cesantía, preaviso, vacaciones y aguinaldo proporcional según el Código de
          Trabajo de Costa Rica.
        </p>
      </div>

      <CalculadoraFiniquito />

      <div className="mt-10 rounded-xl border border-zinc-200 bg-white p-6 text-sm text-zinc-600">
        <h2 className="mb-2 text-base font-bold text-zinc-800">
          ¿Cómo se calcula cada componente?
        </h2>
        <p className="mb-2">
          <strong>Cesantía (Art. 29):</strong> solo corresponde en despido sin justa causa. Se
          calcula sobre el promedio de salario bruto de los últimos 6 meses trabajados, con un
          tope de 8 años de antigüedad reconocidos (≈167.74 días acumulados).
        </p>
        <p className="mb-2">
          <strong>Preaviso (Art. 28):</strong> 7 días (3-6 meses de antigüedad), 15 días (6
          meses-1 año), o 30 días (más de 1 año) — aplica en ambas direcciones.
        </p>
        <p>
          <strong>Vacaciones y aguinaldo proporcional:</strong> corresponden siempre,
          independientemente del motivo de salida, calculados sobre el tiempo trabajado en el
          ciclo correspondiente.
        </p>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <Link
          href="/"
          className="rounded-xl border border-zinc-200 bg-white p-5 hover:border-teal-300"
        >
          <p className="text-sm font-bold text-zinc-900">Calculadora CCSS independiente →</p>
        </Link>
        <Link
          href="/aguinaldo"
          className="rounded-xl border border-zinc-200 bg-white p-5 hover:border-teal-300"
        >
          <p className="text-sm font-bold text-zinc-900">Calculadora de aguinaldo →</p>
        </Link>
      </div>
    </div>
  );
}
