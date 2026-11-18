// Utilidades generales sin dependencias.

/** Número con dos dígitos: 6 → "06" */
export const pad = (n: number) => String(n).padStart(2, "0");
