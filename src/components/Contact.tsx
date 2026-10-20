"use client";

import { useState, type FormEvent } from "react";
import { ChevronDown, Clock, Mail, MapPin, Phone, Send } from "lucide-react";
import { projectTypes, site } from "@/lib/site";
import { Reveal } from "./ui";

const inputCls =
  "w-full rounded-lg border border-transparent bg-[#f1f3f6] px-4 py-3 text-sm text-ink outline-none transition placeholder:text-steel/70 focus:border-accent focus:bg-white focus:ring-4 focus:ring-accent/15";
const labelCls = "mb-2 block text-[11px] font-bold uppercase tracking-wider text-navy-900";

export default function Contact() {
  const [sent, setSent] = useState(false);

  // Envía la solicitud por WhatsApp (no requiere backend)
  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const msg = [
      "Hola Marchand Ramos, quisiera una cotización:",
      `• Nombre: ${d.get("name")}`,
      `• Teléfono: ${d.get("phone")}`,
      `• Tipo de proyecto: ${d.get("type")}`,
      `• Detalle: ${d.get("message")}`,
    ].join("\n");
    window.open(`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(msg)}`, "_blank");
    setSent(true);
    e.currentTarget.reset();
  }

  const items = [
    { icon: Phone, label: site.phone, href: `tel:${site.phone.replace(/\s/g, "")}` },
    { icon: Mail, label: site.email, href: `mailto:${site.email}` },
    { icon: MapPin, label: site.address },
    { icon: Clock, label: site.hours },
  ];

  return (
    <section id="contacto" className="blueprint relative bg-navy-900 py-24 lg:py-28">
      <div className="pointer-events-none absolute bottom-0 left-0 h-96 w-96 rounded-full bg-accent/10 blur-[120px]" />

      <div className="relative mx-auto grid max-w-[1240px] items-center gap-14 px-6 sm:px-10 lg:grid-cols-2 lg:px-16">
        <Reveal>
          <h2 className="font-display text-4xl font-bold text-white sm:text-5xl">
            ¿Listo para <span className="text-accent">empezar</span>?
          </h2>
          <p className="mt-6 max-w-md text-base leading-relaxed text-white/70">
            Conversemos sobre tu próximo proyecto. Nuestro equipo de ingenieros te brindará una
            evaluación técnica y una cotización detallada sin compromiso.
          </p>
          <ul className="mt-10 space-y-5">
            {items.map(({ icon: Icon, label, href }) => (
              <li key={label} className="flex items-center gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/5 text-accent ring-1 ring-white/10">
                  <Icon className="h-[18px] w-[18px]" />
                </span>
                {href ? (
                  <a href={href} className="text-white/90 transition hover:text-accent">
                    {label}
                  </a>
                ) : (
                  <span className="text-white/90">{label}</span>
                )}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.1}>
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl bg-white p-7 shadow-2xl shadow-black/30 sm:p-9"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className={labelCls}>Nombre completo</label>
                <input id="name" name="name" required placeholder="Tu nombre" className={inputCls} />
              </div>
              <div>
                <label htmlFor="phone" className={labelCls}>Teléfono</label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  required
                  placeholder="999 999 999"
                  className={inputCls}
                />
              </div>
            </div>

            <div className="mt-5">
              <label htmlFor="type" className={labelCls}>Tipo de proyecto</label>
              <div className="relative">
                <select id="type" name="type" className={`${inputCls} appearance-none pr-10`}>
                  {projectTypes.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-steel" />
              </div>
            </div>

            <div className="mt-5">
              <label htmlFor="message" className={labelCls}>Mensaje</label>
              <textarea
                id="message"
                name="message"
                rows={4}
                required
                placeholder="Cuéntanos brevemente sobre tu proyecto"
                className={`${inputCls} resize-none`}
              />
            </div>

            <button
              type="submit"
              className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-brand px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-navy-700 sm:w-auto sm:min-w-56"
            >
              Enviar solicitud
              <Send className="h-4 w-4" />
            </button>
            {sent && (
              <p className="mt-4 text-sm font-medium text-accent-600" role="status">
                ¡Gracias! Te responderemos a la brevedad.
              </p>
            )}
          </form>
        </Reveal>
      </div>
    </section>
  );
}
