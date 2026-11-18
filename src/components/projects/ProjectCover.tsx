"use client";

import { useState } from "react";
import { content } from "@/lib/site";
import { SmartImage } from "@/components/ui";
import Lightbox from "@/components/ui/Lightbox";

/** Foto de portada clickeable: abre el visor con todas las fotos de la obra. */
export default function ProjectCover({ photos, alt }: { photos: string[]; alt: string }) {
  const [open, setOpen] = useState<number | null>(null);
  const t = content.projectsPage;

  return (
    <>
      <button
        onClick={() => setOpen(0)}
        aria-label={`${t.viewPhoto} 1`}
        className="group relative block aspect-square w-full overflow-hidden bg-navy-900"
      >
        <SmartImage
          src={photos[0]}
          alt={alt}
          fill
          preload
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover transition duration-700 group-hover:scale-105"
        />
      </button>

      {open !== null && (
        <Lightbox
          photos={photos}
          index={open}
          alt={alt}
          onChange={setOpen}
          onClose={() => setOpen(null)}
        />
      )}
    </>
  );
}
