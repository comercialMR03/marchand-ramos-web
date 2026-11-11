"use client";

import Link from "next/link";
import { useState } from "react";
import { MapPin } from "lucide-react";
import { content, projects } from "@/lib/site";
import { Reveal, SmartImage } from "@/components/ui";
import { ROUTES } from "@/lib/routes";

type Filter = "all" | "terminado" | "ejecucion";

export default function ProjectsGrid() {
  const [filter, setFilter] = useState<Filter>("all");
  const t = content.projectsPage;
  const tabs: { id: Filter; label: string }[] = [
    { id: "all", label: t.all },
    { id: "terminado", label: t.done },
    { id: "ejecucion", label: t.running },
  ];
  const list = projects.filter((p) => filter === "all" || p.status === filter);

  return (
    <>
      <div className="flex flex-wrap justify-center gap-2">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setFilter(tab.id)}
            className={`rounded-lg px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition ${
              filter === tab.id
                ? "bg-navy-900 text-white"
                : "bg-mist text-steel hover:text-brand"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((p, i) => (
          <Reveal key={p.slug} delay={(i % 3) * 0.1}>
            <Link
              href={ROUTES.project(p.slug)}
              className="group relative block h-72 overflow-hidden rounded-2xl bg-navy-800"
            >
              <SmartImage
                src={p.img}
                alt={p.title}
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className={`object-cover ${p.posMobile ?? ""} md:object-center transition duration-700 group-hover:scale-105`}
              />
              <div className="absolute inset-0 bg-linear-to-t from-navy-950/90 via-navy-950/20 to-transparent" />
              <span
                className={`absolute left-4 top-4 rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider ${
                  p.status === "terminado"
                    ? "bg-white/90 text-navy-900"
                    : "bg-accent text-navy-950"
                }`}
              >
                {p.status === "terminado" ? t.done : t.running}
              </span>
              <div className="absolute inset-x-0 bottom-0 p-5">
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-accent">
                  {p.type}
                </p>
                <h3 className="mt-1 font-display text-lg font-bold text-white">
                  {p.title}
                </h3>
                <p className="mt-1 flex items-center gap-1 text-xs text-white/70">
                  <MapPin className="h-3.5 w-3.5" />
                  {p.place}
                </p>
                {p.status === "ejecucion" && p.progress != null && (
                  <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/20">
                    <div
                      className="h-full rounded-full bg-accent"
                      style={{ width: `${p.progress}%` }}
                    />
                  </div>
                )}
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </>
  );
}
