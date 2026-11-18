"use client";

import { useState, type FormEvent } from "react";
import { ChevronDown, Clock, Mail, MapPin, Phone, Send } from "lucide-react";
import { content, projectTypes, site } from "@/lib/site";
import { Reveal } from "@/components/ui";

const inputCls =
  "w-full rounded-lg border border-transparent bg-[#f1f3f6] px-4 py-3 text-sm text-ink outline-none transition placeholder:text-steel/70 focus:border-accent focus:bg-white focus:ring-4 focus:ring-accent/15";
const labelCls =
  "mb-2 block text-[11px] font-bold uppercase tracking-wider text-navy-900";

export default function Contact() {
  const [sent, setSent] = useState(false);

  // Envía la solicitud por correo (abre el programa de correo del visitante)
  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const msg = [
      content.contact.whatsappIntro,
      `• Nombre: ${d.get("name")}`,
      `• Teléfono: ${d.get("phone")}`,
      `• Tipo de proyecto: ${d.get("type")}`,
      `• Detalle: ${d.get("message")}`,
    ].join("\n");
    const subject = `Solicitud de cotización - ${d.get("type")}`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(msg)}`;
    setSent(true);
    e.currentTarget.reset();
  }

  const items = [
    {
      icon: Phone,
      label: site.phone,
      href: `tel:${site.phoneHref}`,
    },
    { icon: Mail, label: site.email, href: `mailto:${site.email}` },
    { icon: MapPin, label: site.address },
    { icon: Clock, label: site.hours },
  ];

  return (
    <section
      id="contacto"
      className="blueprint relative bg-navy-900 py-24 lg:py-28"
    >
      <div className="pointer-events-none absolute bottom-0 left-0 h-96 w-96 hidden rounded-full bg-accent/10 blur-[120px] md:block" />

      <div className="relative mx-auto grid max-w-310 items-center gap-14 px-6 sm:px-10 lg:grid-cols-2 lg:px-16">
        <Reveal>
          <h2 className="font-display text-4xl font-bold text-white sm:text-5xl">
            {content.contact.titleStart}{" "}
            <span className="text-accent">
              {content.contact.titleHighlight}
            </span>
            {content.contact.titleEnd}
          </h2>
          <p className="mt-6 max-w-md text-base leading-relaxed text-white/70">
            {content.contact.text}
          </p>
          <ul className="mt-10 space-y-5">
            {items.map(({ icon: Icon, label, href }) => (
              <li key={label} className="flex items-center gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/5 text-accent ring-1 ring-white/10">
                  <Icon className="h-4.5 w-4.5" />
                </span>
                {href ? (
                  <a
                    href={href}
                    className="text-white/90 transition hover:text-accent"
                  >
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
                <label htmlFor="name" className={labelCls}>
                  {content.contact.form.name}
                </label>
                <input
                  id="name"
                  name="name"
                  required
                  placeholder={content.contact.form.namePlaceholder}
                  className={inputCls}
                />
              </div>
              <div>
                <label htmlFor="phone" className={labelCls}>
                  {content.contact.form.phone}
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  required
                  placeholder={content.contact.form.phonePlaceholder}
                  className={inputCls}
                />
              </div>
            </div>

            <div className="mt-5">
              <label htmlFor="type" className={labelCls}>
                {content.contact.form.type}
              </label>
              <div className="relative">
                <select
                  id="type"
                  name="type"
                  className={`${inputCls} appearance-none pr-10`}
                >
                  {projectTypes.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-steel" />
              </div>
            </div>

            <div className="mt-5">
              <label htmlFor="message" className={labelCls}>
                {content.contact.form.message}
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                required
                placeholder={content.contact.form.messagePlaceholder}
                className={`${inputCls} resize-none`}
              />
            </div>

            <button
              type="submit"
              className="btn-gradient mt-7 inline-flex w-full items-center justify-center gap-2 rounded-lg px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white transition hover:brightness-125 sm:w-auto sm:min-w-56"
            >
              {content.contact.form.button}
              <Send className="h-4 w-4" />
            </button>
            {sent && (
              <p
                className="mt-4 text-sm font-medium text-accent-600"
                role="status"
              >
                {content.contact.form.success}
              </p>
            )}
          </form>
        </Reveal>
      </div>
    </section>
  );
}
