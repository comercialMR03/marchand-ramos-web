"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { content } from "@/lib/site";
import { SmartImage } from "@/components/ui";

export default function ProjectGallery({
  photos,
  alt,
}: {
  photos: string[];
  alt: string;
}) {
  const [i, setI] = useState(0);
  const t = content.projectsPage;
  const total = photos.length;
  // Avanza o retrocede y da la vuelta al llegar al final
  const go = (d: number) => setI((v) => (v + d + total) % total);

  return (
    <div>
      {/* Foto grande */}
      <div className="relative aspect-4/3 overflow-hidden rounded-3xl bg-navy-800 shadow-2xl shadow-navy-950/20">
        <SmartImage
          key={photos[i]}
          src={photos[i]}
          alt={`${alt} ${i + 1}`}
          fill
          preload={i === 0}
          sizes="(min-width: 1024px) 60vw, 100vw"
          className="object-cover"
        />

        {total > 1 && (
          <>
            <button
              onClick={() => go(-1)}
              aria-label={t.prevPhoto}
              className="absolute left-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-navy-900 shadow-lg transition hover:bg-white"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={() => go(1)}
              aria-label={t.nextPhoto}
              className="absolute right-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-navy-900 shadow-lg transition hover:bg-white"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
            <span className="absolute bottom-4 right-4 rounded-full bg-navy-950/70 px-3 py-1 text-xs font-semibold text-white">
              {i + 1} / {total}
            </span>
          </>
        )}
      </div>

      {/* Miniaturas */}
      {total > 1 && (
        <div className="mt-4 flex gap-3 overflow-x-auto pb-1">
          {photos.map((src, idx) => (
            <button
              key={src}
              onClick={() => setI(idx)}
              aria-label={`${t.viewPhoto} ${idx + 1}`}
              className={`relative aspect-4/3 w-24 shrink-0 overflow-hidden rounded-xl transition sm:w-28 ${
                idx === i
                  ? "ring-2 ring-accent ring-offset-2"
                  : "opacity-60 hover:opacity-100"
              }`}
            >
              <SmartImage
                src={src}
                alt=""
                fill
                sizes="112px"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
