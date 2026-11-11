import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, MapPin } from "lucide-react";
import ProjectUpdates from "@/components/projects/ProjectUpdates";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ProjectGallery from "@/components/projects/ProjectGallery";
import { Eyebrow, Reveal } from "@/components/ui";
import { content, getProject, projects, site } from "@/lib/site";
import { ROUTES } from "@/lib/routes";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = getProject(slug);
  return { title: p ? `${p.title} | ${site.name}` : site.name };
}

export default async function ProyectoPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();

  const t = content.projectsPage;
  const next = projects[(projects.indexOf(p) + 1) % projects.length];
  const rows = [
    ["Cliente", p.client],
    ["Obra", p.workName],
    ["Monto", p.amount],
    ["Fecha de contrato", p.contractDate],
    ["Fecha de recepción", p.receptionDate],
  ].filter(([, v]) => v);
  // Foto principal primero + galería, sin repetidas
  const photos = Array.from(new Set([p.img, ...(p.gallery ?? [])]));

  return (
    <>
      <Navbar />
      <main className="bg-white">
        <section className="mx-auto max-w-310 px-6 pb-20 pt-32 sm:px-10 sm:pt-40 lg:px-16">
          <Link
            href={ROUTES.projects}
            className="inline-flex items-center gap-2 text-sm text-steel transition hover:text-brand"
          >
            <ArrowLeft className="h-4 w-4" />
            {t.back}
          </Link>

          <div className="mt-8 grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:gap-14">
            {/* Izquierda: carrusel */}
            <Reveal>
              <ProjectGallery photos={photos} alt={p.title} />
            </Reveal>

            {/* Derecha: ficha */}
            <Reveal delay={0.1} className="flex flex-col">
              <Eyebrow>{p.type}</Eyebrow>
              <h1 className="font-display text-3xl font-bold text-navy-900 sm:text-4xl">
                {p.title}
              </h1>
              <p className="mt-3 flex items-center gap-1.5 text-sm text-steel">
                <MapPin className="h-4 w-4 text-accent-600" />
                {p.place}
              </p>

              {p.status === "ejecucion" ? (
                <div className="mt-6">
                  <div className="flex items-end justify-between">
                    <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-accent-600">
                      {p.progressDate
                        ? `${t.progressAt} ${p.progressDate}`
                        : t.progress}
                    </span>
                    <span className="font-display text-2xl font-bold text-navy-900">
                      {p.progress ?? 0}%
                    </span>
                  </div>
                  <div className="mt-2 h-2 overflow-hidden rounded-full bg-navy-900/10">
                    <div
                      className="h-full rounded-full bg-accent"
                      style={{ width: `${p.progress ?? 0}%` }}
                    />
                  </div>
                </div>
              ) : (
                <span className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-navy-900 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-white">
                  <Check className="h-3.5 w-3.5 text-accent" />
                  {t.delivered}
                </span>
              )}

              {rows.length > 0 && (
                <dl className="mt-8 space-y-5 border-t border-navy-900/10 pt-8">
                  {rows.map(([label, value]) => (
                    <div key={label}>
                      <dt className="text-[11px] font-bold uppercase tracking-[0.18em] text-accent-600">
                        {label}
                      </dt>
                      <dd className="mt-1 font-medium leading-relaxed text-navy-900">
                        {value}
                      </dd>
                    </div>
                  ))}
                </dl>
              )}

              <div className="mt-auto pt-10">
                <Link
                  href={ROUTES.contact}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-navy-900 px-7 py-4 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-brand"
                >
                  {t.cta}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>
          </div>

          {p.updates && p.updates.length > 0 && (
            <ProjectUpdates
              updates={p.updates}
              done={p.status === "terminado"}
              title={p.title}
            />
          )}

          {/* Siguiente proyecto */}
          <div className="mt-16 flex justify-end border-t border-navy-900/10 pt-8">
            <Link
              href={ROUTES.project(next.slug)}
              className="group inline-flex items-center gap-3 text-sm font-bold uppercase tracking-wider text-navy-900 transition hover:text-brand"
            >
              {t.next}: {next.title}
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
