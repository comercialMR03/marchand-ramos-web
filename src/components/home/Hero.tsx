"use client";

import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { content, images } from "@/lib/site";
import { SmartImage } from "@/components/ui";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative isolate overflow-hidden bg-navy-950"
    >
      {/* Imagen del edificio */}
      <motion.div
        initial={{ scale: 1.06 }}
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
        <div className="absolute inset-0 bg-linear-to-r from-navy-950 via-navy-950/75 to-navy-950/20 lg:via-navy-950/55" />
        <div className="absolute inset-0 bg-linear-to-t from-navy-950/90 via-transparent to-navy-950/50" />
      </motion.div>

      {/* Brillo celeste */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_60%_70%_at_0%_100%,rgb(41_171_226/0.28),transparent_70%),radial-gradient(ellipse_50%_60%_at_100%_0%,rgb(41_171_226/0.14),transparent_70%)]" />

      <div className="mx-auto flex min-h-160 max-w-310 flex-col justify-center px-6 pb-32 pt-36 sm:min-h-180 sm:px-10 lg:min-h-195 lg:px-16">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease }}
          className="mb-6 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-accent"
        >
          <span className="h-px w-10 bg-accent" />
          {content.hero.eyebrow}
        </motion.p>

        <motion.h1
          initial={{ y: 24 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.8, ease }}
          className="max-w-4xl font-brand text-[1.5rem] uppercase leading-[1.3] tracking-wide text-white sm:text-3xl lg:text-[2.6rem]"
        >
          {content.hero.titleStart}{" "}
          <span className="bg-linear-to-r from-accent to-accent-soft bg-clip-text text-transparent">
            {content.hero.titleHighlight}
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45, ease }}
          className="mt-7 max-w-lg text-base leading-relaxed text-white/75 sm:text-lg"
        >
          {content.hero.text}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease }}
          className="mt-10 flex flex-wrap gap-4"
        >
          <a
            href="#proyectos"
            className="group inline-flex items-center gap-2 rounded-lg bg-accent px-7 py-3.5 font-brand text-[10px] uppercase tracking-wide text-navy-950 transition hover:bg-accent-soft"
          >
            {content.hero.ctaPrimary}
            <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </a>
          <a
            href="#servicios"
            className="inline-flex items-center rounded-lg border border-white/40 px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-white transition hover:border-white hover:bg-white/10"
          >
            {content.hero.ctaSecondary}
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
            <p className="font-brand text-sm uppercase leading-none tracking-wide text-white">
              {content.hero.badgeTitle}
            </p>
            <p className="mt-1 text-xs text-white/60">
              {content.hero.badgeText}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
