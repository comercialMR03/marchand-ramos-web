// Estilos de botón compartidos. Jerarquía:
//  - primary:   acciones que convierten (Cotizar, Enviar solicitud)
//  - secondary: navegación (Ver más, Ver más proyectos)
//  - primaryOnDark: acción principal sobre fondos oscuros (navbar, hero)
// Sin "use client": se puede importar desde componentes de servidor y de cliente.
// Cada uso agrega su display, padding, tamaño de texto y tracking.

const base = "items-center justify-center rounded-lg uppercase transition";
// Pirulen solo en los botones que convierten; el secundario queda en Caviar Dreams.
const brand = "font-brand";

export const buttonStyles = {
  primary: `${base} ${brand} btn-gradient text-white hover:brightness-125`,
  secondary: `${base} font-bold border border-navy-900 text-navy-900 hover:bg-navy-900 hover:text-white`,
  primaryOnDark: `${base} ${brand} btn-gradient-light text-navy-950 hover:brightness-110`,
};
