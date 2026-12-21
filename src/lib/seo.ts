// SEO compartido: metadatos por página y datos estructurados (JSON-LD).

import type { Metadata } from "next";
import { site, type Project } from "@/lib/site";

// Imagen para compartir en redes (1200x630)
export const OG_IMAGE = {
  url: "/og-image.jpg",
  width: 1200,
  height: 630,
  alt: site.name,
};

type PageSeo = {
  title: string;
  description: string;
  path: string; // "/proyectos"
  image?: string; // foto propia de la página; si falta, se usa OG_IMAGE
};

// Un `openGraph` en una página reemplaza al del layout (no se fusionan),
// por eso cada página arma el suyo completo.
export function pageMetadata({
  title,
  description,
  path,
  image,
}: PageSeo): Metadata {
  const images = image ? [{ url: image, alt: title }] : [OG_IMAGE];
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: site.name,
      locale: "es_PE",
      type: "website",
      images,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: images.map((i) => i.url),
    },
  };
}

// Descripción de una obra (~155 caracteres, cortada en palabra completa)
export function projectDescription(p: Project) {
  const text =
    p.description ??
    p.workName ??
    `${p.type} en ${p.place}, ejecutada por ${site.name}.`;
  if (text.length <= 155) return text;
  return `${text.slice(0, 154).replace(/\s+\S*$/, "")}…`;
}

// Empresa: ayuda a Google a mostrar nombre, dirección, teléfono y horario
export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "GeneralContractor",
  "@id": `${site.url}/#organization`,
  name: site.name,
  legalName: site.legalName,
  url: site.url,
  logo: `${site.url}/logos/logo-horizontal.webp`,
  image: `${site.url}${OG_IMAGE.url}`,
  description: site.description,
  telephone: site.phoneHref,
  email: site.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.split(",")[0],
    addressLocality: "Pucallpa",
    addressRegion: "Ucayali",
    addressCountry: "PE",
  },
  areaServed: { "@type": "AdministrativeArea", name: "Ucayali, Perú" },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:00",
      closes: "18:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Saturday",
      opens: "08:00",
      closes: "13:00",
    },
  ],
  sameAs: Object.values(site.social),
};
