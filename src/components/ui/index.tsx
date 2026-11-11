"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image, { type ImageProps } from "next/image";
import { useState, type ReactNode } from "react";
import { Building2 } from "lucide-react";

/** Aparece suavemente al hacer scroll */
export function Reveal({
  children,
  delay = 0,
  y = 28,
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  // Si el celular tiene activado "reducir movimiento", no animamos
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

/** Imagen con respaldo de marca si la foto no carga */
export function SmartImage({ alt, className, ...props }: ImageProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const failed = failedSrc === String(props.src);
  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`absolute inset-0 flex items-center justify-center bg-linear-to-br from-navy-800 via-brand to-accent-600 ${className ?? ""}`}
      >
        <Building2 className="h-12 w-12 text-white/40" strokeWidth={1.25} />
      </div>
    );
  }
  return (
    <Image
      alt={alt}
      className={className}
      onError={() => setFailedSrc(String(props.src))}
      {...props}
    />
  );
}

export function Eyebrow({
  children,
  light = false,
}: {
  children: ReactNode;
  light?: boolean;
}) {
  return (
    <p
      className={`mb-4 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] ${
        light ? "text-accent" : "text-accent-600"
      }`}
    >
      <span className="h-px w-8 bg-current" />
      {children}
    </p>
  );
}
