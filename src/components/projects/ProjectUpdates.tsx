import { content, type ProjectUpdate } from "@/lib/site";
import { Reveal } from "@/components/ui";
import UpdatePhotos from "./UpdatePhotos";

export default function ProjectUpdates({
  updates,
  done,
  title,
}: {
  updates: ProjectUpdate[];
  done: boolean;
  title: string;
}) {
  const t = content.projectsPage;

  return (
    <section>
      <Reveal className="text-center">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent-600">
          {title}
        </p>
        <h2 className="mt-3 font-display text-2xl font-bold uppercase tracking-[0.25em] text-navy-900 sm:text-4xl">
          {done ? t.updatesDone : t.updatesRunning}
        </h2>
        <span className="mx-auto mt-5 block h-1 w-14 rounded-full bg-accent-600" />
      </Reveal>

      {/* Línea de tiempo */}
      <ol className="relative mt-16 space-y-20 border-l border-navy-900/10 pl-8 sm:pl-12">
        {updates.map((u) => (
          <li key={`${u.date}-${u.stage}`} className="relative">
            {/* Punto celeste sobre la línea */}
            <span className="absolute -left-9.5 top-1 h-3 w-3 rounded-full bg-accent-600 ring-4 ring-white sm:-left-13.5" />

            <Reveal>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent-600">
                {u.date}
              </p>
              <h3 className="mt-2 font-display text-xl font-bold uppercase tracking-[0.3em] text-navy-900 sm:text-2xl">
                {u.stage}
              </h3>

              <UpdatePhotos photos={u.photos} alt={`${u.stage}: ${u.text}`} />

              <p className="mt-5 text-xs uppercase leading-relaxed tracking-[0.18em] text-steel">
                {u.text}
              </p>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
