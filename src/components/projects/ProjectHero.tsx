import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { content, getProjectPhotos, getStatusLabel, site, type Project } from "@/lib/site";
import { ROUTES } from "@/lib/routes";
import ProjectCover from "./ProjectCover";

export default function ProjectHero({ p }: { p: Project }) {
  const t = content.projectsPage;
  // En obras entregadas se agrega la fecha de recepción
  const status =
    p.status === "terminado" && p.receptionDate
      ? `${getStatusLabel(p)} · ${p.receptionDate}`
      : getStatusLabel(p);

  return (
    <section className="relative bg-navy-950 text-white">
      {/* Encabezado mínimo: logo + volver */}
      <header className="absolute inset-x-0 top-0 z-10">
        <div className="mx-auto flex max-w-310 items-center justify-between px-6 py-6 sm:px-10 lg:px-16">
          <Link href={ROUTES.home} aria-label={t.home}>
            <Image
              src="/logos/logo-horizontal-white.webp"
              alt={site.legalName}
              width={1200}
              height={196}
              preload
              className="h-8 w-auto sm:h-9"
            />
          </Link>
          <Link
            href={ROUTES.projects}
            className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/70 transition hover:text-accent"
          >
            <ArrowLeft className="h-4 w-4" />
            <span className="hidden sm:inline">{t.back}</span>
          </Link>
        </div>
      </header>

      {/* Portada */}
      <div className="mx-auto grid max-w-310 items-center gap-12 px-6 pb-16 pt-32 sm:px-10 lg:min-h-svh lg:grid-cols-2 lg:gap-16 lg:px-16 lg:py-28">
        {/* Texto */}
        <div className="text-center">
          <p className="font-serif text-2xl font-light uppercase tracking-[0.4em] text-white sm:text-3xl">
            {p.type}
          </p>
          <h1 className="mt-6 font-brand text-3xl uppercase leading-tight tracking-wide sm:text-5xl">
            {p.title}
          </h1>
          <p className="mt-4 text-xs font-medium uppercase tracking-[0.25em] text-white/60 sm:text-sm">
            {p.place}
          </p>
          {status && (
            <p className="mt-12 text-[11px] font-medium uppercase tracking-[0.3em] text-accent sm:text-xs">
              {status}
            </p>
          )}
        </div>

        {/* Foto principal (clickeable: abre el visor) */}
        <ProjectCover photos={getProjectPhotos(p)} alt={p.title} ratio={p.ratio} />
      </div>
    </section>
  );
}
