"use client";

import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { images } from "@/lib/site";
import { SmartImage } from "./ui";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  return (
    <section id="inicio" className="relative isolate overflow-hidden bg-navy-900">
      {/* Imagen del edificio */}
      <motion.div
        initial={{ opacity: 0, scale: 1.08 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.4, ease }}
        className="absolute inset-y-0 right-0 -z-10 w-full lg:w-[64%]"
      >
        <SmartImage
          src={images.hero}
          alt="Edificio moderno de vidrio"
          fill
          preload
          sizes="(min-width: 1024px) 64vw, 100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-900 via-navy-900/70 to-navy-900/10 lg:via-navy-900/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-900/80 via-transparent to-navy-900/40" />
      </motion.div>

      {/* Brillo celeste */}
      <div className="pointer-events-none absolute -left-40 top-1/3 -z-10 h-[420px] w-[420px] rounded-full bg-accent/20 blur-[120px]" />

      <div className="mx-auto flex min-h-[640px] max-w-[1240px] flex-col justify-center px-6 pb-32 pt-36 sm:min-h-[720px] sm:px-10 lg:min-h-[780px] lg:px-16">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease }}
          className="mb-6 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-accent"
        >
          <span className="h-px w-10 bg-accent" />
          Contratistas generales
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease }}
          className="max-w-2xl font-display text-[2.6rem] font-extrabold leading-[1.05] text-white sm:text-6xl lg:text-7xl"
        >
          Construimos el futuro con{" "}
          <span className="bg-gradient-to-r from-accent to-accent-soft bg-clip-text text-transparent">
            solidez
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45, ease }}
          className="mt-7 max-w-lg text-base leading-relaxed text-white/75 sm:text-lg"
        >
          Edificaciones, viviendas y obras civiles ejecutadas con ingeniería precisa, plazos
          cumplidos y la calidad que tu proyecto merece.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease }}
          className="mt-10 flex flex-wrap gap-4"
        >
          <a
            href="#proyectos"
            className="group inline-flex items-center gap-2 rounded-lg bg-accent px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-navy-950 transition hover:bg-accent-soft"
          >
            Ver proyectos
            <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </a>
          <a
            href="#servicios"
            className="inline-flex items-center rounded-lg border border-white/40 px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-white transition hover:border-white hover:bg-white/10"
          >
            Nuestros servicios
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.9, ease }}
          className="absolute bottom-28 right-6 hidden items-center gap-4 rounded-2xl border border-white/15 bg-white/10 px-5 py-4 backdrop-blur-md sm:right-10 md:flex lg:right-16"
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/20 text-accent">
            <ShieldCheck className="h-6 w-6" />
          </span>
          <div>
            <p className="font-display text-lg font-bold leading-none text-white">Obras garantizadas</p>
            <p className="mt-1 text-xs text-white/60">Calidad, seguridad y cumplimiento</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
