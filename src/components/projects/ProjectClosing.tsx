import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { content, type Project } from "@/lib/site";
import { ROUTES } from "@/lib/routes";
import { SmartImage } from "@/components/ui";
import { buttonStyles } from "@/components/ui/button-styles";

/** Cierre del detalle: cotizar (izquierda) o ver la siguiente obra (derecha). */
export default function ProjectClosing({ next }: { next: Project }) {
  const t = content.projectsPage;

  return (
    <section className="border-t border-navy-900/10">
      {/* Grilla a todo el ancho: la foto llega al borde derecho */}
      <div className="grid lg:grid-cols-2">
        {/* Cotizar */}
        {/* max-w-155 = mitad del contenedor (max-w-310): alinea el texto con el resto de la página */}
        <div className="flex flex-col justify-center px-6 py-16 sm:px-10 lg:ml-auto lg:w-full lg:max-w-155 lg:py-20 lg:pl-16 lg:pr-12">
          <h2 className="font-brand text-xl uppercase leading-snug tracking-wide text-navy-900 sm:text-2xl lg:text-3xl">
            {t.ctaTitle}
          </h2>
          <p className="mt-4 max-w-sm leading-relaxed text-steel">{t.ctaText}</p>
          <Link
            href={ROUTES.contact}
            className={`${buttonStyles.primary} mt-8 inline-flex gap-2 self-start px-7 py-4 text-[10px] tracking-wide`}
          >
            {t.cta}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Siguiente proyecto */}
        <Link
          href={ROUTES.project(next.slug)}
          className="group relative block min-h-72 overflow-hidden bg-navy-950"
        >
          <SmartImage
            src={next.img}
            alt={next.title}
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover transition duration-1000 ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-linear-to-t from-navy-950/95 via-navy-950/50 to-navy-950/10" />
          <div className="absolute inset-x-0 bottom-0 p-8 text-white sm:p-10">
            <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-accent">
              {t.next}
            </p>
            <h3 className="mt-2 font-brand text-xl uppercase leading-snug tracking-wide sm:text-2xl">{next.title}</h3>
            <span className="mt-4 inline-flex items-center gap-3 border-b border-white pb-1.5 font-display text-[11px] font-bold uppercase tracking-[0.2em] transition group-hover:border-accent group-hover:text-accent">
              {t.view}
              <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
            </span>
          </div>
        </Link>
      </div>
    </section>
  );
}
