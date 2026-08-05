import type { Metadata } from "next";
import Link from "next/link";
import CalculadoraAguinaldo from "../components/CalculadoraAguinaldo";

export const metadata: Metadata = {
  title: "Calculadora de Aguinaldo Costa Rica 2026 | CalculaCR",
  description:
    "Calcula gratis cuánto te corresponde de aguinaldo en Costa Rica según la Ley N.° 2412: fórmula exacta, periodo dic-nov y fecha límite de pago.",
  keywords: [
    "calculadora aguinaldo costa rica",
    "como se calcula el aguinaldo",
    "aguinaldo 2026 costa rica",
    "fecha pago aguinaldo",
  ],
};

export default function Aguinaldo() {
  return (
    <div className="mx-auto max-w-4xl px-5 py-10 sm:py-14">
      <div className="mb-8 max-w-2xl">
        <p className="mb-3 inline-block rounded-full bg-teal-100 px-3 py-1 text-xs font-semibold text-teal-800">
          Costa Rica · 2026
        </p>
        <h1 className="text-3xl font-extrabold tracking-tight text-zinc-900 sm:text-4xl">
          Calculadora de aguinaldo
        </h1>
        <p className="mt-3 text-lg text-zinc-600">
          El aguinaldo se calcula sobre lo ganado entre el 1° de diciembre y el 30 de noviembre,
          y debe pagarse entre el 1 y el 20 de diciembre (Ley N.° 2412). Estima el tuyo en
          segundos.
        </p>
      </div>

      <CalculadoraAguinaldo />

      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        <Link
          href="/"
          className="rounded-xl border border-zinc-200 bg-white p-5 hover:border-teal-300"
        >
          <p className="text-sm font-bold text-zinc-900">Calculadora CCSS independiente →</p>
          <p className="mt-1 text-xs text-zinc-500">
            ¿Sos trabajador independiente? Calcula tu cuota mensual a la CCSS.
          </p>
        </Link>
        <Link
          href="/finiquito"
          className="rounded-xl border border-zinc-200 bg-white p-5 hover:border-teal-300"
        >
          <p className="text-sm font-bold text-zinc-900">Calculadora de finiquito →</p>
          <p className="mt-1 text-xs text-zinc-500">
            Cesantía, preaviso y vacaciones proporcionales si terminaste tu trabajo.
          </p>
        </Link>
      </div>
    </div>
  );
}
