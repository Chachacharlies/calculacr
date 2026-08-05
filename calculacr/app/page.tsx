import type { Metadata } from "next";
import Calculadora from "./components/Calculadora";
import AlertaPremium from "./components/AlertaPremium";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Calculadora CCSS para Trabajador Independiente 2026 | CalculaCR",
  description:
    "Calcula en segundos cuánto te toca pagar a la CCSS como trabajador independiente en Costa Rica en 2026, según tu categoría de ingreso. Gratis y sin registro.",
  keywords: [
    "calculadora CCSS trabajador independiente",
    "cuanto debo pagar CCSS independiente",
    "cotizacion CCSS Costa Rica 2026",
    "categorias CCSS independiente",
  ],
};

export default function Home() {
  return (
    <div className="mx-auto max-w-4xl px-5 py-10 sm:py-14">
      <div className="mb-8 max-w-2xl">
        <p className="mb-3 inline-block rounded-full bg-teal-100 px-3 py-1 text-xs font-semibold text-teal-800">
          Costa Rica · 2026
        </p>
        <h1 className="text-3xl font-extrabold tracking-tight text-zinc-900 sm:text-4xl">
          ¿Cuánto te toca pagar a la CCSS como trabajador independiente?
        </h1>
        <p className="mt-3 text-lg text-zinc-600">
          45 de cada 100 trabajadores independientes en Costa Rica están morosos con la CCSS —
          muchas veces por no saber cuánto les corresponde cotizar. Esta calculadora gratuita te
          da una estimación clara en segundos, con la escala oficial vigente.
        </p>
      </div>

      <Calculadora />

      <div className="mt-6">
        <AlertaPremium />
      </div>

      <div className="mt-10 rounded-xl border border-zinc-200 bg-white p-6">
        <h2 className="text-lg font-bold text-zinc-900">
          ¿Ya estás moroso o no sabes si debes?
        </h2>
        <p className="mt-2 text-sm text-zinc-600">
          La CCSS tiene un programa de arreglo de pago con plazos de hasta 60 meses. Te explicamos
          el proceso paso a paso.
        </p>
        <Link
          href="/moroso"
          className="mt-3 inline-block text-sm font-semibold text-teal-800 hover:underline"
        >
          Ver qué hacer si soy moroso →
        </Link>
      </div>

      <div className="mt-10 text-sm text-zinc-500">
        <h2 className="mb-2 text-base font-bold text-zinc-800">
          ¿Cómo se calcula la cuota del trabajador independiente?
        </h2>
        <p className="mb-2">
          La CCSS clasifica a cada trabajador independiente en una de cinco categorías según su
          ingreso neto mensual (ingreso de tu actividad económica, menos los gastos necesarios,
          razonables y congruentes con tu trabajo). A cada categoría le corresponde un porcentaje
          fijo que cubre el Seguro de Salud (SEM) y el de Pensiones (IVM).
        </p>
        <p>
          Si no tienes forma de documentar tu ingreso, la CCSS puede usar un ingreso por{" "}
          <em>base presunta</em> (declaración de renta, salarios mínimos de tu ocupación, etc.).
          Esta calculadora asume que ya conoces tu ingreso neto real — para casos de base
          presunta, consulta directamente con la CCSS.
        </p>
      </div>

      <div className="mt-10">
        <h2 className="mb-3 text-base font-bold text-zinc-800">Otras calculadoras de CalculaCR</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <Link
            href="/aguinaldo"
            className="rounded-xl border border-zinc-200 bg-white p-5 hover:border-teal-300"
          >
            <p className="text-sm font-bold text-zinc-900">Calculadora de aguinaldo →</p>
            <p className="mt-1 text-xs text-zinc-500">
              Cuánto te corresponde según la Ley N.° 2412.
            </p>
          </Link>
          <Link
            href="/finiquito"
            className="rounded-xl border border-zinc-200 bg-white p-5 hover:border-teal-300"
          >
            <p className="text-sm font-bold text-zinc-900">Calculadora de finiquito →</p>
            <p className="mt-1 text-xs text-zinc-500">
              Cesantía, preaviso y vacaciones proporcionales.
            </p>
          </Link>
        </div>
      </div>
    </div>
  );
}
