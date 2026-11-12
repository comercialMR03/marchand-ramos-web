// Imágenes generales del sitio.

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
