import { ArrowRight, ArrowUpRight } from "lucide-react";
import { content, images, services } from "@/lib/site";
import { Eyebrow, Reveal, SmartImage } from "@/components/ui";

export default function Services() {
  return (
    <section id="servicios" className="relative bg-[#6c8cc2]">
      {/* Pestaña que sube hacia el hero */}
      <div className="tab-trapezoid absolute -top-10 left-1/2 h-10 w-[46%] min-w-65 -translate-x-1/2 bg-[#6c8cc2]" />

      {/* Fondo con foto */}
      <div className="absolute inset-0 overflow-hidden">
        <SmartImage
          src={images.services}
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-20 md:mix-blend-luminosity"
        />
        <div className="absolute inset-0 bg-linear-to-b from-[#6c8cc2] via-[#7d9bcd]/80 to-[#90acd8]" />
      </div>

      <div className="relative mx-auto max-w-310 px-6 py-20 sm:px-10 lg:px-16 lg:py-24">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <Reveal className="max-w-xl">
            <Eyebrow light>
              <span className="text-white">{content.services.eyebrow}</span>
            </Eyebrow>
            <h2 className="font-brand text-xl uppercase leading-snug tracking-wide text-navy-900 sm:text-2xl lg:text-[1.9rem]">
              {content.services.title}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-white">
              {content.services.text}
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <a
              href="#contacto"
              className="group inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-white"
            >
              {content.services.cta}
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </a>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.12}>
              <article className="cut-corner group flex h-full flex-col bg-mist p-8 transition duration-300 hover:-translate-y-1 hover:bg-white">
                <span className="font-display text-3xl font-extrabold text-accent-600">
                  {s.n}
                </span>
                <h3 className="mt-3 font-display text-xl font-bold leading-snug text-navy-900">
                  {s.title}
                </h3>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-steel">
                  {s.text}
                </p>
                <a
                  href="#proyectos"
                  className="mt-8 inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-accent-600"
                >
                  {content.services.cardLink}
                  <ArrowUpRight className="h-3.5 w-3.5 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </article>
            </Reveal>
          ))}
        </div>

        {/* <Reveal delay={0.2}>
          <ul className="mt-10 flex flex-wrap gap-3">
            {extraServices.map((s) => (
              <li
                key={s}
                className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/15 px-4 py-2 text-xs font-medium text-white md:backdrop-blur-sm"
              >
                <Check className="h-3.5 w-3.5 text-navy-900" />
                {s}
              </li>
            ))}
          </ul>
        </Reveal> */}
      </div>
    </section>
  );
}
