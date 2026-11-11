import { content, type ProjectUpdate } from "@/lib/site";
import { Reveal, SmartImage } from "@/components/ui";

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
    <section className="mt-24">
      <Reveal className="text-center">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent-600">
          {title}
        </p>
        <h2 className="mt-3 font-display text-2xl font-bold uppercase tracking-[0.25em] text-navy-900 sm:text-4xl">
          {done ? t.updatesDone : t.updatesRunning}
        </h2>
        <span className="mx-auto mt-5 block h-1 w-14 rounded-full bg-accent" />
      </Reveal>

      {/* Línea de tiempo */}
      <ol className="relative mt-16 space-y-20 border-l border-navy-900/10 pl-8 sm:pl-12">
        {updates.map((u) => (
          <li key={`${u.date}-${u.stage}`} className="relative">
            {/* Punto celeste sobre la línea */}
            <span className="absolute -left-9.5 top-1 h-3 w-3 rounded-full bg-accent ring-4 ring-white sm:-left-13.5" />

            <Reveal>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent-600">
                {u.date}
              </p>
              <h3 className="mt-2 font-display text-xl font-bold uppercase tracking-[0.3em] text-navy-900 sm:text-2xl">
                {u.stage}
              </h3>

              <div
                className={`mt-6 grid gap-4 ${u.photos.length > 1 ? "sm:grid-cols-2" : ""}`}
              >
                {u.photos.map((src) => (
                  <div
                    key={src}
                    className={`relative overflow-hidden rounded-2xl bg-navy-800 ${
                      u.photos.length > 1 ? "aspect-4/3" : "aspect-21/9"
                    }`}
                  >
                    <SmartImage
                      src={src}
                      alt={`${u.stage}: ${u.text}`}
                      fill
                      sizes={
                        u.photos.length > 1
                          ? "(min-width: 640px) 50vw, 100vw"
                          : "100vw"
                      }
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>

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
