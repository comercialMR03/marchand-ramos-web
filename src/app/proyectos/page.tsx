import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ProjectsGrid from "@/components/projects/ProjectsGrid";
import { Eyebrow } from "@/components/ui";
import { content, site } from "@/lib/site";

export const metadata = { title: `Proyectos | ${site.name}` };

export default function ProyectosPage() {
  const t = content.projectsPage;
  return (
    <>
      <Navbar />
      <main>
        <section className="blueprint relative bg-navy-900 pb-24 pt-44 text-center">
          <div className="mx-auto flex max-w-310 flex-col items-center px-6">
            <Eyebrow light>{t.eyebrow}</Eyebrow>
            <h1 className="font-display text-4xl font-bold text-white sm:text-5xl">
              {t.title}
            </h1>
            <p className="mt-5 max-w-xl text-white/70">{t.text}</p>
            <span className="mt-6 block h-1 w-14 rounded-full bg-accent" />
          </div>
        </section>
        <section className="bg-white py-16 lg:py-20">
          <div className="mx-auto max-w-310 px-6 sm:px-10 lg:px-16">
            <ProjectsGrid />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
