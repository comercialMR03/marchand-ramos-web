import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ProjectsGrid from "@/components/projects/ProjectsGrid";
import { content, projects, site } from "@/lib/site";

export const metadata = { title: `Proyectos | ${site.name}` };

// 6 → "06"
const pad = (n: number) => String(n).padStart(2, "0");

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
        <section className="bg-navy-950 pb-20 pt-40 text-white sm:pb-28 sm:pt-52">
          <div className="mx-auto flex max-w-310 flex-col gap-12 px-6 sm:px-10 lg:flex-row lg:items-end lg:justify-between lg:px-16">
            <div>
              <p className="font-serif text-base uppercase tracking-[0.45em] text-white/90 sm:text-xl">
                {t.eyebrow}
              </p>
              <h1 className="mt-4 font-serif text-7xl font-light leading-none sm:text-8xl lg:text-9xl">
                {t.title}
              </h1>
              <p className="mt-6 max-w-md leading-relaxed text-white/60">
                {t.text}
              </p>
            </div>

            <div className="flex gap-12 sm:gap-14">
              {counts.map(({ n, label }) => (
                <div key={label}>
                  <p className="font-serif text-5xl font-light leading-none">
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
