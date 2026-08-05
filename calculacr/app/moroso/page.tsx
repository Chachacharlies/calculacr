import type { Metadata } from "next";
import Link from "next/link";
import { ARREGLO_PAGO } from "@/lib/ccss-data";

export const metadata: Metadata = {
  title: "Soy moroso con la CCSS como independiente — qué hacer en 2026 | CalculaCR",
  description:
    "Guía clara sobre qué hacer si eres trabajador independiente y estás moroso con la CCSS en Costa Rica: arreglos de pago, plazos y pasos a seguir.",
  keywords: [
    "moroso CCSS independiente",
    "arreglo de pago CCSS",
    "trabajador independiente moroso que hacer",
    "prescripcion deuda CCSS",
  ],
};

export default function Moroso() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-10 sm:py-14">
      <p className="mb-3 inline-block rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800">
        Guía práctica
      </p>
      <h1 className="text-3xl font-extrabold tracking-tight text-zinc-900 sm:text-4xl">
        Soy trabajador independiente y estoy moroso con la CCSS — ¿qué hago?
      </h1>
      <p className="mt-3 text-lg text-zinc-600">
        No estás solo: 45 de cada 100 trabajadores independientes activos están morosos con la
        Caja. Esto es lo que puedes hacer al respecto.
      </p>

      <div className="mt-8 space-y-6">
        <section className="rounded-xl border border-zinc-200 bg-white p-6">
          <h2 className="text-lg font-bold text-zinc-900">1. Confirma cuánto debes</h2>
          <p className="mt-2 text-sm text-zinc-600">
            Antes de hacer cualquier arreglo, revisa tu estado de cuenta directamente con la CCSS.
            Usa nuestra{" "}
            <Link href="/" className="font-semibold text-teal-800 hover:underline">
              calculadora
            </Link>{" "}
            para tener una referencia de cuánto deberías estar cotizando según tu ingreso actual,
            y compárala con lo que la CCSS tiene registrado.
          </p>
        </section>

        <section className="rounded-xl border border-zinc-200 bg-white p-6">
          <h2 className="text-lg font-bold text-zinc-900">
            2. Considera un arreglo de pago
          </h2>
          <p className="mt-2 text-sm text-zinc-600">
            La CCSS abrió en noviembre de 2025 (con base en las leyes 10.232 y 10.432) una nueva
            oportunidad de arreglo de pago para independientes morosos, con plazos de hasta{" "}
            <strong>{ARREGLO_PAGO.plazoMaximoMeses} meses</strong>. El trámite se puede iniciar de
            forma digital en{" "}
            <a
              href={`https://${ARREGLO_PAGO.tramite}`}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-teal-800 hover:underline"
            >
              {ARREGLO_PAGO.tramite}
            </a>
            . Este programa puede condonar multas, recargos e intereses (no condona lo
            correspondiente a la Ley de Protección al Trabajador ni gastos administrativos), y es
            de uso único por persona.
          </p>
        </section>

        <section className="rounded-xl border border-zinc-200 bg-white p-6">
          <h2 className="text-lg font-bold text-zinc-900">
            3. Verifica tu categoría de ingreso
          </h2>
          <p className="mt-2 text-sm text-zinc-600">
            Un motivo común de morosidad es estar clasificado en una categoría que ya no
            corresponde a tu ingreso real (por ejemplo, si tu ingreso bajó y no actualizaste tu
            categoría, o viceversa). Revisar y actualizar tu categoría a tiempo puede evitarte
            acumular más deuda.
          </p>
        </section>

        <section className="rounded-xl border border-amber-200 bg-amber-50 p-6">
          <h2 className="text-lg font-bold text-amber-900">Importante</h2>
          <p className="mt-2 text-sm text-amber-800">
            Esta página es informativa y no sustituye asesoría legal o contable profesional ni una
            consulta directa con la CCSS. Las tasas de interés moratorio vigentes no están
            confirmadas en esta guía — consúltalas directamente con la Dirección de Cobros de la
            CCSS antes de tomar decisiones basadas en un monto específico.
          </p>
        </section>
      </div>

      <div className="mt-10">
        <Link href="/" className="text-sm font-semibold text-teal-800 hover:underline">
          ← Volver a la calculadora
        </Link>
      </div>
    </div>
  );
}
