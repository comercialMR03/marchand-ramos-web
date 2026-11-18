// Estilos de botón compartidos. Jerarquía:
//  - primary:   acciones que convierten (Cotizar, Enviar solicitud)
//  - secondary: navegación (Ver más, Ver más proyectos)
//  - primaryOnDark: acción principal sobre fondos oscuros (navbar, hero)
// Sin "use client": se puede importar desde componentes de servidor y de cliente.
// Cada uso agrega su display, padding, tamaño de texto y tracking.

const base = "items-center justify-center rounded-lg font-bold uppercase transition";

export const buttonStyles = {
  primary: `${base} btn-gradient text-white hover:brightness-125`,
  secondary: `${base} border border-navy-900 text-navy-900 hover:bg-navy-900 hover:text-white`,
  primaryOnDark: `${base} btn-gradient-light text-navy-950 hover:brightness-110`,
};
