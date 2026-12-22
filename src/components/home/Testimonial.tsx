import { content, images, testimonial } from "@/lib/site";
import { Reveal, SmartImage } from "@/components/ui";

export default function Testimonial() {
  return (
    <section className="relative bg-white pb-24 pt-32 lg:pb-28 lg:pt-36">
      <div className="mx-auto max-w-310 px-6 sm:px-10 lg:px-16">
        <Reveal>
          <div className="relative grid overflow-visible rounded-3xl border border-accent/25 bg-navy-900 lg:grid-cols-[1.4fr_1fr]">
            <div className="blueprint pointer-events-none absolute inset-0 rounded-3xl opacity-60" />

            <div className="relative p-8 sm:p-12 lg:p-14">
              <span className="block font-display text-7xl font-extrabold leading-none text-accent">
                &ldquo;
              </span>
              <h2 className="-mt-4 font-brand text-lg uppercase leading-snug tracking-wide text-white sm:text-xl lg:text-2xl">
                {content.testimonial.titleStart}{" "}
                <span className="text-accent">
                  {content.testimonial.titleHighlight}
                </span>{" "}
                {content.testimonial.titleEnd}
              </h2>
              <blockquote className="mt-6 max-w-xl text-base italic leading-relaxed text-white/85">
                &ldquo;{testimonial.quote}&rdquo;
              </blockquote>
              <p className="mt-6 text-xs font-bold uppercase tracking-[0.18em] text-white">
                {testimonial.author}
                <span className="block pt-1 font-medium normal-case tracking-normal text-accent-soft">
                  {testimonial.role}
                </span>
              </p>
            </div>

            <div className="relative h-72 lg:h-auto">
              <div className="absolute inset-x-6 bottom-6 top-0 overflow-hidden rounded-2xl shadow-2xl ring-4 ring-white/20 lg:-top-16 lg:inset-x-0 lg:bottom-10 lg:right-10">
                <SmartImage
                  src={images.testimonial}
                  alt="Equipo de obra de Marchand Group"
                  fill
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
