import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Eyebrow, Reveal, SmartImage } from "@/components/ui";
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
  const photos = p.gallery ?? [p.img];

  return (
    <>
      <Navbar />
      <main>
        <section className="blueprint relative bg-navy-900 pb-40 pt-40 lg:pb-48">
          <div className="mx-auto max-w-310 px-6 sm:px-10 lg:px-16">
            <Link
              href={ROUTES.projects}
              className="inline-flex items-center gap-2 text-sm text-white/70 transition hover:text-accent"
            >
              <ArrowLeft className="h-4 w-4" />
              {t.back}
            </Link>
            <div className="mt-8">
              <Eyebrow light>{p.type}</Eyebrow>
              <h1 className="font-display text-4xl font-bold text-white sm:text-5xl">
                {p.title}
              </h1>
              <p className="mt-4 text-white/70">{p.place}</p>
            </div>
          </div>
        </section>

        <section className="bg-white pb-24">
          <div className="mx-auto -mt-28 max-w-310 px-6 sm:px-10 lg:-mt-36 lg:px-16">
            <Reveal>
              <div className="relative aspect-video overflow-hidden rounded-3xl bg-navy-800 shadow-2xl shadow-navy-950/30">
                <SmartImage
                  src={p.img}
                  alt={p.title}
                  fill
                  preload
                  sizes="(min-width: 1240px) 1240px, 100vw"
                  className="object-cover"
                />
              </div>
            </Reveal>

            {rows.length > 0 && (
              <Reveal delay={0.1}>
                <div className="mt-8 rounded-3xl bg-navy-900 p-7 sm:p-10">
                  <h2 className="font-display text-xl font-bold text-white">
                    {t.sheet}
                  </h2>
                  <span className="mt-3 block h-1 w-12 rounded-full bg-accent" />
                  <dl className="mt-8 grid gap-x-10 gap-y-6 sm:grid-cols-[auto_1fr]">
                    {rows.map(([label, value]) => (
                      <div key={label} className="contents">
                        <dt className="text-sm font-medium text-white/50">
                          {label}
                        </dt>
                        <dd className="font-semibold text-white">{value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </Reveal>
            )}

            {photos.length > 1 && (
              <div className="mt-16">
                <h2 className="font-display text-2xl font-bold text-navy-900">
                  {t.gallery}
                </h2>
                <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {photos.map((src) => (
                    <div
                      key={src}
                      className="relative aspect-4/3 overflow-hidden rounded-2xl bg-navy-800"
                    >
                      <SmartImage
                        src={src}
                        alt={p.title}
                        fill
                        sizes="(min-width: 1024px) 33vw, 50vw"
                        className="object-cover"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-16 flex flex-col items-center justify-between gap-5 border-t border-navy-900/10 pt-10 sm:flex-row">
              <Link
                href={ROUTES.project(next.slug)}
                className="group inline-flex items-center gap-3 text-sm font-bold uppercase tracking-wider text-navy-900 transition hover:text-brand"
              >
                {t.next}: {next.title}
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </Link>
              <a
                href={ROUTES.contact}
                className="rounded-lg bg-navy-900 px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-brand"
              >
                {t.cta}
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
