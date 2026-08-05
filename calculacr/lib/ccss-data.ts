// Datos oficiales/verificados de la CCSS para trabajadores independientes — Costa Rica 2026
// IMPORTANTE: dos valores quedan marcados como NO CONFIRMADOS (ver flags `confirmed: false`).
// No mostrar esas cifras al usuario como definitivas hasta confirmarlas con la CCSS
// (Dirección de Cobros) o el Reglamento de Cobros vigente.

export type Categoria = {
  id: number;
  hasta: number | null; // límite superior del tramo en colones, null = sin tope
  desde: number;
  porcentaje: number; // % que paga el trabajador independiente sobre su ingreso
};

export const FECHA_VIGENCIA = "enero 2026";

export const BASE_MINIMA_CONTRIBUTIVA = {
  ivm: 324590, // Confirmado — BDS Asesores
  sem: 346789, // Confirmado — BDS Asesores
};

// Categorías de ingreso mensual y porcentaje que corresponde pagar al trabajador
// independiente (cuota del trabajador, SEM + IVM combinados).
// Fuente: Abogado Tributario Gabriel Zamora (abogadotributario.cr), cifras 2026.
export const CATEGORIAS: Categoria[] = [
  { id: 1, desde: 0, hasta: 346789, porcentaje: 7.05 },
  { id: 2, desde: 346790, hasta: 746185, porcentaje: 9.98 },
  { id: 3, desde: 746186, hasta: 1492369, porcentaje: 13.77 },
  { id: 4, desde: 1492370, hasta: 2238554, porcentaje: 16 },
  { id: 5, desde: 2238555, hasta: null, porcentaje: 19.11 },
];

// Dato NO confirmado para 2026 — última cifra confirmada fue la de enero 2025.
// No usar para prometer un monto exacto de "aporte del Estado" al usuario.
export const PORCENTAJE_CONJUNTO_2025 = {
  valor: 21.59,
  confirmed: false,
  nota:
    "Porcentaje conjunto (trabajador + Estado) vigente en enero de 2025. No confirmado para 2026 — verificar con la CCSS antes de publicar como cifra definitiva.",
};

// Dato NO confirmado — no publicar una tasa de mora al usuario sin verificarla primero.
export const TASA_MORA = {
  confirmed: false,
  nota:
    "La tasa de interés moratorio vigente no pudo confirmarse con una fuente oficial 2026 sólida. Antes de mostrar un monto de mora, confirmar con la CCSS (Dirección de Cobros) o el Reglamento de Cobros vigente.",
};

export const ARREGLO_PAGO = {
  plazoMaximoMeses: 60,
  tramite: "aissfa.ccss.sa.cr",
  fuente: "Delfino.cr, nov. 2025 — nuevo programa basado en leyes 10.232 y 10.432",
};

export function calcularCuota(ingresoNetoMensual: number) {
  const categoria =
    CATEGORIAS.find(
      (c) => ingresoNetoMensual >= c.desde && (c.hasta === null || ingresoNetoMensual <= c.hasta)
    ) ?? CATEGORIAS[0];

  const cuotaMensual = Math.round((ingresoNetoMensual * categoria.porcentaje) / 100);
  const cuotaAnual = cuotaMensual * 12;

  return { categoria, cuotaMensual, cuotaAnual };
}

export function formatColones(valor: number) {
  return new Intl.NumberFormat("es-CR", {
    style: "currency",
    currency: "CRC",
    maximumFractionDigits: 0,
  }).format(valor);
}
