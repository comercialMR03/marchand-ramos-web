// Utilidades generales sin dependencias.

/** Número con dos dígitos: 6 → "06" */
export const pad = (n: number) => String(n).padStart(2, "0");

/** Fecha "dd/mm/aaaa" → Date (undefined si falta o no es válida) */
const parseDate = (d?: string) => {
  const m = d?.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  return m ? new Date(Number(m[3]), Number(m[2]) - 1, Number(m[1])) : undefined;
};

/** Meses (redondeados) entre dos fechas "dd/mm/aaaa". Undefined si falta alguna. */
export const monthsBetween = (from?: string, to?: string) => {
  const a = parseDate(from);
  const b = parseDate(to);
  if (!a || !b || b < a) return undefined;
  const days = (b.getTime() - a.getTime()) / 86_400_000;
  return Math.max(1, Math.round(days / 30.44));
};
