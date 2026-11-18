"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, MapPin } from "lucide-react";
import { content, projects, type Project } from "@/lib/site";
import { Reveal, SmartImage } from "@/components/ui";
import { ROUTES } from "@/lib/routes";

type Filter = "all" | Project["status"];
const pad = (n: number) => String(n).padStart(2, "0");
const PAGE_SIZE = 6; // obras por tanda

// Marco según la forma de la foto, para no recortarla
const RATIO = {
  video: "aspect-video",
  standard: "aspect-4/3",
  wide: "aspect-2/1",
  portrait: "aspect-3/4 lg:mx-auto lg:max-w-md",
};

export default function ProjectsGrid() {
  const [filter, setFilter] = useState<Filter>("all");
  const [visible, setVisible] = useState(PAGE_SIZE);
  const t = content.projectsPage;

  const tabs: { id: Filter; label: string }[] = [
    { id: "all", label: t.all },
    { id: "terminado", label: t.done },
    { id: "ejecucion", label: t.running },
  ];
  const byFilter = (f: Filter) =>
    projects.filter((p) => f === "all" || p.status === f);
  const list = byFilter(filter);

  return (
    <>
      {/* Filtros como texto */}
      <nav className="border-b border-navy-900/10">
        <div className="mx-auto flex max-w-310 gap-8 overflow-x-auto px-6 sm:gap-11 sm:px-10 lg:px-16">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setFilter(tab.id);
                setVisible(PAGE_SIZE);
              }}
              aria-pressed={filter === tab.id}
              className={`relative shrink-0 whitespace-nowrap pb-5 pt-7 text-[11px] font-semibold uppercase tracking-[0.22em] transition ${
                filter === tab.id
                  ? "text-navy-900"
                  : "text-steel hover:text-navy-900"
              }`}
            >
              {tab.label}
              <sup className="ml-1.5 font-serif text-sm tracking-normal text-accent-600">
                {pad(byFilter(tab.id).length)}
              </sup>
              {filter === tab.id && (
                <span className="absolute inset-x-0 -bottom-px h-0.5 bg-accent" />
              )}
            </button>
          ))}
        </div>
      </nav>

      {/* Lista en zig-zag */}
      <section className="mx-auto max-w-310 px-6 py-16 sm:px-10 lg:px-16 lg:py-28">
        {list.length === 0 && (
          <p className="py-20 text-center font-serif text-2xl text-steel">
            {t.empty}
          </p>
        )}

        <div className="space-y-20 lg:space-y-32">
          {list.slice(0, visible).map((p, i) => {
            const rev = i % 2 === 1; // filas impares: foto a la derecha
            return (
              <article
                key={p.slug}
                className={`grid items-center gap-7 lg:gap-24 ${
                  rev
                    ? "lg:grid-cols-[1fr_1.35fr]"
                    : "lg:grid-cols-[1.35fr_1fr]"
                }`}
              >
                {/* Foto */}
                <Reveal className={rev ? "lg:order-2" : ""}>
                  <Link
                    href={ROUTES.project(p.slug)}
                    aria-label={p.title}
                    tabIndex={-1}
                    className={`group relative block overflow-hidden bg-navy-900 ${RATIO[p.ratio ?? "video"]}`}
                  >
                    <SmartImage
                      src={p.img}
                      alt={p.title}
                      fill
                      sizes="(min-width: 1024px) 55vw, 100vw"
                      className={`object-cover ${p.posMobile ?? ""} md:object-center transition duration-1000 ease-out group-hover:scale-105`}
                    />
                  </Link>
                </Reveal>

                {/* Texto */}
                <Reveal delay={0.1}>
                  <p className="font-serif text-5xl font-light leading-none text-accent lining-nums lg:text-6xl">
                    {pad(i + 1)}
                  </p>
                  <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.28em] text-accent-600">
                    {p.type}
                  </p>
                  <h2 className="mt-3 font-serif text-4xl leading-tight text-navy-900 lg:text-5xl">
                    {p.title}
                  </h2>
                  <p className="mt-3 flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-steel sm:text-sm">
                    <MapPin
                      className="h-3.5 w-3.5 shrink-0 text-accent"
                      strokeWidth={1.5}
                    />
                    {p.place}
                    {p.year && ` · ${p.year}`}
                  </p>

                  {/* Estado */}
                  <div className="mt-7 border-t border-navy-900/10 pt-6">
                    {p.status === "ejecucion" ? (
                      <>
                        <div className="flex items-end justify-between">
                          <span className="flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.24em] text-navy-900">
                            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                            {p.progressDate
                              ? `${t.progressFull} ${p.progressDate}`
                              : t.running}
                          </span>
                          <span className="font-serif text-2xl text-navy-900">
                            {p.progress ?? 0}%
                          </span>
                        </div>
                        <div className="mt-3 h-0.5 bg-navy-900/10">
                          <div
                            className="h-full bg-accent"
                            style={{ width: `${p.progress ?? 0}%` }}
                          />
                        </div>
                      </>
                    ) : (
                      <span className="flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.24em] text-navy-900">
                        <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                        {t.delivered}
                      </span>
                    )}
                  </div>

                  <Link
                    href={ROUTES.project(p.slug)}
                    className="group mt-8 inline-flex items-center gap-3 border-b border-navy-900 pb-1.5 font-display text-[11px] font-bold uppercase tracking-[0.2em] text-navy-900 transition hover:border-accent hover:text-accent-600"
                  >
                    {t.view}
                    <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
                  </Link>
                </Reveal>
              </article>
            );
          })}
        </div>

        {visible < list.length && (
          <div className="mt-20 flex flex-col items-center gap-5 lg:mt-28">
            <p className="text-[11px] uppercase tracking-[0.24em] text-steel">
              {t.showing} {pad(visible)} {t.of} {pad(list.length)}
            </p>
            <button
              onClick={() => setVisible((v) => v + PAGE_SIZE)}
              className="rounded-lg border border-navy-900 px-8 py-4 font-display text-[11px] font-bold uppercase tracking-[0.2em] text-navy-900 transition hover:bg-navy-900 hover:text-white"
            >
              {t.more}
            </button>
          </div>
        )}
      </section>
    </>
  );
}
