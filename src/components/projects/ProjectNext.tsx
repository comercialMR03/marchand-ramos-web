import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { content, type Project } from "@/lib/site";
import { ROUTES } from "@/lib/routes";
import { SmartImage } from "@/components/ui";

/** Franja con la foto de la siguiente obra, para seguir navegando. */
export default function ProjectNext({ p }: { p: Project }) {
  const t = content.projectsPage;

  return (
    <Link
      href={ROUTES.project(p.slug)}
      className="group relative block h-72 overflow-hidden bg-navy-950 sm:h-80"
    >
      <SmartImage
        src={p.img}
        alt={p.title}
        fill
        sizes="100vw"
        className="object-cover transition duration-1000 ease-out group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-linear-to-r from-navy-950/95 via-navy-950/70 to-navy-950/30" />
      <div className="relative mx-auto flex h-full max-w-310 flex-col justify-center px-6 text-white sm:px-10 lg:px-16">
        <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-accent">{t.next}</p>
        <h2 className="mt-3 font-brand text-2xl uppercase leading-snug tracking-wide sm:text-3xl">{p.title}</h2>
        <span className="mt-6 inline-flex items-center gap-3 self-start border-b border-white pb-1.5 font-display text-[11px] font-bold uppercase tracking-[0.2em] transition group-hover:border-accent group-hover:text-accent">
          {t.view}
          <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}
