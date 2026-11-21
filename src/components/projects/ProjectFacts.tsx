import { content, type Project } from "@/lib/site";
import { monthsBetween } from "@/lib/utils";

type Fact = { label: string; value?: string; wide?: boolean };

/** Ficha de la obra en una franja navy. Solo muestra los datos que existan. */
export default function ProjectFacts({ p }: { p: Project }) {
  const t = content.projectsPage;
  const months = monthsBetween(p.contractDate, p.receptionDate);

  const facts = (
    [
      { label: t.fields.client, value: p.client, wide: true },
      { label: t.fields.amount, value: p.amount },
      { label: t.fields.contractDate, value: p.contractDate },
      { label: t.fields.receptionDate, value: p.receptionDate },
      {
        label: t.fields.duration,
        value: months
          ? `${months} ${months === 1 ? t.month : t.months}`
          : undefined,
      },
    ] satisfies Fact[]
  ).filter((f) => f.value);

  if (facts.length === 0) return null;

  return (
    <section className="bg-navy-900 text-white">
      <dl className="mx-auto grid max-w-310 grid-cols-2 gap-y-8 px-6 py-10 sm:px-10 md:flex md:py-12 lg:px-16">
        {facts.map((f) => (
          <div
            key={f.label}
            className={`md:border-l md:border-white/10 md:px-6 md:first:border-l-0 md:first:pl-0 ${
              f.wide
                ? "col-span-2 md:flex-[1.6]"
                : "md:flex-1 lg:whitespace-nowrap"
            }`}
          >
            <dt className="text-[10px] font-semibold uppercase tracking-[0.24em] text-accent">
              {f.label}
            </dt>
            <dd className="mt-2 pr-4 font-serif text-xl leading-snug lining-nums sm:text-2xl">
              {f.value}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
