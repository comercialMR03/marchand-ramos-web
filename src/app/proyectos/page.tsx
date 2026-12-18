import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ProjectsGrid from "@/components/projects/ProjectsGrid";
import { content, projects, site } from "@/lib/site";
import { pad } from "@/lib/utils";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: `Proyectos | ${site.name}`,
  description:
    "Obras terminadas y en ejecución de Marchand Group: edificaciones, viviendas, infraestructura educativa y obras civiles en Ucayali y la Amazonía.",
  path: "/proyectos",
});

export default function ProyectosPage() {
  const t = content.projectsPage;
  const counts = [
    { n: projects.length, label: t.countTotal },
    {
      n: projects.filter((p) => p.status === "ejecucion").length,
      label: t.running,
    },
  ];

  return (
    <>
      <Navbar />
      <main>
        {/* Encabezado editorial */}
        <section className="relative overflow-hidden bg-navy-950 pb-20 pt-40 text-white sm:pb-28 sm:pt-52">
          {/* Brillo celeste sutil (igual que el hero de la home) */}
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_80%_at_0%_100%,rgb(41_171_226/0.28),transparent_70%),radial-gradient(ellipse_50%_70%_at_100%_0%,rgb(41_171_226/0.14),transparent_70%)]" />
          {/* Cuadrícula de plano, se desvanece hacia la izquierda */}
          <div className="blueprint pointer-events-none absolute inset-0 [mask-image:linear-gradient(90deg,transparent_10%,#000_70%)]" />
          {/* Línea celeste inferior */}
          <div className="pointer-events-none absolute inset-x-6 bottom-0 h-px bg-linear-to-r from-accent to-transparent sm:inset-x-10 lg:inset-x-16" />

          <div className="relative mx-auto flex max-w-310 flex-col gap-12 px-6 sm:px-10 lg:flex-row lg:items-end lg:justify-between lg:px-16">
            <div>
              <p className="font-serif text-base uppercase tracking-[0.45em] text-white/90 sm:text-xl">
                {t.eyebrow}
              </p>
              <h1 className="mt-4 font-brand text-4xl uppercase leading-none tracking-wide sm:text-6xl lg:text-7xl">
                {t.title}
              </h1>
              <p className="mt-6 max-w-md leading-relaxed text-white/60">
                {t.text}
              </p>
            </div>

            <div className="flex gap-12 sm:gap-14">
              {counts.map(({ n, label }) => (
                <div key={label}>
                  <p className="font-brand text-3xl leading-none sm:text-4xl">
                    {pad(n)}
                  </p>
                  <p className="mt-2 text-[11px] font-medium uppercase tracking-[0.25em] text-accent">
                    {label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <ProjectsGrid />
      </main>
      <Footer />
    </>
  );
}
