import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { content, featuredProjects } from "@/lib/site";
import { Reveal, SmartImage } from "@/components/ui";
import { ROUTES } from "@/lib/routes";
import { buttonStyles } from "@/components/ui/button-styles";

// Distribución tipo mosaico (igual que el modelo)
const layout = [
  "md:col-span-3 md:h-64 md:mt-8",
  "md:col-span-6 md:h-80",
  "md:col-span-3 md:h-64 md:mt-8",
  "md:col-span-3 md:h-60",
  "md:col-span-3 md:h-60",
  "md:col-span-6 md:h-60",
];

export default function Projects() {
  return (
    <section id="proyectos" className="relative bg-white py-24 lg:py-28">
      <div className="mx-auto max-w-310 px-6 sm:px-10 lg:px-16">
        <Reveal className="text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent-600">
            {content.projects.eyebrow}
          </p>
          <h2 className="mt-3 font-brand text-xl uppercase leading-snug tracking-wide text-navy-900 sm:text-2xl lg:text-3xl">
            {content.projects.title}
          </h2>
          <span className="mx-auto mt-5 block h-1 w-14 rounded-full bg-accent" />
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-12">
          {featuredProjects.map((p, i) => (
            <Reveal
              key={p.slug}
              delay={(i % 3) * 0.1}
              className={`${layout[i]} h-64`}
            >
              <Link
                href={ROUTES.project(p.slug)}
                className="group relative block h-full overflow-hidden rounded-2xl bg-navy-800"
              >
                <SmartImage
                  src={p.img}
                  alt={p.title}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className={`object-cover ${p.posMobile ?? ""} md:object-center transition duration-700 group-hover:scale-105`}
                />
                <div className="absolute inset-0 bg-linear-to-t from-navy-950/90 via-navy-950/20 to-transparent opacity-80 transition duration-500 group-hover:opacity-100" />
                <div className="absolute inset-x-0 bottom-0 translate-y-2 p-5 transition duration-500 group-hover:translate-y-0">
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-accent">
                    {p.type}
                  </p>
                  <h3 className="mt-1 font-brand text-sm uppercase leading-snug tracking-wide text-white">
                    {p.title}
                  </h3>
                  <p className="mt-1 flex items-center gap-1 text-xs text-white/70 opacity-0 transition duration-500 group-hover:opacity-100">
                    <MapPin className="h-3.5 w-3.5" />
                    {p.place}
                  </p>
                </div>
                {i < 3 && (
                  <span className="tab-trapezoid absolute bottom-0 left-1/2 hidden h-3 w-24 -translate-x-1/2 bg-white md:block" />
                )}
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-14 text-center">
          <Link
            href={ROUTES.projects}
            className={`group ${buttonStyles.secondary} inline-flex gap-3 px-7 py-3.5 text-xs tracking-wider`}
          >
            {content.projects.cta}
            <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
