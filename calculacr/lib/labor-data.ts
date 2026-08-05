// Datos verificados de derecho laboral costarricense para las calculadoras de
// aguinaldo y finiquito/liquidación. Fuentes cruzadas: salariocr.com, finiquitojusto.com,
// blog.alegra.com — ver comentarios en cada sección.
//
// IMPORTANTE: estas calculadoras asumen el caso más común (despido sin justa causa /
// terminación con derecho a prestaciones). Si renunciaste voluntariamente o fuiste
// despedido con responsabilidad patronal, es posible que cesantía y preaviso NO apliquen —
// consulta con un abogado laboral o el MTSS para tu caso específico.

export function salarioDiario(salarioMensual: number) {
  return salarioMensual / 30;
}

// ---------- AGUINALDO (Ley N.° 2412) ----------
// Periodo: 1 de diciembre (año anterior) al 30 de noviembre (año actual).
// Fórmula: (salario mensual promedio del periodo × meses trabajados) / 12.
// Exento de CCSS y de impuesto sobre la renta. Debe pagarse entre el 1 y el 20 de diciembre.

export const AGUINALDO_LEY = "Ley N.° 2412";

export function calcularAguinaldo(salarioMensualPromedio: number, mesesTrabajados: number) {
  const meses = Math.min(Math.max(mesesTrabajados, 0), 12);
  return Math.round((salarioMensualPromedio * meses) / 12);
}

// Calcula cuántos meses (aprox., con decimales) caen dentro del periodo de aguinaldo vigente
// (1 dic – 30 nov) entre la fecha de inicio laboral y la fecha de salida — útil para el
// aguinaldo proporcional en una liquidación, que se basa en el periodo calendario, no en el
// aniversario de contratación.
export function mesesEnPeriodoAguinaldo(inicioLaboral: Date, fin: Date): number {
  if (isNaN(inicioLaboral.getTime()) || isNaN(fin.getTime()) || fin <= inicioLaboral) return 0;

  // El periodo de aguinaldo vigente en la fecha `fin` empieza el 1 de diciembre anterior
  // (o el mismo 1 de diciembre si `fin` cae en diciembre).
  const anioPeriodo = fin.getMonth() === 11 ? fin.getFullYear() : fin.getFullYear() - 1;
  const inicioPeriodo = new Date(anioPeriodo, 11, 1); // 1 de diciembre

  const desde = inicioLaboral > inicioPeriodo ? inicioLaboral : inicioPeriodo;
  if (desde >= fin) return 0;

  const diffMs = fin.getTime() - desde.getTime();
  const meses = diffMs / (1000 * 60 * 60 * 24 * 30.42);
  return Math.min(Math.round(meses * 100) / 100, 12);
}

// ---------- PREAVISO (Artículo 28, Código de Trabajo) ----------
// Aplica en ambas direcciones (patrono→trabajador y trabajador→patrono).
// Después de 1 año, se mantiene fijo en 30 días (no sigue subiendo con más antigüedad).

export function diasPreaviso(mesesAntiguedad: number): number {
  if (mesesAntiguedad < 3) return 0;
  if (mesesAntiguedad < 6) return 7;
  if (mesesAntiguedad < 12) return 15;
  return 30;
}

export function calcularPreaviso(salarioMensual: number, mesesAntiguedad: number) {
  const dias = diasPreaviso(mesesAntiguedad);
  return Math.round(salarioDiario(salarioMensual) * dias);
}

// ---------- CESANTÍA (Artículo 29, Código de Trabajo) ----------
// Solo aplica en despido sin justa causa (o casos equivalentes). Tope legal: 8 años
// completos reconocidos (≈167.74 días acumulados), sin importar cuánta más antigüedad tenga
// la persona. Base: promedio de salario bruto de los últimos 6 meses efectivamente trabajados.

export const CESANTIA_TOPE_ANIOS = 8;

// Días ACUMULADOS al completar cada año (no marginales) — verificado cruzando 2 fuentes.
const CESANTIA_ACUMULADO_POR_ANIO: number[] = [
  0, // año 0 (menos de 1 año completo, se maneja aparte con la escala de meses)
  19.5, // año 1
  39.5, // año 2
  60, // año 3
  81, // año 4
  102.24, // año 5
  123.74, // año 6
  145.74, // año 7
  167.74, // año 8 (tope)
];

// Escala para menos de 1 año de servicio (días totales, no por año)
function diasCesantiaMenosDeUnAnio(meses: number): number {
  if (meses < 3) return 0; // no aplica
  if (meses < 6) return 7;
  return 14; // 6 meses a 1 año
}

export function calcularCesantia(salarioPromedioUltimos6Meses: number, aniosCompletos: number, mesesAdicionales: number) {
  const diario = salarioDiario(salarioPromedioUltimos6Meses);

  if (aniosCompletos < 1) {
    const totalMeses = aniosCompletos * 12 + mesesAdicionales;
    const dias = diasCesantiaMenosDeUnAnio(totalMeses);
    return { dias, monto: Math.round(diario * dias) };
  }

  const aniosTope = Math.min(aniosCompletos, CESANTIA_TOPE_ANIOS);
  const diasAcumuladosAnioCompleto = CESANTIA_ACUMULADO_POR_ANIO[aniosTope];

  // Prorrateo de meses adicionales dentro del siguiente año, usando la marca marginal
  // del siguiente año en la tabla (si no se ha llegado al tope).
  let diasProrrateo = 0;
  if (aniosCompletos < CESANTIA_TOPE_ANIOS && mesesAdicionales > 0) {
    const siguiente = CESANTIA_ACUMULADO_POR_ANIO[aniosTope + 1] ?? diasAcumuladosAnioCompleto;
    const marginal = siguiente - diasAcumuladosAnioCompleto;
    diasProrrateo = (marginal / 12) * mesesAdicionales;
  }

  const dias = Math.round((diasAcumuladosAnioCompleto + diasProrrateo) * 100) / 100;
  return { dias, monto: Math.round(diario * dias) };
}

// ---------- VACACIONES PROPORCIONALES (Artículo 153, Código de Trabajo) ----------
// Derecho pleno: 2 semanas por cada 50 semanas trabajadas. En ciclos incompletos,
// la práctica estándar es 1 día de vacaciones por cada mes trabajado.
// A diferencia del aguinaldo/preaviso/cesantía, el pago de vacaciones SÍ lleva
// deducción de CCSS (no está exento).

export function calcularVacacionesProporcionales(salarioMensual: number, mesesTrabajados: number) {
  const dias = Math.round(mesesTrabajados * 100) / 100; // 1 día por mes
  const monto = Math.round(salarioDiario(salarioMensual) * dias);
  return { dias, monto };
}

export function formatColones(valor: number) {
  return new Intl.NumberFormat("es-CR", {
    style: "currency",
    currency: "CRC",
    maximumFractionDigits: 0,
  }).format(valor);
}
