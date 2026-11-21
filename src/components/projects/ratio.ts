import type { Project } from "@/lib/site";

// Marco según la forma de la foto, para no recortarla.
// Sin "use client": lo usan componentes de servidor y de cliente.
// Clases completas y literales para que Tailwind las detecte.
const RATIO = {
  video: "aspect-video", // 16:9 (por defecto)
  standard: "aspect-4/3",
  wide: "aspect-2/1",
  portrait: "aspect-3/4 lg:mx-auto lg:max-w-md",
};

export const ratioClass = (ratio?: Project["ratio"]) => RATIO[ratio ?? "video"];
