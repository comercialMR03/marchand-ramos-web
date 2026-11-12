// ─────────────────────────────────────────────────────────────
//  Datos de la constructora. Edita este archivo para cambiar
//  textos, contacto, cifras, servicios y proyectos de la web.
//  (Los marcados con TODO son datos de ejemplo por confirmar.)
// ─────────────────────────────────────────────────────────────

export const site = {
  name: "Marchand Ramos",
  legalName: "Marchand Ramos Contratistas Generales E.I.R.L.",
  tagline: "Contratistas Generales",
  description:
    "Constructora peruana especializada en edificaciones, viviendas y obras civiles. Ingeniería precisa, plazos cumplidos y calidad garantizada.",
  phone: "(061) 574759",
  phoneHref: "+5161574759",
  email: "comercial@marchandgroup.pe",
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

// Imágenes de referencia (Unsplash). Reemplázalas por fotos reales de
// obras: guárdalas en /public/proyectos/ y usa rutas tipo "/proyectos/obra-1.jpg".
const u = (id: string, w = 1400) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const images = {
  hero: u("photo-1486406146926-c627a92ad1ab", 1600),
  services: u("photo-1503387762-592deb58ef4e", 1600),
  about: u("photo-1541888946425-d81bb19240f5", 1200),
  testimonial: u("photo-1504307651254-35680f356dfd", 1000),
};

export const services = [
  {
    n: "01",
    title: "Edificaciones Comerciales",
    text: "Oficinas, locales comerciales y naves industriales ejecutados con ingeniería de alto rendimiento y control total de obra.",
  },
  {
    n: "02",
    title: "Viviendas y Residenciales",
    text: "Casas y edificios multifamiliares a medida, con acabados de calidad y una arquitectura pensada para vivir mejor.",
  },
  {
    n: "03",
    title: "Obras Civiles e Infraestructura",
    text: "Pistas, veredas, saneamiento, muros de contención y obras públicas que conectan y hacen crecer a las ciudades.",
  },
];

export const extraServices = [
  "Remodelaciones",
  "Supervisión de obra",
  "Estructuras metálicas",
  "Expedientes técnicos",
  "Instalaciones sanitarias y eléctricas",
  "Movimiento de tierras",
];

export const stats = [
  { value: 11, suffix: "+", label: "Años de experiencia" },
  { value: 100, suffix: "%", label: "Clientes satisfechos" },
  { value: 120, suffix: "+", label: "Proyectos entregados" },
  { value: 100, suffix: "%", label: "Compromiso con la seguridad" },
];

export type ProjectUpdate = {
  date: string; // "Agosto 2026" o "30/08/2026"
  stage: string; // "Sótano 3", "Estructura", "Acabados"...
  text: string; // descripción corta del trabajo
  photos: string[]; // 1 (panorámica) o 2 fotos
};

export type Project = {
  slug: string;
  title: string;
  type: string;
  place: string;
  img: string;
  posMobile?: string;
  ratio?: "standard" | "portrait" | "wide"; // forma de la foto; sin valor = panorámica 16:9
  status: "terminado" | "ejecucion";
  progress?: number; // 0-100, solo para "ejecucion"
  client?: string;
  workName?: string;
  amount?: string;
  contractDate?: string;
  receptionDate?: string;
  gallery?: string[];
  year?: string; // año de la obra, ej. "2018"
  progressDate?: string; // fecha del último avance, solo "ejecucion"
  updates?: ProjectUpdate[]; // línea de tiempo de la obra
};

export const projects: Project[] = [
  {
    slug: "residencia-yarinacocha",
    status: "terminado",
    title: "Residencia Yarinacocha",
    type: "Vivienda unifamiliar",
    place: "Yarinacocha, Pucallpa",
    img: "/proyectos/residencia_yarinacocha/casa-moderna-esquina.webp",
    ratio: "standard",
    year: "2018",
  },
  {
    slug: "taller-maestranza",
    status: "terminado",
    title: "Taller de Maestranza",
    type: "Edificación comercial",
    place: "Callería, Pucallpa",
    img: "/proyectos/taller-maestranza/taller-maestranza.webp",
  },
  {
    slug: "mejoramiento-urbano",
    status: "terminado",
    title: "Mejoramiento Urbano",
    type: "Obra civil",
    place: "Maynas, Loreto",
    img: "/proyectos/mejoramiento-urbano/mejoramiento-urbano.webp",
  },
  {
    slug: "huambra",
    status: "terminado",
    title: "Implementación Huambra",
    type: "Acabados y remodelación",
    place: "Coronel Portillo, Pucallpa",
    img: "/proyectos/huambra/huambra-2.webp",
    client: "HUAMBRA SAC",
    workName:
      'Implementación del Local Comercial "Huambra" - Real Plaza - Pucallpa, Yarinacocha - Coronel Portillo.',
    amount: "S/ 25,000.00",
    contractDate: "17/07/2018",
    receptionDate: "01/08/2018",
    gallery: [
      "/proyectos/huambra/huambra.webp",
      "/proyectos/huambra/huambra-2.webp",
      "/proyectos/huambra/huambra-3.webp",
      "/proyectos/huambra/huambra-4.webp",
      "/proyectos/huambra/huambra-5.webp",
    ],
    updates: [
      {
        date: "Julio 2018",
        stage: "Instalaciones",
        text: "Montaje de mobiliario y exhibidores",
        photos: [
          "/proyectos/huambra/huambra-3.webp",
          "/proyectos/huambra/huambra-4.webp",
        ],
      },
      {
        date: "Agosto 2018",
        stage: "Entrega",
        text: "Vista general del local terminado",
        photos: ["/proyectos/huambra/huambra.webp"],
      },
    ],
  },
  {
    slug: "alma-host",
    status: "terminado",
    title: "Alma Host",
    type: "Hospedaje",
    place: "Coronel Portillo, Pucallpa",
    img: "/proyectos/alma/alma.webp",
    posMobile: "object-[50%_25%]",
    ratio: "portrait",
  },
  {
    slug: "mejoramiento-comedor-unu",
    status: "terminado",
    title: "Mejoramiento de Comedor",
    type: "Edificación comercial",
    place: "Padre Abad, Pucallpa",
    img: "/proyectos/comedor-Unu/comedor-unu.webp",
    posMobile: "object-[25%_50%]",
    ratio: "wide",
  },
];

export const values = [
  "Cumplimiento estricto de plazos y presupuesto",
  "Ingenieros y maestros de obra con experiencia",
  "Seguridad y salud en obra (SST) en cada etapa",
  "Materiales certificados y acabados de calidad",
];

export const testimonial = {
  quote:
    "Marchand Ramos no solo construyó nuestro edificio: nos acompañó en cada decisión. Su seriedad con los plazos y la calidad de la obra superaron lo que esperábamos.",
  author: "Carlos Mendoza", // TODO: testimonio real
  role: "Gerente General, Inmobiliaria Horizonte",
};

export const projectTypes = [
  "Edificación comercial",
  "Vivienda / residencial",
  "Obra civil / infraestructura",
  "Remodelación",
  "Otro",
];

// ─────────────────────────────────────────────────────────────
//  Textos de cada sección de la página
// ─────────────────────────────────────────────────────────────
export const content = {
  nav: {
    cta: "Cotizar proyecto",
  },
  hero: {
    eyebrow: "Contratistas generales",
    titleStart: "Construimos el futuro con",
    titleHighlight: "solidez", // palabra en celeste
    text: "Edificaciones, viviendas y obras civiles ejecutadas con ingeniería precisa, plazos cumplidos y la calidad que tu proyecto merece.",
    ctaPrimary: "Ver proyectos",
    ctaSecondary: "Nuestros servicios",
    badgeTitle: "Obras garantizadas",
    badgeText: "Calidad, seguridad y cumplimiento",
  },
  services: {
    eyebrow: "Qué hacemos",
    title: "Dominamos cada escala de la construcción.",
    text: "Nuestro equipo multidisciplinario lleva precisión a edificaciones comerciales, residencias y obras de infraestructura urbana.",
    cta: "Solicitar asesoría",
    cardLink: "Ver proyectos",
  },
  projects: {
    eyebrow: "Nuestro portafolio",
    title: "Obras que nos respaldan.",
    cta: "Ver más",
  },
  projectsPage: {
    eyebrow: "Portafolio",
    title: "Proyectos",
    text: "Obras entregadas y proyectos en ejecución en la región, construidos con ingeniería precisa y compromiso con cada cliente.",
    all: "Todos",
    done: "Terminados",
    running: "En ejecución",
    back: "Todos los proyectos",
    sheet: "Ficha técnica",
    gallery: "Galería",
    next: "Siguiente proyecto",
    cta: "Cotiza tu proyecto",
    prevPhoto: "Foto anterior",
    nextPhoto: "Foto siguiente",
    viewPhoto: "Ver foto",
    updatesRunning: "Avance de obra",
    updatesDone: "Proceso constructivo",
    progress: "Avance",
    progressAt: "Avance al",
    delivered: "Obra entregada",
    progressFull: "Avance de obra al",
    home: "Ir al inicio",
    countTotal: "Obras",
    view: "Ver proyecto",
    empty: "Pronto publicaremos nuevas obras en esta categoría.",
  },
  about: {
    eyebrow: "Nosotros",
    title: "Ingeniería peruana con visión de futuro.",
    textStart: "En",
    textHighlight: "Marchand Ramos Contratistas Generales", // va en negrita
    text: "transformamos ideas en obras sólidas y duraderas. Acompañamos a cada cliente desde el expediente técnico hasta la entrega final, con transparencia y un equipo que entiende que cada proyecto es una inversión de confianza.",
    badgeValue: "11+",
    badgeText: "años construyendo en el Perú",
    missionTitle: "Misión",
    mission:
      "Brindar soluciones integrales de diseño y construcción que respondan a las necesidades técnicas, espaciales y financieras de cada cliente.",
    visionTitle: "Visión",
    vision:
      "Ser una empresa constructora competitiva e innovadora, que desarrolla proyectos modernos respetando las normas técnicas, sociales y ambientales.",
  },
  testimonial: {
    title: "Construimos confianza en cada ladrillo",
  },
  contact: {
    titleStart: "¿Listo para",
    titleHighlight: "empezar", // palabra en celeste
    titleEnd: "?",
    text: "Conversemos sobre tu próximo proyecto. Nuestro equipo de ingenieros te brindará una evaluación técnica y una cotización detallada sin compromiso.",
    form: {
      name: "Nombre completo",
      namePlaceholder: "Tu nombre",
      phone: "Teléfono",
      phonePlaceholder: "999 999 999",
      type: "Tipo de proyecto",
      message: "Mensaje",
      messagePlaceholder: "Cuéntanos brevemente sobre tu proyecto",
      button: "Enviar solicitud",
      success: "¡Gracias! Te responderemos a la brevedad.",
    },
    whatsappIntro: "Hola Marchand Ramos, quisiera una cotización:",
  },
  whatsappButton: {
    message: "Hola, quisiera información sobre sus servicios.",
  },
  footer: {
    description:
      "Implementando soluciones constructivas innovadoras para los desafios mas complejos del mundo.",
    servicesTitle: "Servicios",
    companyTitle: "Empresa",
    contactTitle: "Contacto",
    rights: "Todos los derechos reservados.",
  },
};

export const getProject = (slug: string) =>
  projects.find((p) => p.slug === slug);
