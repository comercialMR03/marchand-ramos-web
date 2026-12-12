// Datos de la empresa: contacto, redes, menú y tipos de proyecto del formulario.
// (Los marcados con TODO son datos de ejemplo por confirmar.)
// Prueba de despliegue de la web: https://marchandgroup.pe

export const site = {
  name: "Marchand Group",
  url: "https://marchandgroup.pe",
  legalName: "Marchand Ramos Contratistas Generales E.I.R.L.",
  tagline: "Contratistas Generales",
  description:
    "Constructora peruana especializada en edificaciones, viviendas y obras civiles. Ingeniería precisa, plazos cumplidos y calidad garantizada.",
  phone: "(061) 574759",
  phoneHref: "+5161574759",
  email: "comercial@marchandgroup.pe",
  // Remitente de los correos de la web (cambiar a web@marchandgroup.pe al verificar el dominio)
  mailFrom: "Web Marchand Group <onboarding@resend.dev>",
  address: "Calle Paita N 140, Pucallpa, Perú",
  hours: "Lun – Vie: 8:00 a 18:00 · Sáb: 8:00 a 13:00",
  year: 2026,
  social: {
    facebook:
      "https://www.facebook.com/marchand.ramos.contratistas.generales.eirl?locale=es_LA",
    instagram: "https://www.instagram.com/contratistas.mr/",
    linkedin:
      "https://www.linkedin.com/company/marchand-ramos-contratistas-generales/",
  },
};

export const navLinks = [
  { href: "#inicio", label: "Inicio" },
  { href: "#servicios", label: "Servicios" },
  { href: "#proyectos", label: "Proyectos" },
  { href: "#nosotros", label: "Nosotros" },
  { href: "#contacto", label: "Contacto" },
];

export const projectTypes = [
  "Edificación comercial",
  "Vivienda / residencial",
  "Obra civil / infraestructura",
  "Remodelación",
  "Otro",
];
