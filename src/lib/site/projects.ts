// Obras del portafolio. Para agregar una obra, añade un bloque a `projects`.

import { content } from "./content";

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
  featured?: boolean; // true = aparece en la home (máx. 6)
  description?: string; // texto de "La obra" en el detalle (si falta, se usa workName)
};

export const projects: Project[] = [
  {
    slug: "residencia-yarinacocha",
    featured: true,
    status: "terminado",
    title: "Residencia Yarinacocha",
    type: "Vivienda unifamiliar",
    place: "Yarinacocha, Pucallpa",
    client: "Particular",
    amount: "S/ 978,536.64",
    workName:
      "Residencia unifamiliar de dos niveles, con acabados de lujo y diseño moderno, ubicada en la zona residencial de Yarinacocha.",
    contractDate: "27/10/2021",
    receptionDate: "25/07/2023",
    description:
      "Residencia unifamiliar de dos niveles, con acabados de lujo y diseño moderno, ubicada en la zona residencial de Yarinacocha.",
    img: "/proyectos/residencia_yarinacocha/casa-moderna-esquina.webp",
    ratio: "standard",
    year: "2021 - 2023",
    // Orden pensado para el mosaico: anchas en espacios anchos, verticales en los chicos
    gallery: [
      "/proyectos/residencia_yarinacocha/residencia-yarinacocha-2.webp",
      "/proyectos/residencia_yarinacocha/residencia-yarinacocha-1.webp",
      "/proyectos/residencia_yarinacocha/residencia-yarinacocha-4.webp",
      "/proyectos/residencia_yarinacocha/residencia-yarinacocha-3.webp",
      "/proyectos/residencia_yarinacocha/villa-piscina.webp",
    ],
  },
  {
    slug: "taller-maestranza",
    featured: true,
    status: "terminado",
    title: "Taller de Maestranza",
    type: "Edificación comercial",
    place: "Callería, Pucallpa",
    img: "/proyectos/taller-maestranza/taller-maestranza.webp",
    year: "2023 - 2024",
    amount: "S/ 5,485,726.04",
    contractDate: "27/11/2023",
    receptionDate: "28/05/2024",
    client: "Gobierno Regional de Ucayali",
    workName:
      "Mejoramiento e implementación de los Servicios del Taller de Maestranza de la Universidad Nacional de Ucayali, Distrito de Callería, Provincia Coronel Portillo, Departamento de Ucayali.",
    updates: [
      {
        date: "Dieciembre 2023",
        stage: "Instalaciones",
        text: "Trabajos de instalación de sistemas eléctricos y de plomería en curso.",
        photos: [
          "/proyectos/taller-maestranza/taller-maestranza-3.webp",
          "/proyectos/taller-maestranza/taller-maestranza-2.webp",
        ],
      },
    ],
  },

  {
    slug: "mejoramiento-urbano",
    featured: true,
    status: "terminado",
    title: "Mejoramiento Urbano",
    type: "Obra civil",
    place: "Maynas, Loreto",
    img: "/proyectos/mejoramiento-urbano/mejoramiento-urbano.webp",
    year: "2024 - 2026",
    amount: "S/ 47,645,880.47",
    contractDate: "16/07/2024",
    receptionDate: "29/05/2026",
    client: "Gobierno Regional de Loreto",
    workName:
      "Mejoramiento Urbano en el Ámbito de los AA.HH. San Antonio Terminal, Santa Rita de Cascia, Magdalena del Mar, Villa Esperanza y Urbanización Popular de la Amistad, Distrito de San Juan Bautista-Maynas-Loreto.",
  },
  {
    slug: "huambra",
    featured: true,
    status: "terminado",
    title: "Implementación Huambra",
    type: "Acabados y remodelación",
    place: "Coronel Portillo, Pucallpa",
    img: "/proyectos/huambra/huambra-2.webp",
    year: "2018",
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
  },
  {
    slug: "alma-host",
    featured: true,
    status: "terminado",
    title: "Alma Host",
    type: "Hospedaje",
    place: "Coronel Portillo, Pucallpa",
    img: "/proyectos/alma/alma.webp",
    gallery: [
      "/proyectos/alma/hall.webp",
      "/proyectos/alma/rooftop.webp",
      "/proyectos/alma/dormitorio.webp",
      "/proyectos/alma/cocina.webp",
      "/proyectos/alma/sala-cocina.webp",
      "/proyectos/alma/piscina.webp",
      "/proyectos/alma/salon-vip.webp",
      "/proyectos/alma/fachada.webp",
    ],
    year: "2024 - 2025",
    posMobile: "object-[50%_25%]",
    ratio: "portrait",
    amount: "S/ 2,189,135.55",
    contractDate: "06/05/2024",
    receptionDate: "18/06/2025",
    client: "Particular",
    workName:
      "Construcción de Edificio Comercial Mr-Distrito de Callería, Provincia Coronel Portillo, Departamento de Ucayali.",
  },
  {
    slug: "mejoramiento-comedor-unu",
    featured: true,
    status: "terminado",
    title: "Mejoramiento de Comedor",
    type: "Edificación comercial",
    place: "Padre Abad, Pucallpa",
    img: "/proyectos/comedor-Unu/comedor-unu.webp",
    gallery: ["/proyectos/comedor-Unu/comedor-unu-2.webp"],
    year: "2022 - 2023",
    posMobile: "object-[25%_50%]",
    ratio: "wide",
    amount: "S/ 5,346,154.85",
    contractDate: "11/11/2022",
    receptionDate: "13/11/2023",
    client: "Universidad Nacional de Ucayali",
    workName:
      "Mejoramiento del Servicio de Comedor Universitario de la Universidad Nacional de Ucayali Sede Aguaytia, Distrito de Padre Abad, Provincia Padre Abad, Departamento de Ucayali.",
  },
  {
    slug: "construccion-salon-usos-multiples",
    status: "terminado",
    title: "Construcción de Salón de usos múltiples",
    type: "Edificación comercial",
    place: "Coronel Portillo, Pucallpa",
    img: "/proyectos/salon-usos-multiples/salon-usos-multiples.webp",
    year: "2024 - 2025",
  },
  {
    slug: "implementacion-local-oficinas",
    status: "terminado",
    title: "Implementación de Local de oficinas",
    type: "Edificación comercial",
    place: "Yarinacocha - Ucayali",
    img: "/proyectos/local-oficinas/local-oficinas.webp",
    year: "2018 - 2019",
    amount: "S/ 52,500.00",
    contractDate: "12/11/2018",
    receptionDate: "11/01/2019",
    client: "Particular",
    workName:
      "Implementación de Local de oficinas de Asesoría Contable & Empresarial Real Plaza, Yarinacocha, Coronel Portillo, Departamento de Ucayali.",
  },
  {
    slug: "mejoramiento-area-ventas",
    status: "terminado",
    title: "Mejoramiento de Área de ventas",
    type: "Edificación comercial",
    place: "Coronel Portillo - Ucayali",
    img: "/proyectos/socopur-ventas/socopur-ventas.webp",
    ratio: "standard",
    year: "2019",
    amount: "S/ 30,714.81",
    contractDate: "07/03/2019",
    receptionDate: "06/04/2019",
    client: "Socopur S.A.C.",
    workName:
      "Mejoramiento de Área de Ventas, Socopur Centenario, Callería, Coronel Portillo, Departamento de Ucayali.",
  },
  {
    slug: "acondicionamiento-punto-exhibicion",
    status: "terminado",
    title: "Acondicionamiento de Punto de Exhibición",
    type: "Edificación comercial",
    place: "Coronel Portillo - Ucayali",
    img: "/proyectos/punto-exhibicion/punto-exhibicion.webp",
    gallery: [
      "/proyectos/punto-exhibicion/ingreso.webp",
      "/proyectos/punto-exhibicion/refrigerados.webp",
      "/proyectos/punto-exhibicion/sala-reuniones.webp",
      "/proyectos/punto-exhibicion/degustaciones.webp",
      "/proyectos/punto-exhibicion/zona-mesas.webp",
    ],
    ratio: "portrait",
    year: "2021",
    amount: "S/ 168,890.00",
    contractDate: "01/02/2021",
    receptionDate: "05/05/2021",
    client: "Gobierno Regional de Ucayali",
    workName:
      "Servicio de Acondicionamiento de Punto de Exhibición de Productos Regionales, Distrito de Callería, Provincia Coronel Portillo, Departamento de Ucayali.",
  },
  {
    slug: "ejecucion-capex",
    status: "terminado",
    title: "Ejecución Capex",
    type: "Instalación",
    place: "Coronel Portillo - Ucayali",
    img: "/proyectos/capex/capex.webp",
    gallery: [
      "/proyectos/capex/barra.webp",
      "/proyectos/capex/zona-mesas.webp",
      "/proyectos/capex/detalle-shipibo.webp",
      "/proyectos/capex/totem.webp",
    ],
    ratio: "standard",
    year: "2022",
    amount: "S/ 17,210.86",
    contractDate: "29/03/2022",
    receptionDate: "17/04/2022",
    client: "Particular",
    workName:
      "Ejecución de Capex para la implementación de infraestructura tecnológica en el Distrito de Callería, Provincia Coronel Portillo, Departamento de Ucayali.",
  },
  {
    slug: "mejoramiento-sala-multiusos",
    status: "terminado",
    title: "Mejoramiento de Sala Multiusos",
    type: "Mantenimiento",
    place: "Coronel Portillo - Ucayali",
    img: "/proyectos/amazonia-hotel/amazonia-hotel.webp",
    ratio: "standard",
    year: "2021",
    amount: "S/ 30,000.00",
    contractDate: "07/12/2020",
    receptionDate: "31/01/2021",
    client: "Particular",
    workName:
      "Mejoramiento de Sala Multiusos en el 4to Nivel de las Instalaciones del Hotel América, Distrito de Callería, Provincia Coronel Portillo, Departamento de Ucayali.",
  },
  {
    slug: "instalacion-barandas-ductos",
    status: "terminado",
    title: "Instalación de Barandas y ductos",
    type: "Implementación",
    place: "Coronel Portillo - Ucayali",
    img: "/proyectos/oro-verde/oro-verde.webp",
    gallery: [
      "/proyectos/oro-verde/baranda-mezzanine.webp",
      "/proyectos/oro-verde/escalera.webp",
      "/proyectos/oro-verde/escalera-lateral.webp",
    ],
    ratio: "portrait",
    year: "2020",
    amount: "S/ 34,000.00",
    contractDate: "10/07/2020",
    receptionDate: "23/09/2020",
    client: "Particular",
    workName:
      "Fabricación e Instalaciones de Barandas de Escalera y ducto de la obra: Construcción del Centro Comercial y Hotel 4 Estrellas - Oro Verde, Distrito de Callería, Provincia Coronel Portillo, Departamento de Ucayali.",
  },
  {
    slug: "educacion-inicial-ucayali",
    status: "ejecucion",
    progress: 50,
    progressDate: "Diciembre 2026",
    title: "Educación Inicial Ucayali",
    type: "Infraestructura educativa",
    place: "Coronel Portillo, Ucayali",
    img: "/proyectos/educacion-inicial-ucayali/educacion-inicial-1.webp",
    ratio: "standard",
    year: "2026",
    client: "Gobierno Regional de Ucayali",
    amount: "S/ 5,354,729.92",
    workName:
      "Creación del servicio educativo de educación inicial escolarizada en las I.E.I. N° 618-B, N° 619, N° 620, N° 621, N° 622, N° 623-B y N° 624 en los distritos de Campo Verde, Manantay, Masisea, Nueva Requena e Iparía, Provincia de Coronel Portillo, Región Ucayali. CUI N° 2305590, I Etapa.",
    gallery: [
      "/proyectos/educacion-inicial-ucayali/educacion-inicial-2.webp",
      "/proyectos/educacion-inicial-ucayali/educacion-inicial-3.webp",
      "/proyectos/educacion-inicial-ucayali/educacion-inicial-4.webp",
      "/proyectos/educacion-inicial-ucayali/educacion-inicial-5.webp",
    ],
  },
];

export const getProject = (slug: string) =>
  projects.find((p) => p.slug === slug);

export const featuredProjects = projects.filter((p) => p.featured).slice(0, 6);

// Texto de estado de una obra: "Obra entregada" o "Avance de obra al …"
export const getStatusLabel = (p: Project) => {
  const t = content.projectsPage;
  if (p.status === "ejecucion") {
    return p.progressDate ? `${t.progressFull} ${p.progressDate}` : t.running;
  }
  return t.delivered;
};

// Todas las fotos de una obra para el visor: portada primero, luego la galería (sin repetidas)
export const getProjectPhotos = (p: Project) =>
  Array.from(new Set([p.img, ...(p.gallery ?? [])]));
