import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import ProjectUpdates from "@/components/projects/ProjectUpdates";
import ProjectHero from "@/components/projects/ProjectHero";
import Footer from "@/components/layout/Footer";
import ProjectFacts from "@/components/projects/ProjectFacts";
import ProjectMosaic from "@/components/projects/ProjectMosaic";
import ProjectNext from "@/components/projects/ProjectNext";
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
  // Foto principal primero + galería, sin repetidas
  const photos = Array.from(new Set([p.img, ...(p.gallery ?? [])]));
  const about = p.description ?? p.workName;

  return (
    <>
      <main className="bg-white">
        <ProjectHero p={p} />
        <ProjectFacts p={p} />

        {/* La obra */}
        {about && (
          <section className="mx-auto max-w-310 px-6 pt-20 sm:px-10 lg:px-16 lg:pt-28">
            <Reveal className="grid gap-6 lg:grid-cols-[220px_1fr] lg:gap-14">
              <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-accent-600">
                {t.aboutWork}
              </p>
              <p className="font-serif text-2xl font-light leading-snug text-navy-900 sm:text-3xl lg:text-4xl">
                {about}
              </p>
            </Reveal>
          </section>
        )}

        {/* Galería (solo si hay más de una foto: la principal ya está en la portada) */}
        {photos.length > 1 ? (
          <ProjectMosaic photos={photos} alt={p.title} />
        ) : (
          <div className="pb-20 lg:pb-28" />
        )}

        {p.updates && p.updates.length > 0 && (
          <div className="mx-auto max-w-310 px-6 pb-20 sm:px-10 lg:px-16 lg:pb-28">
            <ProjectUpdates
              updates={p.updates}
              done={p.status === "terminado"}
              title={p.title}
            />
          </div>
        )}

        <ProjectNext p={next} />

        {/* Cierre */}
        <section className="px-6 py-20 text-center sm:py-24">
          <h2 className="font-serif text-3xl font-light text-navy-900 sm:text-4xl">
            {t.ctaTitle}
          </h2>
          <Link
            href={ROUTES.contact}
            className={`${buttonStyles.primary} mt-8 inline-flex gap-2 px-7 py-4 text-xs tracking-wider`}
          >
            {t.cta}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </section>
      </main>
      <Footer />
    </>
  );
}
