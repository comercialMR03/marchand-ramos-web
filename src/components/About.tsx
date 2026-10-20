import Image from "next/image";
import { CircleCheck, Eye, Target } from "lucide-react";
import { images, values } from "@/lib/site";
import { Eyebrow, Reveal, SmartImage } from "./ui";

export default function About() {
  return (
    <section id="nosotros" className="relative overflow-hidden bg-mist py-24 lg:py-28">
      <div className="mx-auto grid max-w-[1240px] items-center gap-16 px-6 sm:px-10 lg:grid-cols-2 lg:px-16">
        <Reveal className="relative">
          <div className="relative h-[420px] overflow-hidden rounded-3xl sm:h-[520px]">
            <SmartImage
              src={images.about}
              alt="Obra en construcción con grúa"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-900/50 to-transparent" />
          </div>
          <div className="absolute -bottom-8 right-4 flex items-center gap-4 rounded-2xl bg-white p-5 shadow-2xl shadow-navy-900/15 sm:-right-6">
            <Image
              src="/logo-icon.png"
              alt=""
              width={530}
              height={644}
              className="h-14 w-auto"
            />
            <div>
              <p className="font-display text-3xl font-extrabold text-brand">15+</p>
              <p className="text-xs font-medium text-steel">años construyendo en el Perú</p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <Eyebrow>Nosotros</Eyebrow>
          <h2 className="font-display text-3xl font-bold leading-tight text-navy-900 sm:text-4xl">
            Ingeniería peruana con visión de futuro.
          </h2>
          <p className="mt-6 text-base leading-relaxed text-steel">
            En <strong className="text-navy-900">Marchand Ramos Contratistas Generales</strong>{" "}
            transformamos ideas en obras sólidas y duraderas. Acompañamos a cada cliente desde el
            expediente técnico hasta la entrega final, con transparencia y un equipo que entiende
            que cada proyecto es una inversión de confianza.
          </p>

          <ul className="mt-8 space-y-3">
            {values.map((v) => (
              <li key={v} className="flex items-start gap-3 text-sm font-medium text-navy-900">
                <CircleCheck className="mt-0.5 h-5 w-5 shrink-0 text-accent-600" />
                {v}
              </li>
            ))}
          </ul>

          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-navy-900/10 bg-white p-6">
              <Target className="h-6 w-6 text-accent-600" />
              <h3 className="mt-3 font-display font-bold text-navy-900">Misión</h3>
              <p className="mt-2 text-sm leading-relaxed text-steel">
                Ejecutar obras de calidad que superen las expectativas de nuestros clientes.
              </p>
            </div>
            <div className="rounded-2xl border border-navy-900/10 bg-white p-6">
              <Eye className="h-6 w-6 text-accent-600" />
              <h3 className="mt-3 font-display font-bold text-navy-900">Visión</h3>
              <p className="mt-2 text-sm leading-relaxed text-steel">
                Ser la constructora referente del país por solidez, innovación y confianza.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
