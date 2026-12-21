import Image from "next/image";
import { CircleCheck, Eye, Target } from "lucide-react";
import { content, images, values } from "@/lib/site";
import { Eyebrow, Reveal, SmartImage } from "@/components/ui";

export default function About() {
  return (
    <section
      id="nosotros"
      className="relative overflow-hidden bg-ice py-24 lg:py-28"
    >
      <div className="mx-auto grid max-w-310 items-center gap-16 px-6 sm:px-10 lg:grid-cols-2 lg:px-16">
        <Reveal className="relative">
          <div className="relative h-105 overflow-hidden rounded-3xl sm:h-130">
            <SmartImage
              src={images.about}
              alt="Obra en construcción con grúa"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-linear-to-t from-navy-900/50 to-transparent" />
          </div>
          <div className="absolute -bottom-6 right-4 flex items-center gap-3 rounded-xl bg-white px-4 py-3 shadow-xl shadow-navy-900/15 sm:-right-4">
            <Image
              src="/logos/logo-icon.webp"
              alt=""
              width={600}
              height={514}
              className="h-10 w-auto"
            />
            <div>
              <p className="font-brand text-xl leading-none text-brand">
                {content.about.badgeValue}
              </p>
              <p className="mt-1 text-[11px] font-medium text-steel">
                {content.about.badgeText}
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <Eyebrow>{content.about.eyebrow}</Eyebrow>
          <h2 className="font-brand text-xl uppercase leading-snug tracking-wide text-navy-900 sm:text-2xl lg:text-3xl">
            {content.about.title}
          </h2>
          <p className="mt-6 text-base leading-relaxed text-steel">
            {content.about.textStart}{" "}
            <strong className="text-navy-900">
              {content.about.textHighlight}
            </strong>{" "}
            {content.about.text}
          </p>

          <ul className="mt-8 space-y-3">
            {values.map((v) => (
              <li
                key={v}
                className="flex items-start gap-3 text-sm font-medium text-navy-900"
              >
                <CircleCheck className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
                {v}
              </li>
            ))}
          </ul>

          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-navy-900/10 bg-white p-6">
              <Target className="h-6 w-6 text-brand" />
              <h3 className="mt-3 font-brand text-sm uppercase tracking-wide text-navy-900">
                {content.about.missionTitle}
              </h3>
              <p className="mt-2 text-base leading-relaxed text-steel">
                {content.about.mission}
              </p>
            </div>
            <div className="rounded-2xl border border-navy-900/10 bg-white p-6">
              <Eye className="h-6 w-6 text-brand" />
              <h3 className="mt-3 font-brand text-sm uppercase tracking-wide text-navy-900">
                {content.about.visionTitle}
              </h3>
              <p className="mt-2 text-base leading-relaxed text-steel">
                {content.about.vision}
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
