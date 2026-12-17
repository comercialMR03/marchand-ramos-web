import { notFound } from "next/navigation";
import ProjectUpdates from "@/components/projects/ProjectUpdates";
import ProjectHero from "@/components/projects/ProjectHero";
import Footer from "@/components/layout/Footer";
import ProjectFacts from "@/components/projects/ProjectFacts";
import ProjectMosaic from "@/components/projects/ProjectMosaic";
import ProjectClosing from "@/components/projects/ProjectClosing";
import { Reveal } from "@/components/ui";
import { pageMetadata, projectDescription } from "@/lib/seo";
import {
  content,
  getProject,
  getProjectPhotos,
  projects,
  site,
} from "@/lib/site";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export const instant = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return { title: site.name };
  return pageMetadata({
    title: `${p.title} | ${site.name}`,
    description: projectDescription(p),
    path: `/proyectos/${p.slug}`,
    image: p.img,
  });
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
  // Todas las fotos (portada primero); el mosaico no repite la portada
  const photos = getProjectPhotos(p);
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

        {/* Galería: solo si hay fotos además de la portada */}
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

        <ProjectClosing next={next} />
      </main>
      <Footer />
    </>
  );
}
