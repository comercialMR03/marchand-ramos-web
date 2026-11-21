"use client";

import { useState } from "react";
import { content } from "@/lib/site";
import { SmartImage } from "@/components/ui";
import Lightbox from "@/components/ui/Lightbox";

/** Fotos de una etapa del proceso constructivo; al hacer clic se abren en el visor. */
export default function UpdatePhotos({ photos, alt }: { photos: string[]; alt: string }) {
  const [open, setOpen] = useState<number | null>(null);
  const t = content.projectsPage;
  const many = photos.length > 1;

  return (
    <>
      <div className={`mt-6 grid gap-4 ${many ? "sm:grid-cols-2" : ""}`}>
        {photos.map((src, i) => (
          <button
            key={src}
            onClick={() => setOpen(i)}
            aria-label={`${t.viewPhoto} ${i + 1}`}
            className={`group relative overflow-hidden bg-navy-800 ${many ? "aspect-4/3" : "aspect-21/9"}`}
          >
            <SmartImage
              src={src}
              alt={alt}
              fill
              sizes={many ? "(min-width: 640px) 50vw, 100vw" : "100vw"}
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
    </>
  );
}
