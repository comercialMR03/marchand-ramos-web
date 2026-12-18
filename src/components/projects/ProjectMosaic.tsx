"use client";

import { useState } from "react";
import { content } from "@/lib/site";
import { pad } from "@/lib/utils";
import { SmartImage } from "@/components/ui";
import Lightbox from "@/components/ui/Lightbox";

// Mosaico en bloques de 5 fotos (cada bloque llena 4 filas exactas, sin huecos).
// Si el último bloque queda incompleto, se usa un patrón que también lo llena.
// Clases completas y literales para que Tailwind las detecte.
const BLOCK = [
  "col-span-2 md:col-span-2 md:row-span-2",
  "md:col-span-2",
  "",
  "col-span-2 md:col-span-1",
  "col-span-2 md:col-span-4 md:row-span-2",
];
const TAIL: Record<number, string[]> = {
  1: ["col-span-2 md:col-span-4 md:row-span-2"],
  2: ["col-span-2 md:col-span-2 md:row-span-2", "col-span-2 md:col-span-2 md:row-span-2"],
  3: ["col-span-2 md:col-span-2 md:row-span-2", "md:col-span-2", "md:col-span-2"],
  4: ["col-span-2 md:col-span-2 md:row-span-2", "col-span-2 md:col-span-2", "", ""],
};

const tileClass = (i: number, total: number) => {
  const rest = total % BLOCK.length;
  const tailStart = total - rest;
  return rest && i >= tailStart ? TAIL[rest][i - tailStart] : BLOCK[i % BLOCK.length];
};

/**
 * Galería tipo mosaico. Recibe todas las fotos (portada primero):
 * el mosaico muestra desde la segunda (la portada ya se ve arriba),
 * pero el visor recorre todas.
 */
export default function ProjectMosaic({ photos, alt }: { photos: string[]; alt: string }) {
  const [open, setOpen] = useState<number | null>(null);
  const t = content.projectsPage;
  const tiles = photos.slice(1);

  return (
    <section className="mx-auto max-w-310 px-6 py-20 sm:px-10 lg:px-16 lg:py-28">
      <div className="mb-8 flex items-end justify-between gap-6">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-accent-600">
            {t.gallery}
          </p>
          <h2 className="mt-3 font-brand text-2xl uppercase leading-snug tracking-wide text-navy-900 sm:text-3xl">
            {t.galleryTitle}
          </h2>
        </div>
        <p className="shrink-0 text-[11px] uppercase tracking-[0.2em] text-steel lining-nums">
          {pad(tiles.length)} {t.photos}
        </p>
      </div>

      <div className="grid auto-rows-[160px] grid-cols-2 gap-3 md:auto-rows-[190px] md:grid-cols-4">
        {tiles.map((src, i) => (
          <button
            key={src}
            onClick={() => setOpen(i + 1)}
            aria-label={`${t.viewPhoto} ${i + 2}`}
            className={`group relative overflow-hidden bg-navy-900 ${tileClass(i, tiles.length)}`}
          >
            <SmartImage
              src={src}
              alt={`${alt} ${i + 2}`}
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover transition duration-700 group-hover:scale-105"
            />
          </button>
        ))}
      </div>

      {open !== null && (
        <Lightbox
          photos={photos}
          index={open}
          alt={alt}
          onChange={setOpen}
          onClose={() => setOpen(null)}
        />
      )}
    </section>
  );
}
