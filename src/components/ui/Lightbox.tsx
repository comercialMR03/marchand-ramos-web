"use client";

import { useEffect } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { content } from "@/lib/site";
import { SmartImage } from "@/components/ui";

type Props = {
  photos: string[];
  index: number;
  alt: string;
  onChange: (index: number) => void;
  onClose: () => void;
};

/** Visor de fotos a pantalla completa. Esc cierra; ← → navegan. */
export default function Lightbox({ photos, index, alt, onChange, onClose }: Props) {
  const t = content.projectsPage;
  const total = photos.length;
  const go = (d: number) => onChange((index + d + total) % total);

  // Bloquea el scroll de fondo y escucha el teclado mientras está abierto
  useEffect(() => {
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onChange((index + 1) % total);
      if (e.key === "ArrowLeft") onChange((index - 1 + total) % total);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [index, total, onChange, onClose]);

  const btn =
    "absolute flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={alt}
      className="fixed inset-0 z-60 bg-navy-950/95"
    >
      <div className="absolute inset-4 sm:inset-x-24 sm:inset-y-12">
        <SmartImage
          key={photos[index]}
          src={photos[index]}
          alt={`${alt} ${index + 1}`}
          fill
          sizes="100vw"
          className="object-contain"
        />
      </div>

      <button onClick={onClose} aria-label={t.close} className={`${btn} right-4 top-4`}>
        <X className="h-5 w-5" />
      </button>

      {total > 1 && (
        <>
          <button
            onClick={() => go(-1)}
            aria-label={t.prevPhoto}
            className={`${btn} left-3 top-1/2 -translate-y-1/2 sm:left-6`}
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button
            onClick={() => go(1)}
            aria-label={t.nextPhoto}
            className={`${btn} right-3 top-1/2 -translate-y-1/2 sm:right-6`}
          >
            <ChevronRight className="h-6 w-6" />
          </button>
          <p className="absolute bottom-5 left-1/2 -translate-x-1/2 text-xs tracking-[0.2em] text-white/70 lining-nums">
            {index + 1} / {total}
          </p>
        </>
      )}
    </div>
  );
}
