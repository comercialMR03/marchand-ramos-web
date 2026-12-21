import { ArrowRight, ArrowUpRight } from "lucide-react";
import { content, services } from "@/lib/site";
import { Eyebrow, Reveal } from "@/components/ui";

export default function Services() {
  return (
    <section id="servicios" className="relative bg-paper">
      {/* Pestaña que sube hacia el hero */}
      <div className="tab-trapezoid absolute -top-10 left-1/2 h-10 w-[46%] min-w-65 -translate-x-1/2 bg-paper" />

      <div className="relative mx-auto max-w-310 px-6 py-20 sm:px-10 lg:px-16 lg:py-24">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <Reveal className="max-w-xl">
            <Eyebrow>{content.services.eyebrow}</Eyebrow>
            <h2 className="font-brand text-xl uppercase leading-snug tracking-wide text-navy-900 sm:text-2xl lg:text-[1.9rem]">
              {content.services.title}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-steel">
              {content.services.text}
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <a
              href="#contacto"
              className="group inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand"
            >
              {content.services.cta}
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </a>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.12}>
              <article className="cut-corner group flex h-full flex-col border border-navy-900/10 bg-white p-8 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-navy-900/10">
                <span className="font-brand text-2xl text-brand">
                  {s.n}
                </span>
                <h3 className="mt-3 font-brand text-base uppercase leading-snug tracking-wide text-navy-900">
                  {s.title}
                </h3>
                <p className="mt-4 flex-1 text-base leading-relaxed text-steel">
                  {s.text}
                </p>
                <a
                  href="#proyectos"
                  className="mt-8 inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-brand"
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
