"use client";

import { useMemo, useState } from "react";
import {
  calcularAguinaldo,
  calcularCesantia,
  calcularPreaviso,
  calcularVacacionesProporcionales,
  mesesEnPeriodoAguinaldo,
  formatColones,
} from "@/lib/labor-data";

type Motivo = "sin_justa_causa" | "renuncia" | "justa_causa";

function parseNumero(input: string): number {
  const digits = input.replace(/[^\d]/g, "");
  return digits ? parseInt(digits, 10) : 0;
}

function mesesEntre(inicio: string, fin: string): number {
  const d1 = new Date(inicio);
  const d2 = new Date(fin);
  if (isNaN(d1.getTime()) || isNaN(d2.getTime()) || d2 <= d1) return 0;
  const meses =
    (d2.getFullYear() - d1.getFullYear()) * 12 +
    (d2.getMonth() - d1.getMonth()) +
    (d2.getDate() >= d1.getDate() ? 0 : -1);
  return Math.max(meses, 0);
}

export default function CalculadoraFiniquito() {
  const [salarioRaw, setSalarioRaw] = useState("");
  const [inicio, setInicio] = useState("");
  const [fin, setFin] = useState("");
  const [motivo, setMotivo] = useState<Motivo>("sin_justa_causa");

  const salario = parseNumero(salarioRaw);
  const totalMeses = mesesEntre(inicio, fin);
  const aniosCompletos = Math.floor(totalMeses / 12);
  const mesesAdicionales = totalMeses % 12;

  const resultado = useMemo(() => {
    if (!salario || totalMeses <= 0) return null;

    const vacaciones = calcularVacacionesProporcionales(salario, mesesAdicionales || totalMeses % 12);
    const mesesAguinaldo = mesesEnPeriodoAguinaldo(new Date(inicio), new Date(fin));
    const aguinaldoProp = calcularAguinaldo(salario, mesesAguinaldo);

    const incluyeCesantiaYPreaviso = motivo === "sin_justa_causa";
    const preaviso = incluyeCesantiaYPreaviso ? calcularPreaviso(salario, totalMeses) : 0;
    const cesantia = incluyeCesantiaYPreaviso
      ? calcularCesantia(salario, aniosCompletos, mesesAdicionales)
      : { dias: 0, monto: 0 };

    const total = vacaciones.monto + aguinaldoProp + preaviso + cesantia.monto;

    return { vacaciones, aguinaldoProp, preaviso, cesantia, total, incluyeCesantiaYPreaviso };
  }, [salario, totalMeses, aniosCompletos, mesesAdicionales, motivo, inicio, fin]);

  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm sm:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="inicio" className="mb-2 block text-sm font-semibold text-zinc-700">
            Fecha de inicio laboral
          </label>
          <input
            id="inicio"
            type="date"
            value={inicio}
            onChange={(e) => setInicio(e.target.value)}
            className="w-full rounded-lg border border-zinc-300 px-4 py-2.5 text-sm focus:border-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-100"
          />
        </div>
        <div>
          <label htmlFor="fin" className="mb-2 block text-sm font-semibold text-zinc-700">
            Fecha de salida
          </label>
          <input
            id="fin"
            type="date"
            value={fin}
            onChange={(e) => setFin(e.target.value)}
            className="w-full rounded-lg border border-zinc-300 px-4 py-2.5 text-sm focus:border-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-100"
          />
        </div>
      </div>

      <label htmlFor="salario2" className="mt-5 mb-2 block text-sm font-semibold text-zinc-700">
        Salario mensual bruto promedio (últimos 6 meses)
      </label>
      <div className="flex items-center gap-2">
        <span className="text-lg font-semibold text-zinc-400">₡</span>
        <input
          id="salario2"
          inputMode="numeric"
          placeholder="Ej: 500000"
          value={salario ? salario.toLocaleString("es-CR") : ""}
          onChange={(e) => setSalarioRaw(e.target.value)}
          className="w-full rounded-lg border border-zinc-300 px-4 py-3 text-xl font-semibold tracking-tight text-zinc-900 focus:border-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-100"
        />
      </div>

      <label className="mt-5 mb-2 block text-sm font-semibold text-zinc-700">
        ¿Por qué termina la relación laboral?
      </label>
      <select
        value={motivo}
        onChange={(e) => setMotivo(e.target.value as Motivo)}
        className="w-full rounded-lg border border-zinc-300 px-4 py-2.5 text-sm focus:border-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-100"
      >
        <option value="sin_justa_causa">Despido sin justa causa (empresa decide terminar)</option>
        <option value="renuncia">Renuncia voluntaria</option>
        <option value="justa_causa">Despido con justa causa (falta grave)</option>
      </select>

      {resultado && (
        <div className="mt-6 space-y-3">
          {!resultado.incluyeCesantiaYPreaviso && (
            <div className="rounded-lg bg-amber-50 p-4 text-xs text-amber-800">
              {motivo === "renuncia"
                ? "En una renuncia voluntaria, normalmente no corresponde cesantía ni preaviso pagado por la empresa (y tú le debes preaviso a ella). Solo se muestran vacaciones y aguinaldo proporcional."
                : "En un despido con justa causa, normalmente no corresponde cesantía ni preaviso. Solo se muestran vacaciones y aguinaldo proporcional."}
            </div>
          )}

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-lg bg-zinc-50 p-4">
              <p className="text-xs uppercase tracking-wide text-zinc-500">
                Vacaciones proporcionales
              </p>
              <p className="text-lg font-bold text-zinc-900">
                {formatColones(resultado.vacaciones.monto)}
              </p>
              <p className="text-xs text-zinc-400">
                {resultado.vacaciones.dias} días · sí lleva deducción de CCSS
              </p>
            </div>
            <div className="rounded-lg bg-zinc-50 p-4">
              <p className="text-xs uppercase tracking-wide text-zinc-500">
                Aguinaldo proporcional
              </p>
              <p className="text-lg font-bold text-zinc-900">
                {formatColones(resultado.aguinaldoProp)}
              </p>
              <p className="text-xs text-zinc-400">Exento de CCSS e impuesto de renta</p>
            </div>
            {resultado.incluyeCesantiaYPreaviso && (
              <>
                <div className="rounded-lg bg-zinc-50 p-4">
                  <p className="text-xs uppercase tracking-wide text-zinc-500">Preaviso</p>
                  <p className="text-lg font-bold text-zinc-900">
                    {formatColones(resultado.preaviso)}
                  </p>
                  <p className="text-xs text-zinc-400">Exento de CCSS e impuesto de renta</p>
                </div>
                <div className="rounded-lg bg-zinc-50 p-4">
                  <p className="text-xs uppercase tracking-wide text-zinc-500">Cesantía</p>
                  <p className="text-lg font-bold text-zinc-900">
                    {formatColones(resultado.cesantia.monto)}
                  </p>
                  <p className="text-xs text-zinc-400">
                    {resultado.cesantia.dias} días · tope 8 años de antigüedad
                  </p>
                </div>
              </>
            )}
          </div>

          <div className="rounded-xl bg-teal-50 p-5">
            <p className="text-xs uppercase tracking-wide text-teal-800">Total estimado</p>
            <p className="text-3xl font-bold text-teal-900">{formatColones(resultado.total)}</p>
            <p className="mt-2 text-xs text-teal-800">
              Antigüedad calculada: {aniosCompletos} año(s) y {mesesAdicionales} mes(es). Este es
              un estimado informativo — tu liquidación real puede variar según convenios
              colectivos, deducciones pendientes o acuerdos específicos con tu empleador.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
