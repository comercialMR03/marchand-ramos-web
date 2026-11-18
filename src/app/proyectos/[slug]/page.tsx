import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import ProjectUpdates from "@/components/projects/ProjectUpdates";
import ProjectHero from "@/components/projects/ProjectHero";
import Footer from "@/components/layout/Footer";
import ProjectGallery from "@/components/projects/ProjectGallery";
import { Reveal } from "@/components/ui";
import { content, getProject, projects, site } from "@/lib/site";
import { ROUTES } from "@/lib/routes";
import { buttonStyles } from "@/components/ui/button-styles";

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
    [t.fields.client, p.client],
    [t.fields.workName, p.workName],
    [t.fields.amount, p.amount],
    [t.fields.contractDate, p.contractDate],
    [t.fields.receptionDate, p.receptionDate],
  ].filter(([, v]) => v);
  // Foto principal primero + galería, sin repetidas
  const photos = Array.from(new Set([p.img, ...(p.gallery ?? [])]));

  return (
    <>
      <main className="bg-white">
        <ProjectHero p={p} />

        <section className="mx-auto max-w-310 px-6 py-20 sm:px-10 lg:px-16">
          <div className="mt-8 grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:gap-14">
            {/* Izquierda: carrusel */}
            <Reveal>
              <ProjectGallery photos={photos} alt={p.title} />
            </Reveal>

            {/* Derecha: ficha */}
            <Reveal delay={0.1} className="flex flex-col">
              {rows.length > 0 && (
                <dl className="space-y-5">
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
                  className={`${buttonStyles.primary} flex w-full gap-2 px-7 py-4 text-xs tracking-wider`}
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
