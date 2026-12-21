// Imágenes generales del sitio.

// Imágenes de referencia (Unsplash). Reemplázalas por fotos reales de
// obras: guárdalas en /public/proyectos/ y usa rutas tipo "/proyectos/obra-1.jpg".
const u = (id: string, w = 1400) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const images = {
  hero: "/images/hero.webp",
  about: "/images/about.webp",
  testimonial: u("photo-1504307651254-35680f356dfd", 1000),
};
